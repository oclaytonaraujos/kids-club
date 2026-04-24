import { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, Calendar, CreditCard, AlertCircle, CheckCircle, Clock, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { supabase } from '../../../lib/supabase';

interface FinancialStats {
  monthlyRevenue: number;
  prevMonthRevenue: number;
  receivables: number;
  overdue: number;
  activeStudents: number;
  averageTicket: number;
}

interface Transaction {
  id: string;
  amount: number;
  due_date: string;
  paid_at: string | null;
  status: string;
  method: string | null;
  student_name: string;
  plan_name: string;
  days_overdue?: number;
}

interface RevenueMonth {
  month: string;
  revenue: number;
  label: string;
}

export function FinancialSection() {
  const [stats, setStats] = useState<FinancialStats>({
    monthlyRevenue: 0,
    prevMonthRevenue: 0,
    receivables: 0,
    overdue: 0,
    activeStudents: 0,
    averageTicket: 0,
  });
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [overdueList, setOverdueList] = useState<Transaction[]>([]);
  const [revenueData, setRevenueData] = useState<RevenueMonth[]>([]);
  const [planDistribution, setPlanDistribution] = useState<{ plan: string; students: number; revenue: number; color: string }[]>([]);
  const [loading, setLoading] = useState(true);

  const planColors = ['#00D9FF', '#FFB84D', '#FF1B8D', '#B4E800'];

  useEffect(() => {
    async function fetchData() {
      try {
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
        const startOfPrevMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1).toISOString();
        const endOfPrevMonth = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59).toISOString();

        // Receita do mês e mês anterior
        const [{ data: paidNow }, { data: paidPrev }] = await Promise.all([
          supabase.from('payments').select('amount').eq('status', 'paid').gte('paid_at', startOfMonth),
          supabase.from('payments').select('amount').eq('status', 'paid').gte('paid_at', startOfPrevMonth).lte('paid_at', endOfPrevMonth),
        ]);
        const monthlyRevenue = (paidNow ?? []).reduce((s, p) => s + Number(p.amount), 0);
        const prevMonthRevenue = (paidPrev ?? []).reduce((s, p) => s + Number(p.amount), 0);

        // A receber (pending) e inadimplência (overdue)
        const [{ data: pendingData }, { data: overdueData }] = await Promise.all([
          supabase.from('payments').select('amount').eq('status', 'pending'),
          supabase.from('payments').select('amount').eq('status', 'overdue'),
        ]);
        const receivables = (pendingData ?? []).reduce((s, p) => s + Number(p.amount), 0);
        const overdueTotal = (overdueData ?? []).reduce((s, p) => s + Number(p.amount), 0);

        // Alunos ativos
        const { count: activeStudents } = await supabase
          .from('enrollments')
          .select('*', { count: 'exact', head: true })
          .eq('status', 'active');

        // Ticket médio: receita do mês / alunos ativos
        const avgTicket = (activeStudents ?? 0) > 0
          ? Math.round(monthlyRevenue / (activeStudents ?? 1))
          : 0;

        setStats({ monthlyRevenue, prevMonthRevenue, receivables, overdue: overdueTotal, activeStudents: activeStudents ?? 0, averageTicket: avgTicket });

        // Transações recentes
        const { data: txRaw } = await supabase
          .from('payments')
          .select(`
            id, amount, due_date, paid_at, status, method,
            enrollments!payments_enrollment_id_fkey(
              plans!enrollments_plan_id_fkey(name),
              profiles!enrollments_student_id_fkey(name)
            )
          `)
          .order('due_date', { ascending: false })
          .limit(20);

        const txList: Transaction[] = (txRaw ?? []).map((p: any) => {
          const daysOverdue = p.status === 'overdue' && p.due_date
            ? Math.floor((Date.now() - new Date(p.due_date).getTime()) / (1000 * 60 * 60 * 24))
            : undefined;
          return {
            id: p.id,
            amount: Number(p.amount),
            due_date: p.due_date,
            paid_at: p.paid_at,
            status: p.status,
            method: p.method,
            student_name: p.enrollments?.profiles?.name ?? 'Aluno',
            plan_name: p.enrollments?.plans?.name ?? '—',
            days_overdue: daysOverdue,
          };
        });

        setTransactions(txList.filter((t) => t.status !== 'overdue').slice(0, 10));
        setOverdueList(txList.filter((t) => t.status === 'overdue'));

        // Receita últimos 4 meses
        const history = await Promise.all(
          Array.from({ length: 4 }, async (_, i) => {
            const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const start = d.toISOString();
            const end = new Date(now.getFullYear(), now.getMonth() - i + 1, 0, 23, 59, 59).toISOString();
            const { data } = await supabase
              .from('payments')
              .select('amount')
              .eq('status', 'paid')
              .gte('paid_at', start)
              .lte('paid_at', end);
            return {
              month: d.toLocaleDateString('pt-BR', { month: 'short' }),
              label: d.toLocaleDateString('pt-BR', { month: 'short', year: '2-digit' }),
              revenue: (data ?? []).reduce((s, p) => s + Number(p.amount), 0),
            };
          })
        );
        setRevenueData(history);

        // Distribuição por plano
        const { data: plans } = await supabase.from('plans').select('id, name, price').eq('active', true);
        if (plans) {
          const dist = await Promise.all(
            plans.map(async (plan, idx) => {
              const { count } = await supabase
                .from('enrollments')
                .select('*', { count: 'exact', head: true })
                .eq('plan_id', plan.id)
                .eq('status', 'active');
              const students = count ?? 0;
              return {
                plan: plan.name,
                students,
                revenue: students * Number(plan.price),
                color: planColors[idx % planColors.length],
              };
            })
          );
          setPlanDistribution(dist);
        }
      } catch (e) {
        console.error('Erro ao carregar financeiro:', e);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const revenueGrowth =
    stats.prevMonthRevenue > 0
      ? (((stats.monthlyRevenue - stats.prevMonthRevenue) / stats.prevMonthRevenue) * 100).toFixed(1)
      : null;

  const maxRevenue = Math.max(...revenueData.map((d) => d.revenue), 1);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[...Array(6)].map((_, i) => <div key={i} className="h-28 bg-gray-200 rounded-xl" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card className="border-none shadow-md col-span-2">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Receita do Mês</span>
              <div className="w-10 h-10 rounded-full bg-[#B4E800]/20 flex items-center justify-center">
                <DollarSign size={20} className="text-[#B4E800]" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">
              R$ {stats.monthlyRevenue.toLocaleString('pt-BR')}
            </div>
            {revenueGrowth !== null && (
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp size={16} className={Number(revenueGrowth) >= 0 ? 'text-green-600' : 'text-red-600'} />
                <span className={Number(revenueGrowth) >= 0 ? 'text-green-600' : 'text-red-600'}>
                  {Number(revenueGrowth) >= 0 ? '+' : ''}{revenueGrowth}% vs mês anterior
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-[#00D9FF]/20 flex items-center justify-center mx-auto mb-3">
              <Calendar size={24} className="text-[#00D9FF]" />
            </div>
            <div className="text-2xl font-bold mb-1">R$ {stats.receivables.toLocaleString('pt-BR')}</div>
            <p className="text-sm text-gray-600">A Receber</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-[#FF1B8D]/20 flex items-center justify-center mx-auto mb-3">
              <AlertCircle size={24} className="text-[#FF1B8D]" />
            </div>
            <div className="text-2xl font-bold mb-1">R$ {stats.overdue.toLocaleString('pt-BR')}</div>
            <p className="text-sm text-gray-600">Inadimplência</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-[#FFB84D]/20 flex items-center justify-center mx-auto mb-3">
              <TrendingUp size={24} className="text-[#FFB84D]" />
            </div>
            <div className="text-2xl font-bold mb-1">{stats.activeStudents}</div>
            <p className="text-sm text-gray-600">Alunos Ativos</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-[#A020F0]/20 flex items-center justify-center mx-auto mb-3">
              <DollarSign size={24} className="text-[#A020F0]" />
            </div>
            <div className="text-2xl font-bold mb-1">R$ {stats.averageTicket.toLocaleString('pt-BR')}</div>
            <p className="text-sm text-gray-600">Ticket Médio</p>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Chart */}
      <Card className="border-none shadow-lg">
        <CardHeader>
          <CardTitle>Receita Mensal</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {revenueData.map((data, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold capitalize">{data.label}</span>
                  <span className="font-bold">R$ {data.revenue.toLocaleString('pt-BR')}</span>
                </div>
                <div className="relative h-8 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#B4E800] to-[#00D9FF]"
                    style={{ width: `${Math.max((data.revenue / maxRevenue) * 100, data.revenue > 0 ? 5 : 0)}%` }}
                  />
                  {data.revenue > 0 && (
                    <div className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-gray-700">
                      R$ {data.revenue.toLocaleString('pt-BR')}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Plan Distribution */}
      {planDistribution.length > 0 && (
        <Card className="border-none shadow-lg">
          <CardHeader>
            <CardTitle>Distribuição por Plano</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {planDistribution.map((plan) => (
                <Card key={plan.plan} className="border-l-4" style={{ borderColor: plan.color }}>
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-lg mb-3">{plan.plan}</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Alunos</span>
                        <span className="font-bold">{plan.students}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Receita</span>
                        <span className="font-bold">R$ {plan.revenue.toLocaleString('pt-BR')}</span>
                      </div>
                      <div className="h-2 rounded-full mt-3" style={{ backgroundColor: plan.color }} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Transactions & Overdue */}
      <Card className="border-none shadow-lg">
        <CardHeader>
          <CardTitle>Gestão Financeira</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="transactions" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="transactions">Transações</TabsTrigger>
              <TabsTrigger value="overdue">
                Inadimplentes
                {overdueList.length > 0 && (
                  <Badge className="ml-2 bg-red-600 text-white">{overdueList.length}</Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="reports">Relatórios</TabsTrigger>
            </TabsList>

            <TabsContent value="transactions" className="space-y-3 mt-6">
              {transactions.length === 0 ? (
                <p className="text-center text-gray-500 py-8">Nenhuma transação encontrada.</p>
              ) : (
                transactions.map((tx) => (
                  <Card
                    key={tx.id}
                    className={`border-l-4 ${
                      tx.status === 'paid' ? 'border-green-500' : tx.status === 'overdue' ? 'border-red-500' : 'border-yellow-500'
                    }`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-semibold">{tx.student_name}</h4>
                            <Badge
                              className={
                                tx.status === 'paid'
                                  ? 'bg-green-100 text-green-700'
                                  : tx.status === 'overdue'
                                  ? 'bg-red-100 text-red-700'
                                  : 'bg-yellow-100 text-yellow-700'
                              }
                            >
                              {tx.status === 'paid' && <><CheckCircle size={14} className="mr-1" />Pago</>}
                              {tx.status === 'pending' && <><Clock size={14} className="mr-1" />Pendente</>}
                              {tx.status === 'overdue' && <><AlertCircle size={14} className="mr-1" />Atrasado {tx.days_overdue}d</>}
                            </Badge>
                            {tx.method && <Badge variant="outline">{tx.method}</Badge>}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span>{tx.plan_name}</span>
                            <span>•</span>
                            <span>{new Date(tx.due_date).toLocaleDateString('pt-BR')}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold mb-2">R$ {Number(tx.amount).toLocaleString('pt-BR')}</div>
                          <Button size="sm" variant="outline">Detalhes</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>

            <TabsContent value="overdue" className="space-y-3 mt-6">
              {overdueList.length === 0 ? (
                <p className="text-center text-gray-500 py-8">Nenhuma inadimplência.</p>
              ) : (
                overdueList.map((item) => (
                  <Card key={item.id} className="border-l-4 border-red-500 bg-red-50">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-semibold">{item.student_name}</h4>
                            <Badge className="bg-red-600 text-white">
                              {item.days_overdue} dias de atraso
                            </Badge>
                          </div>
                          <div className="text-sm text-gray-600 mb-1">
                            Vencimento: {new Date(item.due_date).toLocaleDateString('pt-BR')}
                          </div>
                          <div className="text-sm text-gray-600">{item.plan_name}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-red-600 mb-2">
                            R$ {Number(item.amount).toLocaleString('pt-BR')}
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" className="bg-red-600 text-white hover:bg-red-700">Cobrar</Button>
                            <Button size="sm" variant="outline">Contato</Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>

            <TabsContent value="reports" className="mt-6">
              <div className="grid md:grid-cols-2 gap-4">
                {['Relatório Mensal', 'Demonstrativo Financeiro', 'Inadimplência', 'Previsão de Receita'].map((label) => (
                  <Button key={label} variant="outline" className="h-24 flex flex-col items-center justify-center gap-2">
                    <Download size={24} />
                    {label}
                  </Button>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
