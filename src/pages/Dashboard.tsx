import React from "react";
import { useStore } from "../store/useStore";
import { Users, CheckCircle, TrendingUp, Clock, Car } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { motion } from "framer-motion";

const Dashboard = () => {
  const { contacts, deals, tasks, activities } = useStore();

  const stats = [
    {
      label: "New Leads",
      value: contacts.length,
      icon: Users,
      color: "text-blue-400",
    },
    {
      label: "Deals Won",
      value: deals.filter((d) => d.stage === "Closed Won").length,
      icon: CheckCircle,
      color: "text-emerald-400",
    },
    {
      label: "Tasks Due",
      value: tasks.filter((t) => !t.completed).length,
      icon: Clock,
      color: "text-amber-400",
    },
    {
      label: "Pipeline Value",
      value: `$${(deals.reduce((acc, d) => acc + d.value, 0) / 1000).toFixed(0)}k`,
      icon: TrendingUp,
      color: "text-primary",
    },
  ];

  return (
    <motion.div
      className="space-y-10"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <header>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          Dealership Overview
        </h1>

        <p className="text-textSecondary mt-2">
          Welcome back. Here's what's happening with your inventory and leads.
        </p>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="glass-panel p-6 flex flex-col gap-3 hover:scale-[1.02] transition-all duration-200"
          >
            <div className={`p-2 w-fit rounded-lg bg-white/5 ${stat.color}`}>
              <stat.icon size={24} />
            </div>

            <p className="text-sm text-textSecondary">{stat.label}</p>

            <h3 className="text-3xl font-bold">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Activity + Inventory */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Activity */}
        <div className="lg:col-span-2 glass-panel p-6">
          <h3 className="text-lg font-bold mb-6">Recent Activity</h3>

          <div className="space-y-6">
            {activities.slice(0, 8).map((activity) => (
              <div key={activity.id} className="flex gap-4">
                <div className="mt-1">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>

                <div>
                  <p className="text-sm font-medium">
                    {activity.description}
                  </p>

                  <p className="text-xs text-textSecondary mt-1">
                    {formatDistanceToNow(new Date(activity.timestamp), {
                      addSuffix: true,
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inventory */}
        <div className="glass-panel p-6">
          <h3 className="text-lg font-bold mb-6">Hot Inventory</h3>

          <div className="space-y-4">
            {deals.slice(0, 4).map((deal) => (
              <div
                key={deal.id}
                className="flex items-center gap-4 p-3 rounded-xl bg-white/5 border border-border/50 hover:bg-white/10 transition-all"
              >
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <Car size={20} />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold truncate">
                    {deal.vehicle}
                  </p>

                  <p className="text-xs text-textSecondary">
                    ${deal.value.toLocaleString()}
                  </p>
                </div>

                <div className="text-xs font-medium px-2 py-1 rounded bg-white/5">
                  {deal.stage}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;