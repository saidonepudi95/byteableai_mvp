import { ActivityLog } from '../types/crmTypes';

export const createEvent = (
  type: ActivityLog['type'],
  description: string,
  metadata?: any
): ActivityLog => ({
  id: Math.random().toString(36).substr(2, 9),
  type,
  description,
  timestamp: new Date().toISOString(),
  metadata
});
