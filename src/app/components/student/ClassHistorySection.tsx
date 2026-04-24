import { useState, useEffect } from 'react';
import { Calendar, Clock, CheckCircle, XCircle, PlayCircle, Video, FileText, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { supabase } from '../../../lib/supabase';
import { useAuth } from '../../../lib/AuthContext';

interface ClassRecord {
  id: string;
  modality: string;
  scheduled_at: string;
  duration_min: number;
  teacher_name: string;
  present: boolean | null; // null = upcoming (not attended yet)
}

interface ClassStats {
  totalClasses: number;
  attendanceRate: number;
  completedHours: number;
}

const modalityColors: Record<string, string> = {
  'Natação': '#00D9FF',
  'Natação Baby': '#5DD9E8',
  'Jiu Jitsu': '#FF1B8D',
  'Criarte Dance': '#B4E800',
  'Funcional Lúdico Kids': '#FFB84D',
  'Terapia em Grupo': '#A020F0',
  'Clube Recreativo': '#4CAF50',
};
function getColor(modality: string) {
  return modalityColors[modality] ?? '#00D9FF';
}

export function ClassHistorySection() {
  const { appUser } = useAuth();
  const [history, setHistory] = useState<ClassRecord[]>([]);
  const [upcoming, setUpcoming] = useState<ClassRecord[]>([]);
  const [stats, setStats] = useState<ClassStats>({ totalClasses: 0, attendanceRate: 0, completedHours: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!appUser) return;

    async function fetchData() {
      try {
        const studentId = appUser!.id;
        const now = new Date().toISOString();

        // Histórico: aulas passadas com presença registrada
        const { data: pastAttendances } = await supabase
          .from('class_attendances')
          .select(`
            id, present,
            classes!class_attendances_class_id_fkey(
              id, modality, scheduled_at, duration_min,
              profiles!classes_teacher_id_fkey(name)
            )
          `)
          .eq('student_id', studentId)
          .order('created_at', { ascending: false });

        const historyList: ClassRecord[] = (pastAttendances ?? []).map((a: any) => ({
          id: a.classes?.id ?? a.id,
          modality: a.classes?.modality ?? '—',
          scheduled_at: a.classes?.scheduled_at ?? '',
          duration_min: a.classes?.duration_min ?? 60,
          teacher_name: a.classes?.profiles?.name ?? 'Professor',
          present: a.present,
        }));

        // Próximas aulas (abertas a todos os autenticados)
        const { data: upcomingClasses } = await supabase
          .from('classes')
          .select('id, modality, scheduled_at, duration_min, profiles!classes_teacher_id_fkey(name)')
          .gte('scheduled_at', now)
          .order('scheduled_at', { ascending: true })
          .limit(10);

        const upcomingList: ClassRecord[] = (upcomingClasses ?? []).map((c: any) => ({
          id: c.id,
          modality: c.modality,
          scheduled_at: c.scheduled_at,
          duration_min: c.duration_min,
          teacher_name: c.profiles?.name ?? 'Professor',
          present: null,
        }));

        const totalClasses = historyList.length;
        const presentCount = historyList.filter((c) => c.present).length;
        const attendanceRate = totalClasses > 0 ? Math.round((presentCount / totalClasses) * 100) : 0;
        const completedHours = Math.round(
          historyList.filter((c) => c.present).reduce((s, c) => s + c.duration_min, 0) / 60
        );

        setHistory(historyList);
        setUpcoming(upcomingList);
        setStats({ totalClasses, attendanceRate, completedHours });
      } catch (e) {
        console.error('Erro ao carregar histórico de aulas:', e);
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
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <Card className="border-none shadow-md">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold mb-1 text-[#00D9FF]">{stats.totalClasses}</div>
            <p className="text-sm text-gray-600">Aulas Registradas</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold mb-1 text-[#B4E800]">{stats.attendanceRate}%</div>
            <p className="text-sm text-gray-600">Presença</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold mb-1 text-[#FF1B8D]">{stats.completedHours}h</div>
            <p className="text-sm text-gray-600">Horas Cursadas</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Card className="border-none shadow-lg">
        <CardHeader>
          <CardTitle>Minhas Aulas</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="history" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="history">Histórico ({history.length})</TabsTrigger>
              <TabsTrigger value="upcoming">Próximas Aulas ({upcoming.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="history" className="space-y-4 mt-6">
              {history.length === 0 ? (
                <p className="text-center text-gray-500 py-8">Nenhuma aula registrada ainda.</p>
              ) : (
                history.map((classItem) => {
                  const color = getColor(classItem.modality);
                  return (
                    <Card key={classItem.id} className="border-l-4" style={{ borderColor: color }}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge className="text-white" style={{ backgroundColor: color }}>
                                {classItem.modality}
                              </Badge>
                              {classItem.present === true && (
                                <Badge className="bg-green-100 text-green-700">
                                  <CheckCircle size={14} className="mr-1" />
                                  Presente
                                </Badge>
                              )}
                              {classItem.present === false && (
                                <Badge className="bg-red-100 text-red-700">
                                  <XCircle size={14} className="mr-1" />
                                  Ausente
                                </Badge>
                              )}
                            </div>
                            <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-2">
                              <div className="flex items-center gap-1">
                                <Calendar size={14} />
                                {new Date(classItem.scheduled_at).toLocaleDateString('pt-BR')}
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock size={14} />
                                {new Date(classItem.scheduled_at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                                {' '}({classItem.duration_min} min)
                              </div>
                              <div className="flex items-center gap-1">
                                <span>👨‍🏫 {classItem.teacher_name}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2 pt-3 border-t">
                          <Button size="sm" variant="outline" className="flex items-center gap-1">
                            <Video size={14} />
                            Gravação
                          </Button>
                          <Button size="sm" variant="outline" className="flex items-center gap-1">
                            <FileText size={14} />
                            Material
                          </Button>
                          <Button size="sm" variant="outline" className="flex items-center gap-1">
                            <Download size={14} />
                            Download
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })
              )}
            </TabsContent>

            <TabsContent value="upcoming" className="space-y-4 mt-6">
              {upcoming.length === 0 ? (
                <p className="text-center text-gray-500 py-8">Nenhuma aula agendada.</p>
              ) : (
                upcoming.map((classItem) => {
                  const color = getColor(classItem.modality);
                  return (
                    <Card
                      key={classItem.id}
                      className="border-l-4 hover:shadow-md transition-shadow"
                      style={{ borderColor: color }}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge className="text-white" style={{ backgroundColor: color }}>
                                {classItem.modality}
                              </Badge>
                            </div>
                            <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-2">
                              <div className="flex items-center gap-1">
                                <Calendar size={14} />
                                {new Date(classItem.scheduled_at).toLocaleDateString('pt-BR')}
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock size={14} />
                                {new Date(classItem.scheduled_at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                                {' '}({classItem.duration_min} min)
                              </div>
                              <div className="flex items-center gap-1">
                                <span>👨‍🏫 {classItem.teacher_name}</span>
                              </div>
                            </div>
                          </div>
                          <Button size="sm" className="text-white" style={{ backgroundColor: color }}>
                            <PlayCircle size={16} className="mr-1" />
                            Entrar
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
