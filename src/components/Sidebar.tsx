import React, { useState } from 'react';
import { ChevronRight, ChevronDown, Folder, FileText, Layout, Box, Database, Share2, Shield, Plus, Filter } from 'lucide-react';
import { DocNode } from '../types';
import { MOCK_PROJECT } from '../mockData';

interface SidebarItemProps {
  node: DocNode;
  depth: number;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ node, depth }) => {
  const [isOpen, setIsOpen] = useState(depth < 2);
  const hasChildren = node.children && node.children.length > 0;

  const getIcon = () => {
    switch (node.type) {
      case 'Domain': return <Folder className="w-4 h-4" />;
      case 'System': return <Layout className="w-4 h-4" />;
      case 'Feature': return <Box className="w-4 h-4" />;
      case 'Screen': return <Layout className="w-4 h-4" />;
      case 'Component': return <Box className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <div>
      <div 
        className={`sidebar-item group ${node.id === 'sys5' ? 'active' : ''}`}
        style={{ paddingLeft: `${depth * 12 + 12}px` }}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-2 flex-1">
          {hasChildren ? (
            isOpen ? <ChevronDown className="w-3.5 h-3.5 text-text-dim" /> : <ChevronRight className="w-3.5 h-3.5 text-text-dim" />
          ) : (
            <div className="w-3.5" />
          )}
          <span className="text-accent-primary opacity-70 group-hover:opacity-100">{getIcon()}</span>
          <span className="truncate">{node.title}</span>
        </div>
        {node.status === 'protected' && <Shield className="w-3 h-3 text-orange-500" />}
        {node.status === 'locked' && <Shield className="w-3 h-3 text-red-500" />}
      </div>
      
      {isOpen && hasChildren && node.children && (
        <div className="mt-0.5">
          {node.children.map(child => (
            <SidebarItem key={child.id} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

export const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 border-r border-border-subtle flex flex-col bg-panel-bg/50">
      <div className="p-4 flex items-center justify-between">
        <h2 className="text-xs font-bold uppercase tracking-widest text-text-dim">WORKSPACE EXPLORER</h2>
        <div className="flex items-center gap-2">
          <button className="p-1 hover:bg-white/5 rounded" title="Filter Files"><Filter className="w-3.5 h-3.5 text-text-dim" /></button>
          <button className="p-1 hover:bg-white/5 rounded" title="New File"><Plus className="w-3.5 h-3.5 text-text-dim" /></button>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto py-2 scrollbar-thin scrollbar-thumb-white/10">
        <SidebarItem node={MOCK_PROJECT} depth={0} />
      </div>

      <div className="p-4 border-t border-border-subtle mt-auto">
        <button className="w-full flex items-center gap-2 px-3 py-2 bg-accent-primary/10 text-accent-primary rounded-md text-sm font-medium hover:bg-accent-primary/20 transition-all border border-accent-primary/20">
          <Plus className="w-4 h-4" />
          <span>New Node</span>
        </button>
      </div>
    </aside>
  );
};
