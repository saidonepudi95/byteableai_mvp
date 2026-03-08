import React from 'react';
import { useStore } from '../store/useStore';
import { MoreHorizontal, Plus, DollarSign, User } from 'lucide-react';
import confetti from 'canvas-confetti';

const COLUMNS = [
  { id: 'lead', title: 'New Leads', color: 'bg-blue-500' },
  { id: 'proposal', title: 'Proposal Sent', color: 'bg-primary' },
  { id: 'negotiation', title: 'Negotiation', color: 'bg-amber-500' },
  { id: 'closed', title: 'Closed Won', color: 'bg-emerald-500' },
];

const KanbanBoard = () => {
  // using any here because leads/moveLead aren't defined in CRMState yet
  const { leads, moveLead } = useStore() as any;

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('leadId', id);
  };

  const handleDrop = (e: React.DragEvent, status: any) => {
    const id = e.dataTransfer.getData('leadId');
    moveLead(id, status);
    
    if (status === 'closed') {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#9E7FFF', '#38bdf8', '#f472b6']
      });
    }
  };

  return (
    <div className="flex gap-6 h-full overflow-x-auto pb-4 custom-scrollbar">
      {COLUMNS.map((column) => (
        <div 
          key={column.id}
          className="flex-1 min-w-[300px] flex flex-col"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => handleDrop(e, column.id)}
        >
          <div className="flex items-center justify-between mb-4 px-2">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${column.color}`} />
              <h3 className="font-bold text-sm uppercase tracking-wider text-textSecondary">
                {column.title}
              </h3>
              <span className="bg-white/5 px-2 py-0.5 rounded text-xs text-textSecondary">
                {leads.filter((l: any) => l.status === column.id).length}
              </span>
            </div>
            <button className="text-textSecondary hover:text-white transition-colors">
              <Plus size={18} />
            </button>
          </div>

          <div className="flex-1 space-y-4 p-2 rounded-2xl bg-white/[0.02] border border-dashed border-border/50">
            {leads.filter((l: any) => l.status === column.id).map((lead: any) => (
              <div
                key={lead.id}
                draggable
                onDragStart={(e) => handleDragStart(e, lead.id)}
                className="glass-panel p-4 cursor-grab active:cursor-grabbing hover:border-primary/50 transition-all group"
              >
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-bold group-hover:text-primary transition-colors">{lead.company}</h4>
                  <button className="text-textSecondary opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreHorizontal size={16} />
                  </button>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-textSecondary">
                    <User size={14} />
                    {lead.contact}
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-border/50">
                    <div className="flex items-center gap-1 text-emerald-400 font-bold">
                      <DollarSign size={14} />
                      {lead.value.toLocaleString()}
                    </div>
                    <img src={lead.avatar} alt="" className="w-6 h-6 rounded-full border border-white/10" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default KanbanBoard;
