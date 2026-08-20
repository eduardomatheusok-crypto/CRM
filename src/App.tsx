import { useState, useEffect, useMemo } from 'react';
import type { Client, Stage, Priority } from './types';
import { storageService } from './services/storageService';
import { Navigation } from './components/Navigation';
import { DashboardStats } from './components/DashboardStats';
import { KanbanBoard } from './components/KanbanBoard';
import { ClientModal } from './components/ClientModal';
import { ClientDrawer } from './components/ClientDrawer';
import { FinanceDashboard } from './components/FinanceDashboard';
import { LoginScreen } from './components/LoginScreen';
import { Search, Filter, RefreshCw, Sparkles } from 'lucide-react';


function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => Boolean(storageService.getAuthToken()));
  const [activeTab, setActiveTab] = useState<'kanban' | 'finance' | 'dashboard'>('kanban');
  const [dataMode, setDataMode] = useState<'local' | 'api'>('api');
  const [clients, setClients] = useState<Client[]>([]);
  const [dashboard, setDashboard] = useState<{
    totalClientes: number;
    totalProjetos: number;
    projetosAndamento: number;
    projetosFinalizados: number;
    valorPrevisto: number;
    valorRecebido: number;
    valorPendente: number;
    receitaMensal: number;
  } | null>(null);
  
  // Modals & Panels State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [initialModalStage, setInitialModalStage] = useState<Stage>('contact');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPriority, setFilterPriority] = useState<Priority | 'all'>('all');

  // Load clients on initial mount
  useEffect(() => {
    if (dataMode === 'api') {
      storageService.loadClients().then(setClients);
      storageService.api.fetchDashboard().then(setDashboard);
    } else {
      setClients(storageService.getClients());
      setDashboard(null);
    }
  }, [dataMode]);

  const handleSaveClients = (newClients: Client[]) => {
    setClients(newClients);
    storageService.saveClients(newClients);
  };

  // Drag and Drop Update Stage
  const handleUpdateClientStage = async (clientId: string, newStage: Stage) => {
    const updated = clients.map(c => {
      if (c.id === clientId) {
        // Log automatic transition in timeline history
        const stageLabels: Record<Stage, string> = {
          contact: 'Novo Contato',
          negotiation: 'Negociação',
          development: 'Em Desenvolvimento',
          completed: 'Finalizado',
          paid: 'Pago'
        };
        
        storageService.addTimelineEvent(
          clientId,
          'Mudança de Etapa',
          `Projeto movido no Kanban para: ${stageLabels[newStage]}`,
          'stage_change'
        );

        // Auto pay full value if stage transitions to "paid" and amountPaid is zero
        let updatedPaid = c.amountPaid;
        let pDate = c.paymentDate;
        let pMethod = c.paymentMethod;
        if (newStage === 'paid' && c.amountPaid === 0) {
          updatedPaid = c.value;
          pDate = new Date().toISOString().split('T')[0];
          pMethod = 'pix';
          storageService.addTimelineEvent(
            clientId,
            'Pagamento Automático',
            `Status Pago detectado. Faturamento integral de R$ ${c.value} liquidado automaticamente via Pix.`,
            'finance'
          );
        }

        return { 
          ...c, 
          stage: newStage,
          amountPaid: updatedPaid,
          paymentDate: pDate,
          paymentMethod: pMethod
        };
      }
      return c;
    });
    handleSaveClients(updated);
    const target = updated.find(c => c.id === clientId);
    if (target) {
      try {
        await storageService.api.patchProjetoStatus(target.projectId ?? target.id, newStage === 'contact' ? 'NOVO_CONTATO' : newStage === 'negotiation' ? 'NEGOCIACAO' : newStage === 'development' ? 'EM_DESENVOLVIMENTO' : newStage === 'completed' ? 'FINALIZADO' : 'PAGO');
        if (newStage === 'paid' && target.amountPaid === target.value) {
          await storageService.api.registerPaymentRemote(target.projectId ?? target.id, {
            valor: target.value,
            dataPagamento: target.paymentDate ?? new Date().toISOString().split('T')[0],
            formaPagamento: target.paymentMethod ?? 'pix'
          });
        }
      } catch {
        // Keep local state as fallback
      }
    }

    // Refresh active selected drawer context if open
    if (selectedClient && selectedClient.id === clientId) {
      const match = updated.find(c => c.id === clientId);
      if (match) setSelectedClient(match);
    }
  };

  // Add new client from Modal form
  const handleAddClient = async (clientData: Omit<Client, 'id' | 'avatarColor' | 'amountPaid'>) => {
    const gradientColors = [
      'from-violet-500 to-fuchsia-500',
      'from-cyan-500 to-blue-500',
      'from-emerald-400 to-teal-600',
      'from-amber-400 to-orange-600',
      'from-rose-400 to-pink-600',
      'from-purple-500 to-indigo-500'
    ];
    const randomGradient = gradientColors[Math.floor(Math.random() * gradientColors.length)];
    
    const newId = `client-${Date.now()}`;
    const newClient: Client = {
      ...clientData,
      id: newId,
      avatarColor: randomGradient,
      amountPaid: clientData.stage === 'paid' ? clientData.value : 0,
      paymentMethod: clientData.stage === 'paid' ? 'pix' : undefined,
      paymentDate: clientData.stage === 'paid' ? new Date().toISOString().split('T')[0] : undefined
    };
    try {
      const remoteClient = await storageService.api.saveClientRemote(newClient);
      const updated = [remoteClient, ...clients];
      handleSaveClients(updated);
    } catch {
      const updated = [newClient, ...clients];
      handleSaveClients(updated);
    }

    // Create Initial Timeline Logger
    storageService.addTimelineEvent(
      newId,
      'Cliente Criado',
      `O cliente ${clientData.name} foi inserido no FreeCRM com o projeto "${clientData.project}".`,
      'create'
    );

    if (clientData.notes) {
      storageService.addNote(newId, clientData.notes);
    }
  };

  // Update client details from Detail Drawer panel
  const handleUpdateClient = async (updatedClient: Client) => {
    const updated = clients.map(c => c.id === updatedClient.id ? updatedClient : c);
    handleSaveClients(updated);
    setSelectedClient(updatedClient);
    try {
      await storageService.api.patchWorkspaceRemote(updatedClient);
      if (updatedClient.amountPaid > 0 && updatedClient.paymentDate) {
        await storageService.api.registerPaymentRemote(updatedClient.projectId ?? updatedClient.id, {
          valor: updatedClient.amountPaid,
          dataPagamento: updatedClient.paymentDate,
          formaPagamento: updatedClient.paymentMethod ?? 'pix'
        });
      }
    } catch {
      // Local fallback already persisted
    }
  };

  // Delete client helper
  const handleDeleteClient = (clientId: string) => {
    const updated = clients.filter(c => c.id !== clientId);
    handleSaveClients(updated);
    setSelectedClient(null);
  };

  // Trigger Modal creation set to specific stage
  const handleAddClientAtStage = (stage: Stage) => {
    setInitialModalStage(stage);
    setIsModalOpen(true);
  };

  // Filter clients based on search terms and select filters
  const filteredClients = useMemo(() => {
    return clients.filter(c => {
      const matchesSearch = 
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        (c.company && c.company.toLowerCase().includes(searchQuery.toLowerCase())) ||
        c.project.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesPriority = filterPriority === 'all' || c.priority === filterPriority;

      return matchesSearch && matchesPriority;
    });
  }, [clients, searchQuery, filterPriority]);

  const handleLogout = () => {
    storageService.clearAuthToken();
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <LoginScreen onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans">
      
      {/* Dynamic Header & Switcher */}
      <Navigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onAddClient={() => handleAddClientAtStage('contact')}
        onLogout={handleLogout}
        dataMode={dataMode}
        setDataMode={setDataMode}
      />

      {/* Main Workspace Layout */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8 pb-16">
        
        {activeTab === 'kanban' ? (
          <>
            {/* Upper Dashboard Statistics overview */}
            <DashboardStats clients={clients} dashboard={dashboard} />

            {/* Sub-header Filter Toolbar */}
            <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4.5 w-4.5 text-indigo-400" />
                <span className="text-xs font-bold tracking-wide uppercase text-zinc-200">Pipeline de Vendas & Produção</span>
              </div>

              {/* Filtering Controls */}
              <div className="w-full md:w-auto flex flex-col sm:flex-row items-center gap-3">
                {/* Search Bar */}
                <div className="relative w-full sm:w-60">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Filtrar por nome, projeto..."
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-xs text-zinc-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                {/* Filter Priority Dropdown */}
                <div className="w-full sm:w-auto flex items-center gap-1.5 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-1.5">
                  <Filter className="h-3.5 w-3.5 text-zinc-500" />
                  <select
                    value={filterPriority}
                    onChange={e => setFilterPriority(e.target.value as Priority | 'all')}
                    className="bg-transparent border-none text-xs text-zinc-300 focus:outline-none cursor-pointer"
                  >
                    <option value="all">Todas Prioridades</option>
                    <option value="low">🟢 Baixa</option>
                    <option value="medium">🟡 Média</option>
                    <option value="high">🔴 Alta</option>
                  </select>
                </div>

                {/* Reset Filters Icon / Clear Storage */}
                <button
                  onClick={() => {
                    localStorage.removeItem('crm_clients');
                    localStorage.removeItem('crm_timeline');
                    localStorage.removeItem('crm_notes');
                    setClients([]);
                    setSearchQuery('');
                    setFilterPriority('all');
                  }}
                  className="p-2 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 rounded-xl transition-colors text-xs flex items-center gap-1 border border-zinc-800"
                  title="Zerar dados salvos"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span className="hidden sm:inline">Zerar Dados</span>
                </button>
              </div>
            </div>

            {/* Kanban Drag-and-drop board workspace */}
            <KanbanBoard
              clients={filteredClients}
              onClientClick={setSelectedClient}
              onUpdateClientStage={handleUpdateClientStage}
              onAddClientAtStage={handleAddClientAtStage}
            />
          </>
        ) : (
          /* Financial View & Detailed spreadsheet log */
            <FinanceDashboard clients={clients} dashboard={dashboard} />
        )}

      </main>

      {/* Floating Side Drawer details overlay */}
      <ClientDrawer
        client={selectedClient}
        onClose={() => setSelectedClient(null)}
        onUpdateClient={handleUpdateClient}
        onDeleteClient={handleDeleteClient}
        dataMode={dataMode}
      />

      {/* Pop-up Add Client modal overlay */}
      <ClientModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleAddClient}
        initialStage={initialModalStage}
      />
    </div>
  );
}

export default App;
