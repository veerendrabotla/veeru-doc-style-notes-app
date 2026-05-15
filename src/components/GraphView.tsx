import React, { useMemo, useState, useCallback, useEffect } from 'react';
import { 
  ReactFlow, 
  Background, 
  Controls, 
  Panel,
  Node,
  Edge,
  Handle,
  Position,
  NodeProps,
  OnConnect,
  addEdge,
  useNodesState,
  useEdgesState,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Shield, Layout, Box, Database, Zap, AlertCircle, Focus, EyeOff, Layers, Activity, Lock, Unlock, PlayCircle, Brain, Cpu } from 'lucide-react';
import { DocNode } from '../types';

// Custom Node Types
const ArchitectureNode = ({ data, selected }: NodeProps<Node<{ node: DocNode, isImpacted?: boolean, focusMode?: boolean, intelligenceMode?: boolean }>>) => {
  const { node, isImpacted, focusMode, intelligenceMode } = data;
  
  const getIcon = () => {
    if (node.status === 'protected' || node.status === 'locked') return <Shield className="w-4 h-4 text-orange-400" />;
    switch (node.type) {
      case 'System': return <Layout className="w-4 h-4 text-blue-400" />;
      case 'Feature': return <Box className="w-4 h-4 text-purple-400" />;
      case 'Component': return <Box className="w-4 h-4 text-pink-400" />;
      default: return <Layout className="w-4 h-4 text-text-dim" />;
    }
  };

  const isProtected = node.status === 'protected' || node.status === 'locked' || node.governanceStatus === 'locked';
  
  // Intelligence Visualization Logic
  const stress = (node.couplingScore || 0) * 100;
  const health = node.healthScore || 100;
  const isHighStress = stress > 80;
  const isLowHealth = health < 70;

  const getIntelligenceOverlay = () => {
    if (!intelligenceMode) return '';
    if (isHighStress) return 'border-rose-500 bg-rose-500/10 shadow-[0_0_20px_rgba(244,63,94,0.4)] animate-pulse-slow';
    if (isLowHealth) return 'border-amber-500 bg-amber-500/10 shadow-[0_0_15px_rgba(245,158,11,0.3)]';
    return 'border-emerald-500/30 bg-emerald-500/5 opacity-60';
  };

  const criticalityGlow = node.criticalityScore > 90 
    ? 'shadow-[0_0_20px_-5px_rgba(244,63,94,0.4)]' 
    : node.criticalityScore > 70 
    ? 'shadow-[0_0_15px_-5px_rgba(245,158,11,0.3)]' 
    : '';

  // Semantic Health Visualization
  const healthColor = node.healthScore && node.healthScore < 70 ? 'text-rose-400' : 'text-emerald-400';
  const couplingWarning = node.couplingScore && node.couplingScore > 0.8;
  const hasActiveWorkflow = node.activeWorkflow && node.activeWorkflow !== 'none';

  return (
    <div className={`px-4 py-3 rounded-lg border-2 min-w-[200px] transition-all bg-panel-bg shadow-xl
      ${selected ? 'border-accent-primary ring-2 ring-accent-primary/20 scale-105' : 'border-border-subtle'}
      ${isProtected ? 'border-orange-500/50 shadow-orange-500/10' : ''}
      ${isImpacted ? 'border-rose-500 shadow-rose-500/20' : ''}
      ${couplingWarning ? 'border-amber-500/50' : ''}
      ${hasActiveWorkflow ? 'border-spacing-2 border-dashed border-emerald-500/30' : ''}
      ${getIntelligenceOverlay()}
      ${criticalityGlow}
    `}>
      <Handle type="target" position={Position.Top} className="!bg-accent-primary" />
      
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-1.5 grayscale opacity-50">
           {isProtected ? <Lock className="w-3 h-3 text-orange-500" /> : <Unlock className="w-3 h-3 text-emerald-500/50" />}
           <span className="text-[8px] font-bold text-text-dim tracking-widest">{node.id}</span>
        </div>
        <div className="flex items-center gap-1">
          {hasActiveWorkflow && (
            <div className="flex items-center gap-1 text-[8px] font-bold text-emerald-400 bg-emerald-500/5 px-1 rounded animate-pulse">
              <PlayCircle className="w-2.5 h-2.5" />
              ACTIVE
            </div>
          )}
          {node.healthScore && (
            <div className={`text-[8px] font-bold ${healthColor} bg-white/5 px-1 rounded`}>
              H: {node.healthScore}%
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className={`p-1.5 rounded bg-white/5`}>
          {getIcon()}
        </div>
        <div className="flex-1 overflow-hidden">
          <p className="text-xs font-bold text-white truncate">{node.title}</p>
          <p className="text-[9px] text-text-dim uppercase tracking-widest font-mono shrink-0">{node.type}</p>
        </div>
      </div>
      
      <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-2">
        <span className="text-[8px] font-bold px-1.5 py-0.5 rounded bg-white/5 text-text-dim">V{node.version}</span>
        <div className="flex items-center gap-1.5">
           <div className="w-12 h-1 bg-white/5 rounded-full overflow-hidden">
             <div 
               className={`h-full transition-all ${node.criticalityScore > 80 ? 'bg-rose-500' : 'bg-accent-primary'}`} 
               style={{ width: `${node.criticalityScore}%` }} 
             />
           </div>
           <span className="text-[8px] font-mono text-text-dim">{node.criticalityScore}</span>
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} className="!bg-accent-primary" />
    </div>
  );
};

const nodeTypes = {
  architecture: ArchitectureNode,
};

interface GraphViewProps {
  rootNode: DocNode;
  onNodeSelect: (id: string | null) => void;
}

export const GraphView: React.FC<GraphViewProps> = ({ rootNode, onNodeSelect }) => {
  const [focusMode, setFocusMode] = useState(false);
  const [impactSimulation, setImpactSimulation] = useState(false);
  const [intelligenceMode, setIntelligenceMode] = useState(false);
  const [virtualizationActive, setVirtualizationActive] = useState(true);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  // Convert DocNode to React Flow nodes/edges
  const initialElements = useMemo(() => {
    const rfNodes: Node[] = [];
    const rfEdges: Edge[] = [];

    const processNode = (node: DocNode, parentX = 0, parentY = 0) => {
      const nodeId = node.id;
      
      rfNodes.push({
        id: nodeId,
        type: 'architecture',
        position: { x: parentX, y: parentY },
        data: { node },
      });

      if (node.children) {
        node.children.forEach((child, index) => {
          const childX = parentX + (index - (node.children!.length - 1) / 2) * 250;
          const childY = parentY + 200;
          
          rfEdges.push({
            id: `e-${nodeId}-${child.id}`,
            source: nodeId,
            target: child.id,
            animated: node.status === 'active',
            style: { stroke: '#1f1f23', strokeWidth: 2 },
          });
          
          processNode(child, childX, childY);
        });
      }
    };

    processNode(rootNode, 400, 50);
    return { nodes: rfNodes, edges: rfEdges };
  }, [rootNode]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialElements.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialElements.edges);

  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    setSelectedNodeId(node.id);
    onNodeSelect(node.id);
  }, [onNodeSelect]);

  // Update visual states based on Focus/Impact modes
  useEffect(() => {
    setNodes((nds) => 
      nds.map((n) => {
        const isSelected = n.id === selectedNodeId;
        let isImpacted = false;
        let opacity = 1;

        if (impactSimulation && selectedNodeId) {
          // Simplistic impact: children of selected node are impacted
          const edge = edges.find(e => e.source === selectedNodeId && e.target === n.id);
          if (edge) isImpacted = true;
        }

        if (focusMode && selectedNodeId) {
          const isRelated = edges.some(e => 
            (e.source === selectedNodeId && e.target === n.id) || 
            (e.target === selectedNodeId && e.source === n.id)
          );
          if (!isSelected && !isRelated) opacity = 0.1;
        }

        return {
          ...n,
          data: { ...n.data, isImpacted, focusMode, intelligenceMode },
          style: { opacity },
        };
      })
    );

    setEdges((eds) => 
      eds.map((e) => {
        let animated = e.animated;
        let stroke = '#1f1f23';
        let opacity = 1;

        if (impactSimulation && selectedNodeId && e.source === selectedNodeId) {
          stroke = '#f43f5e';
          animated = true;
        }

        if (focusMode && selectedNodeId) {
          const isRelevant = e.source === selectedNodeId || e.target === selectedNodeId;
          if (!isRelevant) opacity = 0.1;
        }

        return { ...e, animated, style: { stroke, strokeWidth: 2, opacity } };
      })
    );
  }, [selectedNodeId, focusMode, impactSimulation, intelligenceMode, setNodes, setEdges]);

  return (
    <div className="w-full h-full bg-workspace-bg">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        fitView
        colorMode="dark"
      >
        <Background color="#1f1f23" gap={20} variant="dots" />
        <Controls className="!bg-panel-bg !border-border-subtle !fill-white" />
        
        <Panel position="top-right" className="flex flex-col gap-2">
          <div className="glass-panel p-2 rounded-lg flex flex-col gap-2">
            <button 
              onClick={() => setFocusMode(!focusMode)}
              className={`p-2 rounded flex items-center gap-2 transition-all group ${focusMode ? 'bg-accent-primary text-white' : 'hover:bg-white/5 text-text-dim hover:text-white'}`}
            >
              <Focus className="w-4 h-4" />
              <span className="text-[10px] uppercase font-bold tracking-widest">Focus Mode</span>
            </button>
            <button 
              onClick={() => setImpactSimulation(!impactSimulation)}
              className={`p-2 rounded flex items-center gap-2 transition-all ${impactSimulation ? 'bg-rose-500 text-white' : 'hover:bg-white/5 text-text-dim hover:text-white'}`}
            >
              <Zap className="w-4 h-4" />
              <span className="text-[10px] uppercase font-bold tracking-widest">Impact Sim</span>
            </button>
            <button 
              onClick={() => setIntelligenceMode(!intelligenceMode)}
              className={`p-2 rounded flex items-center gap-2 transition-all ${intelligenceMode ? 'bg-amber-500 text-white shadow-[0_0_10px_rgba(245,158,11,0.5)]' : 'hover:bg-white/5 text-text-dim hover:text-white'}`}
            >
              <Brain className="w-4 h-4" />
              <span className="text-[10px] uppercase font-bold tracking-widest">Intel Overlay</span>
            </button>
            <button 
              onClick={() => setVirtualizationActive(!virtualizationActive)}
              className={`p-2 rounded flex items-center gap-2 transition-all ${virtualizationActive ? 'bg-blue-500 text-white shadow-[0_0_10px_rgba(59,130,246,0.5)]' : 'hover:bg-white/5 text-text-dim hover:text-white'}`}
            >
              <Cpu className="w-4 h-4" />
              <span className="text-[10px] uppercase font-bold tracking-widest">Virtualization</span>
            </button>
            <div className="h-[1px] bg-border-subtle mx-1" />
            <div className="px-2 py-1 flex items-center gap-2 text-[8px] font-bold text-text-dim uppercase tracking-wider">
               <Layers className="w-3 h-3" />
               Architectural Overlays
            </div>
            <div className="flex flex-wrap gap-1 max-w-[140px] px-1">
              {['Frontend', 'Backend', 'Database', 'Security'].map(l => (
                <span key={l} className="px-1.5 py-0.5 rounded-full bg-white/5 border border-white/5 text-[8px] text-text-dim hover:border-accent-primary cursor-pointer active:bg-accent-primary">{l}</span>
              ))}
            </div>
          </div>
          
          <div className="glass-panel px-3 py-1.5 rounded-md flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-text-dim">
            <Zap className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            <span>Cognition Active</span>
          </div>
        </Panel>
      </ReactFlow>
    </div>
  );
};
