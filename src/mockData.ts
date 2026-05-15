import { DocNode } from './types';

export const MOCK_PROJECT: DocNode = {
  id: 'p1',
  type: 'Project',
  title: 'E-Commerce Platform',
  description: 'Main production platform for group retail.',
  status: 'active',
  priority: 'high',
  version: '1.0.0',
  protectionLevel: 3,
  criticalityScore: 95,
  updatedAt: '2026-05-14T20:00:00Z',
  owner: 'Arjun Dev',
  children: [
    {
      id: 'd1',
      type: 'Domain',
      title: '1. Foundation',
      description: 'Core infrastructure and common utilities.',
      status: 'locked',
      priority: 'high',
      version: '1.2.0',
      protectionLevel: 3,
      criticalityScore: 90,
      updatedAt: '2026-05-12T10:00:00Z',
      owner: 'Arjun Dev',
      children: [
        { 
          id: 's1', 
          type: 'System', 
          title: '1.1 Vision & Goals', 
          description: 'Strategic alignment and KPIs.', 
          status: 'stable', 
          priority: 'medium',
          version: '1.0.0',
          protectionLevel: 1,
          criticalityScore: 40,
          updatedAt: '2026-05-10T15:00:00Z'
        },
        { 
          id: 's2', 
          type: 'System', 
          title: '1.2 Stakeholders', 
          description: 'Entity mapping of business owners.', 
          status: 'stable', 
          priority: 'medium',
          version: '1.1.0',
          protectionLevel: 1,
          criticalityScore: 30,
          updatedAt: '2026-05-11T09:00:00Z'
        }
      ]
    },
    {
      id: 'd2',
      type: 'Domain',
      title: '2. Systems',
      description: 'Functional architectural systems.',
      status: 'active',
      priority: 'critical',
      version: '2.4.0',
      protectionLevel: 3,
      criticalityScore: 98,
      updatedAt: '2026-05-14T22:00:00Z',
      owner: 'Sarah K.',
      children: [
        { 
          id: 'sys1', 
          type: 'System', 
          title: '2.1 Authentication', 
          description: 'User login and JWT management.', 
          status: 'protected', 
          priority: 'critical',
          version: '2.1.4',
          protectionLevel: 3,
          criticalityScore: 100,
          updatedAt: '2026-05-14T18:00:00Z'
        },
        { 
          id: 'sys5', 
          type: 'System', 
          title: '2.5 Payment System', 
          description: 'Gateway integrations and transactions.', 
          status: 'protected', 
          priority: 'critical',
          version: '2.4.1',
          protectionLevel: 3,
          criticalityScore: 100,
          healthScore: 68,
          couplingScore: 0.92,
          blastRadius: 14,
          semanticTags: ['GATEWAY', 'FINANCE', 'ORCHESTRATOR'],
          activeWorkflow: 'feature_implementation',
          governanceStatus: 'locked',
          maturityLevel: 'draft',
          assignedRole: 'Lead Architect',
          updatedAt: '2026-05-14T23:00:00Z',
          owner: 'Arjun Dev',
          filePath: 'projects/ecommerce-platform/nodes/systems/payment-system.md'
        },
        { 
          id: 'sys6', 
          type: 'System', 
          title: '2.6 Notification System', 
          description: 'Email and Push notifications.', 
          status: 'active', 
          priority: 'medium',
          version: '1.8.0',
          protectionLevel: 2,
          criticalityScore: 65,
          healthScore: 92,
          couplingScore: 0.34,
          blastRadius: 4,
          semanticTags: ['UTILITY', 'SINK'],
          activeWorkflow: 'none',
          governanceStatus: 'compliant',
          maturityLevel: 'stable',
          updatedAt: '2026-05-13T14:30:00Z',
          owner: 'Sarah K.',
          filePath: 'projects/ecommerce-platform/nodes/systems/notification-system.md'
        }
      ]
    }
  ]
};
