import React from 'react';
import { 
  Activity, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  Zap, 
  LineChart, 
  History, 
  Eye, 
  ShieldAlert,
  Brain,
  Sparkles,
  Signal
} from 'lucide-react';
import { IntelligenceSignal, TelemetrySnapshot } from '../types';

const SignalCard: React.FC<{ signal: IntelligenceSignal }> = ({ signal }) => {
  const severityColors = {
    low: 'text-blue-400 bg-blue-500/5 border-blue-500/20',
    medium: 'text-amber-400 bg-amber-500/5 border-amber-500/20',
    high: 'text-orange-400 bg-orange-500/5 border-orange-500/20',
    critical: 'text-rose-400 bg-rose-500/10 border-rose-500/30'
  };

  return (
    <div className={`p-4 rounded-xl border ${severityColors[signal.severity]} flex flex-col gap-3 group hover:scale-[1.02] transition-all`}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
           <div className={`p-1.5 rounded-lg bg-current/10`}>
              <Signal className="w-4 h-4" />
           </div>
           <div>
              <h4 className="text-sm font-bold text-white group-hover:text-accent-primary transition-colors">{signal.title}</h4>
              <span className="text-[8px] font-bold uppercase tracking-widest opacity-70">{signal.type} | {signal.severity}</span>
           </div>
        </div>
        <span className="text-[8px] font-mono text-text-dim">{signal.timestamp}</span>
      </div>
      <p className="text-[11px] leading-relaxed opacity-80">{signal.description}</p>
      {signal.remediation && (
        <div className="mt-2 pt-3 border-t border-white/5 flex items-start gap-2">
           <Zap className="w-3 h-3 text-amber-500 shrink-0" />
           <p className="text-[10px] italic font-bold">REMEDIATION: {signal.remediation}</p>
        </div>
      )}
    </div>
  );
};

export const IntelligenceCenter: React.FC = () => {
  const signals: IntelligenceSignal[] = [
    {
      id: 'SIG_001',
      type: 'anomaly',
      severity: 'high',
      title: 'Architectural Drift Detected',
      description: 'Checkout Flow implementation skewing from BLUEPRINT_SaaS_CORE by 18.4%. Risk of regression in Ledger reconciliation layers.',
      timestamp: '14:24:02',
      affectedNodes: ['CHECKOUT_SYS', 'LEDGER_CORE'],
      remediation: 'Run architecture reconciliation pipeline PIPE_094.'
    },
    {
      id: 'SIG_002',
      type: 'forecast',
      severity: 'medium',
      title: 'Coupling Pressure Increase',
      description: 'Payment Gateway coupling index projected to hit 0.92 in 48 hours based on active PR velocity.',
      timestamp: '15:10:45',
      affectedNodes: ['PAYMENT_GW'],
      remediation: 'Schedule decoupling sprint for Payment Domain.'
    },
    {
      id: 'SIG_003',
      type: 'alert',
      severity: 'critical',
      title: 'Governance Bypass Attempt',
      description: 'Unauthorized direct modification attempt detected on Level 4 protected node: AUTH_MASTER.',
      timestamp: '16:05:12',
      affectedNodes: ['AUTH_MASTER'],
      remediation: 'Reinforce Governance Seal and notify Lead Architect.'
    }
  ];

  const telemetry: TelemetrySnapshot[] = [
    { timestamp: '10:00', healthScore: 94, riskScore: 12, activeWorkflows: 4, couplingIndex: 0.32 },
    { timestamp: '11:00', healthScore: 92, riskScore: 14, activeWorkflows: 6, couplingIndex: 0.35 },
    { timestamp: '12:00', healthScore: 89, riskScore: 22, activeWorkflows: 8, couplingIndex: 0.42 },
    { timestamp: '13:00', healthScore: 91, riskScore: 18, activeWorkflows: 5, couplingIndex: 0.38 },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-end justify-between border-b border-white/5 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
               <Brain className="w-3.5 h-3.5 text-amber-500" />
               <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500">Continuous Intelligence Runtime</span>
            </div>
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/5 px-2 py-0.5 rounded uppercase tracking-widest">Observable State: Stable</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Intelligence Operations</h1>
          <p className="text-text-dim text-sm max-w-xl">Real-time architecture telemetry, drift forecasting, and engineering signal processing.</p>
        </div>
        
        <div className="flex items-center gap-3">
           <button className="px-4 py-2 border border-white/10 rounded-lg hover:bg-white/5 transition-all flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
              <History className="w-4 h-4" />
              History
           </button>
           <button className="px-4 py-2 bg-accent-primary rounded-lg text-xs font-bold uppercase tracking-widest">
              Live Feed
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col gap-2">
             <span className="text-[10px] font-bold text-text-dim uppercase tracking-widest">Cognition Health</span>
             <div className="flex items-end justify-between">
                <span className="text-3xl font-bold font-mono">92.4%</span>
                <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400">
                   <TrendingUp className="w-3 h-3" /> +1.2%
                </span>
             </div>
             <div className="w-full h-1 bg-white/5 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: '92.4%' }} />
             </div>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col gap-2">
             <span className="text-[10px] font-bold text-text-dim uppercase tracking-widest">Risk Index</span>
             <div className="flex items-end justify-between">
                <span className="text-3xl font-bold font-mono">18.2</span>
                <span className="flex items-center gap-1 text-[10px] font-bold text-rose-400">
                   <TrendingUp className="w-3 h-3" /> +4.1
                </span>
             </div>
             <div className="w-full h-1 bg-white/5 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-rose-500" style={{ width: '18.2%' }} />
             </div>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col gap-2">
             <span className="text-[10px] font-bold text-text-dim uppercase tracking-widest">Telemetry Node Count</span>
             <span className="text-3xl font-bold font-mono">1,248</span>
             <div className="flex items-center gap-2 mt-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[8px] font-bold text-text-dim tracking-widest">MONITORING ACTIVE</span>
             </div>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col gap-2">
             <span className="text-[10px] font-bold text-text-dim uppercase tracking-widest">Avg Pulse Rate</span>
             <span className="text-3xl font-bold font-mono">1.2s</span>
             <div className="flex items-center gap-2 mt-2">
                <span className="text-[8px] font-bold text-text-dim tracking-widest">0.4ms LATENCY</span>
             </div>
          </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 space-y-6">
           <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-text-dim">Active Engineering signals</h3>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Live Updates</span>
              </div>
           </div>
           <div className="grid gap-4">
              {signals.map(sig => (
                <SignalCard key={sig.id} signal={sig} />
              ))}
           </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
           <div className="glass-panel p-6 rounded-2xl border border-white/5">
              <div className="flex items-center justify-between mb-6">
                 <h4 className="text-xs font-bold uppercase tracking-widest text-text-dim">Architecture Evolution</h4>
                 <LineChart className="w-4 h-4 text-accent-primary" />
              </div>
              <div className="h-40 flex items-end gap-2 px-2">
                 {[40, 60, 45, 80, 55, 90, 70, 85, 95, 80].map((h, i) => (
                   <div key={i} className="flex-1 bg-accent-primary/20 hover:bg-accent-primary transition-all rounded-t-sm relative group cursor-pointer" style={{ height: `${h}%` }}>
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-panel-bg text-[8px] font-bold px-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        {h}%
                      </div>
                   </div>
                 ))}
              </div>
              <div className="flex justify-between mt-4 text-[9px] font-bold text-text-dim uppercase tracking-widest">
                 <span>Apr 2026</span>
                 <span>May 2026</span>
              </div>
           </div>

           <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-text-dim">Drift Projections</h4>
              <div className="space-y-4">
                 <div className="space-y-2">
                    <div className="flex justify-between text-[10px]">
                       <span className="text-text-dim">SaaS Core Entanglement</span>
                       <span className="text-rose-400 font-bold">+14% @ 48h</span>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                       <div className="h-full bg-rose-500" style={{ width: '70%', opacity: 0.5 }} />
                       <div className="h-full bg-rose-500 absolute top-0 left-0 animate-pulse" style={{ width: '84%' }} />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <div className="flex justify-between text-[10px]">
                       <span className="text-text-dim">API Gateway Stress</span>
                       <span className="text-emerald-400 font-bold">-8% @ 24h</span>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                       <div className="h-full bg-emerald-500" style={{ width: '60%' }} />
                    </div>
                 </div>
              </div>
              <button className="w-full py-2 bg-white/5 hover:bg-white/10 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all">Download Detailed Forecast</button>
           </div>

           <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4">
              <div className="flex items-center gap-2 text-amber-500">
                 <Sparkles className="w-4 h-4" />
                 <h4 className="text-xs font-bold uppercase tracking-widest">Optimization Insight</h4>
              </div>
              <p className="text-xs text-text-dim leading-relaxed">
                Persistent stabilization detected in <span className="text-white font-bold">Domain: Notification</span>. The current structure is a candidate for conversion into a <span className="text-accent-primary font-bold">Standard Utility Blueprint</span>.
              </p>
              <button className="w-full py-2 border border-amber-500/30 text-amber-500 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-amber-500/5 transition-all">Extract Blueprint</button>
           </div>
        </div>
      </div>
    </div>
  );
};
