import { AlertTriangle, Server, ShieldCheck } from 'lucide-react';

export default function SystemAlerts({ alerts }) {
  return (
    <div className="glass-panel p-5 rounded-2xl flex-1 flex flex-col min-h-[200px]">
      <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-700/50">
        <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <Server size={16} className="text-secondary" /> Hardware Status
        </h3>
        <ShieldCheck size={18} className="text-primary" />
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2 scroll-smooth" style={{ maxHeight: '200px' }}>
        {alerts.map((alert) => (
          <div 
            key={alert.id} 
            className={`p-3 rounded-lg border text-xs flex gap-3 items-start animate-slide-up
              ${alert.type === 'CRITICAL' ? 'bg-danger/10 border-danger/30 text-danger' : 
                alert.type === 'WARNING' ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-500' : 
                'bg-slate-800/50 border-slate-700/50 text-slate-300'}`}
          >
            {alert.type === 'CRITICAL' || alert.type === 'WARNING' ? <AlertTriangle size={14} className="shrink-0 mt-0.5" /> : null}
            <span className="leading-relaxed">{alert.msg}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
