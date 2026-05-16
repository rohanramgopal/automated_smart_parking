import Hero from './components/Hero';
import LiveDashboard from './components/LiveDashboard';
import TechStack from './components/TechStack';

function App() {
  return (
    <div className="relative w-full min-h-screen overflow-x-hidden selection:bg-primary/30 selection:text-white flex flex-col">
      {/* Background Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[120px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/5 blur-[120px]"></div>
      </div>

      <main className="relative z-10 flex-1">
        <Hero />
        <LiveDashboard />
        <TechStack />
      </main>
      
      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/80 mt-20 py-10 text-center text-slate-500 text-sm glass-panel rounded-none border-b-0 border-x-0 bg-slate-900/50">
        <p className="font-medium text-slate-400">Automated Smart Parking System © 2025</p>
        <p className="mt-2 text-xs">Developed by Rohan</p>
      </footer>
    </div>
  );
}

export default App;
