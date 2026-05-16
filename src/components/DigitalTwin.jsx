export default function DigitalTwin({ slots, activeZone }) {
  return (
    <div className="glass-panel p-6 rounded-2xl flex flex-col items-center h-full border border-slate-700/50 shadow-2xl">
      <div className="w-full flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
          </span>
          Live CCTV Mapping
        </h3>
        <div className="text-xs font-mono text-slate-400 bg-slate-900/50 px-3 py-1 rounded border border-slate-700/50 flex gap-2">
          <span>REGION: NORTH</span>
          <span className="text-secondary">[{activeZone.toUpperCase()}]</span>
        </div>
      </div>
      
      {/* Dynamic Grid Layout based on slot count */}
      <div className="w-full h-full flex-1 grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 md:gap-3 p-4 bg-slate-900/80 rounded-xl border border-slate-700/50 relative overflow-hidden">
        {/* Subtle scanning line effect */}
        <div className="absolute top-0 left-0 w-full h-2 bg-primary/30 shadow-[0_0_30px_rgba(16,185,129,0.8)] animate-[scan_5s_linear_infinite] z-50 pointer-events-none"></div>

        {slots.map((slot) => {
          // Zone colors
          const borderClass = slot.isOccupied ? 'border-danger/60' : 
                              (slot.zone === 'Premium' ? 'border-purple-500/60' : 
                               slot.zone === 'EV' ? 'border-secondary/60' : 'border-primary/60');
          
          const bgClass = slot.isOccupied ? 'bg-danger/10 shadow-[inset_0_0_15px_rgba(239,68,68,0.2)]' : 
                          (slot.zone === 'Premium' ? 'bg-purple-500/10 shadow-[inset_0_0_15px_rgba(168,85,247,0.2)]' : 
                           slot.zone === 'EV' ? 'bg-secondary/10 shadow-[inset_0_0_15px_rgba(14,165,233,0.2)]' : 'bg-primary/10 shadow-[inset_0_0_15px_rgba(16,185,129,0.2)]');

          const textClass = slot.isOccupied ? 'text-danger/80' : 
                            (slot.zone === 'Premium' ? 'text-purple-400/80' : 
                             slot.zone === 'EV' ? 'text-secondary/80' : 'text-primary/80');

          return (
            <div 
              key={slot.id} 
              className={`relative aspect-[3/4] rounded-md border-2 transition-all duration-700 flex items-center justify-center overflow-hidden ${borderClass} ${bgClass}`}
            >
              {/* Slot ID */}
              <span className={`absolute top-1 left-1.5 text-[9px] font-bold font-mono z-10 ${textClass}`}>
                {slot.id}
              </span>
              
              {/* Center icon / car simulation */}
              {slot.isOccupied ? (
                <div className="w-4/5 h-3/4 bg-slate-800 rounded shadow-[0_5px_10px_rgba(0,0,0,0.6)] border border-slate-600 flex flex-col items-center justify-between py-0.5 animate-slide-up z-0 relative">
                  <div className="w-3/4 h-1/6 bg-slate-900 rounded-sm"></div>
                  <div className="w-3/4 h-1/6 bg-slate-900 rounded-sm"></div>
                </div>
              ) : (
                <div className={`${textClass} opacity-30 text-[8px] font-mono tracking-widest uppercase z-0 rotate-90 sm:rotate-0`}>
                  {slot.zone.slice(0,3)}
                </div>
              )}
              
              {/* Bounding box overlay */}
              <div className={`absolute inset-0 border-2 transition-colors duration-300 m-0.5 rounded-sm pointer-events-none
                ${slot.isOccupied ? 'border-danger/80' : `${borderClass} border-dashed`}`}>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="w-full mt-4 flex gap-4 justify-center text-[10px] font-mono text-slate-500">
        <span className="flex items-center gap-1"><div className="w-2 h-2 rounded bg-primary/40 border border-primary"></div> Standard</span>
        <span className="flex items-center gap-1"><div className="w-2 h-2 rounded bg-purple-500/40 border border-purple-500"></div> Premium</span>
        <span className="flex items-center gap-1"><div className="w-2 h-2 rounded bg-secondary/40 border border-secondary"></div> EV Charging</span>
      </div>
    </div>
  );
}
