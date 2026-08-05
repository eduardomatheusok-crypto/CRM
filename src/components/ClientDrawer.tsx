import React, { useState, useEffect } from 'react';
import type { Client, Stage, Priority, PaymentMethod, TimelineEvent, ClientNote } from '../types';
import { storageService } from '../services/storageService';
import { X, CreditCard, MessageSquare, Clock, Plus, Trash } from 'lucide-react';

interface ClientDrawerProps {
  client: Client | null;
  onClose: () => void;
  onUpdateClient: (updated: Client) => void;
  onDeleteClient: (clientId: string) => void;
}

const STAGES: { key: Stage; label: string }[] = [
  { key: 'contact', label: '🟦 Novo Contato' },
  { key: 'negotiation', label: '🟨 Negociação' },
  { key: 'development', label: '🟧 Em Desenvolvimento' },
  { key: 'completed', label: '🟩 Finalizado' },
  { key: 'paid', label: '💰 Pago' }
];

const PRIORITIES: { key: Priority; label: string }[] = [
  { key: 'low', label: '🟢 Baixa' },
  { key: 'medium', label: '🟡 Média' },
  { key: 'high', label: '🔴 Alta' }
];

const PAYMENT_METHODS: { key: PaymentMethod; label: string }[] = [
  { key: 'pix', label: 'Pix' },
  { key: 'card', label: 'Cartão' },
  { key: 'cash', label: 'Dinheiro' },
  { key: 'transfer', label: 'Transferência' }
];

export const ClientDrawer: React.FC<ClientDrawerProps> = ({
  client,
  onClose,
  onUpdateClient,
  onDeleteClient
}) => {
  const [timeline, setTimeline] = useState<TimelineEvent[]>([]);
  const [notes, setNotes] = useState<ClientNote[]>([]);
  const [newNoteText, setNewNoteText] = useState('');
  
  // Financial form fields
  const [amountPaidInput, setAmountPaidInput] = useState('');
  const [paymentMethodSelect, setPaymentMethodSelect] = useState<PaymentMethod | ''>('');
  const [paymentDateInput, setPaymentDateInput] = useState('');

  // General details forms for inline edits
  const [editName, setEditName] = useState('');
  const [editCompany, setEditCompany] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editProject, setEditProject] = useState('');
  const [editValue, setEditValue] = useState('');
  const [editDueDate, setEditDueDate] = useState('');
  const [editPriority, setEditPriority] = useState<Priority>('medium');
  const [editStage, setEditStage] = useState<Stage>('contact');

  useEffect(() => {
    if (client) {
      // Load current workspace info
      setTimeline(storageService.getTimeline().filter(t => t.clientId === client.id));
      setNotes(storageService.getNotes().filter(n => n.clientId === client.id));

      // Setup inputs
      setAmountPaidInput(client.amountPaid.toString());
      setPaymentMethodSelect(client.paymentMethod || '');
      setPaymentDateInput(client.paymentDate || '');

      // Detail fields
      setEditName(client.name);
      setEditCompany(client.company || '');
      setEditEmail(client.email);
      setEditPhone(client.phone);
      setEditProject(client.project);
      setEditValue(client.value.toString());
      setEditDueDate(client.dueDate);
      setEditPriority(client.priority);
      setEditStage(client.stage);
    }
  }, [client]);

  if (!client) return null;

  const handleGeneralSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedClient: Client = {
      ...client,
      name: editName,
      company: editCompany,
      email: editEmail,
      phone: editPhone,
      project: editProject,
      value: Number(editValue) || 0,
      dueDate: editDueDate,
      priority: editPriority,
      stage: editStage
    };
    
    // Log stage transition if modified
    if (client.stage !== editStage) {
      const stageLabel = STAGES.find(s => s.key === editStage)?.label || editStage;
      storageService.addTimelineEvent(
        client.id,
        'Estágio Atualizado',
        `Etapa alterada manualmente no painel para: ${stageLabel}`,
        'stage_change'
      );
    } else {
      storageService.addTimelineEvent(
        client.id,
        'Detalhes Atualizados',
        'Os dados cadastrais do cliente foram editados.',
        'edit'
      );
    }
    
    onUpdateClient(updatedClient);
    refreshData();
  };

  const handleFinanceSave = (e: React.FormEvent) => {
    e.preventDefault();
    const paidVal = Number(amountPaidInput) || 0;
    const updatedClient: Client = {
      ...client,
      amountPaid: paidVal,
      paymentMethod: paymentMethodSelect ? paymentMethodSelect : undefined,
      paymentDate: paymentDateInput ? paymentDateInput : undefined
    };

    // Timeline event
    storageService.addTimelineEvent(
      client.id,
      'Finanças Atualizadas',
      `Registrado pagamento de ${new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(paidVal)}`,
      'finance'
    );

    onUpdateClient(updatedClient);
    refreshData();
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;

    const note = storageService.addNote(client.id, newNoteText);
    storageService.addTimelineEvent(
      client.id,
      'Nova Nota Adicionada',
      `Anotação inserida: "${newNoteText.substring(0, 40)}${newNoteText.length > 40 ? '...' : ''}"`,
      'note'
    );

    setNotes([note, ...notes]);
    setNewNoteText('');
    refreshData();
  };

  const refreshData = () => {
    setTimeline(storageService.getTimeline().filter(t => t.clientId === client.id));
    setNotes(storageService.getNotes().filter(n => n.clientId === client.id));
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  };

  const formatDate = (isoStr: string) => {
    try {
      const d = new Date(isoStr);
      return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch {
      return isoStr;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />

      {/* Drawer Container */}
      <div className="relative bg-zinc-950 border-l border-zinc-800 w-full max-w-2xl h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`h-10 w-10 rounded-xl bg-gradient-to-tr ${client.avatarColor || 'from-indigo-500 to-violet-500'} flex items-center justify-center text-white text-sm font-bold shadow-md`}>
              {client.name.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <h2 className="text-lg font-bold text-zinc-100 m-0">{client.name}</h2>
              <p className="text-xs text-zinc-400">{client.project}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (confirm('Tem certeza que deseja excluir este cliente?')) {
                  onDeleteClient(client.id);
                  onClose();
                }
              }}
              className="p-2 hover:bg-red-500/10 text-zinc-500 hover:text-red-400 rounded-xl transition-colors"
              title="Excluir Cliente"
            >
              <Trash className="h-4.5 w-4.5" />
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 rounded-xl transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Workspace */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          
          {/* Section 1: Client Card Details & Editable Form */}
          <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-5 space-y-4">
            <h3 className="text-xs font-bold text-zinc-200 uppercase tracking-wider mb-2">Dados Gerais do Cliente</h3>
            <form onSubmit={handleGeneralSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-zinc-400">Nome</label>
                <input
                  type="text"
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-zinc-400">Empresa</label>
                <input
                  type="text"
                  value={editCompany}
                  onChange={e => setEditCompany(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-zinc-400">E-mail</label>
                <input
                  type="email"
                  value={editEmail}
                  onChange={e => setEditEmail(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-zinc-400">Telefone</label>
                <input
                  type="text"
                  value={editPhone}
                  onChange={e => setEditPhone(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-zinc-400">Projeto</label>
                <input
                  type="text"
                  value={editProject}
                  onChange={e => setEditProject(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-zinc-400">Valor do Projeto (R$)</label>
                <input
                  type="text"
                  value={editValue}
                  onChange={e => setEditValue(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-zinc-400">Prazo Final</label>
                <input
                  type="date"
                  value={editDueDate}
                  onChange={e => setEditDueDate(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-zinc-400">Prioridade</label>
                <select
                  value={editPriority}
                  onChange={e => setEditPriority(e.target.value as Priority)}
                  className="w-full px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  {PRIORITIES.map(p => (
                    <option key={p.key} value={p.key}>{p.label}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-[10px] font-semibold text-zinc-400">Etapa Atual</label>
                <select
                  value={editStage}
                  onChange={e => setEditStage(e.target.value as Stage)}
                  className="w-full px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  {STAGES.map(s => (
                    <option key={s.key} value={s.key}>{s.label}</option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2 pt-2 flex justify-end">
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-4 py-1.5 rounded-lg font-semibold transition-colors"
                >
                  Atualizar Cadastro
                </button>
              </div>
            </form>
          </div>

          {/* Section 2: Financial Panel */}
          <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-5 space-y-4">
            <h3 className="text-xs font-bold text-zinc-200 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <CreditCard className="h-4 w-4 text-emerald-400" />
              <span>Acompanhamento Financeiro</span>
            </h3>

            <div className="grid grid-cols-3 gap-2 text-center mb-4">
              <div className="bg-zinc-900/50 p-2.5 rounded-xl border border-zinc-800">
                <div className="text-[10px] text-zinc-400">Previsto</div>
                <div className="text-sm font-bold text-zinc-200">{formatCurrency(client.value)}</div>
              </div>
              <div className="bg-zinc-900/50 p-2.5 rounded-xl border border-zinc-800">
                <div className="text-[10px] text-zinc-400">Recebido</div>
                <div className="text-sm font-bold text-emerald-400">{formatCurrency(client.amountPaid)}</div>
              </div>
              <div className="bg-zinc-900/50 p-2.5 rounded-xl border border-zinc-800">
                <div className="text-[10px] text-zinc-400">Pendente</div>
                <div className="text-sm font-bold text-rose-400">{formatCurrency(client.value - client.amountPaid)}</div>
              </div>
            </div>

            <form onSubmit={handleFinanceSave} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-zinc-400">Valor Já Pago (R$)</label>
                <input
                  type="number"
                  value={amountPaidInput}
                  onChange={e => setAmountPaidInput(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-zinc-400">Forma de Pagamento</label>
                <select
                  value={paymentMethodSelect}
                  onChange={e => setPaymentMethodSelect(e.target.value as PaymentMethod)}
                  className="w-full px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  <option value="">Nenhuma</option>
                  {PAYMENT_METHODS.map(m => (
                    <option key={m.key} value={m.key}>{m.label}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-zinc-400">Data do Pagamento</label>
                <input
                  type="date"
                  value={paymentDateInput}
                  onChange={e => setPaymentDateInput(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="sm:col-span-3 flex justify-end">
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-4 py-1.5 rounded-lg font-semibold transition-colors"
                >
                  Registrar Pagamento
                </button>
              </div>
            </form>
          </div>

          {/* Section 3: Notes & Comments */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-zinc-200 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <MessageSquare className="h-4 w-4 text-indigo-400" />
              <span>Anotações e Notas</span>
            </h3>

            {/* Note form input */}
            <form onSubmit={handleAddNote} className="flex gap-2">
              <input
                type="text"
                placeholder="Adicione um detalhe relevante sobre este cliente..."
                value={newNoteText}
                onChange={e => setNewNoteText(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="bg-zinc-800 hover:bg-zinc-700 border border-zinc-700/60 text-white p-2 rounded-xl transition-colors"
              >
                <Plus className="h-4 w-4" />
              </button>
            </form>

            <div className="space-y-2">
              {notes.length > 0 ? (
                notes.map(note => (
                  <div key={note.id} className="bg-zinc-900/30 border border-zinc-900 p-3 rounded-xl text-left space-y-1.5">
                    <p className="text-xs text-zinc-300 leading-relaxed">{note.text}</p>
                    <span className="text-[9px] text-zinc-500 block font-medium">
                      Criado em {formatDate(note.date)}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-zinc-500 text-center py-2">Nenhuma nota cadastrada ainda.</p>
              )}
            </div>
          </div>

          {/* Section 4: Timeline History */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-zinc-200 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-amber-400" />
              <span>Histórico & Timeline</span>
            </h3>

            <div className="relative border-l border-zinc-800 pl-4 space-y-6 text-left">
              {timeline.length > 0 ? (
                timeline.map((event) => (
                  <div key={event.id} className="relative">
                    {/* Circle Indicator on line */}
                    <div className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-zinc-800 ring-4 ring-zinc-950 border border-zinc-600" />
                    
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-zinc-200">{event.title}</span>
                        <span className="text-[9px] text-zinc-500">{formatDate(event.date)}</span>
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-1">{event.description}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-zinc-500 text-center py-2">Sem histórico disponível.</p>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
