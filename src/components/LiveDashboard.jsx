import { useState, useEffect } from 'react';
import DigitalTwin from './DigitalTwin';
import TelemetryFeed from './TelemetryFeed';
import LiveAnalytics from './LiveAnalytics';
import RevenueAnalytics from './RevenueAnalytics';
import SystemAlerts from './SystemAlerts';

// Generate 32 slots
const generateInitialSlots = () => {
  const slots = [];
  // Zone A: Standard (16 slots)
  for(let i=1; i<=16; i++) slots.push({ id: `A${i}`, zone: 'Standard', rate: 5, isOccupied: Math.random() > 0.4, parkedTime: 0 });
  // Zone B: Premium (12 slots)
  for(let i=1; i<=12; i++) slots.push({ id: `B${i}`, zone: 'Premium', rate: 10, isOccupied: Math.random() > 0.6, parkedTime: 0 });
  // Zone C: EV (4 slots)
  for(let i=1; i<=4; i++) slots.push({ id: `C${i}`, zone: 'EV', rate: 15, isOccupied: Math.random() > 0.2, parkedTime: 0 });
  return slots;
};

export default function LiveDashboard() {
  const [slots, setSlots] = useState(generateInitialSlots());
  const [logs, setLogs] = useState([]);
  const [totalRevenue, setTotalRevenue] = useState(12450.00); 
  const [activeZone, setActiveZone] = useState('All');
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'INFO', msg: 'System initialized. 32 Edge nodes online.' },
    { id: 2, type: 'WARNING', msg: 'High latency detected on CAM-04 (Premium Zone)' }
  ]);

  useEffect(() => {
    const timestamp = new Date().toISOString().split('T')[1].slice(0, -1);
    setLogs([{
      id: Date.now(),
      timestamp,
      type: 'INFO',
      message: 'ENTERPRISE SYSTEM BOOT. AWAITING FEED.',
    }]);

    const interval = setInterval(() => {
      setSlots(currentSlots => {
        let revenueTick = 0;
        
        const newSlots = currentSlots.map(slot => {
          if (slot.isOccupied) {
            revenueTick += slot.rate / 60; // 1 tick = 1 simulated minute
            return { ...slot, parkedTime: slot.parkedTime + 1 };
          }
          return slot;
        });

        // 20% chance to toggle a slot state per tick
        if (Math.random() < 0.2) {
          const targetIdx = Math.floor(Math.random() * newSlots.length);
          const slot = newSlots[targetIdx];
          const newStatus = !slot.isOccupied;
          
          newSlots[targetIdx] = { ...slot, isOccupied: newStatus, parkedTime: 0 };
          
          const ts = new Date().toISOString().split('T')[1].slice(0, -1);
          const newLog = {
            id: Date.now() + Math.random(),
            timestamp: ts,
            type: newStatus ? 'ENTRY' : 'EXIT',
            message: `Slot ${slot.id} (${slot.zone}) classified as ${newStatus ? 'OCCUPIED' : 'VACANT'}`,
          };
          setLogs(prev => [...prev.slice(-30), newLog]);
        }

        // Random security alert generation (5% chance)
        if (Math.random() < 0.05) {
          const alertTypes = ['WARNING', 'CRITICAL', 'INFO'];
          const msgs = ['Unauthorized parking in EV Zone', 'Camera obstruction detected', 'Payment failed at exit gate', 'Edge node sync delayed', 'Model drift threshold acceptable'];
          const type = alertTypes[Math.floor(Math.random()*alertTypes.length)];
          const msg = msgs[Math.floor(Math.random()*msgs.length)];
          setAlerts(prev => [{ id: Date.now(), type, msg }, ...prev.slice(0, 4)]);
        }

        setTotalRevenue(prev => prev + revenueTick);
        return newSlots;
      });
    }, 1000); 

    return () => clearInterval(interval);
  }, []);

  const filteredSlots = activeZone === 'All' ? slots : slots.filter(s => s.zone === activeZone);
  
  const total = slots.length;
  const occupied = slots.filter(s => s.isOccupied).length;
  const vacant = total - occupied;
  const occupancyRate = Math.round((occupied / total) * 100);

  const stats = { total, occupied, vacant, occupancyRate, totalRevenue };

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-screen-2xl mx-auto relative z-20">
      <div className="mb-8 flex flex-col md:flex-row justify-between items-end gap-4 animate-slide-up opacity-0">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Enterprise Control Center</h2>
          <p className="text-slate-400">Live multi-zone monetization & telematics dashboard</p>
        </div>
        
        {/* Zone Filters */}
        <div className="flex flex-wrap gap-2 bg-slate-900/50 p-1.5 rounded-xl border border-slate-700/50">
          {['All', 'Standard', 'Premium', 'EV'].map(zone => (
            <button
              key={zone}
              onClick={() => setActiveZone(zone)}
              className={`px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-all ${activeZone === zone ? 'bg-primary text-slate-900 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
            >
              {zone}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Analytics & Alerts */}
        <div className="lg:col-span-3 flex flex-col gap-6 animate-slide-up opacity-0 delay-100">
          <RevenueAnalytics stats={stats} />
          <LiveAnalytics stats={stats} />
          <SystemAlerts alerts={alerts} />
        </div>

        {/* Center View: Digital Twin */}
        <div className="lg:col-span-6 animate-slide-up opacity-0 delay-200 flex flex-col">
          <DigitalTwin slots={filteredSlots} activeZone={activeZone} />
        </div>
        
        {/* Right Column: Telemetry */}
        <div className="lg:col-span-3 flex flex-col animate-slide-up opacity-0 delay-300">
          <TelemetryFeed logs={logs} />
        </div>
      </div>
    </section>
  );
}
