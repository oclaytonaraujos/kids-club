import { useState, useEffect } from 'react';
import { Trophy, Star, Award, Target, Flame, Crown, Medal, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { supabase } from '../../../lib/supabase';
import { useAuth } from '../../../lib/AuthContext';

interface PointEntry {
  id: string;
  points: number;
  reason: string;
  created_at: string;
}

interface GamStats {
  totalPoints: number;
  streak: number;
  rank: number | null;
}

// XP fictício baseado nos pontos reais (1 ponto = 10 XP)
const toXP = (points: number) => points * 10;
const xpToNextLevel = (level: number) => level * 500;
const levelFromXP = (xp: number) => Math.max(1, Math.floor(xp / 500) + 1);

export function GamificationSection() {
  const { appUser } = useAuth();
  const [pointEntries, setPointEntries] = useState<PointEntry[]>([]);
  const [gamStats, setGamStats] = useState<GamStats>({ totalPoints: 0, streak: 0, rank: null });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!appUser) return;

    async function fetchData() {
      try {
        const studentId = appUser!.id;

        // Pontos do aluno
        const { data: points } = await supabase
          .from('gamification_points')
          .select('id, points, reason, created_at')
          .eq('student_id', studentId)
          .order('created_at', { ascending: false });

        const entries = points ?? [];
        const totalPoints = entries.reduce((s, p) => s + Number(p.points), 0);

        // Calcular streak: dias consecutivos com pelo menos 1 entrada de pontos
        const days = new Set(entries.map((p) => new Date(p.created_at).toDateString()));
        let streak = 0;
        const today = new Date();
        for (let i = 0; i < 365; i++) {
          const d = new Date(today);
          d.setDate(d.getDate() - i);
          if (days.has(d.toDateString())) {
            streak++;
          } else {
            break;
          }
        }

        // Ranking: busca total de pontos de todos os alunos para calcular posição
        const { data: rankData } = await supabase
          .from('student_points_total')
          .select('student_id, total_points')
          .order('total_points', { ascending: false });

        let rank: number | null = null;
        if (rankData) {
          const pos = rankData.findIndex((r) => r.student_id === studentId);
          rank = pos >= 0 ? pos + 1 : null;
        }

        setPointEntries(entries);
        setGamStats({ totalPoints, streak, rank });
      } catch (e) {
        console.error('Erro ao carregar gamificação:', e);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [appUser]);

  const totalXP = toXP(gamStats.totalPoints);
  const level = levelFromXP(totalXP);
  const levelXP = totalXP % 500;
  const nextLevelXP = 500;
  const xpPercentage = (levelXP / nextLevelXP) * 100;

  const challenges = [
    { id: '1', title: 'Completar 3 Aulas Esta Semana', progress: Math.min(gamStats.streak, 3), total: 3, xp: 150, color: '#B4E800' },
    { id: '2', title: 'Acumular 100 Pontos', progress: Math.min(gamStats.totalPoints, 100), total: 100, xp: 100, color: '#00D9FF' },
    { id: '3', title: 'Sequência de 5 Dias', progress: Math.min(gamStats.streak, 5), total: 5, xp: 200, color: '#FFB84D' },
  ];

  // Conquistas geradas a partir das entradas de pontos reais
  const iconMap = [Star, Flame, Award, Target, Crown, Zap, Medal, Trophy];
  const colorMap = ['#FFB84D', '#FF1B8D', '#00D9FF', '#B4E800', '#FFB84D', '#A020F0', '#FF1B8D', '#00D9FF'];

  const achievements = pointEntries.slice(0, 8).map((p, i) => ({
    id: p.id,
    name: p.reason,
    description: `+${p.points} pontos`,
    icon: iconMap[i % iconMap.length],
    color: colorMap[i % colorMap.length],
    unlocked: true,
    date: p.created_at,
  }));

  // Preenche com conquistas bloqueadas se tiver menos de 8
  const lockedSlots = Math.max(0, 4 - achievements.length);
  const lockedAchievements = Array.from({ length: lockedSlots }, (_, i) => ({
    id: `locked-${i}`,
    name: 'Em progresso...',
    description: 'Continue frequentando as aulas',
    icon: Trophy,
    color: '#999',
    unlocked: false,
    date: null,
  }));

  const allAchievements = [...achievements, ...lockedAchievements];

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="h-48 bg-gray-200 rounded-xl" />
          <div className="grid grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => <div key={i} className="h-20 bg-gray-200 rounded-xl" />)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Level & XP */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-none shadow-lg bg-gradient-to-br from-[#FF1B8D] to-[#A020F0] text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy size={24} />
              Seu Nível
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center mb-4">
              <div className="text-6xl font-bold mb-2">{level}</div>
              <p className="text-white/80">
                {level < 5 ? 'Iniciante' : level < 10 ? 'Explorador' : level < 20 ? 'Avançado' : 'Mestre'}
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>{levelXP} XP</span>
                <span>{nextLevelXP} XP</span>
              </div>
              <Progress value={xpPercentage} className="h-3 bg-white/20" />
              <p className="text-center text-sm text-white/80">
                Faltam {nextLevelXP - levelXP} XP para o nível {level + 1}
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <Card className="border-none shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-[#FFB84D]/20 flex items-center justify-center mx-auto mb-3">
                <Star size={24} className="text-[#FFB84D]" />
              </div>
              <div className="text-3xl font-bold mb-1">{gamStats.totalPoints.toLocaleString('pt-BR')}</div>
              <p className="text-sm text-gray-600">Pontos Totais</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-[#FF1B8D]/20 flex items-center justify-center mx-auto mb-3">
                <Flame size={24} className="text-[#FF1B8D]" />
              </div>
              <div className="text-3xl font-bold mb-1">{gamStats.streak}</div>
              <p className="text-sm text-gray-600">Dias Seguidos</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-[#00D9FF]/20 flex items-center justify-center mx-auto mb-3">
                <Crown size={24} className="text-[#00D9FF]" />
              </div>
              <div className="text-3xl font-bold mb-1">
                {gamStats.rank ? `#${gamStats.rank}` : '—'}
              </div>
              <p className="text-sm text-gray-600">Ranking</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-[#B4E800]/20 flex items-center justify-center mx-auto mb-3">
                <Award size={24} className="text-[#B4E800]" />
              </div>
              <div className="text-3xl font-bold mb-1">{achievements.length}</div>
              <p className="text-sm text-gray-600">Conquistas</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Active Challenges */}
      <Card className="border-none shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target size={24} className="text-[#B4E800]" />
            Desafios Ativos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {challenges.map((challenge) => (
              <div key={challenge.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold">{challenge.title}</h4>
                  <Badge className="text-white" style={{ backgroundColor: challenge.color }}>
                    +{challenge.xp} XP
                  </Badge>
                </div>
                <div className="flex items-center gap-3">
                  <Progress
                    value={(Math.min(challenge.progress, challenge.total) / challenge.total) * 100}
                    className="flex-1 h-2"
                  />
                  <span className="text-sm text-gray-600 min-w-[60px] text-right">
                    {Math.min(challenge.progress, challenge.total)}/{challenge.total}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card className="border-none shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award size={24} className="text-[#FFB84D]" />
            Conquistas
          </CardTitle>
        </CardHeader>
        <CardContent>
          {allAchievements.length === 0 ? (
            <p className="text-center text-gray-500 py-4">Nenhuma conquista ainda. Continue participando das aulas!</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {allAchievements.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.id}
                    className={`p-4 rounded-lg border-2 text-center transition-all ${
                      badge.unlocked
                        ? 'border-transparent shadow-md hover:shadow-lg'
                        : 'border-dashed border-gray-300 opacity-40'
                    }`}
                    style={{ backgroundColor: badge.unlocked ? badge.color + '10' : 'transparent' }}
                  >
                    <div
                      className={`w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center ${badge.unlocked ? '' : 'grayscale'}`}
                      style={{ backgroundColor: badge.color + '20' }}
                    >
                      <Icon size={32} style={{ color: badge.unlocked ? badge.color : '#999' }} />
                    </div>
                    <h4 className="font-semibold text-sm mb-1 line-clamp-2">{badge.name}</h4>
                    <p className="text-xs text-gray-600 mb-2">{badge.description}</p>
                    {badge.unlocked && badge.date && (
                      <p className="text-xs text-gray-500">
                        {new Date(badge.date).toLocaleDateString('pt-BR')}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Points History */}
      {pointEntries.length > 0 && (
        <Card className="border-none shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap size={24} className="text-[#FFB84D]" />
              Histórico de Pontos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pointEntries.slice(0, 10).map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#FFB84D]/20 flex items-center justify-center">
                      <Star size={16} className="text-[#FFB84D]" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{entry.reason}</p>
                      <p className="text-xs text-gray-500">{new Date(entry.created_at).toLocaleDateString('pt-BR')}</p>
                    </div>
                  </div>
                  <Badge className="bg-[#FFB84D]/20 text-[#FF8C00]">+{entry.points} pts</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
