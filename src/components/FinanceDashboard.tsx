import React, { useState } from 'react';
import type { Client } from '../types';
import { CreditCard, TrendingUp, Sparkles, Clock, Search, Award } from 'lucide-react';

interface FinanceDashboardProps {
  clients: Client[];
  dashboard?: {
    valorPrevisto: number;
    valorRecebido: number;
    valorPendente: number;
  } | null;
}

export const FinanceDashboard: React.FC<FinanceDashboardProps> = ({ clients, dashboard }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Totals calculations
  const totalForecasted = dashboard?.valorPrevisto ?? clients.reduce((acc, c) => acc + c.value, 0);
  const totalReceived = dashboard?.valorRecebido ?? clients.reduce((acc, c) => acc + c.amountPaid, 0);
  const totalPending = dashboard?.valorPendente ?? (totalForecasted - totalReceived);

  // Additional Productivity Metrics
  const activeClients = clients.filter(c => c.stage !== 'completed' && c.stage !== 'paid');
  const finishedThisMonth = clients.filter(c => c.stage === 'completed' || c.stage === 'paid').length;
  
  const largestProject = clients.reduce((max, c) => c.value > max.value ? c : max, clients[0] || { value: 0, name: 'Nenhum' });

  // Filtered clients list for the detailed payment table
  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (c.company && c.company.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  };

  const getMethodBadgeColor = (method: string) => {
    switch (method) {
      case 'pix': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'card': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'cash': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'transfer': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default: return 'bg-zinc-800 text-zinc-400 border-zinc-700/60';
    }
  };

  const getMethodLabel = (method: string) => {
    switch (method) {
      case 'pix': return 'Pix';
      case 'card': return 'Cartão';
      case 'cash': return 'Dinheiro';
      case 'transfer': return 'Transferência';
      default: return 'Não informado';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Visual Header Banner */}
      <div className="bg-gradient-to-tr from-indigo-950/40 via-purple-950/20 to-zinc-950 border border-indigo-500/10 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl" />
        <div className="relative z-10 space-y-2">
          <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
            <Sparkles className="h-3 w-3" />
            <span>Faturamento & Produtividade</span>
          </span>
          <h2 className="text-xl font-extrabold text-white tracking-tight m-0">Painel Financeiro & Métricas</h2>
          <p className="text-xs text-zinc-400 max-w-md">Consolide seus faturamentos, verifique recebimentos previstos, gerencie fluxos de caixa e acompanhe sua produtividade como freelancer.</p>
        </div>
      </div>

      {/* Grid: Financial & Performance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Card 1: Previsto */}
        <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-5 flex flex-col justify-between min-h-[120px]">
          <div className="flex items-center justify-between text-zinc-400 text-xs font-semibold">
            <span>Faturamento Previsto</span>
            <TrendingUp className="h-4 w-4 text-indigo-400" />
          </div>
          <div className="mt-4">
            <div className="text-3xl font-bold tracking-tight text-white">{formatCurrency(totalForecasted)}</div>
            <p className="text-[10px] text-zinc-400 mt-1">Soma de todos os contratos e negociações ativos</p>
          </div>
        </div>

        {/* Card 2: Recebido */}
        <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-5 flex flex-col justify-between min-h-[120px]">
          <div className="flex items-center justify-between text-zinc-400 text-xs font-semibold">
            <span>Faturamento Recebido</span>
            <CreditCard className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-4">
            <div className="text-3xl font-bold tracking-tight text-emerald-400">{formatCurrency(totalReceived)}</div>
            <p className="text-[10px] text-emerald-500 font-semibold mt-1">Soma total já recebida e depositada</p>
          </div>
        </div>

        {/* Card 3: Pendente */}
        <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-5 flex flex-col justify-between min-h-[120px]">
          <div className="flex items-center justify-between text-zinc-400 text-xs font-semibold">
            <span>Valor Pendente</span>
            <Clock className="h-4 w-4 text-rose-400" />
          </div>
          <div className="mt-4">
            <div className="text-3xl font-bold tracking-tight text-rose-400">{formatCurrency(totalPending)}</div>
            <p className="text-[10px] text-zinc-400 mt-1">Faturamento remanescente em desenvolvimento ou cobrança</p>
          </div>
        </div>
      </div>

      {/* Productivity Metrics Panel */}
      <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6">
        <h3 className="text-sm font-bold text-zinc-200 mb-5 flex items-center gap-2">
          <Award className="h-4.5 w-4.5 text-indigo-400" />
          <span>Indicadores de Produtividade</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-zinc-950/60 border border-zinc-800/60 p-4 rounded-xl space-y-1">
            <span className="text-[10px] text-zinc-400 font-semibold uppercase">Clientes Ativos</span>
            <div className="text-xl font-extrabold text-white">{activeClients.length}</div>
            <p className="text-[9px] text-zinc-500">Acompanhados no pipeline</p>
          </div>

          <div className="bg-zinc-950/60 border border-zinc-800/60 p-4 rounded-xl space-y-1">
            <span className="text-[10px] text-zinc-400 font-semibold uppercase">Maior Projeto</span>
            <div className="text-xl font-extrabold text-white truncate" title={largestProject.name}>
              {largestProject.name || 'Nenhum'}
            </div>
            <p className="text-[9px] text-emerald-400 font-semibold">
              {largestProject.value ? formatCurrency(largestProject.value) : 'R$ 0,00'}
            </p>
          </div>

          <div className="bg-zinc-950/60 border border-zinc-800/60 p-4 rounded-xl space-y-1">
            <span className="text-[10px] text-zinc-400 font-semibold uppercase">Projetos Concluídos</span>
            <div className="text-xl font-extrabold text-white">{finishedThisMonth}</div>
            <p className="text-[9px] text-zinc-500">Etapa Finalizado ou Pago</p>
          </div>

          <div className="bg-zinc-950/60 border border-zinc-800/60 p-4 rounded-xl space-y-1">
            <span className="text-[10px] text-zinc-400 font-semibold uppercase">Tempo Médio Previsto</span>
            <div className="text-xl font-extrabold text-white">~30 dias</div>
            <p className="text-[9px] text-zinc-500">Estimado por projeto</p>
          </div>
        </div>
      </div>

      {/* Detailed Payment History Log */}
      <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl overflow-hidden">
        
        {/* Log Header & Search */}
        <div className="p-5 border-b border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <h3 className="text-sm font-semibold text-zinc-200 m-0">Histórico Detalhado de Recebimentos</h3>
          
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Buscar por cliente/empresa..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-xs text-zinc-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Payment table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-900/80 text-[10px] font-bold text-zinc-400 uppercase tracking-wider border-b border-zinc-800/85">
                <th className="py-3 px-5">Cliente</th>
                <th className="py-3 px-5">Projeto</th>
                <th className="py-3 px-5">Valor Contratado</th>
                <th className="py-3 px-5">Valor Recebido</th>
                <th className="py-3 px-5">Pendência</th>
                <th className="py-3 px-5">Data Pagamento</th>
                <th className="py-3 px-5">Método</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50 text-xs">
              {filteredClients.length > 0 ? (
                filteredClients.map((client) => {
                  const pending = client.value - client.amountPaid;
                  return (
                    <tr key={client.id} className="hover:bg-zinc-900/30 transition-colors">
                      <td className="py-3.5 px-5 font-semibold text-zinc-200">
                        {client.name}
                        {client.company && (
                          <span className="block text-[10px] text-zinc-500 font-normal">{client.company}</span>
                        )}
                      </td>
                      <td className="py-3.5 px-5 text-zinc-400">{client.project}</td>
                      <td className="py-3.5 px-5 font-medium text-zinc-200">{formatCurrency(client.value)}</td>
                      <td className="py-3.5 px-5 font-semibold text-emerald-400">{formatCurrency(client.amountPaid)}</td>
                      <td className={`py-3.5 px-5 font-medium ${pending > 0 ? 'text-rose-400/85' : 'text-zinc-500'}`}>
                        {pending > 0 ? formatCurrency(pending) : 'Liquidado'}
                      </td>
                      <td className="py-3.5 px-5 text-zinc-400">
                        {client.paymentDate ? new Date(client.paymentDate).toLocaleDateString('pt-BR') : 'Aguardando'}
                      </td>
                      <td className="py-3.5 px-5">
                        {client.paymentMethod ? (
                          <span className={`text-[10px] px-2 py-0.5 rounded-full border ${getMethodBadgeColor(client.paymentMethod)}`}>
                            {getMethodLabel(client.paymentMethod)}
                          </span>
                        ) : (
                          <span className="text-[10px] text-zinc-500">Pendente</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-zinc-500">
                    Nenhum lançamento financeiro encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
};
