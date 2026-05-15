export type NodeType = 
  | 'Workspace' 
  | 'Organization' 
  | 'Project' 
  | 'Domain' 
  | 'System' 
  | 'Feature' 
  | 'Module' 
  | 'Screen' 
  | 'Component' 
  | 'Logic';

export type NodeStatus = 'draft' | 'planning' | 'active' | 'stable' | 'deprecated' | 'protected' | 'locked';
export type NodePriority = 'low' | 'medium' | 'high' | 'critical';
export type ProtectionLevel = 1 | 2 | 3 | 4;

export interface DocNode {
  id: string;
  type: NodeType;
  title: string;
  description: string;
  status: NodeStatus;
  priority: NodePriority;
  version: string;
  protectionLevel: ProtectionLevel;
  criticalityScore: number; // 0-100
  parentId?: string;
  children?: DocNode[];
  dependencies?: string[]; // IDs
  relationships?: Array<{ targetId: string; type: string }>;
  owner?: string;
  updatedAt: string;
  filePath?: string; // Path in the local filesystem
  
  // Semantic Intelligence Fields
  healthScore?: number; // 0-100
  couplingScore?: number; // 0.0 - 1.0
  blastRadius?: number; // Integer (count of affected nodes)
  semanticTags?: string[]; // Auto-inferred tags

  // Operational & Governance Fields
  activeWorkflow?: 'feature_implementation' | 'arch_modification' | 'security_audit' | 'none';
  governanceStatus?: 'open' | 'locked' | 'review_required' | 'compliant';
  maturityLevel?: 'spec' | 'draft' | 'validating' | 'stable';
  assignedRole?: string;
  protocolWarnings?: string[];
}

export interface AIRecommendation {
  id: string;
  targetNodeId: string;
  type: 'architectural_improvement' | 'security_patch' | 'governance_alignment' | 'refactor';
  title: string;
  reasoning: string;
  affectedNodes: string[]; // IDs
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  healthImpact: number; // predicted delta
  status: 'suggested' | 'approved' | 'rejected' | 'implemented';
  traceId: string;
}

export interface EngineeringTask {
  id: string;
  title: string;
  description: string;
  dependencies: string[]; // Task IDs
  targetNodeId: string;
  status: 'pending' | 'ready' | 'in_progress' | 'completed' | 'blocked' | 'failed';
  assignedAgent?: string;
  governanceRequired?: string;
  validations: string[];
}

export interface ExecutionPipeline {
  id: string;
  name: string;
  goal: string;
  tasks: EngineeringTask[];
  status: 'drafting' | 'simulating' | 'approving' | 'orchestrating' | 'reconciling' | 'completed';
  progress: number;
}

export interface IntelligenceSignal {
  id: string;
  type: 'anomaly' | 'alert' | 'insight' | 'forecast';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  timestamp: string;
  affectedNodes: string[];
  remediation?: string;
}

export interface TelemetrySnapshot {
  timestamp: string;
  healthScore: number;
  riskScore: number;
  activeWorkflows: number;
  couplingIndex: number;
}

export interface RuntimeMetrics {
  fps: number;
  renderLatency: number; // ms
  memoryUsage: number; // MB
  nodesInMemory: number;
  activeChunks: number;
  telemetryThroughput: number; // signals/sec
}

export interface ComputeRegion {
  id: string;
  name: string;
  type: 'frontend' | 'backend' | 'infra' | 'data' | 'ops';
  status: 'stable' | 'stressed' | 'reconciling' | 'locked';
  activePipelines: number;
  resourceUsage: number; // 0-100
  isolationIntegrity: number; // 0-100
}

export interface FabricState {
  totalSandboxes: number;
  activeWorkloads: number;
  queuedTasks: number;
  reconciliationVelocity: number; // tasks/sec
  lastFailover?: string;
}
