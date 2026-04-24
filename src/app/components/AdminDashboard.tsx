import { useState, useEffect } from 'react';
import { LogOut, Users, DollarSign, TrendingUp, UserPlus, GraduationCap, AlertCircle, Smile, Home } from 'lucide-react';
import { Button } from './ui/button';
import { CRMSection } from './admin/CRMSection';
import { FinancialSection } from './admin/FinancialSection';
import { supabase } from '../../lib/supabase';

interface AdminDashboardProps {
  user: {
    name: string;
    email: string;
    role: string;
  };
  onLogout: () => void;
}

type Page = 'home' | 'crm' | 'financial';

interface DashboardStats {
  totalStudents: number;
  newLeads: number;
  monthlyRevenue: number;
  pendingPayments: number;
  prevMonthRevenue: number;
}

export function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const menuItems = [
    { id: 'home' as Page, label: 'Dashboard', icon: Home },
    { id: 'crm' as Page, label: 'CRM & Leads', icon: UserPlus },
    { id: 'financial' as Page, label: 'Financeiro', icon: DollarSign },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E0F7FA] via-[#FFF3E0] to-[#F3E5F5]">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div>
                <h1 className="text-xl flex items-center gap-2">
                  Bem-vindo, {user.name.split(' ')[0]}!
                  <Smile className="text-[#FFB84D]" size={20} />
                </h1>
                <p className="text-sm text-gray-600">Painel Administrativo</p>
              </div>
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
        {currentPage === 'crm' && <CRMSection />}
        {currentPage === 'financial' && <FinancialSection />}
      </main>
    </div>
  );
}

function HomePage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalStudents: 0,
    newLeads: 0,
    monthlyRevenue: 0,
    pendingPayments: 0,
    prevMonthRevenue: 0,
  });
  const [revenueHistory, setRevenueHistory] = useState<{ month: string; value: number }[]>([]);
  const [newStudentsHistory, setNewStudentsHistory] = useState<{ month: string; value: number }[]>([]);
  const [alerts, setAlerts] = useState<{ type: string; message: string; count: number }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
        const startOfPrevMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1).toISOString();
        const endOfPrevMonth = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59).toISOString();
        const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();

        const [
          { count: totalStudents },
          { count: newLeads },
          { data: paidThisMonth },
          { data: paidPrevMonth },
          { count: pendingPayments },
          { count: overduePayments },
          { count: newEnrollments },
        ] = await Promise.all([
          supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'student'),
          supabase.from('leads').select('*', { count: 'exact', head: true }).gte('created_at', sevenDaysAgo),
          supabase.from('payments').select('amount').eq('status', 'paid').gte('paid_at', startOfMonth),
          supabase.from('payments').select('amount').eq('status', 'paid').gte('paid_at', startOfPrevMonth).lte('paid_at', endOfPrevMonth),
          supabase.from('payments').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
          supabase.from('payments').select('*', { count: 'exact', head: true }).eq('status', 'overdue'),
          supabase.from('enrollments').select('*', { count: 'exact', head: true }).gte('created_at', startOfMonth),
        ]);

        const monthlyRevenue = paidThisMonth?.reduce((s, p) => s + Number(p.amount), 0) ?? 0;
        const prevMonthRevenue = paidPrevMonth?.reduce((s, p) => s + Number(p.amount), 0) ?? 0;

        setStats({
          totalStudents: totalStudents ?? 0,
          newLeads: newLeads ?? 0,
          monthlyRevenue,
          pendingPayments: pendingPayments ?? 0,
          prevMonthRevenue,
        });

        // Revenue history: last 4 months
        const history = await Promise.all(
          Array.from({ length: 4 }, (_, i) => {
            const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const start = d.toISOString();
            const end = new Date(now.getFullYear(), now.getMonth() - i + 1, 0, 23, 59, 59).toISOString();
            return supabase
              .from('payments')
              .select('amount')
              .eq('status', 'paid')
              .gte('paid_at', start)
              .lte('paid_at', end)
              .then(({ data }) => ({
                month: d.toLocaleDateString('pt-BR', { month: 'short' }),
                value: Math.round((data?.reduce((s, p) => s + Number(p.amount), 0) ?? 0) / 1000),
              }));
          })
        );
        setRevenueHistory(history);

        // New students per month (last 4 months)
        const newStudents = await Promise.all(
          Array.from({ length: 4 }, (_, i) => {
            const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const start = d.toISOString();
            const end = new Date(now.getFullYear(), now.getMonth() - i + 1, 0, 23, 59, 59).toISOString();
            return supabase
              .from('enrollments')
              .select('*', { count: 'exact', head: true })
              .gte('created_at', start)
              .lte('created_at', end)
              .then(({ count }) => ({
                month: d.toLocaleDateString('pt-BR', { month: 'short' }),
                value: count ?? 0,
              }));
          })
        );
        setNewStudentsHistory(newStudents);

        // Alerts
        const alertList = [];
        if ((pendingPayments ?? 0) > 0)
          alertList.push({ type: 'warning', message: `${pendingPayments} pagamentos pendentes`, count: pendingPayments ?? 0 });
        if ((overduePayments ?? 0) > 0)
          alertList.push({ type: 'warning', message: `${overduePayments} pagamentos em atraso`, count: overduePayments ?? 0 });
        if ((newLeads ?? 0) > 0)
          alertList.push({ type: 'info', message: `${newLeads} novos leads aguardando contato`, count: newLeads ?? 0 });
        if ((newEnrollments ?? 0) > 0)
          alertList.push({ type: 'success', message: `${newEnrollments} matrículas confirmadas este mês`, count: newEnrollments ?? 0 });
        setAlerts(alertList);
      } catch (e) {
        console.error('Erro ao carregar stats do admin:', e);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  const revenueGrowth =
    stats.prevMonthRevenue > 0
      ? (((stats.monthlyRevenue - stats.prevMonthRevenue) / stats.prevMonthRevenue) * 100).toFixed(0)
      : null;

  const maxRevenue = Math.max(...revenueHistory.map((r) => r.value), 1);
  const maxStudents = Math.max(...newStudentsHistory.map((r) => r.value), 1);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-48" />
        <div className="grid md:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl p-6 shadow-sm h-32" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl">Dashboard Geral</h2>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <GraduationCap className="text-[#5DD9E8]" size={24} />
          </div>
          <div className="text-3xl mb-1">{stats.totalStudents}</div>
          <div className="text-sm text-gray-600">Total de Alunos</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <UserPlus className="text-[#A8E063]" size={24} />
          </div>
          <div className="text-3xl mb-1">{stats.newLeads}</div>
          <div className="text-sm text-gray-600">Novos Leads (7d)</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="text-[#FFB84D]" size={24} />
            {revenueGrowth !== null && (
              <span className={`text-sm ${Number(revenueGrowth) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {Number(revenueGrowth) >= 0 ? '+' : ''}{revenueGrowth}%
              </span>
            )}
          </div>
          <div className="text-3xl mb-1">
            R$ {stats.monthlyRevenue >= 1000
              ? `${(stats.monthlyRevenue / 1000).toFixed(0)}k`
              : stats.monthlyRevenue.toLocaleString('pt-BR')}
          </div>
          <div className="text-sm text-gray-600">Receita Mensal</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="text-[#FF3B7F]" size={24} />
          </div>
          <div className="text-3xl mb-1">{stats.pendingPayments}</div>
          <div className="text-sm text-gray-600">Pagamentos Pendentes</div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-xl mb-4">Receita Mensal (R$ mil)</h3>
          <div className="space-y-3">
            {revenueHistory.map((item, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-12 text-sm text-gray-600 capitalize">{item.month}</div>
                <div className="flex-1 bg-gray-200 rounded-full h-8">
                  <div
                    className="bg-gradient-to-r from-[#5DD9E8] to-[#A8E063] h-8 rounded-full flex items-center justify-end pr-3 text-white text-sm font-medium"
                    style={{ width: `${Math.max((item.value / maxRevenue) * 100, item.value > 0 ? 15 : 0)}%` }}
                  >
                    {item.value > 0 ? `R$ ${item.value}k` : ''}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* New Students */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-xl mb-4">Novas Matrículas (Últimos 4 meses)</h3>
          <div className="space-y-3">
            {newStudentsHistory.map((item, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-12 text-sm text-gray-600 capitalize">{item.month}</div>
                <div className="flex-1 bg-gray-200 rounded-full h-8">
                  <div
                    className="bg-gradient-to-r from-[#FF3B7F] to-[#B565D8] h-8 rounded-full flex items-center justify-end pr-3 text-white text-sm font-medium"
                    style={{ width: `${Math.max((item.value / maxStudents) * 100, item.value > 0 ? 15 : 0)}%` }}
                  >
                    {item.value > 0 ? item.value : ''}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alerts */}
      {alerts.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-xl mb-4">Alertas e Notificações</h3>
          <div className="space-y-3">
            {alerts.map((alert, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-4 rounded-lg ${
                  alert.type === 'warning'
                    ? 'bg-yellow-50 border-l-4 border-yellow-400'
                    : alert.type === 'info'
                    ? 'bg-blue-50 border-l-4 border-blue-400'
                    : 'bg-green-50 border-l-4 border-green-400'
                }`}
              >
                <div className="flex items-center gap-3">
                  <AlertCircle
                    size={20}
                    className={
                      alert.type === 'warning'
                        ? 'text-yellow-600'
                        : alert.type === 'info'
                        ? 'text-blue-600'
                        : 'text-green-600'
                    }
                  />
                  <span className="text-sm">{alert.message}</span>
                </div>
                <Button size="sm" variant="outline">
                  Ver Detalhes
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {alerts.length === 0 && !loading && (
        <div className="bg-white rounded-xl p-6 shadow-sm text-center text-gray-500 text-sm">
          Nenhum alerta no momento.
        </div>
      )}
    </div>
  );
}
