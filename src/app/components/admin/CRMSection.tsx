import { useState, useEffect } from 'react';
import { Users, Phone, Mail, Calendar, TrendingUp, DollarSign, UserCheck, UserPlus, Filter, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { supabase } from '../../../lib/supabase';

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  source: string | null;
  status: string;
  created_at: string;
  child_age: number | null;
  interest: string | null;
  priority: string;
  trial_date: string | null;
  notes: string | null;
}

interface CRMStats {
  totalLeads: number;
  newLeads: number;
  conversions: number;
  conversionRate: number;
}

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  new: { label: 'Novo', color: '#00D9FF', icon: UserPlus },
  contacted: { label: 'Contatado', color: '#B4E800', icon: Phone },
  trial_scheduled: { label: 'Aula Agendada', color: '#FFB84D', icon: Calendar },
  trial_completed: { label: 'Aula Realizada', color: '#A020F0', icon: UserCheck },
  negotiation: { label: 'Negociação', color: '#FF1B8D', icon: DollarSign },
  converted: { label: 'Convertido', color: '#4CAF50', icon: TrendingUp },
  lost: { label: 'Perdido', color: '#999', icon: Users },
};

export function CRMSection() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filtered, setFiltered] = useState<Lead[]>([]);
  const [search, setSearch] = useState('');
  const [stats, setStats] = useState<CRMStats>({ totalLeads: 0, newLeads: 0, conversions: 0, conversionRate: 0 });
  const [funnelStages, setFunnelStages] = useState<{ stage: string; count: number; percentage: number }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLeads() {
      try {
        const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();

        const [
          { data: allLeads },
          { count: totalLeads },
          { count: newLeads },
          { count: conversions },
        ] = await Promise.all([
          supabase.from('leads').select('*').order('created_at', { ascending: false }),
          supabase.from('leads').select('*', { count: 'exact', head: true }),
          supabase.from('leads').select('*', { count: 'exact', head: true }).gte('created_at', sevenDaysAgo),
          supabase.from('leads').select('*', { count: 'exact', head: true }).eq('status', 'converted'),
        ]);

        const total = totalLeads ?? 0;
        const conv = conversions ?? 0;
        const convRate = total > 0 ? parseFloat(((conv / total) * 100).toFixed(1)) : 0;

        setLeads(allLeads ?? []);
        setFiltered(allLeads ?? []);
        setStats({ totalLeads: total, newLeads: newLeads ?? 0, conversions: conv, conversionRate: convRate });

        // Funil de vendas baseado nos dados reais
        const stagesOrder = ['new', 'contacted', 'trial_scheduled', 'trial_completed', 'converted'];
        const stageLabels: Record<string, string> = {
          new: 'Novos Leads',
          contacted: 'Contatados',
          trial_scheduled: 'Aula Agendada',
          trial_completed: 'Aula Realizada',
          converted: 'Convertidos',
        };
        const allActive = (allLeads ?? []).filter((l) => l.status !== 'lost');
        const maxCount = allActive.length || 1;
        const funnel = stagesOrder.map((status) => {
          const count = (allLeads ?? []).filter((l) => stagesOrder.indexOf(l.status) >= stagesOrder.indexOf(status) && l.status !== 'lost').length;
          return { stage: stageLabels[status], count, percentage: Math.round((count / maxCount) * 100) };
        });
        setFunnelStages(funnel);
      } catch (e) {
        console.error('Erro ao carregar leads:', e);
      } finally {
        setLoading(false);
      }
    }
    fetchLeads();
  }, []);

  useEffect(() => {
    if (!search.trim()) {
      setFiltered(leads);
      return;
    }
    const q = search.toLowerCase();
    setFiltered(leads.filter((l) =>
      l.name.toLowerCase().includes(q) ||
      l.email.toLowerCase().includes(q) ||
      (l.phone ?? '').includes(q)
    ));
  }, [search, leads]);

  const filterByTab = (tab: string) => {
    if (tab === 'all') return filtered;
    if (tab === 'new') return filtered.filter((l) => l.status === 'new');
    if (tab === 'active') return filtered.filter((l) => ['contacted', 'trial_scheduled', 'trial_completed', 'negotiation'].includes(l.status));
    if (tab === 'converted') return filtered.filter((l) => l.status === 'converted');
    return filtered;
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <div key={i} className="h-28 bg-gray-200 rounded-xl" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border-none shadow-md bg-gradient-to-br from-[#00D9FF] to-[#00C0E8] text-white">
          <CardContent className="p-6 text-center">
            <Users size={32} className="mx-auto mb-3" />
            <div className="text-3xl font-bold mb-1">{stats.totalLeads}</div>
            <p className="text-sm text-white/80">Total de Leads</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md bg-gradient-to-br from-[#B4E800] to-[#9BC700] text-white">
          <CardContent className="p-6 text-center">
            <UserPlus size={32} className="mx-auto mb-3" />
            <div className="text-3xl font-bold mb-1">{stats.newLeads}</div>
            <p className="text-sm text-white/80">Novos Esta Semana</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md bg-gradient-to-br from-[#FFB84D] to-[#FF9D2E] text-white">
          <CardContent className="p-6 text-center">
            <UserCheck size={32} className="mx-auto mb-3" />
            <div className="text-3xl font-bold mb-1">{stats.conversions}</div>
            <p className="text-sm text-white/80">Convertidos</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md bg-gradient-to-br from-[#FF1B8D] to-[#E01578] text-white">
          <CardContent className="p-6 text-center">
            <TrendingUp size={32} className="mx-auto mb-3" />
            <div className="text-3xl font-bold mb-1">{stats.conversionRate}%</div>
            <p className="text-sm text-white/80">Taxa de Conversão</p>
          </CardContent>
        </Card>
      </div>

      {/* Funnel */}
      {funnelStages.length > 0 && (
        <Card className="border-none shadow-lg">
          <CardHeader>
            <CardTitle>Funil de Vendas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {funnelStages.map((stage, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">{stage.stage}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-600">{stage.percentage}%</span>
                      <span className="font-bold">{stage.count}</span>
                    </div>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#00D9FF] to-[#FF1B8D] transition-all"
                      style={{ width: `${stage.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Leads Management */}
      <Card className="border-none shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Gestão de Leads</CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Filter size={16} className="mr-1" />
                Filtros
              </Button>
              <Button className="bg-[#00D9FF] text-white hover:bg-[#00C0E8]" size="sm">
                <UserPlus size={16} className="mr-1" />
                Novo Lead
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Buscar por nome, email ou telefone..."
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">Todos ({filtered.length})</TabsTrigger>
              <TabsTrigger value="new">Novos</TabsTrigger>
              <TabsTrigger value="active">Ativos</TabsTrigger>
              <TabsTrigger value="converted">Convertidos</TabsTrigger>
            </TabsList>

            {['all', 'new', 'active', 'converted'].map((tab) => (
              <TabsContent key={tab} value={tab} className="space-y-3 mt-6">
                {filterByTab(tab).length === 0 ? (
                  <p className="text-center text-gray-500 py-8">Nenhum lead encontrado.</p>
                ) : (
                  filterByTab(tab).map((lead) => {
                    const status = statusConfig[lead.status] ?? statusConfig.new;
                    const StatusIcon = status.icon;
                    return (
                      <Card
                        key={lead.id}
                        className="hover:shadow-md transition-shadow border-l-4"
                        style={{ borderColor: status.color }}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h4 className="font-semibold text-lg">{lead.name}</h4>
                                <Badge className="text-white" style={{ backgroundColor: status.color }}>
                                  <StatusIcon size={14} className="mr-1" />
                                  {status.label}
                                </Badge>
                                {lead.priority === 'high' && (
                                  <Badge className="bg-red-100 text-red-700">Alta Prioridade</Badge>
                                )}
                              </div>

                              <div className="grid md:grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
                                <div className="flex items-center gap-2">
                                  <Mail size={14} />
                                  {lead.email}
                                </div>
                                {lead.phone && (
                                  <div className="flex items-center gap-2">
                                    <Phone size={14} />
                                    {lead.phone}
                                  </div>
                                )}
                                {lead.child_age && (
                                  <div className="flex items-center gap-2">
                                    <Users size={14} />
                                    Criança: {lead.child_age} anos
                                  </div>
                                )}
                                {lead.source && (
                                  <div className="flex items-center gap-2">
                                    <TrendingUp size={14} />
                                    Origem: {lead.source}
                                  </div>
                                )}
                              </div>

                              {lead.trial_date && (
                                <div className="flex items-center gap-2 text-sm bg-blue-50 p-2 rounded">
                                  <Calendar size={14} className="text-blue-600" />
                                  <span>
                                    Aula experimental:{' '}
                                    {new Date(lead.trial_date).toLocaleDateString('pt-BR')}
                                  </span>
                                </div>
                              )}
                            </div>

                            <div className="flex flex-col gap-2 ml-4">
                              <Button size="sm" style={{ backgroundColor: status.color, color: 'white' }}>
                                Ações
                              </Button>
                              <Button size="sm" variant="outline">
                                Histórico
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })
                )}
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
