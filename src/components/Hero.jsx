import { Car, Eye, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-sm text-primary mb-8 animate-slide-up opacity-0">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
        </span>
        System Live
      </div>
      
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 animate-slide-up opacity-0 delay-100">
        Automated Smart <br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
          Parking System
        </span>
      </h1>
      
      <p className="max-w-2xl text-lg md:text-xl text-slate-400 mb-10 animate-slide-up opacity-0 delay-200">
        A low-cost, highly scalable solution utilizing classical computer vision techniques to detect and classify parking slot occupancy without deep learning or expensive sensor arrays.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl animate-slide-up opacity-0 delay-300">
        <div className="glass-panel p-6 rounded-2xl flex flex-col items-center group hover:bg-slate-800/80 transition-colors">
          <div className="p-3 bg-primary/10 rounded-xl text-primary mb-4 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            <Eye size={28} />
          </div>
          <h3 className="font-semibold text-white mb-2">Computer Vision</h3>
          <p className="text-sm text-slate-400">Edge detection & pixel intensity analysis</p>
        </div>
        
        <div className="glass-panel p-6 rounded-2xl flex flex-col items-center group hover:bg-slate-800/80 transition-colors">
          <div className="p-3 bg-secondary/10 rounded-xl text-secondary mb-4 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(14,165,233,0.2)]">
            <Car size={28} />
          </div>
          <h3 className="font-semibold text-white mb-2">Cost-Effective</h3>
          <p className="text-sm text-slate-400">Eliminates need for expensive physical sensors</p>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex flex-col items-center group hover:bg-slate-800/80 transition-colors">
          <div className="p-3 bg-danger/10 rounded-xl text-danger mb-4 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(239,68,68,0.2)]">
            <Zap size={28} />
          </div>
          <h3 className="font-semibold text-white mb-2">High Accuracy</h3>
          <p className="text-sm text-slate-400">Achieves ~92.5% accuracy across varied conditions</p>
        </div>
      </div>
    </section>
  );
}
