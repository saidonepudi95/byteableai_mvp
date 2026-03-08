import React from 'react';
import { useStore } from '../store/useStore';
import { CheckSquare, Clock, Plus, Calendar } from 'lucide-react';

const Tasks = () => {
  const { tasks, completeTask } = useStore();

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold">Tasks & Follow-ups</h1>
          <p className="text-textSecondary">Stay on top of your sales activities and customer commitments.</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={18} /> New Task
        </button>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {tasks.map((task) => (
          <div 
            key={task.id} 
            className={`glass-panel p-6 flex items-center gap-6 transition-all ${task.completed ? 'opacity-50 grayscale' : ''}`}
          >
            <button 
              onClick={() => completeTask(task.id)}
              className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                task.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-border hover:border-primary'
              }`}
            >
              {task.completed && <CheckSquare size={14} />}
            </button>

            <div className="flex-1">
              <h3 className={`font-bold ${task.completed ? 'line-through' : ''}`}>{task.title}</h3>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-1 text-xs text-textSecondary">
                  <Calendar size={12} />
                  Due {task.dueDate}
                </div>
                <span className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-bold uppercase text-textSecondary">
                  {task.type}
                </span>
              </div>
            </div>

            {!task.completed && (
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold">
                <Clock size={14} />
                Upcoming
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tasks;
