import React from 'react';
import { motion } from 'motion/react';
import { Activity, Shield, Layers, Code, Database, GitBranch, ArrowUpRight, TrendingUp, AlertTriangle, Zap, Play, Brain, Gauge, Network } from 'lucide-react';

const MetricCard: React.FC<{ icon: any, label: string, value: string, trend: string, color: string }> = ({ icon: Icon, label, value, trend, color }) => (
  <div className="glass-panel p-4 rounded-xl flex flex-col gap-3">
    <div className="flex items-center justify-between">
      <div className={`p-2 rounded-lg bg-${color}/10`}>
        <Icon className={`w-5 h-5 text-${color}`} />
      </div>
      <div className="flex items-center gap-1 text-[10px] font-medium text-emerald-400">
        <ArrowUpRight className="w-3 h-3" />
        <span>{trend}</span>
      </div>
    </div>
    <div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-[11px] text-text-dim uppercase tracking-wider font-semibold mt-1">{label}</p>
    </div>
  </div>
);

export const Dashboard: React.FC = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Engineering Cognition</h1>
          <p className="text-text-dim mt-1 text-sm">System-wide intelligence overview and health metrics.</p>
        </div>
        <div className="flex gap-3">
          <div className="flex flex-col items-end mr-4">
            <p className="text-[10px] font-bold text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              LOCAL RUNTIME ACTIVE
            </p>
            <p className="text-[9px] text-text-dim font-mono">WORKSPACE: ./projects/retails-v1</p>
          </div>
          <button className="px-4 py-2 rounded-lg border border-border-subtle text-sm font-medium hover:bg-white/5 transition-all outline-none">Scan Files</button>
          <button className="px-4 py-2 rounded-lg bg-accent-primary text-sm font-medium hover:bg-blue-600 transition-all outline-none shadow-lg shadow-blue-500/20">Index Workspace</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <MetricCard icon={Layers} label="Total Nodes" value="1,246" trend="+12 this week" color="blue-400" />
        <MetricCard icon={Activity} label="Systems" value="24" trend="+2 this week" color="purple-400" />
        <MetricCard icon={Zap} label="APIs" value="156" trend="+9 this week" color="amber-400" />
        <MetricCard icon={Gauge} label="Runtime Freq" value="58 FPS" trend="STABLE" color="emerald-400" />
        <MetricCard icon={Play} label="Orchestration" value="14" trend="+2 Active" color="teal-400" />
        <MetricCard icon={Network} label="Compute Fabric" value="24 SBX" trend="Distributed" color="blue-400" />
      </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
           <div className="glass-panel p-4 rounded-xl border-l-4 border-l-blue-400">
              <p className="text-[10px] font-bold text-text-dim uppercase tracking-[0.2em]">Active Protocols</p>
              <p className="text-2xl font-bold mt-1">12</p>
              <p className="text-[10px] text-emerald-400 font-bold mt-1">+2 IN LAST 24H</p>
           </div>
           <div className="glass-panel p-4 rounded-xl border-l-4 border-l-emerald-400">
              <p className="text-[10px] font-bold text-text-dim uppercase tracking-[0.2em]">Gov Compliance</p>
              <p className="text-2xl font-bold mt-1">94.2%</p>
              <div className="w-full h-1 bg-white/5 rounded-full mt-2 overflow-hidden">
                 <div className="h-full bg-emerald-500" style={{ width: '94.2%' }} />
              </div>
           </div>
           <div className="glass-panel p-4 rounded-xl border-l-4 border-l-amber-400">
              <p className="text-[10px] font-bold text-text-dim uppercase tracking-[0.2em]">Risk Exposure</p>
              <p className="text-2xl font-bold mt-1">LOW</p>
              <p className="text-[10px] text-text-dim font-bold mt-1 font-mono italic">STEADY_STATE</p>
           </div>
           <div className="glass-panel p-4 rounded-xl border-l-4 border-l-rose-400">
              <p className="text-[10px] font-bold text-text-dim uppercase tracking-[0.2em]">Architecture Drift</p>
              <p className="text-2xl font-bold mt-1">0.12</p>
              <p className="text-[10px] text-rose-400 font-bold mt-1">SKEW DETECTED</p>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel rounded-xl p-6 h-[400px] flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-bold">System Map (High Level)</h3>
              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-500/20 border border-emerald-500/50" />
                <span className="w-3 h-3 rounded-full bg-amber-500/20 border border-amber-500/50" />
                <span className="w-3 h-3 rounded-full bg-rose-500/20 border border-rose-500/50" />
              </div>
            </div>
            
            <div className="flex-1 flex items-center justify-center relative bg-workspace-bg/50 rounded-lg border border-white/5 overflow-hidden">
               {/* Simplified Radar for "Impact Density" */}
               <div className="absolute inset-0 flex items-center justify-center opacity-10">
                 <div className="w-64 h-64 border border-blue-500 rounded-full animate-ping" />
                 <div className="w-32 h-32 border border-blue-500 rounded-full animate-ping" style={{ animationDelay: '1s' }} />
               </div>
               
               <div className="flex items-center gap-12 z-10">
                <div className="flex flex-col gap-8">
                   <div className="w-32 h-16 border border-blue-500/30 bg-blue-500/10 rounded-md flex items-center justify-center text-xs font-mono">User Management</div>
                   <div className="w-32 h-16 border border-emerald-500/30 bg-emerald-500/10 rounded-md flex items-center justify-center text-xs font-mono">Auth System</div>
                </div>
                <div className="w-12 h-0.5 bg-border-subtle relative">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-border-subtle rounded-full" />
                </div>
                <div className="w-32 h-24 border border-amber-500/30 bg-amber-500/10 rounded-md flex items-center justify-center text-xs font-mono text-center">Product Catalog<br/>Storage Engine</div>
                <div className="w-12 h-0.5 bg-border-subtle relative">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-border-subtle rounded-full" />
                </div>
                <div className="flex flex-col gap-8">
                   <div className="w-32 h-16 border border-rose-500/30 bg-rose-500/10 rounded-md flex items-center justify-center text-xs font-mono">Order Management</div>
                   <div className="w-32 h-16 border border-cyan-500/30 bg-cyan-500/10 rounded-md flex items-center justify-center text-xs font-mono">Notification System</div>
                </div>
              </div>
              <p className="absolute bottom-0 right-0 text-[10px] text-text-dim">Auto-generated via Relationship Engine v1.2</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="glass-panel p-6 rounded-xl">
               <h3 className="text-sm font-bold mb-4 uppercase tracking-wider text-text-dim">Top Risky Areas</h3>
               <div className="space-y-3">
                 {[
                   { label: 'Payment Webhook', risk: 'Critical', color: 'text-rose-400' },
                   { label: 'Cart Calculation', risk: 'High', color: 'text-orange-400' },
                   { label: 'Inventory Sync', risk: 'Medium', color: 'text-amber-400' },
                   { label: 'Refund Process', risk: 'Medium', color: 'text-amber-400' },
                 ].map(item => (
                   <div className="flex items-center justify-between text-xs" key={item.label}>
                     <span>{item.label}</span>
                     <span className={`font-bold ${item.color}`}>{item.risk}</span>
                   </div>
                 ))}
               </div>
            </div>
            <div className="glass-panel p-6 rounded-xl">
               <h3 className="text-sm font-bold mb-4 uppercase tracking-wider text-text-dim">Recent Updates</h3>
               <div className="space-y-3">
                 {[
                   { label: 'Order Flow updated', time: '2h ago' },
                   { label: 'Refund API added', time: '5h ago' },
                   { label: 'Payment Schema modified', time: '1d ago' },
                   { label: 'Inventory Check added', time: '1d ago' },
                 ].map(item => (
                   <div className="flex items-center justify-between text-xs font-mono hover:text-white transition-all cursor-pointer" key={item.label}>
                     <span className="truncate pr-2">{item.label}</span>
                     <span className="text-text-dim shrink-0">{item.time}</span>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-xl text-center">
            <div className="relative inline-block">
               <svg className="w-32 h-32 -rotate-90">
                <circle cx="64" cy="64" r="56" className="fill-none stroke-white/5 stroke-[8]" />
                <circle 
                  cx="64" cy="64" r="56" 
                  className="fill-none stroke-emerald-500 stroke-[8]" 
                  strokeDasharray={`${2 * Math.PI * 56}`} 
                  strokeDashoffset={`${2 * Math.PI * 56 * (1 - 0.84)}`}
                />
               </svg>
               <div className="absolute inset-0 flex flex-col items-center justify-center">
                 <span className="text-3xl font-bold">84</span>
                 <span className="text-[10px] font-bold text-text-dim uppercase">Health Score</span>
               </div>
            </div>
            <div className="mt-6 flex justify-center gap-4 text-[10px] uppercase font-bold tracking-widest">
              <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500" /><span>Healthy</span></div>
              <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-amber-500" /><span>Warning</span></div>
              <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-rose-500" /><span>Critical</span></div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-xl border border-white/5">
             <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-text-dim">Operational Signal Engine</h3>
                <div className="flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                   <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest leading-none">ACTIVE</span>
                </div>
             </div>
             <div className="space-y-3 font-mono overflow-y-auto max-h-[500px] no-scrollbar">
                <div className="p-3 bg-white/5 border border-white/10 rounded-lg group hover:border-accent-primary transition-all">
                  <div className="flex justify-between mb-1">
                    <span className="text-[9px] text-text-dim uppercase tracking-tighter">[06:14:02]</span>
                    <span className="text-[9px] font-bold text-blue-400 uppercase tracking-widest">TELEMETRY</span>
                  </div>
                  <p className="text-[10px] leading-relaxed">
                    <span className="text-white font-bold opacity-80">Topology Sync:</span> Node AUTH_MASTER detected modification. Reconciliation verified.
                  </p>
                </div>

                <div className="p-3 bg-white/5 border border-white/10 rounded-lg group hover:border-accent-primary transition-all">
                  <div className="flex justify-between mb-1">
                    <span className="text-[9px] text-text-dim uppercase tracking-tighter">[06:12:45]</span>
                    <span className="text-[9px] font-bold text-amber-500 uppercase tracking-widest">INSIGHT</span>
                  </div>
                  <p className="text-[10px] leading-relaxed">
                    <span className="text-amber-500 font-bold opacity-80">Cognition:</span> Optimization detected in Checkout system. Standard Blueprint extraction proposed.
                  </p>
                </div>

                <div className="p-3 bg-rose-500/5 border border-rose-500/20 rounded-lg group hover:border-rose-500 transition-all shadow-[inset_0_0_10px_rgba(244,63,94,0.05)]">
                  <div className="flex justify-between mb-1">
                    <span className="text-[9px] text-text-dim uppercase tracking-tighter">[06:08:12]</span>
                    <span className="text-[9px] font-bold text-rose-400 uppercase tracking-widest">ALERT</span>
                  </div>
                  <p className="text-[10px] leading-relaxed">
                    <span className="text-rose-400 font-bold opacity-80">Drift:</span> Architectural divergence in Payment Logic (12.4%). Risk projection escalating.
                  </p>
                </div>

                <div className="p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-lg group hover:border-emerald-500 transition-all">
                  <div className="flex justify-between mb-1">
                    <span className="text-[9px] text-text-dim uppercase tracking-tighter">[05:54:21]</span>
                    <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest">ORCHESTRATION</span>
                  </div>
                  <p className="text-[10px] leading-relaxed">
                    <span className="text-emerald-400 font-bold opacity-80">Pipeline:</span> PIPE_082 successfully completed Step 2. Human sign-off required for Step 3.
                  </p>
                </div>

                <div className="p-3 bg-blue-500/5 border border-blue-500/20 rounded-lg group hover:border-blue-400 transition-all">
                  <div className="flex justify-between mb-1">
                    <span className="text-[9px] text-text-dim uppercase tracking-tighter">[05:50:12]</span>
                    <span className="text-[9px] font-bold text-blue-400 uppercase tracking-widest">FABRIC</span>
                  </div>
                  <p className="text-[10px] leading-relaxed">
                    <span className="text-blue-400 font-bold opacity-80">Sandbox:</span> SBX_094 established. Regional isolation verified for Domain: FE_Core.
                  </p>
                </div>

                <div className="p-3 bg-white/5 border border-white/10 rounded-lg opacity-40 grayscale group hover:opacity-100 hover:grayscale-0 transition-all cursor-pointer">
                  <div className="flex justify-between mb-1">
                    <span className="text-[9px] text-text-dim uppercase tracking-tighter">[05:40:02]</span>
                    <span className="text-[9px] font-bold text-text-dim uppercase tracking-widest">HISTORY</span>
                  </div>
                  <p className="text-[10px] leading-relaxed italic">
                    Snapshot CAPTURE_0442 established for Temporal Intelligence Timeline.
                  </p>
                </div>
             </div>
             <button className="w-full mt-4 text-center text-[10px] font-bold uppercase tracking-widest text-text-dim hover:text-white transition-colors py-2 border border-white/5 rounded-lg hover:bg-white/5">View Complete Signal Stream</button>
          </div>
        </div>
      </div>
    </div>
  );
};
