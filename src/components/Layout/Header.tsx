'use client';
import React from 'react';
import { useApp } from '@/store';
import { Bell, Search, Globe, User } from 'lucide-react';

export default function Header() {
  const { state, dispatch } = useApp();
  const { alerts, language, sidebarOpen } = state;
  const unreadAlerts = alerts.filter(a => !a.read).length;

  return (
    <header className="fixed top-0 left-0 z-30 h-16 flex items-center justify-between px-6 transition-all duration-300"
      style={{ background: 'rgba(10,10,15,0.8)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border-primary)', right: sidebarOpen ? '256px' : '80px' }}>
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <div className="relative flex-1">
          <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
          <input type="text" placeholder={language === 'ar' ? 'بحث في المشاريع والبريفات...' : 'Search projects & briefs...'} className="input-field pr-10 py-2 text-sm" style={{ background: 'var(--bg-tertiary)' }} />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button onClick={() => dispatch({ type: 'SET_LANGUAGE', payload: language === 'ar' ? 'en' : 'ar' })}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-white/5"
          style={{ color: 'var(--text-secondary)', border: '1px solid var(--border-primary)' }}>
          <Globe size={14} /><span className="text-xs font-medium">{language === 'ar' ? 'EN' : 'عربي'}</span>
        </button>
        <button onClick={() => dispatch({ type: 'SET_VIEW', payload: 'alerts' })} className="relative p-2 rounded-lg hover:bg-white/5" style={{ color: 'var(--text-secondary)' }}>
          <Bell size={20} />
          {unreadAlerts > 0 && <span className="absolute -top-0.5 -left-0.5 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center" style={{ background: 'var(--danger)', fontSize: '9px' }}>{unreadAlerts}</span>}
        </button>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ background: 'var(--bg-tertiary)' }}>
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-sm" style={{ background: 'var(--accent-gradient)' }}><User size={14} className="text-white" /></div>
          <span className="text-sm font-medium">{language === 'ar' ? 'منى الشهري' : 'Mona Al-Shehri'}</span>
        </div>
      </div>
    </header>
  );
}
