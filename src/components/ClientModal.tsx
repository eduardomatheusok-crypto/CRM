import React, { useState } from 'react';
import type { Client, Stage, Priority } from '../types';
import { X, Save } from 'lucide-react';

interface ClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (clientData: Omit<Client, 'id' | 'avatarColor' | 'amountPaid'>) => void;
  initialStage?: Stage;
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

export const ClientModal: React.FC<ClientModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialStage = 'contact'
}) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    project: '',
    value: '',
    startDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    priority: 'medium' as Priority,
    stage: initialStage,
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Nome é obrigatório';
    if (!formData.email.trim()) newErrors.email = 'E-mail é obrigatório';
    if (!formData.project.trim()) newErrors.project = 'Nome do projeto é obrigatório';
    if (!formData.value.trim() || isNaN(Number(formData.value))) newErrors.value = 'Valor inválido';
    if (!formData.dueDate) newErrors.dueDate = 'Prazo de entrega é obrigatório';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onSave({
      name: formData.name,
      company: formData.company,
      email: formData.email,
      phone: formData.phone,
      project: formData.project,
      value: Number(formData.value),
      startDate: formData.startDate,
      dueDate: formData.dueDate,
      priority: formData.priority,
      stage: formData.stage,
      notes: formData.notes
    });

    // Reset Form
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      project: '',
      value: '',
      startDate: new Date().toISOString().split('T')[0],
      dueDate: '',
      priority: 'medium',
      stage: 'contact',
      notes: ''
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 md:p-8 animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800/80 mb-6">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight m-0">Cadastrar Novo Cliente</h2>
            <p className="text-xs text-zinc-400 mt-1">Preencha os campos para inserir o lead no pipeline do CRM</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Nome */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Nome Completo *</label>
              <input
                type="text"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className={`w-full px-3.5 py-2 rounded-xl bg-zinc-950 border text-sm text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors ${errors.name ? 'border-red-500/50' : 'border-zinc-800'}`}
                placeholder="Ex: Carlos Santos"
              />
              {errors.name && <p className="text-[10px] text-red-400">{errors.name}</p>}
            </div>

            {/* Empresa */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Empresa (Opcional)</label>
              <input
                type="text"
                value={formData.company}
                onChange={e => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                placeholder="Ex: Tech Solutions"
              />
            </div>

            {/* E-mail */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">E-mail corporativo *</label>
              <input
                type="email"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                className={`w-full px-3.5 py-2 rounded-xl bg-zinc-950 border text-sm text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors ${errors.email ? 'border-red-500/50' : 'border-zinc-800'}`}
                placeholder="carlos@empresa.com"
              />
              {errors.email && <p className="text-[10px] text-red-400">{errors.email}</p>}
            </div>

            {/* Telefone */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Telefone / WhatsApp</label>
              <input
                type="text"
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                placeholder="Ex: (11) 98765-4321"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Projeto */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Nome do Projeto *</label>
              <input
                type="text"
                value={formData.project}
                onChange={e => setFormData({ ...formData, project: e.target.value })}
                className={`w-full px-3.5 py-2 rounded-xl bg-zinc-950 border text-sm text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors ${errors.project ? 'border-red-500/50' : 'border-zinc-800'}`}
                placeholder="Ex: Redesign E-commerce"
              />
              {errors.project && <p className="text-[10px] text-red-400">{errors.project}</p>}
            </div>

            {/* Valor */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Valor do Projeto (R$) *</label>
              <input
                type="text"
                value={formData.value}
                onChange={e => setFormData({ ...formData, value: e.target.value })}
                className={`w-full px-3.5 py-2 rounded-xl bg-zinc-950 border text-sm text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors ${errors.value ? 'border-red-500/50' : 'border-zinc-800'}`}
                placeholder="Ex: 5000"
              />
              {errors.value && <p className="text-[10px] text-red-400">{errors.value}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Data Início */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Data de Início</label>
              <input
                type="date"
                value={formData.startDate}
                onChange={e => setFormData({ ...formData, startDate: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
              />
            </div>

            {/* Prazo */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Prazo de Entrega *</label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={e => setFormData({ ...formData, dueDate: e.target.value })}
                className={`w-full px-3.5 py-2 rounded-xl bg-zinc-950 border text-sm text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors ${errors.dueDate ? 'border-red-500/50' : 'border-zinc-800'}`}
              />
              {errors.dueDate && <p className="text-[10px] text-red-400">{errors.dueDate}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Etapa */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Etapa Inicial</label>
              <select
                value={formData.stage}
                onChange={e => setFormData({ ...formData, stage: e.target.value as Stage })}
                className="w-full px-3.5 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
              >
                {STAGES.map(s => (
                  <option key={s.key} value={s.key}>{s.label}</option>
                ))}
              </select>
            </div>

            {/* Prioridade */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Prioridade</label>
              <select
                value={formData.priority}
                onChange={e => setFormData({ ...formData, priority: e.target.value as Priority })}
                className="w-full px-3.5 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
              >
                {PRIORITIES.map(p => (
                  <option key={p.key} value={p.key}>{p.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Observações */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-300">Observações Iniciais</label>
            <textarea
              value={formData.notes}
              onChange={e => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
              className="w-full px-3.5 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors resize-none"
              placeholder="Detalhes ou requisitos preliminares do projeto..."
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-800/80">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 rounded-xl text-sm font-medium transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-xl text-sm font-semibold transition-colors"
            >
              <Save className="h-4 w-4" />
              <span>Salvar Cliente</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
