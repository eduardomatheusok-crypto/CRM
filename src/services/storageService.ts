import type { Client, TimelineEvent, ClientNote } from '../types';

const API_BASE_URL = 'http://localhost:8080/api';
const AUTH_TOKEN_KEY = 'crm_auth_token';

const INITIAL_TIMELINE: TimelineEvent[] = [];
const INITIAL_NOTES: ClientNote[] = [];

type ApiCliente = {
  id: string;
  nome: string;
  empresa?: string;
  email: string;
  telefone?: string;
};

type ApiProjeto = {
  id: string;
  nome: string;
  valor: number;
  dataInicio?: string;
  prazoEntrega?: string;
  prioridade: Client['priority'];
  status: Client['stage'];
  observacoes?: string;
  clienteId: string;
  clienteNome?: string;
  totalRecebido?: number;
};

type ApiNote = {
  id: string;
  texto: string;
  clienteId: string;
  createdAt: string;
};

type ApiTimelineEvent = {
  id: string;
  titulo: string;
  descricao: string;
  tipo: TimelineEvent['type'];
  clienteId: string;
  createdAt: string;
};

const mapWorkspaceClient = (cliente: ApiCliente, projeto?: ApiProjeto): Client => ({
  id: cliente.id,
  projectId: projeto?.id,
  name: cliente.nome,
  company: cliente.empresa ?? '',
  email: cliente.email,
  phone: cliente.telefone ?? '',
  project: projeto?.nome ?? '',
  value: Number(projeto?.valor ?? 0),
  startDate: projeto?.dataInicio ?? new Date().toISOString().split('T')[0],
  dueDate: projeto?.prazoEntrega ?? '',
  priority: projeto?.prioridade ?? 'medium',
  stage: projeto?.status ?? 'contact',
  notes: projeto?.observacoes ?? '',
  amountPaid: Number(projeto?.totalRecebido ?? 0),
  paymentDate: undefined,
  paymentMethod: undefined
});

const mapNote = (note: ApiNote): ClientNote => ({
  id: note.id,
  clientId: note.clienteId,
  date: note.createdAt,
  text: note.texto
});

const mapTimelineEvent = (event: ApiTimelineEvent): TimelineEvent => ({
  id: event.id,
  clientId: event.clienteId,
  date: event.createdAt,
  title: event.titulo,
  description: event.descricao,
  type: event.tipo
});

const getAuthToken = () => localStorage.getItem(AUTH_TOKEN_KEY);

const setAuthToken = (token: string) => {
  localStorage.setItem(AUTH_TOKEN_KEY, token);
};

const clearAuthToken = () => {
  localStorage.removeItem(AUTH_TOKEN_KEY);
};

const buildAuthHeaders = (headers?: HeadersInit): HeadersInit => {
  const mergedHeaders = new Headers(headers ?? {});
  const token = getAuthToken();

  if (token) {
    mergedHeaders.set('Authorization', `Bearer ${token}`);
  }

  return mergedHeaders;
};

const apiFetch = (input: RequestInfo | URL, init: RequestInit = {}) => {
  return fetch(input, {
    ...init,
    headers: buildAuthHeaders(init.headers)
  });
};

export const storageService = {
  getAuthToken,

  clearAuthToken,

  getClients: (): Client[] => {
    const data = localStorage.getItem('crm_clients');
    if (!data) {
      localStorage.setItem('crm_clients', JSON.stringify([]));
      return [];
    }
    return JSON.parse(data);
  },

  saveClients: (clients: Client[]) => {
    localStorage.setItem('crm_clients', JSON.stringify(clients));
  },

  getTimeline: (): TimelineEvent[] => {
    const data = localStorage.getItem('crm_timeline');
    if (!data) {
      localStorage.setItem('crm_timeline', JSON.stringify(INITIAL_TIMELINE));
      return INITIAL_TIMELINE;
    }
    return JSON.parse(data);
  },

  saveTimeline: (timeline: TimelineEvent[]) => {
    localStorage.setItem('crm_timeline', JSON.stringify(timeline));
  },

  getNotes: (): ClientNote[] => {
    const data = localStorage.getItem('crm_notes');
    if (!data) {
      localStorage.setItem('crm_notes', JSON.stringify(INITIAL_NOTES));
      return INITIAL_NOTES;
    }
    return JSON.parse(data);
  },

  saveNotes: (notes: ClientNote[]) => {
    localStorage.setItem('crm_notes', JSON.stringify(notes));
  },

  addTimelineEvent: (clientId: string, title: string, description: string, type: TimelineEvent['type']) => {
    const events = storageService.getTimeline();
    const newEvent: TimelineEvent = {
      id: `t-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      clientId,
      date: new Date().toISOString(),
      title,
      description,
      type
    };
    storageService.saveTimeline([newEvent, ...events]);
    return newEvent;
  },

  addNote: (clientId: string, text: string): ClientNote => {
    const notes = storageService.getNotes();
    const newNote: ClientNote = {
      id: `n-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      clientId,
      date: new Date().toISOString(),
      text
    };
    storageService.saveNotes([newNote, ...notes]);
    return newNote;
  },

  login: async (username: string, password: string) => {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    if (!res.ok) {
      throw new Error('Credenciais inválidas');
    }

    const data = await res.json();
    if (data?.token) {
      setAuthToken(data.token);
    }

    return data as { token: string; type: string; username: string };
  },

  register: async (name: string, email: string, password: string) => {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, username: email, password })
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      throw new Error(errorData?.message ?? 'Falha ao criar conta. Tente novamente.');
    }

    return res.json();
  },

  fetchNotesRemote: async (clientId: string): Promise<ClientNote[]> => {
    const res = await apiFetch(`${API_BASE_URL}/notas/cliente/${clientId}`);
    if (!res.ok) throw new Error('Falha ao buscar notas');
    const data = await res.json();
    return Array.isArray(data) ? data.map(mapNote) : [];
  },

  fetchTimelineRemote: async (clientId: string): Promise<TimelineEvent[]> => {
    const res = await apiFetch(`${API_BASE_URL}/timeline/cliente/${clientId}`);
    if (!res.ok) throw new Error('Falha ao buscar timeline');
    const data = await res.json();
    return Array.isArray(data) ? data.map(mapTimelineEvent) : [];
  },

  saveNoteRemote: async (clientId: string, text: string): Promise<ClientNote> => {
    const res = await apiFetch(`${API_BASE_URL}/notas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        texto: text,
        clienteId: clientId
      })
    });
    if (!res.ok) throw new Error('Falha ao salvar nota');
    return mapNote(await res.json());
  },

  saveTimelineRemote: async (_clientId: string, title: string, description: string, type: TimelineEvent['type']) => {
    const res = await apiFetch(`${API_BASE_URL}/timeline`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        titulo: title,
        descricao: description,
        tipo: type,
        clienteId: _clientId
      })
    });
    if (!res.ok) throw new Error('Falha ao salvar timeline');
    return mapTimelineEvent(await res.json());
  },

  loadClients: async (): Promise<Client[]> => {
    try {
      const [clientesRes, projetosRes] = await Promise.all([
        apiFetch(`${API_BASE_URL}/clientes`),
        apiFetch(`${API_BASE_URL}/projetos`)
      ]);
      if (clientesRes.ok && projetosRes.ok) {
        const clientes = await clientesRes.json();
        const projetos = await projetosRes.json();
        const clients = Array.isArray(clientes)
          ? clientes.map((cliente: ApiCliente) => {
              const projeto = Array.isArray(projetos) ? projetos.find((p: ApiProjeto) => p.clienteId === cliente.id) : undefined;
              return mapWorkspaceClient(cliente, projeto);
            })
          : [];
        storageService.saveClients(clients);
        return clients;
      }
    } catch {
      console.info('Backend off-line. Utilizando LocalStorage.');
    }
    return storageService.getClients();
  },

  api: {
    fetchDashboard: async () => {
      try {
        const res = await apiFetch(`${API_BASE_URL}/dashboard`);
        if (res.ok) return await res.json();
      } catch {
        console.info('Backend off-line. Utilizando LocalStorage.');
      }
      return null;
    },
    fetchClientes: async () => {
      try {
        const res = await apiFetch(`${API_BASE_URL}/clientes`);
        if (res.ok) {
          const data = await res.json();
          return Array.isArray(data) ? data.map((item: ApiCliente) => item) : data;
        }
      } catch {
        console.info('Backend off-line. Utilizando LocalStorage.');
      }
      return null;
    },
    saveClientRemote: async (client: Client) => {
      const clienteRes = await apiFetch(`${API_BASE_URL}/clientes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: client.name,
          empresa: client.company,
          email: client.email,
          telefone: client.phone
        })
      });
      if (!clienteRes.ok) throw new Error('Falha ao salvar cliente');
      const cliente = await clienteRes.json();

      const projetoRes = await apiFetch(`${API_BASE_URL}/projetos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: client.project,
          valor: client.value,
          dataInicio: client.startDate,
          prazoEntrega: client.dueDate,
          prioridade: client.priority,
          status: client.stage,
          observacoes: client.notes,
          clienteId: cliente.id
        })
      });
      if (!projetoRes.ok) throw new Error('Falha ao salvar projeto');

      return mapWorkspaceClient(cliente, await projetoRes.json());
    },
    patchCliente: async (id: string, data: Record<string, string | undefined>) => {
      const params = new URLSearchParams();
      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined) params.set(key, value);
      });
      const res = await apiFetch(`${API_BASE_URL}/clientes/${id}?${params.toString()}`, {
        method: 'PATCH'
      });
      if (!res.ok) throw new Error('Falha ao atualizar cliente');
      return res.json();
    },
    patchWorkspaceRemote: async (client: Client) => {
      await apiFetch(`${API_BASE_URL}/clientes/${client.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: client.name,
          empresa: client.company,
          email: client.email,
          telefone: client.phone
        })
      });
      const projectId = client.projectId ?? client.id;
      const res = await apiFetch(`${API_BASE_URL}/projetos/${projectId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: client.project,
          valor: client.value,
          dataInicio: client.startDate,
          prazoEntrega: client.dueDate,
          prioridade: client.priority,
          status: client.stage,
          observacoes: client.notes,
          clienteId: client.id
        })
      });
      if (!res.ok) throw new Error('Falha ao atualizar projeto');
      return res.json();
    },
    patchProjetoStatus: async (id: string, status: string) => {
      const res = await apiFetch(`${API_BASE_URL}/projetos/${id}/status?status=${encodeURIComponent(status)}`, {
        method: 'PATCH'
      });
      if (!res.ok) throw new Error('Falha ao atualizar status do projeto');
      return res.json();
    },
    registerPaymentRemote: async (projectId: string, payment: { valor: number; dataPagamento: string; formaPagamento: string }) => {
      const res = await apiFetch(`${API_BASE_URL}/pagamentos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          valor: payment.valor,
          dataPagamento: payment.dataPagamento,
          formaPagamento: payment.formaPagamento,
          projetoId: projectId
        })
      });
      if (!res.ok) throw new Error('Falha ao registrar pagamento');
      return res.json();
    }
  }
};
