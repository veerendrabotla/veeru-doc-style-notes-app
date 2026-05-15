import React from 'react';
import { Bot, CheckCircle2, XCircle, AlertTriangle, Info, ArrowRight, ShieldCheck, Zap, Fingerprint } from 'lucide-react';
import { AIRecommendation } from '../types';

const RecommendationCard: React.FC<{ rec: AIRecommendation }> = ({ rec }) => {
  const riskColor = 
    rec.riskLevel === 'critical' ? 'text-rose-400 border-rose-500/20 bg-rose-500/5' :
    rec.riskLevel === 'high' ? 'text-orange-400 border-orange-500/20 bg-orange-500/5' :
    rec.riskLevel === 'medium' ? 'text-amber-400 border-amber-500/20 bg-amber-500/5' :
    'text-emerald-400 border-emerald-500/20 bg-emerald-500/5';

  return (
    <div className="glass-panel p-5 rounded-xl border border-white/5 space-y-4 hover:border-accent-primary/30 transition-all group">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-white/5 rounded-lg">
            <Zap className="w-4 h-4 text-accent-primary" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white group-hover:text-accent-primary transition-colors">{rec.title}</h4>
            <div className="flex items-center gap-2 mt-0.5">
              <span className={`text-[9px] font-bold uppercase tracking-widest ${riskColor.split(' ')[0]}`}>{rec.riskLevel} RISK</span>
              <span className="text-[8px] text-text-dim border-l border-white/10 pl-2">ID: {rec.targetNodeId}</span>
            </div>
          </div>
        </div>
        <div className="text-[8px] font-mono text-text-dim bg-white/5 px-2 py-0.5 rounded flex items-center gap-1">
          <Fingerprint className="w-2.5 h-2.5" />
          {rec.traceId}
        </div>
      </div>

      <div className="p-3 bg-white/5 rounded-lg text-xs leading-relaxed text-gray-300 border-l-2 border-accent-primary/20">
        <p className="italic">" {rec.reasoning} "</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="p-2 bg-white/5 rounded-md border border-white/5">
          <span className="text-[8px] uppercase font-bold text-text-dim tracking-widest block mb-1">Health Impact</span>
          <div className="flex items-center gap-1.5">
             <span className="text-sm font-bold text-emerald-400">+{rec.healthImpact}%</span>
             <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: `${rec.healthImpact}%` }} />
             </div>
          </div>
        </div>
        <div className="p-2 bg-white/5 rounded-md border border-white/5">
          <span className="text-[8px] uppercase font-bold text-text-dim tracking-widest block mb-1">Blast Radius</span>
          <span className="text-sm font-bold">{rec.affectedNodes.length} Downstream Nodes</span>
        </div>
      </div>

      <div className="flex items-center gap-2 pt-2 border-t border-white/5">
        <button className="flex-1 py-2 px-3 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 transition-all text-emerald-400 text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 border border-emerald-500/10">
          <CheckCircle2 className="w-3.5 h-3.5" /> Approve
        </button>
        <button className="flex-1 py-2 px-3 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 transition-all text-rose-400 text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 border border-rose-500/10">
          <XCircle className="w-3.5 h-3.5" /> Reject
        </button>
      </div>
    </div>
  );
};

export const AIAssistancePanel: React.FC = () => {
  const recommendations: AIRecommendation[] = [
    {
      id: 'REC_001',
      targetNodeId: 'PAYMENT_CORE',
      type: 'architectural_improvement',
      title: 'Decouple Auth from Payment Runtime',
      reasoning: 'Current coupling score is 0.92. Moving auth validation to the Edge Pipeline reduces primary transaction latency by 140ms and isolates payment logic from auth-service outages.',
      affectedNodes: ['AUTH_01', 'GATEWAY_CORE', 'LEDGER_SYSTEM'],
      riskLevel: 'medium',
      healthImpact: 14,
      status: 'suggested',
      traceId: 'TR_72X_SEM_A'
    },
    {
      id: 'REC_002',
      targetNodeId: 'API_GATEWAY',
      type: 'security_patch',
      title: 'Enforce Governance Seal on Gateway',
      reasoning: 'API Gateway is marked as Level 4 critical but lacks an active governance lock. Implementing a Protected Seal prevents unauthorized route modifications during implementation workflow.',
      affectedNodes: ['ALL_DOWNSTREAM_APIS'],
      riskLevel: 'high',
      healthImpact: 22,
      status: 'suggested',
      traceId: 'TR_09Y_GOV_P'
    },
    {
       id: 'REC_003',
       targetNodeId: 'ORDER_MGMT',
       type: 'refactor',
       title: 'Extract Notification Side-Effects',
       reasoning: 'Order Management has excessive fan-out (7). Moving notification triggers to a dedicated event-bus pattern improves system stability and reduces blast radius of order-state changes.',
       affectedNodes: ['NOTIF_SYS', 'SMS_GATEWAY', 'EMAIL_ORCH'],
       riskLevel: 'low',
       healthImpact: 8,
       status: 'suggested',
       traceId: 'TR_11W_TOPO_X'
    }
  ];

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-end justify-between border-b border-border-subtle pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20">
               <Bot className="w-3.5 h-3.5 text-accent-primary" />
               <span className="text-[10px] font-bold uppercase tracking-widest text-accent-primary">Governed AI Runtime</span>
            </div>
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/5 px-2 py-0.5 rounded uppercase tracking-widest">Active Collaboration</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">AI Assistance Feed</h1>
          <p className="text-text-dim text-sm max-w-xl">Deterministic architecture recommendations derived from semantic graph intelligence and engineering protocols.</p>
        </div>
        
        <div className="flex items-center gap-4">
           <div className="text-right">
              <p className="text-[10px] font-bold text-text-dim uppercase tracking-widest leading-none mb-1">Context Depth</p>
              <p className="text-sm font-bold text-white">Full Architecture</p>
           </div>
           <button className="p-2 glass-panel rounded-lg hover:border-accent-primary/50 transition-all text-text-dim hover:text-white">
              <ShieldCheck className="w-5 h-5" />
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 bg-white/5 border border-white/10 rounded-xl flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-text-dim uppercase tracking-widest">Risky Nodes</p>
              <p className="text-xl font-bold">04</p>
            </div>
          </div>
          <div className="p-4 bg-white/5 border border-white/10 rounded-xl flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-accent-primary">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-text-dim uppercase tracking-widest">Opt. Suggestions</p>
              <p className="text-xl font-bold">12</p>
            </div>
          </div>
          <div className="p-4 bg-white/5 border border-white/10 rounded-xl flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-text-dim uppercase tracking-widest">Gov. Compliance</p>
              <p className="text-xl font-bold">98%</p>
            </div>
          </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between mb-2">
             <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-text-dim">Queue: Pending Recommendations</h3>
             <button className="text-[10px] font-bold text-accent-primary hover:underline">Batch Action</button>
          </div>
          {recommendations.map(rec => (
            <RecommendationCard key={rec.id} rec={rec} />
          ))}
        </div>

        <div className="space-y-6">
           <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4">
              <div className="flex items-center gap-2 text-accent-primary">
                 <Info className="w-4 h-4" />
                 <h4 className="text-xs font-bold uppercase tracking-widest">Cognition Boundary</h4>
              </div>
              <p className="text-xs text-text-dim leading-relaxed">
                The current AI operating window is restricted to <span className="text-white font-bold">Level 1 - Level 3</span> systems. modifications to infrastructure-layer nodes are locked.
              </p>
              <button className="w-full py-2 bg-white/5 hover:bg-white/10 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all">Elevate Privileges</button>
           </div>

           <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4">
              <div className="flex items-center gap-2 text-emerald-400">
                 <ShieldCheck className="w-4 h-4" />
                 <h4 className="text-xs font-bold uppercase tracking-widest">Active Governance</h4>
              </div>
              <div className="space-y-3">
                 <div className="flex items-center justify-between">
                    <span className="text-[10px] text-text-dim">Audit Trail</span>
                    <span className="text-[10px] text-emerald-400 font-bold">Enabled</span>
                 </div>
                 <div className="flex items-center justify-between">
                    <span className="text-[10px] text-text-dim">Blast Simulation</span>
                    <span className="text-[10px] text-emerald-400 font-bold">128 Nodes</span>
                 </div>
                 <div className="flex items-center justify-between">
                    <span className="text-[10px] text-text-dim">Human Sign-off</span>
                    <span className="text-[10px] text-orange-400 font-bold">Mandatory</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
