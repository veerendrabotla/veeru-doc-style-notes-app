import React from 'react';
import { 
  Activity, 
  Box, 
  Cpu, 
  Database, 
  GitBranch, 
  Layers, 
  Lock, 
  RefreshCw, 
  Shield, 
  Zap, 
  HardDrive,
  Network,
  Share2,
  Server,
  Terminal,
  AlertCircle
} from 'lucide-react';
import { ComputeRegion, FabricState } from '../types';

const RegionCard: React.FC<{ region: ComputeRegion }> = ({ region }) => {
  const statusColors = {
    stable: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5',
    stressed: 'text-amber-400 border-amber-500/20 bg-amber-500/5',
    reconciling: 'text-blue-400 border-blue-500/20 bg-blue-500/5',
    locked: 'text-rose-400 border-rose-500/20 bg-rose-500/5'
  };

  return (
    <div className={`p-4 rounded-xl border transition-all ${statusColors[region.status]} flex flex-col gap-3 group`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
           <div className="p-1.5 rounded-lg bg-white/5 border border-white/5">
              <Server className="w-4 h-4" />
           </div>
           <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-tight">{region.name}</h4>
              <p className="text-[8px] font-bold text-text-dim uppercase tracking-widest">{region.type} Region</p>
           </div>
        </div>
        <div className="flex flex-col items-end">
           <span className="text-[10px] font-mono font-bold">{region.resourceUsage}%</span>
           <div className="w-12 h-1 bg-white/5 rounded-full mt-1 overflow-hidden">
              <div className="h-full bg-current transition-all" style={{ width: `${region.resourceUsage}%` }} />
           </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-2">
         <div className="p-2 bg-white/5 rounded-lg border border-white/5 flex flex-col items-center">
            <span className="text-[8px] font-bold text-text-dim uppercase tracking-widest mb-1">Pipelines</span>
            <span className="text-xs font-bold font-mono">{region.activePipelines}</span>
         </div>
         <div className="p-2 bg-white/5 rounded-lg border border-white/5 flex flex-col items-center">
            <span className="text-[8px] font-bold text-text-dim uppercase tracking-widest mb-1">Isolation</span>
            <span className="text-xs font-bold font-mono text-emerald-400">{region.isolationIntegrity}%</span>
         </div>
      </div>
    </div>
  );
};

export const EngineeringFabricControlCenter: React.FC = () => {
  const regions: ComputeRegion[] = [
    { id: 'REG_01', name: 'Frontend_Core', type: 'frontend', status: 'stable', activePipelines: 4, resourceUsage: 32, isolationIntegrity: 100 },
    { id: 'REG_02', name: 'Gateway_BE', type: 'backend', status: 'stressed', activePipelines: 12, resourceUsage: 84, isolationIntegrity: 98 },
    { id: 'REG_03', name: 'Auth_Region', type: 'infra', status: 'locked', activePipelines: 0, resourceUsage: 12, isolationIntegrity: 100 },
    { id: 'REG_04', name: 'Recon_Sectors', type: 'ops', status: 'reconciling', activePipelines: 8, resourceUsage: 65, isolationIntegrity: 100 },
  ];

  const fabricState: FabricState = {
    totalSandboxes: 24,
    activeWorkloads: 18,
    queuedTasks: 42,
    reconciliationVelocity: 4.8
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-end justify-between border-b border-white/5 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20">
               <Network className="w-3.5 h-3.5 text-blue-400" />
               <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400">Engineering Compute Fabric</span>
            </div>
            <span className="text-[10px] font-bold text-text-dim uppercase tracking-widest font-mono">STATUS: DISTRIBUTED_RECONCILIATION_ACTIVE</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Fabric Control Center</h1>
          <p className="text-text-dim text-sm max-w-xl">Governed compute regions, isolated sandboxes, and parallel execution orchestration management.</p>
        </div>
        
        <div className="flex items-center gap-4">
           <div className="text-right">
              <p className="text-[10px] font-bold text-text-dim uppercase tracking-widest leading-none mb-1">Fabric Pressure</p>
              <p className="text-lg font-bold text-amber-500 font-mono">HIGH FLOW</p>
           </div>
           <div className="w-24 h-1 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500 animate-pulse" style={{ width: '74%' }} />
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col gap-2">
             <span className="text-[10px] font-bold text-text-dim uppercase tracking-widest">Active Sandboxes</span>
             <span className="text-3xl font-bold font-mono">{fabricState.totalSandboxes}</span>
             <div className="flex items-center gap-1 text-[8px] text-emerald-400 font-bold uppercase tracking-widest mt-1">
                <Shield className="w-2.5 h-2.5" /> 100% REGIONAL ISOLATION
             </div>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col gap-2">
             <span className="text-[10px] font-bold text-text-dim uppercase tracking-widest">Ongoing Workloads</span>
             <span className="text-3xl font-bold font-mono">{fabricState.activeWorkloads}</span>
             <div className="flex items-center gap-1 text-[8px] text-text-dim font-bold uppercase tracking-widest mt-1">
                <GitBranch className="w-2.5 h-2.5" /> PARALLEL BRANCHES ACTIVE
             </div>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col gap-2">
             <span className="text-[10px] font-bold text-text-dim uppercase tracking-widest">Execution Queue</span>
             <span className="text-3xl font-bold font-mono">{fabricState.queuedTasks}</span>
             <div className="flex items-center gap-1 text-[8px] text-amber-500 font-bold uppercase tracking-widest mt-1">
                <AlertCircle className="w-2.5 h-2.5" /> LATENCY ESCALATING
             </div>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col gap-2">
             <span className="text-[10px] font-bold text-text-dim uppercase tracking-widest">Recon Velocity</span>
             <span className="text-3xl font-bold font-mono">{fabricState.reconciliationVelocity} t/s</span>
             <div className="flex items-center gap-1 text-[8px] text-blue-400 font-bold uppercase tracking-widest mt-1">
                <RefreshCw className="w-2.5 h-2.5" /> INCREMENTAL SCANNING
             </div>
          </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
           <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-text-dim">Regional Compute Distribution</h3>
              <div className="flex items-center gap-2">
                <button className="px-3 py-1.5 glass-panel rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 transition-all">Balance Fabric</button>
              </div>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {regions.map(region => (
                <RegionCard key={region.id} region={region} />
              ))}
           </div>

           <div className="glass-panel p-6 rounded-2xl border border-white/5 bg-panel-bg/50">
              <div className="flex items-center justify-between mb-6">
                 <div className="flex items-center gap-2 text-blue-400">
                    <Terminal className="w-4 h-4" />
                    <h4 className="text-[10px] font-bold uppercase tracking-widest font-mono">Fabric Orchestration Stream</h4>
                 </div>
                 <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-[8px] font-bold text-text-dim uppercase tracking-widest">NODE_442_CONNECTED</span>
                 </div>
              </div>
              <div className="space-y-2 font-mono text-[11px] text-text-dim">
                 <p className="flex items-start gap-3">
                    <span className="text-white/20">[01:14:02]</span>
                    <span className="text-blue-500 font-bold">INFO</span>
                    <span>Sandbox SBX_094 established. Region: FE_CORE. Scoped to: src/components/*</span>
                 </p>
                 <p className="flex items-start gap-3">
                    <span className="text-white/20">[01:14:04]</span>
                    <span className="text-emerald-500 font-bold">RECON</span>
                    <span>Parallel reconciliation shard #4 complete. Semantic parity: 100%.</span>
                 </p>
                 <p className="flex items-start gap-3">
                    <span className="text-white/20">[01:14:06]</span>
                    <span className="text-amber-500 font-bold">WARN</span>
                    <span>Compute pressure in GATEWAY_BE region exceeding 80%. Rerouting telemetry pipelines.</span>
                 </p>
                 <p className="flex items-start gap-3 border-t border-white/5 pt-2 mt-2 opacity-50 italic">
                    <span className="text-white/20">[01:14:08]</span>
                    <span className="text-text-dim">RESIL</span>
                    <span>Checkpoint CHK_992 stored in historical operational memory.</span>
                 </p>
              </div>
           </div>
        </div>

        <div className="space-y-6">
           <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4">
              <div className="flex items-center gap-2 text-emerald-400">
                 <Shield className="w-4 h-4" />
                 <h4 className="text-xs font-bold uppercase tracking-widest">Isolation Integrity</h4>
              </div>
              <div className="space-y-4">
                 <div className="flex items-center justify-between">
                    <span className="text-[10px] text-text-dim uppercase tracking-widest font-bold">Global Seal Status</span>
                    <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">HARDENED</span>
                 </div>
                 <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold">
                       <span className="text-text-dim uppercase tracking-widest">Propagation Leakage</span>
                       <span className="text-emerald-400">0.00%</span>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                       <div className="h-full bg-emerald-500" style={{ width: '0%' }} />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold">
                       <span className="text-text-dim uppercase tracking-widest">VFS Policy Adherence</span>
                       <span className="text-emerald-400">100%</span>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                       <div className="h-full bg-emerald-500" style={{ width: '100%' }} />
                    </div>
                 </div>
              </div>
           </div>

           <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4">
              <div className="flex items-center gap-2 text-blue-400">
                 <Share2 className="w-4 h-4" />
                 <h4 className="text-xs font-bold uppercase tracking-widest">Region Interaction</h4>
              </div>
              <div className="space-y-2">
                 {[
                   { from: 'FE_Core', to: 'Gateway_BE', flow: 'High', status: 'observed' },
                   { from: 'Gateway_BE', to: 'Auth_Region', flow: 'Critical', status: 'locked' },
                   { from: 'Ops_Telemetry', to: 'Recon_Sectors', flow: 'Low', status: 'stable' }
                 ].map((link, i) => (
                    <div key={i} className="flex items-center justify-between p-2 bg-white/5 rounded-lg text-[9px] font-bold">
                       <div className="flex items-center gap-2">
                          <span className="text-white">{link.from}</span>
                          <GitBranch className="w-2.5 h-2.5 opacity-30" />
                          <span className="text-white">{link.to}</span>
                       </div>
                       <span className={link.status === 'locked' ? 'text-rose-400' : 'text-blue-400'}>{link.status.toUpperCase()}</span>
                    </div>
                 ))}
              </div>
              <p className="text-[10px] text-text-dim italic leading-relaxed pt-2">
                 Compute routing automatically adjusts regional entanglement to optimize latency and maintain security boundaries.
              </p>
           </div>
           
           <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4">
              <div className="flex items-center gap-2 text-purple-400">
                 <RefreshCw className="w-4 h-4" />
                 <h4 className="text-xs font-bold uppercase tracking-widest">Resilience Center</h4>
              </div>
              <button className="w-full py-3 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 border border-purple-500/20 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all">
                 Trigger Global Reconcile
              </button>
              <button className="w-full py-3 bg-white/5 hover:bg-white/10 text-text-dim border border-white/5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all">
                 Recover Pipeline State
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};
