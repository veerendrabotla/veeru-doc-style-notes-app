import React from 'react';
import { Search, Bell, Settings, Info, User, ChevronDown, Command, Layers } from 'lucide-react';

export const Navigation: React.FC = () => {
  return (
    <nav className="h-14 border-b border-border-subtle flex items-center justify-between px-4 bg-panel-bg z-50">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent-primary rounded-lg flex items-center justify-center">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold tracking-tight text-lg">Project Intelligence</span>
        </div>
        
        <div className="h-4 w-[1px] bg-border-subtle" />
        
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-border-subtle hover:bg-white/5 transition-colors text-sm">
          <span className="text-text-dim">E-Commerce Platform</span>
          <ChevronDown className="w-4 h-4 text-text-dim" />
        </button>
      </div>

      <div className="flex-1 max-w-xl mx-8 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-dim" />
        <input 
          type="text" 
          placeholder="Search nodes, docs, relationships..." 
          className="w-full bg-workspace-bg border border-border-subtle rounded-md pl-10 pr-4 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-accent-primary transition-all"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
          <span className="text-[10px] bg-white/5 border border-white/10 rounded px-1 text-text-dim">CMD</span>
          <span className="text-[10px] bg-white/5 border border-white/10 rounded px-1 text-text-dim">K</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-text-dim hover:text-white transition-colors" title="Blueprints Library">
          <Layers className="w-5 h-5" />
        </button>
        <button className="p-2 text-text-dim hover:text-white transition-colors" title="Notifications">
          <Bell className="w-5 h-5" />
        </button>
        <button className="p-2 text-text-dim hover:text-white transition-colors">
          <Info className="w-5 h-5" />
        </button>
        <button className="p-2 text-text-dim hover:text-white transition-colors">
          <Settings className="w-5 h-5" />
        </button>
        <div className="h-4 w-[1px] bg-border-subtle mx-1" />
        <div className="flex items-center gap-2 pl-2 cursor-pointer group">
          <div className="w-8 h-8 rounded-full bg-accent-secondary flex items-center justify-center overflow-hidden border border-border-subtle group-hover:border-accent-secondary transition-all">
            <User className="w-5 h-5 text-white" />
          </div>
          <div className="hidden lg:block">
            <p className="text-xs font-medium">Arjun Dev</p>
            <p className="text-[10px] text-text-dim">Architect</p>
          </div>
        </div>
      </div>
    </nav>
  );
};
