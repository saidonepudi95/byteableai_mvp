import { Contact, Deal, Task } from '../types/crmTypes';

export const MOCK_CONTACTS: Contact[] = [
  { id: 'c1', name: 'Alex Rivera', email: 'alex.r@gmail.com', phone: '555-0101', interestedVehicle: '2024 Porsche 911 Carrera', createdAt: new Date().toISOString() },
  { id: 'c2', name: 'Jordan Smith', email: 'jsmith@techcorp.com', phone: '555-0102', interestedVehicle: '2024 Tesla Model S', company: 'TechCorp', createdAt: new Date().toISOString() },
  { id: 'c3', name: 'Maria Garcia', email: 'm.garcia@outlook.com', phone: '555-0103', interestedVehicle: '2023 BMW X5', createdAt: new Date().toISOString() },
];

export const MOCK_DEALS: Deal[] = [
  { id: 'd1', contactId: 'c1', vehicle: '2024 Porsche 911 Carrera', value: 120000, stage: 'Negotiation', lastActivity: new Date().toISOString() },
  { id: 'd2', contactId: 'c2', vehicle: '2024 Tesla Model S', value: 85000, stage: 'Lead', lastActivity: new Date().toISOString() },
  { id: 'd3', contactId: 'c3', vehicle: '2023 BMW X5', value: 65000, stage: 'Test Drive', lastActivity: new Date().toISOString() },
];

export const MOCK_TASKS: Task[] = [
  { id: 't1', dealId: 'd1', title: 'Send final contract', dueDate: '2025-03-25', completed: false, type: 'Paperwork' },
  { id: 't2', dealId: 'd3', title: 'Confirm test drive time', dueDate: '2025-03-24', completed: false, type: 'Call' },
];
