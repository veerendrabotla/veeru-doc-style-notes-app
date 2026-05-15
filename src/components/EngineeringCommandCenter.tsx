import React from 'react';
import { 
  Activity, 
  Box, 
  CheckCircle2, 
  Clock, 
  Cpu, 
  Database, 
  ExternalLink, 
  GitBranch, 
  Layers, 
  Lock, 
  Play, 
  Shield, 
  Zap, 
  AlertCircle,
  MoreVertical,
  ChevronRight,
  Terminal,
  RefreshCw
} from 'lucide-react';
import { ExecutionPipeline, EngineeringTask } from '../types';

const TaskNode: React.FC<{ task: EngineeringTask }> = ({ task }) => {
  const statusColors = {
    pending: 'text-text-dim border-white/5 bg-white/5',
    ready: 'text-blue-400 border-blue-500/20 bg-blue-500/5',
    in_progress: 'text-amber-400 border-amber-500/20 bg-amber-500/5',
    completed: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5',
    blocked: 'text-rose-400 border-rose-500/20 bg-rose-500/5',
    failed: 'text-rose-500 border-rose-500/40 bg-rose-500/10'
  };

  return (
    <div className={`p-4 rounded-xl border transition-all ${statusColors[task.status]} flex items-start gap-3`}>
      <div className="mt-1">
        {task.status === 'completed' ? <CheckCircle2 className="w-4 h-4" /> : 
         task.status === 'blocked' ? <Lock className="w-4 h-4" /> :
         task.status === 'in_progress' ? <RefreshCw className="w-4 h-4 animate-spin" /> :
         <Clock className="w-4 h-4 opacity-50" />}
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between">
           <h4 className="text-sm font-bold">{task.title}</h4>
           <div className="flex items-center gap-1.5 grayscale opacity-50">
              <span className="text-[8px] font-mono">{task.id}</span>
           </div>
        </div>
        <p className="text-[10px] opacity-70 mt-1 leading-relaxed">{task.description}</p>
        
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/5">
           <div className="flex items-center gap-1 text-[8px] font-bold uppercase tracking-widest bg-white/5 px-1.5 py-0.5 rounded">
              <Box className="w-2.5 h-2.5" />
              {task.targetNodeId}
           </div>
           {task.assignedAgent && (
             <div className="flex items-center gap-1 text-[8px] font-bold uppercase tracking-widest bg-blue-500/10 text-blue-400 px-1.5 py-0.5 rounded">
                <Cpu className="w-2.5 h-2.5" />
                {task.assignedAgent}
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export const EngineeringCommandCenter: React.FC = () => {
  const activePipeline: ExecutionPipeline = {
    id: 'PIPE_082',
    name: 'Edge Auth Decoupling',
    goal: 'Extract auth logic from payment-gateway to improve latency and resilience.',
    status: 'orchestrating',
    progress: 45,
    tasks: [
      {
        id: 'TASK_01',
        title: 'Compute Blast Radius',
        description: 'Recursive dependency traversal of PAYMENT_CORE and AUTH_01 nodes.',
        dependencies: [],
        targetNodeId: 'ARCH_ROOT',
        status: 'completed',
        assignedAgent: 'Topology_Agent',
        validations: ['safe_propagation_limit', 'governance_seal_check']
      },
      {
        id: 'TASK_02',
        title: 'Generate Logic Blueprint',
        description: 'Drafting new edge-worker cognition markers for auth validation.',
        dependencies: ['TASK_01'],
        targetNodeId: 'AUTH_01',
        status: 'completed',
        assignedAgent: 'Blueprint_Agent',
        validations: ['semantic_consistency']
      },
      {
        id: 'TASK_03',
        title: 'Apply File Changes',
        description: 'Governed modification of edge-pipeline.ts and gateway.config.md.',
        dependencies: ['TASK_02'],
        targetNodeId: 'GATEWAY_CORE',
        status: 'in_progress',
        assignedAgent: 'Execution_Agent',
        governanceRequired: 'ARCHITECT_L4',
        validations: ['syntax_check', 'lint_enforcement']
      },
      {
        id: 'TASK_04',
        title: 'Architecture Reconciliation',
        description: 'Verify parity between filesystem state and graph topology.',
        dependencies: ['TASK_03'],
        targetNodeId: 'GLOBAL_GRAPH',
        status: 'pending',
        assignedAgent: 'Audit_Agent',
        validations: ['cognition_parity']
      }
    ]
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-end justify-between border-b border-white/5 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
               <Zap className="w-3.5 h-3.5 text-emerald-400" />
               <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">Execution Orchestrator Active</span>
            </div>
            <span className="text-[10px] font-bold text-text-dim uppercase tracking-widest font-mono">T_ID: {activePipeline.id}</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">{activePipeline.name}</h1>
          <p className="text-text-dim text-sm max-w-xl">{activePipeline.goal}</p>
        </div>
        
        <div className="flex items-center gap-4">
           <div className="text-right">
              <p className="text-[10px] font-bold text-text-dim uppercase tracking-widest leading-none mb-1">Pipeline Progress</p>
              <p className="text-lg font-bold text-white font-mono">{activePipeline.progress}%</p>
           </div>
           <div className="w-24 h-1 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 transition-all duration-1000" style={{ width: `${activePipeline.progress}%` }} />
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
           <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-text-dim">Execution Task Graph</h3>
              <div className="flex items-center gap-2">
                <button className="p-1.5 glass-panel rounded-lg hover:border-accent-primary transition-all">
                   <Play className="w-3.5 h-3.5 text-emerald-500" />
                </button>
                <button className="p-1.5 glass-panel rounded-lg">
                   <MoreVertical className="w-3.5 h-3.5 text-text-dim" />
                </button>
              </div>
           </div>

           <div className="grid gap-4">
              {activePipeline.tasks.map(task => (
                <TaskNode key={task.id} task={task} />
              ))}
           </div>

           <div className="glass-panel p-4 rounded-xl border border-white/5 bg-panel-bg/50">
              <div className="flex items-center gap-2 mb-4 text-accent-primary">
                 <Terminal className="w-4 h-4" />
                 <h4 className="text-[10px] font-bold uppercase tracking-widest font-mono">Live Execution Stream</h4>
              </div>
              <div className="space-y-2 font-mono text-[10px] text-text-dim overflow-hidden max-h-[100px]">
                 <p className="flex items-center gap-2">
                    <span className="text-white/20">[00:28:14]</span>
                    <span className="text-emerald-500">INFO</span>
                    <span>TASK_02 completed. Cognition markers validated.</span>
                 </p>
                 <p className="flex items-center gap-2">
                    <span className="text-white/20">[00:28:15]</span>
                    <span className="text-blue-500">RUN</span>
                    <span>Activating EXECUTION_AGENT for TASK_03...</span>
                 </p>
                 <p className="flex items-center gap-2 animate-pulse">
                    <span className="text-white/20">[00:28:16]</span>
                    <span className="text-amber-500">WAIT</span>
                    <span>Awaiting human approval for GATEWAY_CORE modification...</span>
                 </p>
              </div>
           </div>
        </div>

        <div className="space-y-6">
           <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4">
              <div className="flex items-center gap-2 text-accent-primary">
                 <Shield className="w-4 h-4" />
                 <h4 className="text-xs font-bold uppercase tracking-widest">Governance Gate</h4>
              </div>
              <div className="p-3 bg-orange-500/10 border border-orange-500/20 rounded-lg space-y-2">
                 <p className="text-[10px] font-bold text-orange-400 uppercase tracking-widest flex items-center gap-1.5">
                    <AlertCircle className="w-3 h-3" /> Approval Required
                 </p>
                 <p className="text-xs text-text-dim leading-relaxed">
                    TASK_03 modifies <span className="text-white font-bold">GATEWAY_CORE</span>, which is a protected Level 4 node. Human architect sign-off is mandatory.
                 </p>
              </div>
              <button className="w-full py-3 bg-emerald-500/10 hover:bg-emerald-500/20 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400 transition-all border border-emerald-500/20">
                 Sign-off Execution
              </button>
           </div>

           <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4">
              <div className="flex items-center gap-2 text-blue-400">
                 <RefreshCw className="w-4 h-4" />
                 <h4 className="text-xs font-bold uppercase tracking-widest">Reconciliation Status</h4>
              </div>
              <div className="space-y-3">
                 <div className="flex items-center justify-between">
                    <span className="text-[10px] text-text-dim">Graph Parity</span>
                    <span className="text-[10px] text-emerald-400 font-bold">Synchronized</span>
                 </div>
                 <div className="flex items-center justify-between">
                    <span className="text-[10px] text-text-dim">Semantic Drift</span>
                    <span className="text-[10px] text-emerald-400 font-bold">0.02%</span>
                 </div>
                 <div className="flex items-center justify-between">
                    <span className="text-[10px] text-text-dim">Health Delta</span>
                    <span className="text-[10px] text-emerald-400 font-bold">+0.12 (EST)</span>
                 </div>
              </div>
           </div>

           <div className="glass-panel p-6 rounded-2xl border border-white/5">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-text-dim mb-4">Active Operational Memory</h4>
              <div className="space-y-4">
                 <div className="flex items-start gap-3 opacity-60">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1" />
                    <div>
                       <p className="text-[10px] font-bold">GOV_SIGNOFF_PIPE_081</p>
                       <p className="text-[8px] text-text-dim">Completed 2h ago by Arjun Dev</p>
                    </div>
                 </div>
                 <div className="flex items-start gap-3 opacity-60">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1" />
                    <div>
                       <p className="text-[10px] font-bold">BLUEPRINT_SYNC_EXT_04</p>
                       <p className="text-[8px] text-text-dim">Completed 4h ago by AI_Runtime</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
