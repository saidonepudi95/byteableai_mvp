import React from "react";
import { useStore } from "../store/useStore";
import { DealStage } from "../types/crmTypes";
import { MoreHorizontal, Plus, User, Car } from "lucide-react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";

const STAGES: DealStage[] = [
  "Lead",
  "Test Drive",
  "Negotiation",
  "Financing",
  "Closed Won",
  "Closed Lost",
];

const Deals = () => {
  const { deals, contacts, updateDealStage } = useStore();

  const handleDragStart = (e: any, id: string) => {
    // event originates from framer-motion which uses mouse/touch/pointer types,
    // so we treat it as any and access dataTransfer safely
    (e as React.DragEvent).dataTransfer.setData("dealId", id);
  };

  const handleDrop = (e: React.DragEvent, stage: DealStage) => {
    const id = e.dataTransfer.getData("dealId");

    updateDealStage(id, stage);

    if (stage === "Closed Won") {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#9E7FFF", "#38bdf8", "#f472b6"],
      });
    }
  };

  return (
    <motion.div
      className="h-full flex flex-col space-y-8"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Sales Pipeline
          </h1>

          <p className="text-textSecondary mt-1">
            Drag and drop deals to update their status in the sales cycle.
          </p>
        </div>

        <button className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          New Deal
        </button>
      </header>

      {/* Pipeline */}
      <div className="flex-1 flex gap-6 overflow-x-auto pb-6 custom-scrollbar min-h-[600px]">

        {STAGES.map((stage) => (
          <div
            key={stage}
            className="flex-1 min-w-[280px] flex flex-col"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => handleDrop(e, stage)}
          >
            {/* Stage Header */}
            <div className="flex items-center justify-between mb-4 px-2">
              <div className="flex items-center gap-2">

                <h3 className="font-bold text-xs uppercase tracking-widest text-textSecondary">
                  {stage}
                </h3>

                <span className="bg-white/5 px-2 py-0.5 rounded text-[10px] text-textSecondary font-bold">
                  {deals.filter((d) => d.stage === stage).length}
                </span>
              </div>
            </div>

            {/* Column */}
            <div className="flex-1 space-y-4 p-3 rounded-2xl bg-white/[0.02] border border-dashed border-border/50">

              {deals
                .filter((d) => d.stage === stage)
                .map((deal) => {
                  const contact = contacts.find(
                    (c) => c.id === deal.contactId
                  );

                  return (
                    <motion.div
                      key={deal.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, deal.id)}
                      whileHover={{ scale: 1.03 }}
                      className="glass-panel p-4 cursor-grab active:cursor-grabbing hover:border-primary/50 transition-all group"
                    >
                      {/* Header */}
                      <div className="flex justify-between items-start mb-3">

                        <div className="flex items-center gap-2 text-primary">
                          <Car size={14} />

                          <span className="text-xs font-bold uppercase tracking-tighter">
                            Inventory
                          </span>
                        </div>

                        <button className="text-textSecondary opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreHorizontal size={16} />
                        </button>
                      </div>

                      {/* Vehicle */}
                      <h4 className="font-bold text-sm mb-1 truncate">
                        {deal.vehicle}
                      </h4>

                      {/* Details */}
                      <div className="space-y-3">

                        <div className="flex items-center gap-2 text-xs text-textSecondary">
                          <User size={12} />
                          {contact?.name || "Unknown Lead"}
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-border/50">

                          <div className="text-emerald-400 font-bold text-sm">
                            ${deal.value.toLocaleString()}
                          </div>

                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500/40 to-blue-500/40 flex items-center justify-center text-[11px] font-bold shadow-md">
                            {contact?.name.charAt(0)}
                          </div>

                        </div>
                      </div>
                    </motion.div>
                  );
                })}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Deals;