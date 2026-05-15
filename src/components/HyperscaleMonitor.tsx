import React from 'react';
import { 
  Activity, 
  Cpu, 
  Database, 
  Layers, 
  Zap, 
  Gauge, 
  BarChart3, 
  AlertCircle,
  HardDrive
} from 'lucide-react';
import { RuntimeMetrics } from '../types';

const MetricLine: React.FC<{ label: string, value: string | number, subValue?: string, color: string, progress?: number }> = ({ label, value, subValue, color, progress }) => (
  <div className="space-y-1.5">
    <div className="flex justify-between items-end">
      <div>
        <p className="text-[10px] font-bold text-text-dim uppercase tracking-widest">{label}</p>
        <p className="text-sm font-bold font-mono text-white">{value}</p>
      </div>
      {subValue && <span className={`text-[9px] font-bold ${color}`}>{subValue}</span>}
    </div>
    {progress !== undefined && (
      <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
        <div className={`h-full opacity-70 ${color.replace('text-', 'bg-')}`} style={{ width: `${progress}%` }} />
      </div>
    )}
  </div>
);

export const HyperscaleMonitor: React.FC = () => {
  const metrics: RuntimeMetrics = {
    fps: 58,
    renderLatency: 12.4,
    memoryUsage: 412,
    nodesInMemory: 1248,
    activeChunks: 8,
    telemetryThroughput: 142
  };

  return (
    <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-accent-primary">
          <Gauge className="w-4 h-4" />
          <h4 className="text-xs font-bold uppercase tracking-widest">Runtime Observability</h4>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">Optimized</span>
        </div>
      </div>

      <div className="space-y-5">
        <MetricLine 
          label="Render Frequency" 
          value={`${metrics.fps} FPS`} 
          subValue="STABLE" 
          color="text-emerald-400" 
          progress={metrics.fps / 60 * 100}
        />
        <MetricLine 
          label="Cognition Latency" 
          value={`${metrics.renderLatency}ms`} 
          subValue="LOW" 
          color="text-emerald-400" 
          progress={100 - (metrics.renderLatency / 50 * 100)}
        />
        <MetricLine 
          label="Memory footprint" 
          value={`${metrics.memoryUsage}MB`} 
          subValue="SAFE" 
          color="text-blue-400" 
          progress={metrics.memoryUsage / 1024 * 100}
        />
        <MetricLine 
          label="Telemetry Flux" 
          value={`${metrics.telemetryThroughput}/s`} 
          subValue="PEAK" 
          color="text-amber-400" 
          progress={65}
        />
      </div>

      <div className="pt-4 border-t border-white/5">
        <div className="grid grid-cols-2 gap-4">
           <div className="p-2 bg-white/5 rounded-lg border border-white/5">
              <span className="text-[8px] font-bold text-text-dim uppercase tracking-widest block mb-1">Active Chunks</span>
              <span className="text-xs font-bold text-white">{metrics.activeChunks} Sectors</span>
           </div>
           <div className="p-2 bg-white/5 rounded-lg border border-white/5">
              <span className="text-[8px] font-bold text-text-dim uppercase tracking-widest block mb-1">In-Memory Nodes</span>
              <span className="text-xs font-bold text-white">{metrics.nodesInMemory}</span>
           </div>
        </div>
      </div>

      <div className="p-3 bg-blue-500/5 border border-blue-500/20 rounded-xl space-y-2">
         <div className="flex items-center gap-2 text-blue-400">
            <Zap className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold uppercase tracking-widest leading-none">Virtualization Active</span>
         </div>
         <p className="text-[9px] text-text-dim leading-relaxed">
            Rendering 142/1248 nodes. Progressive topology loading enabled for <span className="text-white font-bold">Domain: Payments</span>.
         </p>
      </div>
    </div>
  );
};
