import { Contact, Deal } from '../types/crmTypes';

export const generateFollowUpMessage = (contact: Contact, deal: Deal) => {
  const templates = {
    Lead: `Hi ${contact.name}, I saw you were interested in the ${deal.vehicle}. Would you like to schedule a viewing this week?`,

    "Test Drive": `Hi ${contact.name}, it was great meeting you for the test drive of the ${deal.vehicle}. What were your thoughts on the handling?`,

    Negotiation: `Hi ${contact.name}, I've spoken with my manager regarding the ${deal.vehicle}. We have some updated numbers for you.`,

    Financing: `Hi ${contact.name}, our finance team is reviewing the application for your ${deal.vehicle}. I'll update you shortly.`,

    "Closed Won": `Congratulations again on your new ${deal.vehicle}, ${contact.name}! Let me know if you have any questions about the features.`,

    "Closed Lost": `Hi ${contact.name}, sorry we couldn't make the ${deal.vehicle} work this time. I'll keep an eye out for other inventory for you.`
  };

  return templates[deal.stage] || `Hi ${contact.name}, following up on your interest in the ${deal.vehicle}.`;
};
