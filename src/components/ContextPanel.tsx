import React from 'react';
import { Target, ExternalLink, Zap, History, Shield, MoreVertical, MessageSquare, AlertCircle, Activity } from 'lucide-react';

import { DocNode } from '../types';
import { MOCK_PROJECT } from '../mockData';

interface ContextPanelProps {
  selectedNodeId: string | null;
}

export const ContextPanel: React.FC<ContextPanelProps> = ({ selectedNodeId }) => {
  const findNode = (nodes: DocNode[], id: string): DocNode | null => {
    for (const node of nodes) {
      if (node.id === id) return node;
      if (node.children) {
        const found = findNode(node.children, id);
        if (found) return found;
      }
    }
    return null;
  };

  const selectedNode = selectedNodeId ? findNode([MOCK_PROJECT], selectedNodeId) : null;

  if (!selectedNode) {
    return (
      <aside className="w-80 border-l border-border-subtle flex flex-col bg-panel-bg/50 items-center justify-center p-8 text-center">
        <Target className="w-12 h-12 text-white/5 mb-4" />
        <h3 className="text-sm font-bold text-text-dim uppercase tracking-widest">No Node Selected</h3>
        <p className="text-[11px] text-text-dim mt-2 leading-relaxed">Select a node from the graph or execution pipeline to view detailed engineering telemetry and cognition metadata.</p>
      </aside>
    );
  }

  const isProtected = selectedNode.status === 'protected' || selectedNode.status === 'locked' || selectedNode.governanceStatus === 'locked';

  return (
    <aside className="w-80 border-l border-border-subtle flex flex-col bg-panel-bg/50">
      <div className="p-4 border-b border-border-subtle flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-accent-primary" />
          <h2 className="text-xs font-bold uppercase tracking-widest text-text-dim">Node Detail View</h2>
        </div>
        <button className="p-1.5 hover:bg-white/5 rounded text-text-dim"><MoreVertical className="w-4 h-4" /></button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin scrollbar-thumb-white/10">
        <div>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Shield className="w-5 h-5 text-blue-400" />
              </div>
              <div className="overflow-hidden">
                <h3 className="text-sm font-bold truncate">{selectedNode.title}</h3>
                <p className="text-[10px] text-text-dim font-mono uppercase tracking-[0.2em]">{selectedNode.type} Node</p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              {isProtected ? (
                <div className="flex items-center gap-1.5 bg-rose-500/10 text-rose-400 px-2 py-0.5 rounded border border-rose-500/20 text-[10px] font-bold">
                  PROTECTED
                </div>
              ) : (
                <div className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 text-[10px] font-bold">
                  ACTIVE
                </div>
              )}
              <div className="text-[9px] text-text-dim font-mono">LEVEL {selectedNode.protectionLevel || 1}</div>
            </div>
          </div>
          
          <div className="mt-4 grid grid-cols-4 gap-2 text-center border-y border-border-subtle py-3">
             <div className="flex-1">
                <p className="text-[8px] text-text-dim uppercase font-bold tracking-widest mb-1">Status</p>
                <p className="text-[10px] font-bold text-emerald-400 capitalize">{selectedNode.status}</p>
             </div>
             <div className="flex-1">
                <p className="text-[8px] text-text-dim uppercase font-bold tracking-widest mb-1">Priority</p>
                <p className={`text-[10px] font-bold capitalize ${selectedNode.priority === 'high' || selectedNode.priority === 'critical' ? 'text-rose-400' : 'text-amber-500'}`}>{selectedNode.priority}</p>
             </div>
             <div className="flex-1">
                <p className="text-[8px] text-text-dim uppercase font-bold tracking-widest mb-1">Version</p>
                <p className="text-[10px] font-bold">v{selectedNode.version}</p>
             </div>
             <div className="flex-1 border-l border-white/5 pl-2">
                <p className="text-[8px] text-text-dim uppercase font-bold tracking-widest mb-1">Impact</p>
                <p className="text-[10px] font-bold text-amber-500">RADIUS {selectedNode.blastRadius || 0}</p>
             </div>
          </div>

          {selectedNode.filePath && (
            <div className="mt-4">
              <p className="text-[10px] text-text-dim uppercase font-bold tracking-widest mb-1.5">File Path</p>
              <div className="flex items-center gap-2 p-2 bg-white/5 border border-white/5 rounded-md font-mono text-[9px] text-blue-400 group cursor-pointer hover:bg-white/10 transition-all">
                 <span className="truncate flex-1">{selectedNode.filePath}</span>
                 <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all" />
              </div>
            </div>
          )}

          <div className="mt-4">
            <div className="flex items-center justify-between mb-1.5">
               <p className="text-[10px] text-text-dim uppercase font-bold tracking-widest">Description</p>
            </div>
            <div className="p-3 bg-white/5 rounded-lg border border-white/5">
              <p className="text-xs text-gray-300 leading-relaxed italic">
                "{selectedNode.description}"
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
           <div className="flex items-center justify-between">
              <p className="text-[10px] text-text-dim uppercase font-bold tracking-widest">Operational Intelligence</p>
              <Activity className="w-3.5 h-3.5 text-emerald-500" />
           </div>
           <div className="space-y-2">
              {selectedNode.activeWorkflow && selectedNode.activeWorkflow !== 'none' ? (
                <div className="p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-lg">
                  <p className="text-[8px] font-bold text-emerald-400 uppercase tracking-widest mb-1">Active Workflow</p>
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold capitalize">{selectedNode.activeWorkflow.replace('_', ' ')}</h4>
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-text-dim">45% Complete</span>
                  </div>
                  <div className="w-full h-1 bg-white/5 rounded-full mt-2 overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: '45%' }} />
                  </div>
                </div>
              ) : (
                <div className="p-3 bg-white/5 border border-white/5 rounded-lg opacity-50">
                  <p className="text-[10px] text-text-dim italic">No active engineering workflows.</p>
                </div>
              )}

              {isProtected && (
                <div className="p-3 bg-orange-500/5 border border-orange-500/20 rounded-lg">
                  <p className="text-[8px] font-bold text-orange-400 uppercase tracking-widest mb-1">Governance Lock</p>
                  <p className="text-[10px] text-gray-300">
                    Modifications restricted to <span className="text-white font-bold">{selectedNode.assignedRole || 'Architect'}</span> role.
                  </p>
                </div>
              )}

              <div className="p-3 bg-blue-500/5 border border-blue-500/20 rounded-lg">
                <p className="text-[8px] font-bold text-blue-400 uppercase tracking-widest mb-1">Next Protocol Step</p>
                <div className="flex items-center gap-2 mt-1">
                   <div className="w-2 h-2 rounded-full bg-blue-500" />
                   <p className="text-[10px] font-bold">Perform Blast Radius Verification</p>
                </div>
              </div>
           </div>
        </div>

        <div className="space-y-3">
           <div className="flex items-center justify-between">
              <p className="text-[10px] text-text-dim uppercase font-bold tracking-widest">Semantic Insights</p>
              <Zap className="w-3.5 h-3.5 text-amber-500" />
           </div>
           <div className="space-y-2">
              <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-lg">
                <p className="text-[10px] font-bold text-rose-400 mb-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> HIGH COUPLING DETECTED
                </p>
                <p className="text-[10px] text-gray-300">
                  Tight integration with Order System (0.92) makes this node rigid and prone to regression.
                </p>
              </div>
              <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                <p className="text-[10px] font-bold text-amber-500 mb-1">BLAST RADIUS WARNING</p>
                <p className="text-[10px] text-gray-300">
                  Modifying this node will impact 14 upstream features including checkout and refunds.
                </p>
              </div>
           </div>
        </div>

        <div className="space-y-3">
           <p className="text-[10px] text-text-dim uppercase font-bold tracking-widest">Inferred Categories</p>
           <div className="flex flex-wrap gap-2">
              {['FINANCE', 'GATEWAY', 'CRITICAL_INFRA', 'ORCHESTRATOR'].map(tag => (
                <span key={tag} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[9px] font-bold text-text-dim">
                  {tag}
                </span>
              ))}
           </div>
        </div>

        <div className="space-y-3">
           <p className="text-[10px] text-text-dim uppercase font-bold tracking-widest">Knowledge Clusters</p>
           <div className="space-y-2">
             <div className="p-3 glass-panel rounded-lg flex items-center justify-between cursor-pointer hover:border-accent-primary transition-all group">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                  <span className="text-xs">Order Management</span>
                </div>
                <History className="w-3.5 h-3.5 text-text-dim group-hover:text-white" />
             </div>
             <div className="p-3 glass-panel rounded-lg flex items-center justify-between cursor-pointer hover:border-accent-primary transition-all group">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                  <span className="text-xs">Stripe API (Legacy)</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-orange-400 font-bold uppercase">Deprecated</div>
             </div>
             <div className="p-3 glass-panel rounded-lg flex items-center justify-between cursor-pointer hover:border-accent-primary transition-all group">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <span className="text-xs">User Wallet System</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-text-dim group-hover:text-white" />
             </div>
           </div>
           <button className="w-full py-2 text-[10px] uppercase font-bold tracking-widest text-text-dim hover:text-white transition-colors">Analyze Dependencies</button>
        </div>

        <div className="space-y-3">
           <div className="flex items-center justify-between">
              <p className="text-[10px] text-text-dim uppercase font-bold tracking-widest">Architecture Scorecard</p>
              <Zap className="w-3.5 h-3.5 text-amber-500" />
           </div>
           <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-lg space-y-3">
              <div className="flex items-center justify-between">
                 <span className="text-[10px] text-amber-500 uppercase font-bold">Reliability</span>
                 <span className="text-xs font-bold">98.4%</span>
              </div>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                 <div className="h-full bg-emerald-500 w-[98.4%]" />
              </div>
              <div className="flex items-center justify-between">
                 <span className="text-[10px] text-amber-500 uppercase font-bold">Test Coverage</span>
                 <span className="text-xs font-bold">64.0%</span>
              </div>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                 <div className="h-full bg-amber-500 w-[64%]" />
              </div>
           </div>
        </div>

        <div className="space-y-3">
           <p className="text-[10px] text-text-dim uppercase font-bold tracking-widest">Recent Activity</p>
           <div className="relative pl-4 space-y-4 before:absolute before:left-[1px] before:top-2 before:bottom-2 before:w-[1px] before:bg-border-subtle">
              {[
                { user: 'Arjun Dev', action: 'Modified Relationship', time: '12m ago' },
                { user: 'System', action: 'Auto-indexed Documentation', time: '2h ago' },
                { user: 'Sarah K.', action: 'Updated Status to Stable', time: '5h ago' },
              ].map((activity, i) => (
                <div className="relative" key={i}>
                  <div className="absolute -left-[19px] top-1.5 w-2 h-2 rounded-full border-2 border-panel-bg bg-accent-primary" />
                  <p className="text-[11px] font-bold">{activity.action}</p>
                  <p className="text-[10px] text-text-dim">{activity.user} • {activity.time}</p>
                </div>
              ))}
           </div>
        </div>
      </div>

      <div className="p-4 border-t border-border-subtle flex items-center justify-between gap-3">
        <button className="flex-1 p-2 flex items-center justify-center gap-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all text-text-dim hover:text-white">
          <MessageSquare className="w-4 h-4" />
          <span className="text-[10px] uppercase font-bold tracking-widest">Comment</span>
        </button>
        <button className="flex-1 p-2 flex items-center justify-center gap-2 rounded-lg bg-accent-primary text-white hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/10">
          <Zap className="w-4 h-4" />
          <span className="text-[10px] uppercase font-bold tracking-widest">AI Audit</span>
        </button>
      </div>
    </aside>
  );
};
