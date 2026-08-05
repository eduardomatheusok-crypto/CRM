import type { Client, TimelineEvent, ClientNote } from '../types';

const API_BASE_URL = 'http://localhost:8080/api';

const INITIAL_CLIENTS: Client[] = [];
const INITIAL_TIMELINE: TimelineEvent[] = [];
const INITIAL_NOTES: ClientNote[] = [];

export const storageService = {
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

  // Camada preparada para conectar à API Java Spring Boot quando o servidor estiver rodando
  api: {
    fetchDashboard: async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/dashboard`);
        if (res.ok) return await res.json();
      } catch {
        console.info('Backend off-line. Utilizando LocalStorage.');
      }
      return null;
    },
    fetchClientes: async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/clientes`);
        if (res.ok) return await res.json();
      } catch {
        console.info('Backend off-line. Utilizando LocalStorage.');
      }
      return null;
    }
  }
};
