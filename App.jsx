import React, { useState, useEffect } from 'react';
import { Activity, Server, Database, Shield, Terminal, Clock, RefreshCw, Code } from 'lucide-react';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [serverHealth, setServerHealth] = useState(98);
  const [cpuUsage, setCpuUsage] = useState(45);
  const [memoryUsage, setMemoryUsage] = useState(60);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuUsage(Math.floor(Math.random() * (80 - 30 + 1)) + 30);
      setMemoryUsage(Math.floor(Math.random() * (90 - 40 + 1)) + 40);

      const newLog = {
        id: Date.now(),
        time: new Date().toLocaleTimeString(),
        message: generateLogMessage(),
        type: Math.random() > 0.8 ? 'error' : 'info'
      };
      
      setLogs(prev => [newLog, ...prev].slice(0, 6));
    }, 2000);

    setTimeout(() => setLoading(false), 1500);

    return () => clearInterval(interval);
  }, []);

  const generateLogMessage = () => {
    const messages = [
      "Python Backend: Data processed successfully",
      "React Client: Component rendered",
      "Database: Connection established",
      "Security: Firewall blocked generic request",
      "API: /get-users returned 200 OK",
      "Cache: Cleared successfully"
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-900 text-cyan-400 font-mono">
        <div className="text-center">
          <Activity className="w-12 h-12 animate-spin mx-auto mb-4" />
          <h2 className="text-2xl">INITIALIZING DEV_NEXUS...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-cyan-500 selection:text-black">
      <div className="flex h-screen overflow-hidden">
        
        <aside className="w-64 bg-slate-800 border-r border-slate-700 hidden md:flex flex-col">
          <div className="p-6 flex items-center gap-3 text-cyan-400 border-b border-slate-700">
            <Server className="w-8 h-8" />
            <h1 className="text-xl font-bold tracking-wider">DevNexus</h1>
          </div>
          
          <nav className="flex-1 p-4 space-y-2">
            <NavItem icon={<Activity />} label="Dashboard" active />
            <NavItem icon={<Database />} label="Database Node" />
            <NavItem icon={<Shield />} label="Security" />
            <NavItem icon={<Code />} label="API Status" />
            <NavItem icon={<Terminal />} label="Server Logs" />
          </nav>

          <div className="p-4 border-t border-slate-700 text-slate-400 text-xs text-center">
            <p>Connected to Python Backend</p>
            <p>v2.4.0 (Stable)</p>
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto p-8 bg-gradient-to-br from-slate-900 to-slate-800">
          
          <header className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-white">System Overview</h2>
              <p className="text-slate-400 mt-1">Real-time monitoring of React Frontend & Python Backend</p>
            </div>
            <div className="flex items-center gap-4 bg-slate-800 px-4 py-2 rounded-lg border border-slate-700">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-sm font-mono text-green-400">SYSTEM ONLINE</span>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatCard 
              title="Server Health" 
              value={`${serverHealth}%`} 
              icon={<Activity className="text-green-400" />} 
              trend="+2.4%"
              color="green"
            />
            <StatCard 
              title="CPU Usage" 
              value={`${cpuUsage}%`} 
              icon={<Server className="text-cyan-400" />} 
              trend="Stable"
              color="cyan"
            />
            <StatCard 
              title="Memory Usage" 
              value={`${memoryUsage}%`} 
              icon={<Database className="text-purple-400" />} 
              trend="High Load"
              color="purple"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold flex items-center gap-2">
                  <Activity className="w-5 h-5 text-cyan-400" /> 
                  Traffic Analytics
                </h3>
                <RefreshCw className="w-4 h-4 text-slate-500 animate-spin" style={{animationDuration: '3s'}} />
              </div>
              
              <div className="flex items-end justify-between h-48 gap-2">
                {[40, 65, 34, 78, 56, 90, 45].map((height, idx) => (
                  <div key={idx} className="w-full bg-slate-700 rounded-t-md relative group overflow-hidden">
                    <div 
                      className="absolute bottom-0 w-full bg-cyan-500 hover:bg-cyan-400 transition-all duration-500"
                      style={{ height: `${height}%` }}
                    ></div>
                    <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-xs py-1 px-2 rounded">
                      {height}%
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-xs text-slate-500 mt-2 font-mono">
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
              </div>
            </div>

            <div className="bg-black p-6 rounded-xl border border-slate-700 shadow-lg font-mono text-sm overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
              <h3 className="text-slate-400 mb-4 flex items-center gap-2">
                <Terminal className="w-4 h-4" /> Live Server Logs
              </h3>
              <div className="space-y-3">
                {logs.map((log) => (
                  <div key={log.id} className="flex gap-3 animate-fadeIn">
                    <span className="text-slate-600">[{log.time}]</span>
                    <span className={log.type === 'error' ? 'text-red-400' : 'text-green-400'}>
                      {log.type === 'error' ? 'ERROR' : 'INFO'} :
                    </span>
                    <span className="text-slate-300">{log.message}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active }) {
  return (
    <button className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${active ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'text-slate-400 hover:bg-slate-700 hover:text-white'}`}>
      {icon}
      <span className="font-medium">{label}</span>
    </button>
  );
}

function StatCard({ title, value, icon, trend, color }) {
  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg hover:border-cyan-500/50 transition-all">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-slate-400 text-sm mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-white">{value}</h3>
        </div>
        <div className={`p-3 rounded-lg bg-slate-700/50`}>{icon}</div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-sm">
        <span className={`text-${color}-400 font-medium`}>{trend}</span>
        <span className="text-slate-500">vs last hour</span>
      </div>
    </div>
  );
}
