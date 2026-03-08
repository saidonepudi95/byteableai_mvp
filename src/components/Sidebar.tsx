import React from 'react';
import { LayoutDashboard, Users, Kanban, CheckSquare, FileText, Car } from 'lucide-react';

const Sidebar = ({ activePage, setActivePage }: { activePage: string, setActivePage: (p: string) => void }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'contacts', label: 'Contacts', icon: Users },
    { id: 'deals', label: 'Sales Pipeline', icon: Kanban },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'notes', label: 'Notes & AI', icon: FileText },
  ];

  return (
    <aside className="w-64 bg-surface border-r border-border h-screen fixed left-0 top-0 flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
          <Car size={24} />
        </div>
        <span className="font-bold text-xl tracking-tight">Lumina CRM</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activePage === item.id 
                ? 'bg-primary/10 text-primary font-semibold' 
                : 'text-textSecondary hover:bg-white/5 hover:text-white'
            }`}
          >
            <item.icon size={20} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="bg-white/5 rounded-xl p-4">
          <p className="text-xs text-textSecondary mb-1">Logged in as</p>
          <p className="text-sm font-medium">Senior Sales Agent</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
