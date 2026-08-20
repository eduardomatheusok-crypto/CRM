import React from 'react';
import { Users, CreditCard, Plus, LogOut } from 'lucide-react';

interface NavigationProps {
  activeTab: 'kanban' | 'finance' | 'dashboard';
  setActiveTab: (tab: 'kanban' | 'finance' | 'dashboard') => void;
  onAddClient: () => void;
  onLogout: () => void;
  dataMode: 'local' | 'api';
  setDataMode: (mode: 'local' | 'api') => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  setActiveTab,
  onAddClient,
  onLogout,
  dataMode,
  setDataMode
}) => {
  return (
    <header className="border-b border-zinc-800 bg-zinc-950/70 backdrop-blur-md sticky top-0 z-40 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
          <span className="font-extrabold text-white text-lg tracking-tight">F</span>
        </div>
        <div>
          <h1 className="text-lg font-bold text-zinc-50 tracking-tight m-0">FreeCRM</h1>
          <p className="text-xs text-zinc-400">Hub do Freelancer Independente</p>
        </div>
      </div>

      <div className="flex items-center gap-1 bg-zinc-900/60 border border-zinc-800/80 p-1 rounded-xl">
        <button
          onClick={() => setActiveTab('kanban')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
            activeTab === 'kanban'
              ? 'bg-zinc-800 text-zinc-100 shadow-sm'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
          }`}
        >
          <Users className="h-4 w-4" />
          <span>CRM & Kanban</span>
        </button>

        <button
          onClick={() => setActiveTab('finance')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
            activeTab === 'finance'
              ? 'bg-zinc-800 text-zinc-100 shadow-sm'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
          }`}
        >
          <CreditCard className="h-4 w-4" />
          <span>Financeiro</span>
        </button>
      </div>

      <div className="flex items-center gap-2 bg-zinc-900/60 border border-zinc-800/80 p-1.5 rounded-xl">
        <span className="text-[10px] uppercase tracking-wider text-zinc-500 px-2">Modo</span>
        <button
          onClick={() => setDataMode('local')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${dataMode === 'local' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
        >
          Local
        </button>
        <button
          onClick={() => setDataMode('api')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${dataMode === 'api' ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
        >
          API
        </button>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onAddClient}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 shadow-lg shadow-indigo-600/20 active:scale-[0.98]"
        >
          <Plus className="h-4 w-4" />
          <span>Novo Cliente</span>
        </button>

        <button
          onClick={onLogout}
          title="Sair"
          className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 border border-zinc-700 active:scale-[0.98]"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Sair</span>
        </button>
      </div>
    </header>
  );
};
