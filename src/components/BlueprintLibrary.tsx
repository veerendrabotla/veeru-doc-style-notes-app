import React from 'react';
import { Layers, ArrowRight, Share2, Shield, Activity, Zap } from 'lucide-react';

const BlueprintCard: React.FC<{ 
  title: string, 
  desc: string, 
  nodes: number, 
  health: number, 
  category: string,
  type: string
}> = ({ title, desc, nodes, health, category, type }) => (
  <div className="glass-panel p-5 rounded-xl border border-white/5 hover:border-accent-primary/50 transition-all group flex flex-col gap-4">
    <div className="flex items-start justify-between">
      <div className="p-2 bg-accent-primary/10 rounded-lg">
        <Layers className="w-6 h-6 text-accent-primary" />
      </div>
      <div className="text-[10px] font-bold text-text-dim bg-white/5 px-2 py-0.5 rounded border border-white/5 uppercase tracking-widest">
        {type}
      </div>
    </div>
    
    <div>
      <h3 className="text-lg font-bold text-white group-hover:text-accent-primary transition-colors">{title}</h3>
      <p className="text-xs text-text-dim mt-1.5 leading-relaxed">{desc}</p>
    </div>

    <div className="grid grid-cols-2 gap-3 mt-2">
      <div className="flex flex-col gap-1 p-2 bg-white/5 rounded-md">
        <span className="text-[8px] uppercase font-bold text-text-dim tracking-widest leading-none">Topology Depth</span>
        <span className="text-sm font-bold">{nodes} Nodes</span>
      </div>
      <div className="flex flex-col gap-1 p-2 bg-white/5 rounded-md">
        <span className="text-[8px] uppercase font-bold text-text-dim tracking-widest leading-none">Health Factor</span>
        <span className="text-sm font-bold text-emerald-400">{health}%</span>
      </div>
    </div>

    <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Share2 className="w-3.5 h-3.5 text-text-dim" />
        <span className="text-[10px] font-bold uppercase tracking-wider text-text-dim">{category}</span>
      </div>
      <button className="flex items-center gap-1.5 text-xs font-bold text-accent-primary hover:gap-2 transition-all">
        Instantiate Workspace
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  </div>
);

export const BlueprintLibrary: React.FC = () => {
  const templates = [
    { title: 'SaaS Platform Core', desc: 'Enterprise multitenant structure with unified Auth, Billing and User Management hooks.', nodes: 42, health: 94, category: 'Enterprise', type: 'Architecture Blueprint' },
    { title: 'AI Reasoning Agent', desc: 'Complex causal architecture for decision-making agents with iterative memory loops.', nodes: 28, health: 88, category: 'Intelligence', type: 'Cognition Model' },
    { title: 'Marketplace Engine', desc: 'Two-sided network topology for supply-demand orchestration and delivery tracking.', nodes: 56, health: 92, category: 'E-Commerce', type: 'System Pattern' },
    { title: 'Microservice Mesh', desc: 'High-decoupling infrastructure pattern for distributed gateway-orchestrated systems.', nodes: 34, health: 96, category: 'Infrastructure', type: 'Topology Shell' },
    { title: 'Real-time Social Feed', desc: 'Event-driven architecture optimized for high-write propagation and edge caching.', nodes: 19, health: 91, category: 'Content', type: 'Flow Blueprint' },
    { title: 'HIPP-Compliant Portal', desc: 'Security-first architecture with strict data isolation and audit-trail persistence layers.', nodes: 24, health: 100, category: 'Healthcare', type: 'Constraint Set' },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-10 animate-in fade-in duration-500">
      <div className="flex items-end justify-between border-b border-border-subtle pb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-amber-500" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-500">Cognitive Blueprint Library</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight">Reusable Architecture</h1>
          <p className="text-text-dim mt-2 text-lg max-w-2xl">Transfer engineering cognition across workspaces using structural skeletons that preserve architectural intelligence.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white/5 border border-white/5 rounded-lg px-4 py-2 flex flex-col items-center">
            <span className="text-3xl font-bold">24</span>
            <span className="text-[9px] font-bold uppercase text-text-dim tracking-widest">Active Models</span>
          </div>
          <button className="px-6 py-3 rounded-xl bg-accent-primary text-sm font-bold uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl shadow-blue-500/20">Extract New</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((t, i) => (
          <BlueprintCard key={i} {...t} />
        ))}
      </div>

      <div className="glass-panel p-8 rounded-2xl bg-accent-primary/5 border border-accent-primary/10 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-accent-primary/20 rounded-2xl flex items-center justify-center">
            <Activity className="w-8 h-8 text-accent-primary" />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-1">Architecture Auto-Discovery</h3>
            <p className="text-sm text-text-dim max-w-md leading-relaxed">The Semantic Engine has detected 3 repeated patterns in your current workspace that can be converted into reusable Blueprints.</p>
          </div>
        </div>
        <button className="px-6 py-3 rounded-lg border border-accent-primary/30 text-accent-primary text-xs font-bold uppercase tracking-widest hover:bg-accent-primary/10 transition-all">Review Suggestions</button>
      </div>
    </div>
  );
};
