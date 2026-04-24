import { useState, useEffect } from 'react';
import { Users, Calendar, CheckCircle, XCircle, Clock, Award, MessageSquare } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { supabase } from '../../../lib/supabase';
import { useAuth } from '../../../lib/AuthContext';

interface TeacherClass {
  id: string;
  modality: string;
  scheduled_at: string;
  duration_min: number;
  capacity: number;
  notes: string | null;
  studentCount: number;
}

interface StudentAttendance {
  student_id: string;
  student_name: string;
  present_count: number;
  total_count: number;
  last_seen: string | null;
}

interface ClassStats {
  totalStudents: number;
  averageAttendance: number;
  classesThisWeek: number;
  totalClasses: number;
}

interface TodaySchedule {
  id: string;
  modality: string;
  scheduled_at: string;
  duration_min: number;
  status: 'completed' | 'upcoming';
}

export function ClassManagementSection() {
  const { appUser } = useAuth();
  const [classes, setClasses] = useState<TeacherClass[]>([]);
  const [students, setStudents] = useState<StudentAttendance[]>([]);
  const [todaySchedule, setTodaySchedule] = useState<TodaySchedule[]>([]);
  const [classStats, setClassStats] = useState<ClassStats>({ totalStudents: 0, averageAttendance: 0, classesThisWeek: 0, totalClasses: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!appUser) return;

    async function fetchData() {
      try {
        const teacherId = appUser!.id;
        const now = new Date();
        const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
        const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59).toISOString();
        const startOfWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();

        // Aulas do professor
        const { data: allClasses } = await supabase
          .from('classes')
          .select('id, modality, scheduled_at, duration_min, capacity, notes')
          .eq('teacher_id', teacherId)
          .order('scheduled_at', { ascending: false });

        const classIds = (allClasses ?? []).map((c) => c.id);

        // Presenças para todas as aulas
        let attendances: any[] = [];
        if (classIds.length > 0) {
          const { data } = await supabase
            .from('class_attendances')
            .select('class_id, student_id, present')
            .in('class_id', classIds);
          attendances = data ?? [];
        }

        // Contagem de alunos por aula
        const studentsByClass: Record<string, number> = {};
        for (const a of attendances) {
          studentsByClass[a.class_id] = (studentsByClass[a.class_id] ?? 0) + 1;
        }

        const classesList: TeacherClass[] = (allClasses ?? []).map((c) => ({
          ...c,
          studentCount: studentsByClass[c.id] ?? 0,
        }));
        setClasses(classesList);

        // Alunos únicos e suas frequências
        const studentMap: Record<string, { present: number; total: number; last_seen: string | null }> = {};
        for (const a of attendances) {
          if (!studentMap[a.student_id]) {
            studentMap[a.student_id] = { present: 0, total: 0, last_seen: null };
          }
          studentMap[a.student_id].total++;
          if (a.present) studentMap[a.student_id].present++;
        }

        // Buscar nomes dos alunos (apenas os que o professor pode ver via RLS)
        const studentIds = Object.keys(studentMap);
        let profileMap: Record<string, string> = {};
        if (studentIds.length > 0) {
          const { data: profiles } = await supabase
            .from('profiles')
            .select('id, name')
            .in('id', studentIds);
          for (const p of profiles ?? []) {
            profileMap[p.id] = p.name;
          }
        }

        const studentList: StudentAttendance[] = Object.entries(studentMap).map(([id, data]) => ({
          student_id: id,
          student_name: profileMap[id] ?? `Aluno (${id.slice(0, 6)})`,
          present_count: data.present,
          total_count: data.total,
          last_seen: null,
        })).sort((a, b) => b.present_count - a.present_count);
        setStudents(studentList);

        // Aulas de hoje
        const today = classesList.filter(
          (c) => c.scheduled_at >= startOfToday && c.scheduled_at <= endOfToday
        );
        setTodaySchedule(today.map((c) => ({
          id: c.id,
          modality: c.modality,
          scheduled_at: c.scheduled_at,
          duration_min: c.duration_min,
          status: new Date(c.scheduled_at) < now ? 'completed' : 'upcoming',
        })));

        // Stats
        const thisWeekClasses = classesList.filter((c) => c.scheduled_at >= startOfWeek).length;
        const uniqueStudents = Object.keys(studentMap).length;
        const totalPresent = attendances.filter((a) => a.present).length;
        const avgAttendance = attendances.length > 0
          ? Math.round((totalPresent / attendances.length) * 100)
          : 0;

        setClassStats({
          totalStudents: uniqueStudents,
          averageAttendance: avgAttendance,
          classesThisWeek: thisWeekClasses,
          totalClasses: classesList.length,
        });
      } catch (e) {
        console.error('Erro ao carregar turmas do professor:', e);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [appUser]);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <div key={i} className="h-24 bg-gray-200 rounded-xl" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border-none shadow-md">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-[#00D9FF]/20 flex items-center justify-center mx-auto mb-3">
              <Users size={24} className="text-[#00D9FF]" />
            </div>
            <div className="text-3xl font-bold mb-1">{classStats.totalStudents}</div>
            <p className="text-sm text-gray-600">Alunos Únicos</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-[#B4E800]/20 flex items-center justify-center mx-auto mb-3">
              <CheckCircle size={24} className="text-[#B4E800]" />
            </div>
            <div className="text-3xl font-bold mb-1">{classStats.averageAttendance}%</div>
            <p className="text-sm text-gray-600">Presença Média</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-[#FFB84D]/20 flex items-center justify-center mx-auto mb-3">
              <Calendar size={24} className="text-[#FFB84D]" />
            </div>
            <div className="text-3xl font-bold mb-1">{classStats.classesThisWeek}</div>
            <p className="text-sm text-gray-600">Aulas Esta Semana</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-[#FF1B8D]/20 flex items-center justify-center mx-auto mb-3">
              <Award size={24} className="text-[#FF1B8D]" />
            </div>
            <div className="text-3xl font-bold mb-1">{classStats.totalClasses}</div>
            <p className="text-sm text-gray-600">Total de Aulas</p>
          </CardContent>
        </Card>
      </div>

      {/* Today's Schedule */}
      <Card className="border-none shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock size={24} className="text-[#FFB84D]" />
            Aulas de Hoje
          </CardTitle>
        </CardHeader>
        <CardContent>
          {todaySchedule.length === 0 ? (
            <p className="text-center text-gray-500 py-4">Nenhuma aula agendada para hoje.</p>
          ) : (
            <div className="space-y-3">
              {todaySchedule.map((schedule) => (
                <Card
                  key={schedule.id}
                  className={`border-l-4 ${schedule.status === 'completed' ? 'border-green-500 bg-green-50' : 'border-blue-500'}`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold">
                            {new Date(schedule.scheduled_at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                          </div>
                          <div className="text-sm text-gray-600">{schedule.duration_min} min</div>
                        </div>
                        <div>
                          <Badge className={`${schedule.status === 'completed' ? 'bg-green-600' : 'bg-blue-600'} text-white mb-2`}>
                            {schedule.status === 'completed' ? 'Concluída' : 'Próxima'}
                          </Badge>
                          <h4 className="font-semibold">{schedule.modality}</h4>
                        </div>
                      </div>
                      {schedule.status === 'upcoming' && (
                        <Button className="bg-[#00D9FF] text-white hover:bg-[#00C0E8]">
                          Iniciar Aula
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Classes and Students */}
      <Card className="border-none shadow-lg">
        <CardHeader>
          <CardTitle>Minhas Turmas</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="students" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="students">Alunos ({students.length})</TabsTrigger>
              <TabsTrigger value="classes">Aulas ({classes.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="students" className="space-y-4 mt-6">
              {students.length === 0 ? (
                <p className="text-center text-gray-500 py-8">Nenhum aluno registrado ainda.</p>
              ) : (
                students.map((student) => {
                  const attendanceRate = student.total_count > 0
                    ? Math.round((student.present_count / student.total_count) * 100)
                    : 0;
                  const isLow = attendanceRate < 75 && student.total_count > 0;
                  return (
                    <Card key={student.student_id} className={`hover:shadow-md transition-shadow ${isLow ? 'border-l-4 border-yellow-400' : ''}`}>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#5DD9E8] to-[#A8E063] flex items-center justify-center text-white font-bold text-lg">
                            {student.student_name.charAt(0).toUpperCase()}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-semibold text-lg">{student.student_name}</h4>
                              {isLow && <Badge className="bg-yellow-100 text-yellow-700">Baixa Frequência</Badge>}
                            </div>
                            <div className="flex gap-4 text-sm">
                              <div className="flex items-center gap-1">
                                <CheckCircle size={14} className="text-green-600" />
                                <span>Presença: {attendanceRate}%</span>
                              </div>
                              <div className="flex items-center gap-1">
                                {student.present_count > 0
                                  ? <CheckCircle size={14} className="text-green-600" />
                                  : <XCircle size={14} className="text-red-600" />}
                                <span>{student.present_count}/{student.total_count} aulas</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col gap-2">
                            <Button size="sm" variant="outline">
                              Ver Perfil
                            </Button>
                            <Button size="sm" variant="outline" className="flex items-center gap-1">
                              <MessageSquare size={14} />
                              Mensagem
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })
              )}
            </TabsContent>

            <TabsContent value="classes" className="space-y-4 mt-6">
              {classes.length === 0 ? (
                <p className="text-center text-gray-500 py-8">Nenhuma aula cadastrada.</p>
              ) : (
                classes.slice(0, 20).map((classItem) => (
                  <Card key={classItem.id} className="border-l-4 border-[#00D9FF] hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <Badge className="text-white mb-3 bg-[#00D9FF]">{classItem.modality}</Badge>
                          <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                            <div className="flex items-center gap-1">
                              <Calendar size={14} />
                              {new Date(classItem.scheduled_at).toLocaleDateString('pt-BR', {
                                day: '2-digit', month: 'short', year: 'numeric',
                              })}
                              {' '}
                              {new Date(classItem.scheduled_at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock size={14} />
                              {classItem.duration_min} min
                            </div>
                            <div className="flex items-center gap-1">
                              <Users size={14} />
                              {classItem.studentCount}/{classItem.capacity} alunos
                            </div>
                          </div>
                          {classItem.notes && (
                            <p className="text-sm text-gray-500 mt-1">{classItem.notes}</p>
                          )}
                          <div className="flex gap-2 mt-3">
                            <Button size="sm" className="bg-[#00D9FF] text-white hover:bg-[#00C0E8]">
                              Gerenciar
                            </Button>
                            <Button size="sm" variant="outline">
                              Lista de Presença
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
