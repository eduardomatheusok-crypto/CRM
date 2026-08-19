import React from 'react';
import type { Client } from '../types';
import { Users, Play, CheckCircle2, DollarSign, Calendar, TrendingUp } from 'lucide-react';

interface DashboardStatsProps {
  clients: Client[];
  dashboard?: {
    totalClientes: number;
    totalProjetos: number;
    projetosAndamento: number;
    projetosFinalizados: number;
    valorPrevisto: number;
    valorRecebido: number;
    valorPendente: number;
    receitaMensal: number;
  } | null;
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({ clients, dashboard }) => {
  const totalClients = dashboard?.totalClientes ?? clients.length;
  const inProgress = dashboard?.projetosAndamento ?? clients.filter(c => c.stage === 'development' || c.stage === 'negotiation').length;
  
  // Financial calculations
  const totalForecasted = dashboard?.valorPrevisto ?? clients.reduce((acc, c) => acc + c.value, 0);
  const totalReceived = dashboard?.valorRecebido ?? clients.reduce((acc, c) => acc + c.amountPaid, 0);
  const totalPending = dashboard?.valorPendente ?? (totalForecasted - totalReceived);

  // Next due dates
  const activeClients = clients.filter(c => c.stage !== 'completed' && c.stage !== 'paid');
  const sortedByDue = [...activeClients].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
  const nextDeadline = sortedByDue.length > 0 ? sortedByDue[0] : null;

  // Productivity metrics
  const largestProject = clients.reduce((max, c) => c.value > max.value ? c : max, clients[0] || { value: 0, name: 'Nenhum' });

  // Simple stage analytics
  const stagesCount = dashboard ? {
    contact: 0,
    negotiation: dashboard.projetosAndamento,
    development: 0,
    completed: dashboard.projetosFinalizados,
    paid: 0,
  } : {
    contact: clients.filter(c => c.stage === 'contact').length,
    negotiation: clients.filter(c => c.stage === 'negotiation').length,
    development: clients.filter(c => c.stage === 'development').length,
    completed: clients.filter(c => c.stage === 'completed').length,
    paid: clients.filter(c => c.stage === 'paid').length,
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  };

  return (
    <div className="space-y-6">
      {/* Upper Grid - Core KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1 */}
        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-5 flex items-center justify-between hover:border-zinc-700/60 transition-all duration-300">
          <div className="space-y-1">
            <span className="text-xs font-medium text-zinc-400">Total de Clientes</span>
            <div className="text-2xl font-bold tracking-tight text-white">{totalClients}</div>
            <span className="text-[10px] text-indigo-400 font-medium flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              <span>Geral da plataforma</span>
            </span>
          </div>
          <div className="h-12 w-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
            <Users className="h-5 w-5" />
          </div>
        </div>

        {/* KPI 2 */}
        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-5 flex items-center justify-between hover:border-zinc-700/60 transition-all duration-300">
          <div className="space-y-1">
            <span className="text-xs font-medium text-zinc-400">Em Andamento</span>
            <div className="text-2xl font-bold tracking-tight text-white">{inProgress}</div>
            <span className="text-[10px] text-amber-400 font-medium flex items-center gap-1">
              <Play className="h-3 w-3" />
              <span>Desenvolvimento / Negociação</span>
            </span>
          </div>
          <div className="h-12 w-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <Play className="h-5 w-5" />
          </div>
        </div>

        {/* KPI 3 */}
        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-5 flex items-center justify-between hover:border-zinc-700/60 transition-all duration-300">
          <div className="space-y-1">
            <span className="text-xs font-medium text-zinc-400">Previsto Total</span>
            <div className="text-2xl font-bold tracking-tight text-white">{formatCurrency(totalForecasted)}</div>
            <span className="text-[10px] text-zinc-400">
              Pendente: <strong className="text-rose-400 font-medium">{formatCurrency(totalPending)}</strong>
            </span>
          </div>
          <div className="h-12 w-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <DollarSign className="h-5 w-5" />
          </div>
        </div>

        {/* KPI 4 */}
        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-5 flex items-center justify-between hover:border-zinc-700/60 transition-all duration-300">
          <div className="space-y-1">
            <span className="text-xs font-medium text-zinc-400">Total Recebido</span>
            <div className="text-2xl font-bold tracking-tight text-emerald-400">{formatCurrency(totalReceived)}</div>
            <span className="text-[10px] text-emerald-500 font-medium flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3" />
              <span>Em caixa</span>
            </span>
          </div>
          <div className="h-12 w-12 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-sm shadow-emerald-500/10">
            <CheckCircle2 className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Middle Layout - Visual Charts & Deadlines */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Visual Chart: Stages */}
        <div className="lg:col-span-2 bg-zinc-900/40 border border-zinc-800/60 rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-zinc-200 mb-4 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-indigo-400" />
            <span>Distribuição de Clientes por Etapa</span>
          </h3>

          <div className="flex flex-col sm:flex-row items-end justify-between gap-4 pt-4 min-h-[140px]">
            {Object.entries(stagesCount).map(([stage, count]) => {
              const label = {
                contact: 'Novo Contato',
                negotiation: 'Negociação',
                development: 'Desenvolvimento',
                completed: 'Finalizado',
                paid: 'Pago',
              }[stage as keyof typeof stagesCount];

              const colorClass = {
                contact: 'bg-blue-500/80',
                negotiation: 'bg-yellow-500/80',
                development: 'bg-orange-500/80',
                completed: 'bg-emerald-500/80',
                paid: 'bg-purple-500/80',
              }[stage as keyof typeof stagesCount];

              const maxCount = Math.max(...Object.values(stagesCount), 1);
              const heightPct = `${(count / maxCount) * 100}%`;

              return (
                <div key={stage} className="w-full flex sm:flex-col items-center sm:justify-end gap-3 sm:gap-2">
                  <div className="hidden sm:block text-xs font-semibold text-zinc-300">{count}</div>
                  <div className="w-full sm:w-16 h-4 sm:h-28 bg-zinc-800/40 rounded-lg overflow-hidden flex items-end relative">
                    <div
                      className={`h-full sm:w-full rounded-lg ${colorClass} transition-all duration-500`}
                      style={{ width: count > 0 ? (window.innerWidth < 640 ? `${(count / maxCount) * 100}%` : '100%') : '0%', height: window.innerWidth >= 640 ? heightPct : '100%' }}
                    />
                  </div>
                  <div className="text-[11px] font-medium text-zinc-400 whitespace-nowrap min-w-[90px] sm:min-w-0 sm:text-center text-left">
                    {label} <span className="sm:hidden text-zinc-200">({count})</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Deadlines & High Productivity Card */}
        <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-zinc-200 mb-4 flex items-center gap-2">
              <Calendar className="h-4 w-4 text-rose-400" />
              <span>Próximo Prazo</span>
            </h3>

            {nextDeadline ? (
              <div className="bg-zinc-900/80 border border-rose-500/20 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-rose-400 tracking-wide uppercase">Alta Prioridade</span>
                  <span className="text-[11px] text-zinc-400">{nextDeadline.dueDate}</span>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-100">{nextDeadline.name}</h4>
                  <p className="text-xs text-zinc-400">{nextDeadline.project}</p>
                </div>
              </div>
            ) : (
              <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-xl p-4 text-center text-xs text-zinc-500">
                Nenhum prazo ativo pendente.
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-zinc-800/60">
            <div className="flex items-center justify-between text-xs text-zinc-400 mb-1">
              <span>Maior Projeto Ativo:</span>
              <span className="font-semibold text-zinc-200">{largestProject.name || 'N/A'}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>Valor:</span>
              <span className="font-semibold text-emerald-400">{largestProject.value ? formatCurrency(largestProject.value) : 'R$ 0,00'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
