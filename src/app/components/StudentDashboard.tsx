import { useState, useEffect } from 'react';
import { LogOut, Calendar, DollarSign, Trophy, Star, Medal, Award, CheckCircle, Clock, Smile, Home, Gamepad2 } from 'lucide-react';
import { Button } from './ui/button';
import { GamificationSection } from './student/GamificationSection';
import { ClassHistorySection } from './student/ClassHistorySection';
import { FinanceSection } from './student/FinanceSection';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/AuthContext';

interface StudentDashboardProps {
  user: {
    name: string;
    email: string;
    role: string;
  };
  onLogout: () => void;
}

type Page = 'home' | 'classes' | 'payments' | 'gamification';

interface HomeStats {
  classesThisMonth: number;
  attendanceRate: number;
  totalXP: number;
  achievementsCount: number;
}

interface UpcomingClass {
  id: string;
  modality: string;
  scheduled_at: string;
  duration_min: number;
  teacher_name: string;
}

export function StudentDashboard({ user, onLogout }: StudentDashboardProps) {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const menuItems = [
    { id: 'home' as Page, label: 'Início', icon: Home },
    { id: 'classes' as Page, label: 'Minhas Aulas', icon: Calendar },
    { id: 'payments' as Page, label: 'Pagamentos', icon: DollarSign },
    { id: 'gamification' as Page, label: 'Gamificação', icon: Gamepad2 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E0F7FA] via-[#FFF3E0] to-[#F3E5F5]">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl flex items-center gap-2">
                Olá, {user.name.split(' ')[0]}!
                <Smile className="text-[#FFB84D]" size={20} />
              </h1>
              <p className="text-sm text-gray-600">Bem-vindo de volta ao Kids Club</p>
            </div>
            <Button variant="outline" onClick={onLogout} className="flex items-center gap-2">
              <LogOut size={18} />
              Sair
            </Button>
          </div>

          {/* Navigation Menu */}
          <nav className="mt-4 flex gap-2 border-b overflow-x-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 transition-colors relative whitespace-nowrap ${
                    currentPage === item.id
                      ? 'text-[#FF3B7F] border-b-2 border-[#FF3B7F]'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Page Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'classes' && <ClassHistorySection />}
        {currentPage === 'payments' && <FinanceSection />}
        {currentPage === 'gamification' && <GamificationSection />}
      </main>
    </div>
  );
}

function HomePage() {
  const { appUser } = useAuth();
  const [stats, setStats] = useState<HomeStats>({ classesThisMonth: 0, attendanceRate: 0, totalXP: 0, achievementsCount: 0 });
  const [upcomingClasses, setUpcomingClasses] = useState<UpcomingClass[]>([]);
  const [recentAchievements, setRecentAchievements] = useState<{ name: string; icon: typeof Star; color: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!appUser) return;

    async function fetchData() {
      try {
        const studentId = appUser!.id;
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

        // Attendances para calcular frequência
        const { data: allAttendances } = await supabase
          .from('class_attendances')
          .select('present, created_at')
          .eq('student_id', studentId);

        const thisMonthAttendances = (allAttendances ?? []).filter(
          (a) => a.created_at >= startOfMonth
        );
        const present = (allAttendances ?? []).filter((a) => a.present).length;
        const total = (allAttendances ?? []).length;
        const attendanceRate = total > 0 ? Math.round((present / total) * 100) : 0;

        // Pontos de gamificação
        const { data: points } = await supabase
          .from('gamification_points')
          .select('points, reason, created_at')
          .eq('student_id', studentId)
          .order('created_at', { ascending: false });

        const totalXP = (points ?? []).reduce((s, p) => s + Number(p.points), 0);
        const achievementsCount = points?.length ?? 0;

        // Próximas aulas
        const { data: classes } = await supabase
          .from('classes')
          .select('id, modality, scheduled_at, duration_min, profiles!classes_teacher_id_fkey(name)')
          .gte('scheduled_at', now.toISOString())
          .order('scheduled_at', { ascending: true })
          .limit(3);

        const upcoming: UpcomingClass[] = (classes ?? []).map((c: any) => ({
          id: c.id,
          modality: c.modality,
          scheduled_at: c.scheduled_at,
          duration_min: c.duration_min,
          teacher_name: c.profiles?.name ?? 'Professor',
        }));

        // Conquistas recentes (últimas 3)
        const iconMap = [Star, Award, Medal];
        const colorMap = ['from-[#FFB84D] to-[#FF3B7F]', 'from-[#5DD9E8] to-[#B565D8]', 'from-[#A8E063] to-[#5DD9E8]'];
        const recent = (points ?? []).slice(0, 3).map((p, i) => ({
          name: p.reason,
          icon: iconMap[i % 3],
          color: colorMap[i % 3],
        }));

        setStats({
          classesThisMonth: thisMonthAttendances.length,
          attendanceRate,
          totalXP,
          achievementsCount,
        });
        setUpcomingClasses(upcoming);
        setRecentAchievements(recent);
      } catch (e) {
        console.error('Erro ao carregar dados do aluno:', e);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [appUser]);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-40" />
        <div className="grid md:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl p-6 shadow-sm h-28" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl">Visão Geral</h2>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="text-[#5DD9E8]" size={24} />
          </div>
          <div className="text-3xl mb-1">{stats.classesThisMonth}</div>
          <div className="text-sm text-gray-600">Aulas este mês</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="text-[#A8E063]" size={24} />
          </div>
          <div className="text-3xl mb-1">{stats.attendanceRate}%</div>
          <div className="text-sm text-gray-600">Frequência</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <Trophy className="text-[#FFB84D]" size={24} />
          </div>
          <div className="text-3xl mb-1">{stats.totalXP.toLocaleString('pt-BR')}</div>
          <div className="text-sm text-gray-600">Pontos XP</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <Star className="text-[#FF3B7F]" size={24} />
          </div>
          <div className="text-3xl mb-1">{stats.achievementsCount}</div>
          <div className="text-sm text-gray-600">Conquistas</div>
        </div>
      </div>

      {/* Próximas Aulas */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h3 className="text-xl mb-4">Próximas Aulas</h3>
        {upcomingClasses.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">Nenhuma aula agendada.</p>
        ) : (
          <div className="space-y-3">
            {upcomingClasses.map((aula) => {
              const date = new Date(aula.scheduled_at);
              return (
                <div key={aula.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="bg-gradient-to-r from-[#5DD9E8] to-[#A8E063] text-white px-4 py-2 rounded-lg text-center min-w-[80px]">
                      <div className="text-xs">{date.toLocaleDateString('pt-BR', { weekday: 'short' })}</div>
                      <div className="font-bold text-sm">{date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}</div>
                    </div>
                    <div>
                      <div className="font-semibold">{aula.modality}</div>
                      <div className="text-sm text-gray-600">{aula.teacher_name}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock size={16} />
                    {date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Últimas Conquistas */}
      {recentAchievements.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-xl mb-4">Últimas Conquistas</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {recentAchievements.map((conquista, index) => {
              const Icon = conquista.icon;
              return (
                <div key={index} className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <div className={`bg-gradient-to-r ${conquista.color} p-3 rounded-lg`}>
                    <Icon className="text-white" size={24} />
                  </div>
                  <div className="text-sm font-medium">{conquista.name}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
