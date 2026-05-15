import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { GraphView } from './components/GraphView';
import { ContextPanel } from './components/ContextPanel';
import { FileText, Layout, Share2, GitBranch, History, Cpu, Layers, Zap, Brain, Network, Gauge } from 'lucide-react';
import { BlueprintLibrary } from './components/BlueprintLibrary';
import { AIAssistancePanel } from './components/AIAssistancePanel';
import { EngineeringCommandCenter } from './components/EngineeringCommandCenter';
import { IntelligenceCenter } from './components/IntelligenceCenter';
import { EngineeringFabricControlCenter } from './components/EngineeringFabricControlCenter';
import { HyperscaleMonitor } from './components/HyperscaleMonitor';
import { MOCK_PROJECT } from './mockData';

type Mode = 'DOCUMENT' | 'ARCHITECTURE' | 'RELATION' | 'DEPENDENCY' | 'TIMELINE' | 'AI_COLLABORATION' | 'EXECUTION' | 'INTELLIGENCE' | 'FABRIC' | 'HYPERSCALE' | 'BLUEPRINTS';

export default function App() {
  const [activeMode, setActiveMode] = useState<Mode>('ARCHITECTURE');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const modes = [
    { id: 'DOCUMENT', label: 'Document Mode', icon: FileText, desc: 'Local Markdown editor with YAML metadata support.' },
    { id: 'ARCHITECTURE', label: 'Architecture Mode', icon: Layout, desc: 'Visual graph runtime mapped directly from your filesystem.' },
    { id: 'RELATION', label: 'Relation Mode', icon: Share2, desc: 'Interactive relationship traversal and neighbor discovery.' },
    { id: 'DEPENDENCY', label: 'Dependency Mode', icon: GitBranch, desc: 'Impact analysis and automated dependency tracing.' },
    { id: 'TIMELINE', label: 'Timeline Mode', icon: History, desc: 'Git-integrated evolution history and change tracking.' },
    { id: 'BLUEPRINTS', label: 'Blueprint Mode', icon: Layers, desc: 'Transfer engineering cognition via reusable architecture blueprints.' },
    { id: 'AI_COLLABORATION', label: 'AI Collaboration Mode', icon: Cpu, desc: 'Deterministic engineering collaboration within structured cognition boundaries.', isFuture: false },
    { id: 'EXECUTION', label: 'Execution Mode', icon: Zap, desc: 'Deterministic engineering orchestration and pipeline coordinate.', isFuture: false },
    { id: 'INTELLIGENCE', label: 'Intelligence Mode', icon: Brain, desc: 'Continuous engineering telemetry and predictive drift analysis.' },
    { id: 'HYPERSCALE', label: 'Hyperscale Mode', icon: Gauge, desc: 'Hyperscale engineering cognition infrastructure and runtime observability.' },
    { id: 'FABRIC', label: 'Fabric Mode', icon: Network, desc: 'Deterministic engineering compute fabric and execution isolation management.' },
  ];

  return (
    <div className="flex flex-col h-screen select-none">
      <Navigation />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        
        <main className="flex-1 flex flex-col overflow-hidden bg-workspace-bg">
          {/* Workspace Controls */}
          <div className="h-12 border-b border-border-subtle flex items-center justify-between px-6 bg-panel-bg/30">
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              {modes.map(mode => (
                <button 
                  key={mode.id}
                  onClick={() => setActiveMode(mode.id as Mode)}
                  className={`flex items-center gap-2 px-4 h-12 text-[10px] uppercase font-bold tracking-widest transition-all border-b-2 relative shrink-0 ${
                    activeMode === mode.id 
                    ? 'text-white border-accent-primary bg-white/5' 
                    : 'text-text-dim border-transparent hover:text-white hover:bg-white/5'
                  }`}
                >
                  <mode.icon className={`w-3.5 h-3.5 ${activeMode === mode.id ? 'text-accent-primary' : ''}`} />
                  <span>{mode.id.replace('_', ' ')}</span>
                  {mode.isFuture && (
                    <span className="ml-1 text-[8px] opacity-50">(Future)</span>
                  )}
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-4 pl-4 border-l border-border-subtle">
               <div className="flex -space-x-2">
                 {[1, 2, 3].map(i => (
                   <div key={i} className="w-6 h-6 rounded-full border-2 border-panel-bg bg-gray-800 flex items-center justify-center overflow-hidden">
                     <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i * 123}`} alt="avatar" />
                   </div>
                 ))}
                 <div className="w-6 h-6 rounded-full border-2 border-panel-bg bg-accent-secondary flex items-center justify-center text-[10px] font-bold">+2</div>
               </div>
               <button className="px-3 py-1 bg-accent-primary/10 text-accent-primary rounded text-[10px] font-bold uppercase tracking-widest hover:bg-accent-primary/20 transition-all border border-accent-primary/20">
                 Share
               </button>
            </div>
          </div>

          {/* Mode Description Banner */}
          <div className="px-8 py-3 bg-accent-primary/5 border-b border-accent-primary/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-accent-primary/10 rounded">
                {React.createElement(modes.find(m => m.id === activeMode)?.icon || Layout, { className: "w-4 h-4 text-accent-primary" })}
              </div>
              <p className="text-[11px] text-gray-300">
                <span className="font-bold text-white mr-2 uppercase tracking-wider">{activeMode.replace('_', ' ')}:</span>
                {modes.find(m => m.id === activeMode)?.desc}
              </p>
            </div>
            <div className="flex items-center gap-4 text-[10px] text-text-dim font-mono">
               <span>PLATFORM V1.0.0</span>
               <span>•</span>
               <span>CONTEXT RESOLVED</span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar scroll-smooth">
            {activeMode === 'ARCHITECTURE' ? (
              <GraphView rootNode={MOCK_PROJECT} onNodeSelect={setSelectedNodeId} />
            ) : activeMode === 'BLUEPRINTS' ? (
              <BlueprintLibrary />
            ) : activeMode === 'AI_COLLABORATION' ? (
              <AIAssistancePanel />
            ) : activeMode === 'EXECUTION' ? (
              <EngineeringCommandCenter />
            ) : activeMode === 'INTELLIGENCE' ? (
              <IntelligenceCenter />
            ) : activeMode === 'FABRIC' ? (
              <EngineeringFabricControlCenter />
            ) : activeMode === 'HYPERSCALE' ? (
              <div className="p-8 max-w-4xl mx-auto">
                 <HyperscaleMonitor />
              </div>
            ) : (
              <Dashboard />
            )}
          </div>
        </main>

        <ContextPanel selectedNodeId={selectedNodeId} />
      </div>
    </div>
  );
}
