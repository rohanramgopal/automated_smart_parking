import { useEffect, useRef } from 'react';

export default function TelemetryFeed({ logs }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="glass-panel p-5 rounded-2xl h-full flex flex-col min-h-[350px]">
      <h3 className="text-sm font-bold text-slate-300 mb-4 uppercase tracking-wider border-b border-slate-700/50 pb-3 flex items-center justify-between">
        CV Telemetry Logs
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-slate-600 animate-pulse delay-100"></div>
          <div className="w-2 h-2 rounded-full bg-slate-600 animate-pulse delay-200"></div>
          <div className="w-2 h-2 rounded-full bg-slate-600 animate-pulse delay-300"></div>
        </div>
      </h3>
      
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto font-mono text-[11px] md:text-xs space-y-3 pr-2 scroll-smooth"
        style={{ maxHeight: '320px' }}
      >
        {logs.map((log) => (
          <div key={log.id} className="animate-slide-up bg-slate-900/40 p-2 rounded border border-slate-800">
            <div className="mb-1">
              <span className="text-slate-500">[{log.timestamp}]</span>{' '}
              <span className="text-secondary font-semibold">SYS_EVENT:</span>{' '}
              <span className={`${log.type === 'ENTRY' ? 'text-danger' : 'text-primary'} font-bold`}>
                {log.message}
              </span>
            </div>
            <div className="text-slate-500 flex gap-4">
              <span>Confidence: <span className="text-slate-300">{(Math.random() * 5 + 94).toFixed(2)}%</span></span>
              <span>Latency: <span className="text-slate-300">{Math.floor(Math.random() * 30 + 10)}ms</span></span>
            </div>
          </div>
        ))}
        {logs.length === 0 && (
          <div className="text-slate-500 italic h-full flex items-center justify-center">
            Waiting for camera feed events...
          </div>
        )}
      </div>
    </div>
  );
}
