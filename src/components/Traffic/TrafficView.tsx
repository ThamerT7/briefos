'use client';
import React, { useMemo } from 'react';
import { useApp } from '@/store';
import { PROJECT_TYPE_INFO, TEAM_ROLE_INFO } from '@/types';
import { AlertTriangle, Clock, TrendingDown } from 'lucide-react';

/* ---------- helpers ---------- */

function seededRandom(seed: number) {
  let x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function daysLeft(d: string) {
  return Math.max(0, Math.ceil((new Date(d).getTime() - Date.now()) / 86400000));
}

function daysBetween(a: string, b: string) {
  return Math.max(1, Math.ceil((new Date(b).getTime() - new Date(a).getTime()) / 86400000));
}

function elapsedPct(start: string, end: string) {
  const total = daysBetween(start, end);
  const elapsed = Math.max(0, Math.ceil((Date.now() - new Date(start).getTime()) / 86400000));
  return Math.min(100, Math.round((elapsed / total) * 100));
}

function cellColor(hours: number): string {
  if (hours >= 7) return 'rgba(239,68,68,0.25)';
  if (hours >= 6) return 'rgba(245,158,11,0.2)';
  return 'rgba(16,185,129,0.15)';
}

function cellTextColor(hours: number): string {
  if (hours >= 7) return '#ef4444';
  if (hours >= 6) return '#f59e0b';
  return '#10b981';
}

/* ---------- component ---------- */

export default function TrafficView() {
  const { state } = useApp();
  const { team, projects, language } = state;
  const isAr = language === 'ar';

  const weekDays = isAr
    ? ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس']
    : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu'];

  /* generate weekly capacity table data */
  const weeklyData = useMemo(() => {
    return team.map((member, mi) => {
      const days = weekDays.map((_, di) => {
        const h = Math.floor(seededRandom(mi * 10 + di + 7) * 5) + 4; // 4-8
        return h;
      });
      const total = days.reduce((s, d) => s + d, 0);
      return { member, days, total };
    });
  }, [team]);

  const bottlenecks = team.filter(m => m.capacity >= 80);
  const activeProjects = projects.filter(p => !['completed', 'delivered'].includes(p.status));

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <h1 style={{ fontSize: 24, fontWeight: 700 }}>{isAr ? 'إدارة الترافيك' : 'Traffic Management'}</h1>

      {/* weekly capacity table */}
      <div className="glass-card" style={{ padding: 24 }}>
        <h2 style={{ fontSize: 17, fontWeight: 600, marginBottom: 18 }}>{isAr ? 'السعة الأسبوعية' : 'Weekly Capacity'}</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'right', padding: '10px 14px', borderBottom: '1px solid var(--border-primary)', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  {isAr ? 'العضو' : 'Member'}
                </th>
                {weekDays.map(d => (
                  <th key={d} style={{ textAlign: 'center', padding: '10px 14px', borderBottom: '1px solid var(--border-primary)', color: 'var(--text-secondary)', fontWeight: 600 }}>
                    {d}
                  </th>
                ))}
                <th style={{ textAlign: 'center', padding: '10px 14px', borderBottom: '1px solid var(--border-primary)', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  {isAr ? 'الإجمالي' : 'Total'}
                </th>
              </tr>
            </thead>
            <tbody>
              {weeklyData.map(row => {
                const roleInfo = TEAM_ROLE_INFO[row.member.role];
                return (
                  <tr key={row.member.id}>
                    <td style={{ padding: '10px 14px', borderBottom: '1px solid var(--border-primary)', whiteSpace: 'nowrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span>{roleInfo.icon}</span>
                        <span style={{ fontWeight: 600 }}>{isAr ? row.member.nameAr : row.member.name}</span>
                      </div>
                    </td>
                    {row.days.map((h, di) => (
                      <td key={di} style={{
                        textAlign: 'center', padding: '10px 14px', borderBottom: '1px solid var(--border-primary)',
                        background: cellColor(h), color: cellTextColor(h), fontWeight: 700, borderRadius: 0,
                      }}>
                        {h}{isAr ? 'س' : 'h'}
                      </td>
                    ))}
                    <td style={{
                      textAlign: 'center', padding: '10px 14px', borderBottom: '1px solid var(--border-primary)',
                      fontWeight: 700, color: row.total >= 35 ? '#ef4444' : row.total >= 30 ? '#f59e0b' : '#10b981',
                    }}>
                      {row.total}{isAr ? 'س' : 'h'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* project timeline */}
      <div className="glass-card" style={{ padding: 24 }}>
        <h2 style={{ fontSize: 17, fontWeight: 600, marginBottom: 18 }}>{isAr ? 'الجدول الزمني للمشاريع' : 'Project Timeline'}</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {activeProjects.map(proj => {
            const typeInfo = PROJECT_TYPE_INFO[proj.type];
            const elapsed = elapsedPct(proj.startDate, proj.dueDate);
            const dl = daysLeft(proj.dueDate);
            const behind = proj.progress < elapsed - 10;

            return (
              <div key={proj.id} style={{ background: 'var(--bg-tertiary)', padding: 18, borderRadius: 12, border: '1px solid var(--border-primary)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 18 }}>{typeInfo.icon}</span>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{isAr ? proj.nameAr : proj.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                        {new Date(proj.startDate).toLocaleDateString('ar-SA', { month: 'short', day: 'numeric' })}
                        {' → '}
                        {new Date(proj.dueDate).toLocaleDateString('ar-SA', { month: 'short', day: 'numeric' })}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    {behind && (
                      <span style={{
                        padding: '4px 10px', borderRadius: 8, fontSize: 11, fontWeight: 600,
                        background: 'rgba(239,68,68,0.15)', color: '#ef4444',
                        display: 'flex', alignItems: 'center', gap: 4,
                      }}>
                        <TrendingDown size={12} />
                        {isAr ? 'متأخر' : 'Behind'}
                      </span>
                    )}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: dl <= 5 ? '#ef4444' : 'var(--text-muted)' }}>
                      <Clock size={13} />
                      {dl} {isAr ? 'يوم' : 'd'}
                    </div>
                  </div>
                </div>

                {/* timeline bar */}
                <div style={{ position: 'relative', height: 24, borderRadius: 6, background: 'var(--bg-hover)', overflow: 'hidden' }}>
                  {/* elapsed overlay */}
                  <div style={{
                    position: 'absolute', top: 0, right: 0, height: '100%', width: `${elapsed}%`,
                    background: 'rgba(255,255,255,0.04)', borderLeft: '2px dashed rgba(255,255,255,0.15)',
                  }} />
                  {/* progress bar */}
                  <div style={{
                    position: 'absolute', top: 4, right: 4, height: 16, borderRadius: 4,
                    width: `${Math.max(2, proj.progress)}%`,
                    background: behind ? '#ef4444' : typeInfo.color,
                    transition: 'width 0.4s',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <span style={{ fontSize: 10, fontWeight: 700, color: '#fff' }}>
                      {proj.progress}%
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* bottleneck alerts */}
      {bottlenecks.length > 0 && (
        <div className="glass-card" style={{ padding: 24 }}>
          <h2 style={{ fontSize: 17, fontWeight: 600, marginBottom: 18, display: 'flex', alignItems: 'center', gap: 8, color: '#ef4444' }}>
            <AlertTriangle size={18} />
            {isAr ? 'تنبيهات الاختناق' : 'Bottleneck Alerts'}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {bottlenecks.map(member => {
              const roleInfo = TEAM_ROLE_INFO[member.role];
              return (
                <div key={member.id} style={{
                  display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderRadius: 10,
                  background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)',
                }}>
                  <span style={{ fontSize: 20 }}>{roleInfo.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{isAr ? member.nameAr : member.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                      {isAr ? roleInfo.nameAr : roleInfo.name} &middot;
                      {member.activeProjects} {isAr ? 'مشاريع' : 'projects'} &middot;
                      {member.activeTasks} {isAr ? 'مهام' : 'tasks'}
                    </div>
                  </div>
                  <div style={{
                    padding: '6px 14px', borderRadius: 20, fontSize: 13, fontWeight: 700,
                    background: 'rgba(239,68,68,0.15)', color: '#ef4444',
                  }}>
                    {member.capacity}%
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
