import { create } from 'zustand';
import { Contact, Deal, Task, ActivityLog, DealStage } from '../types/crmTypes';
import { MOCK_CONTACTS, MOCK_DEALS, MOCK_TASKS } from '../data/mockData';
import { createEvent } from '../services/eventTracker';

interface CRMState {
  contacts: Contact[];
  deals: Deal[];
  tasks: Task[];
  activities: ActivityLog[];

  addContact: (contact: Omit<Contact, 'id' | 'createdAt'>) => void;
  addDeal: (deal: Omit<Deal, 'id' | 'lastActivity'>) => void;
  updateDealStage: (dealId: string, stage: DealStage) => void;
  addTask: (task: Omit<Task, 'id' | 'completed'>) => void;
  completeTask: (taskId: string) => void;
  addActivity: (activity: ActivityLog) => void;
}

export const useStore = create<CRMState>((set) => ({
  contacts: MOCK_CONTACTS,
  deals: MOCK_DEALS,
  tasks: MOCK_TASKS,

  activities: [
    createEvent('CONTACT_CREATED', 'System initialized with mock data')
  ],

  addContact: (contactData) =>
    set((state) => {
      const newContact = {
        ...contactData,
        id: `c${state.contacts.length + 1}`,
        createdAt: new Date().toISOString()
      };

      return {
        contacts: [newContact, ...state.contacts],
        activities: [
          createEvent('CONTACT_CREATED', `New contact: ${newContact.name}`),
          ...state.activities
        ]
      };
    }),

  /* NEW DEAL FUNCTION */
  addDeal: (dealData) =>
    set((state) => {
      const newDeal = {
        ...dealData,
        id: `d${state.deals.length + 1}`,
        lastActivity: new Date().toISOString()
      };

      return {
        deals: [newDeal, ...state.deals],
        activities: [
          createEvent(
            'STAGE_CHANGED',
            `New deal created for ${newDeal.vehicle} in Lead stage`
          ),
          ...state.activities
        ]
      };
    }),

  updateDealStage: (dealId, stage) =>
    set((state) => {
      const deal = state.deals.find((d) => d.id === dealId);
      if (!deal) return state;

      const updatedDeals = state.deals.map((d) =>
        d.id === dealId
          ? { ...d, stage, lastActivity: new Date().toISOString() }
          : d
      );

      return {
        deals: updatedDeals,
        activities: [
          createEvent(
            'STAGE_CHANGED',
            `Deal for ${deal.vehicle} moved to ${stage}`
          ),
          ...state.activities
        ]
      };
    }),

  addTask: (taskData) =>
    set((state) => {
      const newTask = {
        ...taskData,
        id: `t${state.tasks.length + 1}`,
        completed: false
      };

      return {
        tasks: [newTask, ...state.tasks],
        activities: [
          createEvent('TASK_ADDED', `Task created: ${newTask.title}`),
          ...state.activities
        ]
      };
    }),

  completeTask: (taskId) =>
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === taskId ? { ...t, completed: true } : t
      )
    })),

  addActivity: (activity) =>
    set((state) => ({
      activities: [activity, ...state.activities]
    }))
}));