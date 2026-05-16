export default function LiveAnalytics({ stats }) {
  const { total, occupied, vacant, occupancyRate } = stats;

  return (
    <div className="glass-panel p-6 rounded-2xl">
      <h3 className="text-sm font-bold text-slate-300 mb-6 uppercase tracking-wider">
        Real-Time Capacity
      </h3>

      <div className="grid grid-cols-3 gap-3 mb-8">
        <div className="bg-slate-900/50 p-3 rounded-xl text-center border border-slate-700/50">
          <div className="text-2xl font-bold text-white">{total}</div>
          <div className="text-[10px] sm:text-xs text-slate-400 uppercase mt-1">Total</div>
        </div>
        <div className="bg-danger/10 p-3 rounded-xl text-center border border-danger/20 shadow-[0_0_15px_rgba(239,68,68,0.1)] relative overflow-hidden">
          <div className="absolute inset-0 bg-danger/5 animate-pulse"></div>
          <div className="text-2xl font-bold text-danger relative z-10">{occupied}</div>
          <div className="text-[10px] sm:text-xs text-danger/70 uppercase mt-1 relative z-10">Occupied</div>
        </div>
        <div className="bg-primary/10 p-3 rounded-xl text-center border border-primary/20 shadow-[0_0_15px_rgba(16,185,129,0.1)] relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/5 animate-pulse"></div>
          <div className="text-2xl font-bold text-primary relative z-10">{vacant}</div>
          <div className="text-[10px] sm:text-xs text-primary/70 uppercase mt-1 relative z-10">Vacant</div>
        </div>
      </div>

      <div className="relative pt-1">
        <div className="flex mb-2 items-center justify-between">
          <div>
            <span className="text-xs font-semibold inline-block py-1 px-3 uppercase rounded-full text-secondary bg-secondary/20 border border-secondary/30">
              Occupancy Rate
            </span>
          </div>
          <div className="text-right">
            <span className="text-sm font-bold inline-block text-secondary">
              {occupancyRate}%
            </span>
          </div>
        </div>
        <div className="overflow-hidden h-3 mb-4 text-xs flex rounded-full bg-slate-800 shadow-inner">
          <div 
            style={{ width: `${occupancyRate}%` }} 
            className="shadow-[0_0_10px_rgba(239,68,68,0.8)] flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-secondary via-purple-500 to-danger transition-all duration-1000 ease-in-out"
          ></div>
        </div>
      </div>
      
      {/* Mini status indicator */}
      <div className="mt-6 flex items-center justify-center gap-2 text-xs bg-slate-900/50 py-2 rounded-lg border border-slate-800">
        <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(16,185,129,1)]"></div>
        <span className="text-slate-400 font-mono tracking-wider">CV PIPELINE: <span className="text-primary font-bold">ONLINE & STREAMING</span></span>
      </div>
    </div>
  );
}
