import React from 'react';
import type { Client } from '../types';
import { Calendar, Building, DollarSign } from 'lucide-react';

interface ClientCardProps {
  client: Client;
  onClick: () => void;
  onDragStart: (e: React.DragEvent, id: string) => void;
}

export const ClientCard: React.FC<ClientCardProps> = ({ client, onClick, onDragStart }) => {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  const getPriorityColor = (priority: Client['priority']) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'medium':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'low':
      default:
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    }
  };

  const getPriorityLabel = (priority: Client['priority']) => {
    switch (priority) {
      case 'high':
        return '🔴 Alta';
      case 'medium':
        return '🟡 Média';
      case 'low':
      default:
        return '🟢 Baixa';
    }
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  };

  // Format date helper
  const formatDate = (dateStr: string) => {
    try {
      const parts = dateStr.split('-');
      if (parts.length === 3) return `${parts[2]}/${parts[1]}`;
      return dateStr;
    } catch {
      return dateStr;
    }
  };

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, client.id)}
      onClick={onClick}
      className="group bg-zinc-900 border border-zinc-800/80 hover:border-zinc-700/60 hover:bg-zinc-800/40 p-4 rounded-xl shadow-sm cursor-grab active:cursor-grabbing transition-all duration-200 flex flex-col gap-3 relative overflow-hidden"
    >
      {/* Decorative top gradient on hover */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Header Info */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className={`h-8 w-8 rounded-lg bg-gradient-to-tr ${client.avatarColor || 'from-indigo-500 to-violet-500'} flex items-center justify-center text-white text-xs font-bold shadow-inner`}>
            {getInitials(client.name)}
          </div>
          <div>
            <h4 className="text-sm font-semibold text-zinc-100 group-hover:text-white transition-colors duration-150 truncate max-w-[140px]">
              {client.name}
            </h4>
            {client.company && (
              <p className="text-[10px] text-zinc-400 flex items-center gap-1 truncate max-w-[140px]">
                <Building className="h-3 w-3 inline" />
                {client.company}
              </p>
            )}
          </div>
        </div>

        <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${getPriorityColor(client.priority)}`}>
          {getPriorityLabel(client.priority)}
        </span>
      </div>

      {/* Project Details */}
      <div className="space-y-1.5">
        <div className="text-xs font-medium text-zinc-200 line-clamp-1">{client.project}</div>
      </div>

      {/* Footer Metrics */}
      <div className="flex items-center justify-between pt-2 border-t border-zinc-800/50 mt-1">
        <div className="flex items-center gap-0.5 text-xs font-semibold text-emerald-400">
          <DollarSign className="h-3.5 w-3.5" />
          <span>{formatCurrency(client.value)}</span>
        </div>

        <div className="flex items-center gap-1 text-[10px] text-zinc-400">
          <Calendar className="h-3 w-3" />
          <span>Prazo: {formatDate(client.dueDate)}</span>
        </div>
      </div>
    </div>
  );
};
