import { DollarSign, TrendingUp } from 'lucide-react';

export default function RevenueAnalytics({ stats }) {
  return (
    <div className="glass-panel p-5 rounded-2xl border-t-4 border-t-yellow-500">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">
          Financial Engine
        </h3>
        <div className="bg-yellow-500/20 p-1.5 rounded-md text-yellow-500">
          <DollarSign size={16} />
        </div>
      </div>

      <div className="mb-4">
        <p className="text-xs text-slate-400 mb-1 uppercase tracking-widest">Today's Revenue</p>
        <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-200 tracking-tight transition-all duration-300">
          ${stats.totalRevenue.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
        </div>
      </div>

      <div className="space-y-3 mt-5 border-t border-slate-700/50 pt-4">
        <div className="flex justify-between items-center text-sm">
          <span className="text-slate-400 flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary"></div>Standard</span>
          <span className="text-white font-mono">$5.00/hr</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-slate-400 flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>Premium</span>
          <span className="text-white font-mono">$10.00/hr</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-slate-400 flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>EV Slot</span>
          <span className="text-secondary font-mono">$15.00/hr</span>
        </div>
      </div>
      
      <div className="mt-5 pt-3 flex items-center gap-2 text-xs text-emerald-400 font-medium">
        <TrendingUp size={14} />
        <span>Yield optimizing via dynamic pricing</span>
      </div>
    </div>
  );
}
