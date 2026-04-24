import { useState, useEffect } from 'react';
import { LogOut, Users, BookOpen, ClipboardCheck, TrendingUp, Smile, Home, AlertCircle, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { ClassManagementSection } from './teacher/ClassManagementSection';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/AuthContext';

interface TeacherDashboardProps {
  user: {
    name: string;
    email: string;
    role: string;
  };
  onLogout: () => void;
}

type Page = 'home' | 'classes';

interface TeacherStats {
  totalClasses: number;
  totalStudents: number;
  attendanceRate: number;
  classesToday: number;
}

interface TodayClass {
  id: string;
  modality: string;
  scheduled_at: string;
  duration_min: number;
  capacity: number;
}

export function TeacherDashboard({ user, onLogout }: TeacherDashboardProps) {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const menuItems = [
    { id: 'home' as Page, label: 'Início', icon: Home },
    { id: 'classes' as Page, label: 'Gestão de Turmas', icon: BookOpen },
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
              <p className="text-sm text-gray-600">Painel do Professor</p>
            </div>
            <Button variant="outline" onClick={onLogout} className="flex items-center gap-2">
              <LogOut size={18} />
              Sair
            </Button>
          </div>

          <nav className="mt-4 flex gap-2 border-b">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 transition-colors relative ${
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

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'classes' && <ClassManagementSection />}
      </main>
    </div>
  );
}

function HomePage() {
  const { appUser } = useAuth();
  const [stats, setStats] = useState<TeacherStats>({ totalClasses: 0, totalStudents: 0, attendanceRate: 0, classesToday: 0 });
  const [todayClasses, setTodayClasses] = useState<TodayClass[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!appUser) return;

    async function fetchData() {
      try {
        const teacherId = appUser!.id;
        const now = new Date();
        const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
        const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59).toISOString();

        // Todas as aulas do professor
        const { data: allClasses } = await supabase
          .from('classes')
          .select('id, modality, scheduled_at, duration_min, capacity')
          .eq('teacher_id', teacherId)
          .order('scheduled_at', { ascending: true });

        const today = (allClasses ?? []).filter(
          (c) => c.scheduled_at >= startOfToday && c.scheduled_at <= endOfToday
        );

        // Total de alunos distintos nas turmas do professor via class_attendances
        const classIds = (allClasses ?? []).map((c) => c.id);
        let totalStudents = 0;
        let presentCount = 0;
        let attendanceTotal = 0;

        if (classIds.length > 0) {
          const { data: attendances } = await supabase
            .from('class_attendances')
            .select('student_id, present')
            .in('class_id', classIds);

          const uniqueStudents = new Set((attendances ?? []).map((a) => a.student_id));
          totalStudents = uniqueStudents.size;
          presentCount = (attendances ?? []).filter((a) => a.present).length;
          attendanceTotal = (attendances ?? []).length;
        }

        const attendanceRate = attendanceTotal > 0 ? Math.round((presentCount / attendanceTotal) * 100) : 0;

        setStats({
          totalClasses: (allClasses ?? []).length,
          totalStudents,
          attendanceRate,
          classesToday: today.length,
        });
        setTodayClasses(today);
      } catch (e) {
        console.error('Erro ao carregar dados do professor:', e);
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
          <div className="mb-2">
            <BookOpen className="text-[#5DD9E8]" size={24} />
          </div>
          <div className="text-3xl mb-1">{stats.totalClasses}</div>
          <div className="text-sm text-gray-600">Total de Aulas</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="mb-2">
            <Users className="text-[#A8E063]" size={24} />
          </div>
          <div className="text-3xl mb-1">{stats.totalStudents}</div>
          <div className="text-sm text-gray-600">Alunos Atendidos</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="mb-2">
            <ClipboardCheck className="text-[#FFB84D]" size={24} />
          </div>
          <div className="text-3xl mb-1">{stats.attendanceRate}%</div>
          <div className="text-sm text-gray-600">Taxa de Presença</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="mb-2">
            <TrendingUp className="text-[#FF3B7F]" size={24} />
          </div>
          <div className="text-3xl mb-1">{stats.classesToday}</div>
          <div className="text-sm text-gray-600">Aulas Hoje</div>
        </div>
      </div>

      {/* Aulas de Hoje */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h3 className="text-xl mb-4">Aulas de Hoje</h3>
        {todayClasses.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">Nenhuma aula agendada para hoje.</p>
        ) : (
          <div className="space-y-3">
            {todayClasses.map((aula) => {
              const date = new Date(aula.scheduled_at);
              const isPast = date < new Date();
              return (
                <div key={aula.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div
                      className={`text-white px-4 py-2 rounded-lg text-center min-w-[120px] ${
                        isPast
                          ? 'bg-gray-400'
                          : 'bg-gradient-to-r from-[#5DD9E8] to-[#A8E063]'
                      }`}
                    >
                      <div className="text-sm font-bold">
                        {date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                      </div>
                      <div className="text-xs">{aula.duration_min} min</div>
                    </div>
                    <div>
                      <div className="font-semibold">{aula.modality}</div>
                      <div className="text-sm text-gray-600">Capacidade: {aula.capacity} alunos</div>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    className={isPast ? 'bg-gray-200 text-gray-500' : 'bg-gradient-to-r from-[#5DD9E8] to-[#A8E063] text-white'}
                    disabled={isPast}
                  >
                    {isPast ? 'Concluída' : 'Registrar Presença'}
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Alertas */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h3 className="text-xl mb-4">Informações</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 border-l-4 border-blue-400">
            <AlertCircle size={18} className="text-blue-600 mt-0.5 shrink-0" />
            <div className="text-sm text-blue-800">
              Use <strong>Gestão de Turmas</strong> para registrar presenças e acompanhar seus alunos.
            </div>
          </div>
          {stats.attendanceRate > 0 && stats.attendanceRate < 80 && (
            <div className="flex items-start gap-3 p-3 rounded-lg bg-yellow-50 border-l-4 border-yellow-400">
              <AlertCircle size={18} className="text-yellow-600 mt-0.5 shrink-0" />
              <div className="text-sm text-yellow-800">
                Taxa de presença geral abaixo de 80%. Verifique os alunos com baixa frequência.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
