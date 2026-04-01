'use client';
import React from 'react';
import { useApp } from '@/store';
import { TEAM_ROLE_INFO } from '@/types';
import { Users, TrendingUp, AlertTriangle, ListChecks } from 'lucide-react';

export default function TeamView() {
  const { state } = useApp();
  const { team, language } = state;
  const isAr = language === 'ar';

  const avgUtil = team.length > 0 ? Math.round(team.reduce((s, m) => s + m.capacity, 0) / team.length) : 0;
  const overloaded = team.filter(m => m.capacity >= 80).length;
  const totalTasks = team.reduce((s, m) => s + m.activeTasks, 0);

  const statsCards = [
    { labelAr: 'حجم الفريق', labelEn: 'Team Size', value: team.length, icon: Users, color: '#6366f1' },
    { labelAr: 'متوسط الاستغلال', labelEn: 'Avg Utilization', value: `${avgUtil}%`, icon: TrendingUp, color: '#3b82f6' },
    { labelAr: 'فوق الطاقة', labelEn: 'Overloaded', value: overloaded, icon: AlertTriangle, color: '#ef4444' },
    { labelAr: 'إجمالي المهام', labelEn: 'Total Tasks', value: totalTasks, icon: ListChecks, color: '#10b981' },
  ];

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <h1 style={{ fontSize: 24, fontWeight: 700 }}>{isAr ? 'الفريق' : 'Team'}</h1>

      {/* stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {statsCards.map((c, i) => {
          const Icon = c.icon;
          return (
            <div key={i} className="glass-card" style={{ padding: '20px 18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: `${c.color}20` }}>
                  <Icon size={18} style={{ color: c.color }} />
                </div>
              </div>
              <div style={{ fontSize: 26, fontWeight: 700, marginBottom: 4 }}>{c.value}</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{isAr ? c.labelAr : c.labelEn}</div>
            </div>
          );
        })}
      </div>

      {/* team grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
        {team.map(member => {
          const roleInfo = TEAM_ROLE_INFO[member.role];
          const capColor = member.capacity >= 85 ? '#ef4444' : member.capacity >= 60 ? '#f59e0b' : '#10b981';
          const capLabel = member.capacity >= 85
            ? (isAr ? 'فوق الطاقة' : 'Overloaded')
            : member.capacity >= 60
              ? (isAr ? 'مشغول' : 'Busy')
              : (isAr ? 'متاح' : 'Available');

          return (
            <div key={member.id} className="glass-card glass-card-hover" style={{ padding: 22, transition: 'all 0.2s' }}>
              {/* role icon + name */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 14, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 22, background: 'var(--bg-hover)',
                }}>
                  {roleInfo.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{isAr ? member.nameAr : member.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{isAr ? roleInfo.nameAr : roleInfo.name}</div>
                </div>
              </div>

              {/* capacity ring using conic-gradient */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                <div style={{
                  width: 90, height: 90, borderRadius: '50%', position: 'relative',
                  background: `conic-gradient(${capColor} ${member.capacity * 3.6}deg, var(--bg-hover) ${member.capacity * 3.6}deg)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <div style={{
                    width: 72, height: 72, borderRadius: '50%', background: 'var(--bg-card)',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <span style={{ fontSize: 20, fontWeight: 700, color: capColor }}>{member.capacity}%</span>
                  </div>
                </div>
              </div>

              {/* capacity label */}
              <div style={{ textAlign: 'center', marginBottom: 14 }}>
                <span style={{
                  padding: '4px 14px', borderRadius: 20, fontSize: 12, fontWeight: 600,
                  background: `${capColor}20`, color: capColor,
                }}>
                  {capLabel}
                </span>
              </div>

              {/* stats */}
              <div style={{ display: 'flex', justifyContent: 'space-around', borderTop: '1px solid var(--border-primary)', paddingTop: 14 }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 18, fontWeight: 700 }}>{member.activeProjects}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{isAr ? 'مشاريع' : 'Projects'}</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 18, fontWeight: 700 }}>{member.activeTasks}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{isAr ? 'مهام' : 'Tasks'}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
