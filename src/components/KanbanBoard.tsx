import React, { useState } from 'react';
import type { Client, Stage } from '../types';
import { ClientCard } from './ClientCard';
import { Plus } from 'lucide-react';

interface KanbanBoardProps {
  clients: Client[];
  onClientClick: (client: Client) => void;
  onUpdateClientStage: (clientId: string, newStage: Stage) => void;
  onAddClientAtStage: (stage: Stage) => void;
}

const STAGES: { key: Stage; label: string; color: string; iconBg: string }[] = [
  { key: 'contact', label: '🟦 Novo Contato', color: 'border-blue-500/20 bg-blue-500/5', iconBg: 'bg-blue-500' },
  { key: 'negotiation', label: '🟨 Negociação', color: 'border-yellow-500/20 bg-yellow-500/5', iconBg: 'bg-yellow-500' },
  { key: 'development', label: '🟧 Em Desenvolvimento', color: 'border-orange-500/20 bg-orange-500/5', iconBg: 'bg-orange-500' },
  { key: 'completed', label: '🟩 Finalizado', color: 'border-emerald-500/20 bg-emerald-500/5', iconBg: 'bg-emerald-500' },
  { key: 'paid', label: '💰 Pago', color: 'border-purple-500/20 bg-purple-500/5', iconBg: 'bg-purple-500' },
];

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  clients,
  onClientClick,
  onUpdateClientStage,
  onAddClientAtStage
}) => {
  const [activeDragStage, setActiveDragStage] = useState<Stage | null>(null);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDragOver = (e: React.DragEvent, stage: Stage) => {
    e.preventDefault();
    setActiveDragStage(stage);
  };

  const handleDragLeave = () => {
    setActiveDragStage(null);
  };

  const handleDrop = (e: React.DragEvent, targetStage: Stage) => {
    e.preventDefault();
    const clientId = e.dataTransfer.getData('text/plain');
    if (clientId) {
      onUpdateClientStage(clientId, targetStage);
    }
    setActiveDragStage(null);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 overflow-x-auto pb-4 pt-2">
      {STAGES.map((stageInfo) => {
        const stageClients = clients.filter(c => c.stage === stageInfo.key);
        const totalValue = stageClients.reduce((acc, c) => acc + c.value, 0);

        return (
          <div
            key={stageInfo.key}
            onDragOver={(e) => handleDragOver(e, stageInfo.key)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, stageInfo.key)}
            className={`flex flex-col min-h-[500px] max-h-[750px] w-full bg-zinc-900/30 border rounded-2xl p-4 transition-all duration-200 ${
              activeDragStage === stageInfo.key
                ? 'border-indigo-500/40 bg-zinc-900/50 shadow-lg shadow-indigo-500/5 ring-1 ring-indigo-500/10'
                : 'border-zinc-800/80 hover:border-zinc-800'
            }`}
          >
            {/* Stage Header */}
            <div className="flex items-center justify-between mb-3.5 pb-2 border-b border-zinc-800/50">
              <div className="flex items-center gap-2">
                <h3 className="text-xs font-bold text-zinc-200 tracking-wide">
                  {stageInfo.label}
                </h3>
                <span className="text-[10px] font-semibold bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-full">
                  {stageClients.length}
                </span>
              </div>
              <button
                onClick={() => onAddClientAtStage(stageInfo.key)}
                className="p-1 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-zinc-200 transition-colors"
                title="Adicionar cliente nesta etapa"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            {/* Stage Total Money Indicator */}
            {stageClients.length > 0 && (
              <div className="mb-3 px-2 py-1.5 rounded-lg bg-zinc-900/50 border border-zinc-800/50 text-[10px] text-zinc-400 font-medium flex items-center justify-between">
                <span>Volume financeiro:</span>
                <span className="text-emerald-400 font-bold">
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(totalValue)}
                </span>
              </div>
            )}

            {/* Client Cards Container */}
            <div className="flex-1 flex flex-col gap-3 overflow-y-auto pr-1">
              {stageClients.length > 0 ? (
                stageClients.map(client => (
                  <ClientCard
                    key={client.id}
                    client={client}
                    onClick={() => onClientClick(client)}
                    onDragStart={handleDragStart}
                  />
                ))
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center border border-dashed border-zinc-800/60 rounded-xl p-4 text-center text-zinc-600 select-none min-h-[120px]">
                  <p className="text-[11px] mb-1">Arraste um card aqui</p>
                  <p className="text-[9px]">ou use o botão + para adicionar</p>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
