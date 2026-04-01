'use client';
import React from 'react';
import { useApp } from '@/store';
import { LayoutDashboard, FileText, FolderKanban, Users, Activity, GitBranch, CheckCircle2, Bell, MessageSquare, BarChart3, PlusCircle, Settings, ChevronRight, ChevronLeft, Sparkles, Brain } from 'lucide-react';

const menuItems = [
  { id: 'dashboard', icon: LayoutDashboard, labelAr: 'لوحة التحكم', label: 'Dashboard' },
  { id: 'brief-builder', icon: PlusCircle, labelAr: 'بناء بريف جديد', label: 'New Brief', highlight: true },
  { id: 'ai-enhancer', icon: Brain, labelAr: 'المحسّن الذكي', label: 'AI Enhancer', highlight: true },
  { id: 'briefs', icon: FileText, labelAr: 'البريفات', label: 'Briefs' },
  { id: 'projects', icon: FolderKanban, labelAr: 'المشاريع', label: 'Projects' },
  { id: 'team', icon: Users, labelAr: 'الفريق والسعة', label: 'Team & Capacity' },
  { id: 'traffic', icon: Activity, labelAr: 'الترافيك والجدول', label: 'Traffic & Schedule' },
  { id: 'workflows', icon: GitBranch, labelAr: 'سير العمل', label: 'Workflows' },
  { id: 'quality', icon: CheckCircle2, labelAr: 'مراجعة الجودة', label: 'Quality Control' },
  { id: 'alerts', icon: Bell, labelAr: 'التنبيهات', label: 'Alerts' },
  { id: 'collaboration', icon: MessageSquare, labelAr: 'التعاون', label: 'Collaboration' },
  { id: 'reports', icon: BarChart3, labelAr: 'التقارير', label: 'Reports' },
];

export default function Sidebar() {
  const { state, dispatch } = useApp();
  const { currentView, sidebarOpen, alerts, language } = state;
  const unreadAlerts = alerts.filter(a => !a.read).length;

  return (
    <aside className={`fixed top-0 right-0 h-full z-40 transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'}`} style={{ background: 'var(--bg-secondary)', borderLeft: '1px solid var(--border-primary)' }}>
      <div className="flex items-center justify-between p-4 h-16" style={{ borderBottom: '1px solid var(--border-primary)' }}>
        {sidebarOpen ? (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--accent-gradient)' }}><Sparkles size={18} className="text-white" /></div>
            <span className="font-bold text-lg gradient-text">BriefOS</span>
          </div>
        ) : (
          <div className="w-10 h-10 mx-auto rounded-lg flex items-center justify-center" style={{ background: 'var(--accent-gradient)' }}><Sparkles size={18} className="text-white" /></div>
        )}
        <button onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })} className="p-1.5 rounded-lg hover:bg-white/5" style={{ color: 'var(--text-muted)' }}>
          {sidebarOpen ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>
      <nav className="p-3 space-y-1 overflow-y-auto" style={{ height: 'calc(100vh - 124px)' }}>
        {menuItems.map(item => {
          const isActive = currentView === item.id;
          const Icon = item.icon;
          return (
            <button key={item.id} onClick={() => dispatch({ type: 'SET_VIEW', payload: item.id })}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${isActive ? 'text-white' : 'hover:bg-white/5'}`}
              style={{
                background: isActive ? 'var(--accent-gradient)' : item.highlight && !isActive ? 'rgba(99,102,241,0.15)' : 'transparent',
                color: isActive ? 'white' : item.highlight ? 'var(--accent-primary)' : 'var(--text-secondary)',
                border: item.highlight && !isActive ? '1px solid rgba(99,102,241,0.3)' : '1px solid transparent',
              }}
              title={!sidebarOpen ? (language === 'ar' ? item.labelAr : item.label) : undefined}
            >
              <Icon size={20} />
              {sidebarOpen && <span className="font-medium text-sm">{language === 'ar' ? item.labelAr : item.label}</span>}
              {item.id === 'alerts' && unreadAlerts > 0 && (
                <span className="text-xs text-white px-1.5 py-0.5 rounded-full mr-auto" style={{ background: 'var(--danger)', fontSize: '10px', minWidth: '18px', textAlign: 'center' }}>{unreadAlerts}</span>
              )}
            </button>
          );
        })}
      </nav>
      <div className="absolute bottom-0 w-full p-3" style={{ borderTop: '1px solid var(--border-primary)' }}>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5" style={{ color: 'var(--text-muted)' }}>
          <Settings size={20} />
          {sidebarOpen && <span className="text-sm">{language === 'ar' ? 'الإعدادات' : 'Settings'}</span>}
        </button>
      </div>
    </aside>
  );
}
