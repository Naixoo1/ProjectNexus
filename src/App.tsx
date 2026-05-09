import React, { useState, useEffect, useMemo } from 'react';
import { 
  Terminal, 
  Layout, 
  CheckSquare, 
  ExternalLink, 
  Clock, 
  BarChart3, 
  Library, 
  Plus, 
  X,
  ChevronRight,
  Shield,
  Activity,
  Zap,
  Rocket
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Types
type Theme = 'industrial' | 'obsidian' | 'hardware';

interface Task {
  id: string;
  text: string;
  completed: boolean;
}

interface Resource {
  id: string;
  name: string;
  url: string;
  category: string;
}

interface Milestone {
  name: string;
  deadline: Date;
}

export default function App() {
  const [theme, setTheme] = useState<Theme>('industrial');
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', text: 'ArcGIS Coordinate System Review', completed: true },
    { id: '2', text: 'Draft event security protocols', completed: false },
    { id: '3', text: 'Verify sensor calibration logs', completed: false },
    { id: '4', text: 'Sync informatics database with remote cluster', completed: false },
  ]);

  const [newTask, setNewTask] = useState('');
  const [time, setTime] = useState(new Date());

  // Theme-specific styles
  const themeStyles = {
    industrial: {
      bg: 'bg-[#0a0f18]',
      card: 'bg-slate-900/40 border-slate-800',
      accent: 'text-blue-400',
      accentBg: 'bg-blue-500',
      text: 'text-slate-300',
      grid: 'bg-[radial-gradient(#1e293b_1px,transparent_1px)]',
    },
    obsidian: {
      bg: 'bg-black',
      card: 'bg-[#0a0a0a] border-[#1a1a1a]',
      accent: 'text-blue-500',
      accentBg: 'bg-blue-600',
      text: 'text-zinc-400',
      grid: 'bg-none',
    },
    hardware: {
      bg: 'bg-[#121417]',
      card: 'bg-[#1a1d21] border-dashed border-[#2d333a]',
      accent: 'text-[#00ffd0]',
      accentBg: 'bg-[#00ffd0]',
      text: 'text-[#8e9299]',
      grid: 'bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)]',
    }
  };

  const s = themeStyles[theme];

  // Hardcoded next major milestone
  const milestone: Milestone = {
    name: 'Project Milestone Alpha Delivery',
    deadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5 + 1000 * 60 * 60 * 4), // 5 days, 4 hours from now
  };

  const resources: Resource[] = [
    { id: 'r1', name: 'GitHub Repo', url: 'https://github.com', category: 'Source' },
    { id: 'r2', name: 'ArcGIS Documentation', url: 'https://developers.arcgis.com', category: 'GIS' },
    { id: 'r3', name: 'Server Health Matrix', url: '#', category: 'Infra' },
    { id: 'r4', name: 'Budget Spreadsheet', url: '#', category: 'Finance' },
    { id: 'r5', name: 'Notion Workspace', url: '#', category: 'Docs' },
  ];

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const progressPercentage = useMemo(() => {
    if (tasks.length === 0) return 0;
    return Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100);
  }, [tasks]);

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: Date.now().toString(), text: newTask, completed: false }]);
    setNewTask('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const formatCountdown = (target: Date) => {
    const diff = target.getTime() - time.getTime();
    if (diff <= 0) return '00:00:00:00';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const pad = (num: number) => num.toString().padStart(2, '0');
    return `${pad(days)}:${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  };

  return (
    <div id="app-container" className={`min-h-screen ${s.bg} ${s.text} font-mono selection:bg-blue-500/30 transition-colors duration-500`}>
      {/* Background Grid Pattern */}
      <div className={`fixed inset-0 ${s.grid} [background-size:24px_24px] opacity-10 pointer-events-none`} />

      {/* Main Terminal Interface */}
      <main className="relative max-w-7xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Header - Span All */}
        <header id="nexus-header" className={`lg:col-span-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${theme === 'obsidian' ? 'bg-[#050505]' : 'bg-slate-900/50'} border ${s.card} p-6 rounded-lg backdrop-blur-sm transition-all`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 ${theme === 'hardware' ? 'bg-[#00ffd0]/10 border-[#00ffd0]/50 shadow-[0_0_15px_rgba(0,255,208,0.2)]' : 'bg-blue-500/10 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.2)]'} border rounded flex items-center justify-center ${s.accent}`}>
              <Rocket size={24} className="animate-pulse" />
            </div>
            <div>
              <h1 className={`text-2xl font-bold tracking-wider ${theme === 'obsidian' ? 'text-zinc-100' : 'text-slate-100'} flex items-center gap-2`}>
                PROJECT_NEXUS
                <motion.span 
                  animate={{ opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className={`w-1 h-6 ${s.accentBg}`}
                />
              </h1>
              <div className="flex items-center gap-4 mt-2">
                <button 
                  onClick={() => setTheme('industrial')}
                  className={`text-[9px] uppercase tracking-tighter px-2 py-0.5 rounded border transition-colors ${theme === 'industrial' ? 'bg-blue-500 text-white border-blue-500' : 'border-slate-800 hover:border-slate-600'}`}
                >INDUSTRIAL</button>
                <button 
                  onClick={() => setTheme('obsidian')}
                  className={`text-[9px] uppercase tracking-tighter px-2 py-0.5 rounded border transition-colors ${theme === 'obsidian' ? 'bg-zinc-100 text-black border-zinc-100' : 'border-slate-800 hover:border-slate-600'}`}
                >OBSIDIAN</button>
                <button 
                  onClick={() => setTheme('hardware')}
                  className={`text-[9px] uppercase tracking-tighter px-2 py-0.5 rounded border transition-colors ${theme === 'hardware' ? 'bg-[#00ffd0] text-black border-[#00ffd0]' : 'border-slate-800 hover:border-slate-600'}`}
                >HARDWARE</button>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <div className="flex flex-col items-end">
              <span className="text-xs text-slate-500">SYSTEM_CLOCK</span>
              <span className={`${s.accent} font-bold`}>{time.toLocaleTimeString()}</span>
            </div>
            <div className="h-8 w-px bg-slate-800" />
            <div className="flex flex-col items-end">
              <span className="text-xs text-slate-500">UPLINK_STATUS</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <Activity size={14} /> ACTIVE
              </span>
            </div>
          </div>
        </header>

        {/* Dashboard Section (Left Column) */}
        <section className="lg:col-span-4 space-y-6">
          {/* Progress Dashboard */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            id="progress-dashboard"
            className={`${s.card} border p-6 rounded-lg`}
          >
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 size={18} className={s.accent} />
              <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Global Progress</h2>
            </div>
            
            <div className="space-y-6">
              <div className="relative pt-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold inline-block text-slate-400 uppercase">
                    Execution Load
                  </span>
                  <span className={`text-xs font-semibold inline-block ${s.accent}`}>
                    {progressPercentage}%
                  </span>
                </div>
                <div className={`overflow-hidden h-2 text-xs flex rounded ${theme === 'obsidian' ? 'bg-zinc-900' : 'bg-slate-800'}`}>
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercentage}%` }}
                    className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${s.accentBg}`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className={`${theme === 'obsidian' ? 'bg-[#050505]' : 'bg-slate-950/50'} p-3 border border-slate-800 rounded`}>
                  <span className="text-[10px] text-slate-500 block mb-1">TOTAL_LOGS</span>
                  <span className={`text-xl font-bold ${theme === 'obsidian' ? 'text-zinc-100' : 'text-slate-200'}`}>{tasks.length}</span>
                </div>
                <div className={`${theme === 'obsidian' ? 'bg-[#050505]' : 'bg-slate-950/50'} p-3 border border-slate-800 rounded`}>
                  <span className="text-[10px] text-slate-500 block mb-1">COMPLETED</span>
                  <span className="text-xl font-bold text-emerald-400">{tasks.filter(t => t.completed).length}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Countdowner */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            id="countdown-timer"
            className={`${s.card} border p-6 rounded-lg border-l-4 ${theme === 'hardware' ? 'border-l-[#00ffd0]' : 'border-l-blue-500'}`}
          >
            <div className="flex items-center gap-2 mb-4">
              <Clock size={18} className={s.accent} />
              <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Critical Target</h2>
            </div>
            <p className="text-xs text-slate-500 mb-2 truncate">{milestone.name}</p>
            <div className={`text-3xl font-bold ${s.accent} font-mono tracking-tighter`}>
              {formatCountdown(milestone.deadline)}
            </div>
            <div className="mt-4 flex gap-4 text-[10px] text-slate-500">
              <span>DAYS</span>
              <span>HRS</span>
              <span>MIN</span>
              <span>SEC</span>
            </div>
          </motion.div>

          {/* Resource Library */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            id="resource-library"
            className={`${s.card} border p-6 rounded-lg`}
          >
            <div className="flex items-center gap-2 mb-4">
              <Library size={18} className={s.accent} />
              <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Resource Matrix</h2>
            </div>
            <div className="space-y-2">
              {resources.map((resource) => (
                <a 
                  key={resource.id}
                  href={resource.url}
                  className={`group flex items-center justify-between p-2 rounded transition-all duration-200 ${theme === 'hardware' ? 'hover:bg-[#00ffd0]/5 border border-transparent hover:border-[#00ffd0]/30' : 'hover:bg-blue-500/10 border border-transparent hover:border-blue-500/50'}`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] font-bold ${theme === 'hardware' ? 'text-[#00ffd0]/80' : 'text-blue-500/80'} w-12`}>{resource.category}</span>
                    <span className={`text-sm ${theme === 'obsidian' ? 'group-hover:text-zinc-100' : 'group-hover:text-blue-300'}`}>{resource.name}</span>
                  </div>
                  <ExternalLink size={14} className="text-slate-600 group-hover:text-blue-400" />
                </a>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Mission Log (Middle & Right Column) */}
        <section className="lg:col-span-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            id="mission-log"
            className={`${s.card} border rounded-lg min-h-[600px] flex flex-col shadow-2xl`}
          >
            <div className={`p-6 border-b ${theme === 'obsidian' ? 'border-zinc-900 bg-[#070707]' : 'border-slate-800 bg-slate-900/60'} flex justify-between items-center rounded-t-lg`}>
              <div className="flex items-center gap-2">
                <CheckSquare size={18} className={s.accent} />
                <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Mission Action Log</h2>
              </div>
              <span className={`text-[10px] ${theme === 'hardware' ? 'bg-[#00ffd0]/20 text-[#00ffd0] border-[#00ffd0]/30' : 'bg-blue-500/20 text-blue-400 border-blue-500/30'} px-2 py-1 rounded border`}>
                LATEST_ENTRIES
              </span>
            </div>

            <div className="p-6 flex-1 overflow-y-auto space-y-4">
              <form onSubmit={addTask} className="flex gap-2">
                <input 
                  type="text"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder="Insert new directive..."
                  className={`flex-1 ${theme === 'obsidian' ? 'bg-black border-zinc-900' : 'bg-slate-950'} border rounded px-4 py-2 text-sm focus:outline-none focus:border-blue-500/50 text-blue-100 placeholder:text-slate-700 font-mono transition-colors`}
                />
                <button 
                  type="submit"
                  className={`${theme === 'hardware' ? 'bg-[#00ffd0] hover:bg-[#00f0c0] text-black' : 'bg-blue-600 hover:bg-blue-50 text-white'} px-4 py-2 rounded flex items-center gap-2 text-sm font-bold transition-colors cursor-pointer`}
                >
                  <Plus size={18} /> INITIALIZE
                </button>
              </form>

              <div className="space-y-2 pt-4">
                <AnimatePresence initial={false}>
                  {tasks.map((task) => (
                    <motion.div 
                      key={task.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className={`group flex items-center justify-between p-4 rounded border transition-all duration-200 ${
                        task.completed 
                          ? 'bg-emerald-500/5 border-emerald-500/20 opacity-60' 
                          : `${theme === 'obsidian' ? 'bg-black border-zinc-900 hover:border-zinc-800' : 'bg-slate-950 border-slate-800 hover:border-slate-700'}`
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <button 
                          onClick={() => toggleTask(task.id)}
                          className={`w-6 h-6 rounded border flex items-center justify-center transition-colors cursor-pointer ${
                            task.completed 
                              ? 'bg-emerald-500 border-emerald-500 text-slate-900' 
                              : `${theme === 'obsidian' ? 'border-zinc-800 hover:border-zinc-600' : 'border-slate-700 hover:border-blue-500'}`
                          }`}
                        >
                          {task.completed && <CheckSquare size={14} />}
                        </button>
                        <span className={`text-sm tracking-wide ${task.completed ? 'line-through text-slate-500' : `${theme === 'obsidian' ? 'text-zinc-200' : 'text-slate-200'}`}`}>
                          {task.text}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-[10px] text-zinc-600 font-mono">UID_{task.id.slice(-4)}</span>
                        <button 
                          onClick={() => deleteTask(task.id)}
                          className="text-zinc-600 hover:text-red-400 p-1 cursor-pointer transition-colors"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {tasks.length === 0 && (
                  <div className="text-center py-20 text-slate-700">
                    <Zap size={40} className="mx-auto mb-4 opacity-20" />
                    <p className="text-sm">NO ACTIVE DIRECTIVES DETECTED</p>
                    <p className="text-[10px] mt-2">WAITING FOR INPUT COMMANDS</p>
                  </div>
                )}
              </div>
            </div>

            <div className={`p-4 ${theme === 'obsidian' ? 'bg-[#070707] border-zinc-900' : 'bg-slate-900/60 border-slate-800'} border-t mt-auto flex justify-between items-center rounded-b-lg`}>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <ChevronRight size={14} />
                <span>TERMINAL_OUTPUT_ACTIVE</span>
              </div>
              <div className="flex gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <div className={`w-2 h-2 rounded-full ${s.accentBg}`} />
                <div className="w-2 h-2 rounded-full bg-slate-700" />
              </div>
            </div>
          </motion.div>
        </section>

      </main>

      {/* Footer Navigation Overlay */}
      <footer className={`fixed bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1 ${theme === 'obsidian' ? 'bg-black/90 border-zinc-900' : 'bg-slate-900/80 border-slate-800'} border p-1 rounded-full backdrop-blur-md shadow-2xl z-50`}>
        <button className={`p-3 rounded-full ${s.accentBg} text-${theme === 'hardware' ? 'black' : 'white'} cursor-pointer transition-all active:scale-95`}><Layout size={20} /></button>
        <button className="p-3 rounded-full text-slate-500 hover:bg-slate-800 cursor-pointer transition-colors"><Activity size={20} /></button>
        <button className="p-3 rounded-full text-slate-500 hover:bg-slate-800 cursor-pointer transition-colors"><Shield size={20} /></button>
        <div className="w-px h-6 bg-slate-800 mx-2" />
        <button className="p-3 rounded-full text-slate-500 hover:bg-slate-800 cursor-pointer transition-colors"><Plus size={20} /></button>
      </footer>
    </div>
  );
}
