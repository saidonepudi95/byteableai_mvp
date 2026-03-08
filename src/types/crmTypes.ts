export type DealStage = 'Lead' | 'Test Drive' | 'Negotiation' | 'Financing' | 'Closed Won' | 'Closed Lost';

export interface Vehicle {
  make: string;
  model: string;
  year: number;
  price: number;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  interestedVehicle: string;
  company?: string;
  createdAt: string;
}

export interface Deal {
  id: string;
  contactId: string;
  vehicle: string;
  value: number;
  stage: DealStage;
  lastActivity: string;
}

export interface Task {
  id: string;
  dealId: string;
  title: string;
  dueDate: string;
  completed: boolean;
  type: 'Call' | 'Email' | 'Meeting' | 'Paperwork';
}

export interface ActivityLog {
  id: string;
  type: 'CONTACT_CREATED' | 'STAGE_CHANGED' | 'TASK_ADDED' | 'AI_FOLLOWUP';
  description: string;
  timestamp: string;
  metadata?: any;
}
