export type Priority = 'low' | 'medium' | 'high';
export type Stage = 'contact' | 'negotiation' | 'development' | 'completed' | 'paid';
export type PaymentMethod = 'pix' | 'card' | 'cash' | 'transfer';

export interface Client {
  id: string;
  projectId?: string;
  name: string;
  company?: string;
  email: string;
  phone: string;
  project: string;
  value: number;
  startDate: string;
  dueDate: string;
  priority: Priority;
  stage: Stage;
  notes?: string; // initial comments/notes
  avatarColor?: string; // background color gradient key
  
  // Finance additions
  amountPaid: number;
  paymentDate?: string;
  paymentMethod?: PaymentMethod;
}

export interface TimelineEvent {
  id: string;
  clientId: string;
  date: string;
  title: string;
  description: string;
  type: 'create' | 'stage_change' | 'note' | 'finance' | 'edit';
}

export interface ClientNote {
  id: string;
  clientId: string;
  date: string;
  text: string;
}
