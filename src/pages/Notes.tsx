import React, { useState } from "react";
import { useStore } from "../store/useStore";
import { generateFollowUpMessage } from "../agents/followupAgent";
import { Sparkles, Send, Copy, Check } from "lucide-react";
import { motion } from "framer-motion";

const Notes = () => {
  const { deals, contacts } = useStore();
  const [selectedDealId, setSelectedDealId] = useState(deals[0]?.id || "");
  const [generatedMessage, setGeneratedMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    const deal = deals.find((d) => d.id === selectedDealId);
    const contact = contacts.find((c) => c.id === deal?.contactId);

    if (deal && contact) {
      const msg = generateFollowUpMessage(contact, deal);
      setGeneratedMessage(msg);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedMessage);
    setCopied(true);

    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      className="max-w-5xl mx-auto space-y-10"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <header>
        <h1 className="text-4xl font-bold flex items-center gap-3 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          AI Follow-up Agent
          <Sparkles className="text-primary" />
        </h1>

        <p className="text-textSecondary mt-2">
          Generate personalized customer messages based on deal stage and
          vehicle interest.
        </p>
      </header>

      {/* Main Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Deal Selector */}
        <div className="glass-panel p-6 space-y-6">

          <h3 className="font-bold text-lg">Select Deal</h3>

          <div className="space-y-4">
            {deals.map((deal) => {
              const contact = contacts.find(
                (c) => c.id === deal.contactId
              );

              return (
                <button
                  key={deal.id}
                  onClick={() => setSelectedDealId(deal.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
                    selectedDealId === deal.id
                      ? "bg-primary/10 border-primary shadow-md"
                      : "bg-white/5 border-border hover:border-white/20 hover:bg-white/10"
                  }`}
                >
                  <p className="font-bold text-sm">{deal.vehicle}</p>

                  <p className="text-xs text-textSecondary mt-1">
                    Lead: {contact?.name}
                  </p>

                  <div className="mt-2 inline-block px-2 py-0.5 rounded bg-white/10 text-[10px] font-bold uppercase">
                    {deal.stage}
                  </div>
                </button>
              );
            })}
          </div>

          <button
            onClick={handleGenerate}
            className="w-full btn-primary py-3 flex items-center justify-center gap-2"
          >
            <Sparkles size={18} />
            Generate Message
          </button>
        </div>

        {/* AI Output */}
        <div className="glass-panel p-6 flex flex-col">

          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg">Generated Message</h3>

            {generatedMessage && (
              <button
                onClick={copyToClipboard}
                className="text-textSecondary hover:text-white transition-colors"
              >
                {copied ? (
                  <Check size={18} className="text-emerald-400" />
                ) : (
                  <Copy size={18} />
                )}
              </button>
            )}
          </div>

          {/* Message Box */}
          <div className="flex-1 bg-black/20 rounded-xl p-6 border border-border min-h-[220px] flex items-center justify-center text-center">

            {generatedMessage ? (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-lg leading-relaxed italic text-white/90"
              >
                "{generatedMessage}"
              </motion.p>
            ) : (
              <div className="flex flex-col items-center text-textSecondary">
                <Send size={34} className="mb-4 opacity-20" />
                <p>
                  Select a deal and click generate to see the AI-crafted
                  message.
                </p>
              </div>
            )}
          </div>

          {/* AI Tip */}
          {generatedMessage && (
            <div className="mt-6 p-4 rounded-xl bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 text-xs">
              <strong>Pro Tip:</strong> This message is tailored for the{" "}
              <strong>
                {deals.find((d) => d.id === selectedDealId)?.stage}
              </strong>{" "}
              stage.
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Notes;