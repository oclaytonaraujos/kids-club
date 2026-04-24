import { useState, useEffect } from 'react';
import { CreditCard, Download, CheckCircle, AlertCircle, Clock, DollarSign, TrendingUp, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { supabase } from '../../../lib/supabase';
import { useAuth } from '../../../lib/AuthContext';

interface CurrentPlan {
  name: string;
  price: number;
  status: string;
  nextPaymentDate: string | null;
}

interface Payment {
  id: string;
  amount: number;
  due_date: string;
  paid_at: string | null;
  status: string;
  method: string | null;
}

interface FinanceStats {
  totalPaid: number;
  averagePayment: number;
  onTimePayments: number;
}

export function FinanceSection() {
  const { appUser } = useAuth();
  const [currentPlan, setCurrentPlan] = useState<CurrentPlan | null>(null);
  const [paymentHistory, setPaymentHistory] = useState<Payment[]>([]);
  const [upcomingPayments, setUpcomingPayments] = useState<Payment[]>([]);
  const [financeStats, setFinanceStats] = useState<FinanceStats>({ totalPaid: 0, averagePayment: 0, onTimePayments: 0 });
  const [enrollmentId, setEnrollmentId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!appUser) return;

    async function fetchData() {
      try {
        const studentId = appUser!.id;

        // Matrícula ativa
        const { data: enrollment } = await supabase
          .from('enrollments')
          .select(`
            id, status, started_at,
            plans!enrollments_plan_id_fkey(name, price)
          `)
          .eq('student_id', studentId)
          .eq('status', 'active')
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        if (enrollment) {
          setEnrollmentId(enrollment.id);

          const plan = (enrollment as any).plans;
          const planName = plan?.name ?? '—';
          const planPrice = Number(plan?.price ?? 0);

          // Pagamentos desta matrícula
          const { data: payments } = await supabase
            .from('payments')
            .select('id, amount, due_date, paid_at, status, method')
            .eq('enrollment_id', enrollment.id)
            .order('due_date', { ascending: false });

          const allPayments = payments ?? [];
          const paid = allPayments.filter((p) => p.status === 'paid');
          const upcoming = allPayments.filter((p) => ['pending', 'scheduled'].includes(p.status));

          // Próximo pagamento pendente
          const nextPending = allPayments
            .filter((p) => p.status === 'pending')
            .sort((a, b) => new Date(a.due_date).getTime() - new Date(b.due_date).getTime())[0];

          setCurrentPlan({
            name: planName,
            price: planPrice,
            status: enrollment.status,
            nextPaymentDate: nextPending?.due_date ?? null,
          });

          const totalPaid = paid.reduce((s, p) => s + Number(p.amount), 0);
          const avgPayment = paid.length > 0 ? Math.round(totalPaid / paid.length) : planPrice;

          setPaymentHistory(paid);
          setUpcomingPayments(upcoming);
          setFinanceStats({ totalPaid, averagePayment: avgPayment, onTimePayments: paid.length });
        }
      } catch (e) {
        console.error('Erro ao carregar financeiro do aluno:', e);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [appUser]);

  const paymentMethods = [
    { name: 'PIX', icon: DollarSign, color: '#B4E800' },
    { name: 'Cartão de Crédito', icon: CreditCard, color: '#00D9FF' },
    { name: 'Boleto', icon: Download, color: '#FFB84D' },
  ];

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-40 bg-gray-200 rounded-xl" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <div key={i} className="h-24 bg-gray-200 rounded-xl" />)}
        </div>
      </div>
    );
  }

  if (!currentPlan) {
    return (
      <div className="bg-white rounded-xl p-8 shadow-sm text-center text-gray-500">
        <DollarSign size={48} className="mx-auto mb-4 text-gray-300" />
        <p className="text-lg font-medium mb-2">Nenhuma matrícula ativa encontrada.</p>
        <p className="text-sm">Entre em contato com a administração para regularizar sua situação.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Current Plan */}
      <Card className="border-none shadow-lg bg-gradient-to-br from-[#FFB84D] to-[#FF1B8D] text-white">
        <CardHeader>
          <CardTitle>Plano Atual</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-3xl font-bold mb-1">{currentPlan.name}</h3>
              <Badge className="bg-white/20 text-white capitalize">{currentPlan.status === 'active' ? 'Ativo' : currentPlan.status}</Badge>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold">R$ {currentPlan.price.toLocaleString('pt-BR')}</div>
              <p className="text-white/80">/mês</p>
            </div>
          </div>

          {currentPlan.nextPaymentDate && (
            <div className="bg-white/20 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar size={20} />
                  <span>Próximo pagamento</span>
                </div>
                <span className="font-semibold">
                  {new Date(currentPlan.nextPaymentDate).toLocaleDateString('pt-BR')}
                </span>
              </div>
            </div>
          )}

          <div className="flex gap-3">
            <Button className="flex-1 bg-white text-[#FF1B8D] hover:bg-gray-100">
              Alterar Plano
            </Button>
            <Button variant="outline" className="flex-1 border-white text-white hover:bg-white/20">
              Gerenciar Pagamento
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <Card className="border-none shadow-md">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-[#B4E800]/20 flex items-center justify-center mx-auto mb-3">
              <TrendingUp size={24} className="text-[#B4E800]" />
            </div>
            <div className="text-2xl font-bold mb-1">R$ {financeStats.totalPaid.toLocaleString('pt-BR')}</div>
            <p className="text-sm text-gray-600">Total Investido</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-[#00D9FF]/20 flex items-center justify-center mx-auto mb-3">
              <DollarSign size={24} className="text-[#00D9FF]" />
            </div>
            <div className="text-2xl font-bold mb-1">R$ {financeStats.averagePayment.toLocaleString('pt-BR')}</div>
            <p className="text-sm text-gray-600">Média Mensal</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-[#B4E800]/20 flex items-center justify-center mx-auto mb-3">
              <CheckCircle size={24} className="text-[#B4E800]" />
            </div>
            <div className="text-2xl font-bold mb-1">{financeStats.onTimePayments}</div>
            <p className="text-sm text-gray-600">Pagamentos Realizados</p>
          </CardContent>
        </Card>
      </div>

      {/* Payment History & Upcoming */}
      <Card className="border-none shadow-lg">
        <CardHeader>
          <CardTitle>Pagamentos</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="history" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="history">Histórico ({paymentHistory.length})</TabsTrigger>
              <TabsTrigger value="upcoming">Próximos ({upcomingPayments.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="history" className="space-y-4 mt-6">
              {paymentHistory.length === 0 ? (
                <p className="text-center text-gray-500 py-8">Nenhum pagamento realizado.</p>
              ) : (
                paymentHistory.map((payment) => (
                  <Card key={payment.id} className="border-l-4 border-green-500">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-green-100 text-green-700">
                              <CheckCircle size={14} className="mr-1" />
                              Pago
                            </Badge>
                            {payment.method && <Badge variant="outline">{payment.method}</Badge>}
                          </div>
                          <h4 className="font-semibold mb-1">
                            Mensalidade — {new Date(payment.due_date).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
                          </h4>
                          <p className="text-sm text-gray-600">
                            Pago em: {payment.paid_at ? new Date(payment.paid_at).toLocaleDateString('pt-BR') : '—'}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-green-600 mb-2">
                            R$ {Number(payment.amount).toLocaleString('pt-BR')}
                          </div>
                          <Button size="sm" variant="outline" className="flex items-center gap-1">
                            <Download size={14} />
                            Recibo
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>

            <TabsContent value="upcoming" className="space-y-4 mt-6">
              {upcomingPayments.length === 0 ? (
                <p className="text-center text-gray-500 py-8">Nenhum pagamento pendente.</p>
              ) : (
                upcomingPayments.map((payment) => (
                  <Card
                    key={payment.id}
                    className={`border-l-4 ${payment.status === 'pending' ? 'border-yellow-500' : 'border-blue-500'}`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge
                              className={
                                payment.status === 'pending'
                                  ? 'bg-yellow-100 text-yellow-700'
                                  : 'bg-blue-100 text-blue-700'
                              }
                            >
                              {payment.status === 'pending' ? (
                                <><AlertCircle size={14} className="mr-1" />Pendente</>
                              ) : (
                                <><Clock size={14} className="mr-1" />Agendado</>
                              )}
                            </Badge>
                          </div>
                          <h4 className="font-semibold mb-1">
                            Mensalidade — {new Date(payment.due_date).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
                          </h4>
                          <p className="text-sm text-gray-600">
                            Vencimento: {new Date(payment.due_date).toLocaleDateString('pt-BR')}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold mb-2">
                            R$ {Number(payment.amount).toLocaleString('pt-BR')}
                          </div>
                          {payment.status === 'pending' && (
                            <Button size="sm" className="bg-[#B4E800] text-white hover:bg-[#9BC700]">
                              Pagar Agora
                            </Button>
                          )}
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

      {/* Payment Methods */}
      <Card className="border-none shadow-lg">
        <CardHeader>
          <CardTitle>Formas de Pagamento Aceitas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            {paymentMethods.map((method) => {
              const Icon = method.icon;
              return (
                <Card key={method.name} className="border-2 hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div
                      className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center"
                      style={{ backgroundColor: method.color + '20' }}
                    >
                      <Icon size={32} style={{ color: method.color }} />
                    </div>
                    <h4 className="font-semibold">{method.name}</h4>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-start gap-3">
              <AlertCircle size={20} className="text-blue-600 shrink-0 mt-0.5" />
              <div className="text-sm text-blue-800">
                <p className="font-semibold mb-1">Pagamento Anual com Desconto</p>
                <p>Economize 15% pagando o plano anual à vista. Entre em contato para mais informações.</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
