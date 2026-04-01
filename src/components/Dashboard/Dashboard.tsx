'use client';
import React from 'react';
import { useApp } from '@/store';
import { PROJECT_TYPE_INFO, TEAM_ROLE_INFO } from '@/types';
import type { BriefStatus, ProjectStatus, Alert } from '@/types';
import {
  FileText,
  FolderKanban,
  Users,
  Clock,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  ArrowLeft,
  Zap,
  Target,
  Bell,
  PlusCircle,
} from 'lucide-react';

/* ---------- helpers ---------- */

function getStatusBadge(
  status: BriefStatus | ProjectStatus,
  isAr: boolean,
): { label: string; bg: string; color: string } {
  const map: Record<string, { en: string; ar: string; bg: string; color: string }> = {
    draft:               { en: 'Draft',              ar: 'مسودة',            bg: 'rgba(106,106,128,0.2)',  color: '#a0a0b5' },
    submitted:           { en: 'Submitted',          ar: 'مُرسل',            bg: 'rgba(99,102,241,0.2)',   color: '#818cf8' },
    reviewing:           { en: 'Reviewing',          ar: 'قيد المراجعة',     bg: 'rgba(245,158,11,0.2)',   color: '#f59e0b' },
    approved:            { en: 'Approved',           ar: 'معتمد',            bg: 'rgba(16,185,129,0.2)',   color: '#10b981' },
    needs_clarification: { en: 'Needs Clarification', ar: 'يحتاج توضيح',     bg: 'rgba(239,68,68,0.2)',    color: '#ef4444' },
    intake:              { en: 'Intake',             ar: 'استقبال',           bg: 'rgba(106,106,128,0.2)',  color: '#a0a0b5' },
    strategy:            { en: 'Strategy',           ar: 'استراتيجية',       bg: 'rgba(139,92,246,0.2)',   color: '#8b5cf6' },
    in_progress:         { en: 'In Progress',        ar: 'قيد التنفيذ',      bg: 'rgba(59,130,246,0.2)',   color: '#3b82f6' },
    review:              { en: 'Review',             ar: 'مراجعة',           bg: 'rgba(245,158,11,0.2)',   color: '#f59e0b' },
    client_review:       { en: 'Client Review',      ar: 'مراجعة العميل',    bg: 'rgba(236,72,153,0.2)',   color: '#ec4899' },
    revision:            { en: 'Revision',           ar: 'تعديلات',          bg: 'rgba(249,115,22,0.2)',   color: '#f97316' },
    delivered:           { en: 'Delivered',           ar: 'تم التسليم',       bg: 'rgba(16,185,129,0.2)',   color: '#10b981' },
    completed:           { en: 'Completed',           ar: 'مكتمل',            bg: 'rgba(16,185,129,0.25)', color: '#34d399' },
  };
  const entry = map[status] ?? { en: status, ar: status, bg: 'rgba(106,106,128,0.2)', color: '#a0a0b5' };
  return { label: isAr ? entry.ar : entry.en, bg: entry.bg, color: entry.color };
}

function scoreColor(score: number): string {
  if (score >= 90) return '#10b981';
  if (score >= 70) return '#3b82f6';
  if (score >= 50) return '#f59e0b';
  return '#ef4444';
}

function alertIcon(type: Alert['type']) {
  switch (type) {
    case 'success': return <CheckCircle2 size={16} style={{ color: 'var(--success)' }} />;
    case 'warning': return <AlertTriangle size={16} style={{ color: 'var(--warning)' }} />;
    case 'danger':  return <AlertTriangle size={16} style={{ color: 'var(--danger)' }} />;
    case 'info':
    default:        return <Bell size={16} style={{ color: 'var(--info)' }} />;
  }
}

function alertBg(type: Alert['type']): string {
  switch (type) {
    case 'success': return 'rgba(16,185,129,0.08)';
    case 'warning': return 'rgba(245,158,11,0.08)';
    case 'danger':  return 'rgba(239,68,68,0.08)';
    case 'info':
    default:        return 'rgba(59,130,246,0.08)';
  }
}

function relativeTime(dateStr: string, isAr: boolean): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  const hrs  = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 60) return isAr ? `منذ ${mins} دقيقة` : `${mins}m ago`;
  if (hrs < 24)  return isAr ? `منذ ${hrs} ساعة`   : `${hrs}h ago`;
  return isAr ? `منذ ${days} يوم` : `${days}d ago`;
}

/* ---------- component ---------- */

export default function Dashboard() {
  const { state, dispatch } = useApp();
  const { briefs, projects, team, alerts, language } = state;
  const isAr = language === 'ar';

  /* --- computed stats --- */
  const totalBriefs    = briefs.length;
  const activeProjects = projects.filter(p => !['completed', 'delivered'].includes(p.status)).length;
  const avgCapacity    = team.length > 0 ? Math.round(team.reduce((s, m) => s + m.capacity, 0) / team.length) : 0;
  const briefsThisWeek = 3; // hard-coded per spec
  const avgScore       = briefs.length > 0 ? Math.round(briefs.reduce((s, b) => s + b.completenessScore, 0) / briefs.length) : 0;
  const onTimeDelivery = 78; // hard-coded per spec

  const statsCards = [
    { titleAr: 'إجمالي البريفات', titleEn: 'Total Briefs',      value: totalBriefs,    icon: FileText,      color: '#6366f1' },
    { titleAr: 'مشاريع نشطة',    titleEn: 'Active Projects',    value: activeProjects, icon: FolderKanban,  color: '#8b5cf6' },
    { titleAr: 'استغلال الفريق',  titleEn: 'Team Utilization',   value: `${avgCapacity}%`, icon: Users,      color: '#ec4899' },
    { titleAr: 'بريفات هذا الأسبوع', titleEn: 'Briefs This Week', value: briefsThisWeek, icon: Clock,        color: '#f59e0b' },
    { titleAr: 'متوسط نقاط البريف', titleEn: 'Avg Brief Score',  value: avgScore,       icon: Target,        color: '#10b981' },
    { titleAr: 'التسليم بالموعد',  titleEn: 'On-Time Delivery',   value: `${onTimeDelivery}%`, icon: TrendingUp, color: '#3b82f6' },
  ];

  const recentBriefs  = [...briefs].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);
  const recentAlerts  = [...alerts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);
  const activeProjectsList = projects.filter(p => !['completed', 'delivered'].includes(p.status));

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* ---- welcome banner ---- */}
      <div className="glass-card" style={{ padding: '28px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 6 }}>
            {isAr ? 'مرحب\u064Bا\u060C من\u0649 \uD83D\uDC4B' : 'Welcome, Mona \uD83D\uDC4B'}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
            {isAr ? 'إليك ملخص ما يحدث اليوم في الوكالة' : "Here's what's happening in the agency today"}
          </p>
        </div>
        <button className="btn-primary" onClick={() => dispatch({ type: 'SET_VIEW', payload: 'brief-builder' })}>
          <PlusCircle size={18} />
          {isAr ? 'بريف جديد' : 'New Brief'}
        </button>
      </div>

      {/* ---- stats cards ---- */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16 }}>
        {statsCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={i} className="glass-card glass-card-hover fade-in" style={{ padding: '20px 18px', animationDelay: `${i * 0.05}s` }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: `${card.color}22` }}>
                  <Icon size={20} style={{ color: card.color }} />
                </div>
                <Zap size={14} style={{ color: 'var(--text-muted)' }} />
              </div>
              <div style={{ fontSize: 26, fontWeight: 700, marginBottom: 4 }}>{card.value}</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{isAr ? card.titleAr : card.titleEn}</div>
            </div>
          );
        })}
      </div>

      {/* ---- main grid (briefs + sidebar) ---- */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20 }}>
        {/* left column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* recent briefs */}
          <div className="glass-card" style={{ padding: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
              <h2 style={{ fontSize: 17, fontWeight: 600 }}>{isAr ? 'آخر البريفات' : 'Recent Briefs'}</h2>
              <button className="btn-secondary" style={{ padding: '6px 14px', fontSize: 12 }}
                onClick={() => dispatch({ type: 'SET_VIEW', payload: 'briefs' })}>
                {isAr ? 'عرض الكل' : 'View All'} <ArrowLeft size={14} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {recentBriefs.map(brief => {
                const typeInfo = PROJECT_TYPE_INFO[brief.projectType];
                const badge    = getStatusBadge(brief.status, isAr);
                const sc       = scoreColor(brief.completenessScore);
                return (
                  <div key={brief.id} className="glass-card-hover"
                    onClick={() => { dispatch({ type: 'SELECT_BRIEF', payload: brief.id }); dispatch({ type: 'SET_VIEW', payload: 'briefs' }); }}
                    style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderRadius: 12, cursor: 'pointer', background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)', transition: 'all 0.2s' }}>
                    {/* type icon */}
                    <div style={{ width: 42, height: 42, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, background: `${typeInfo.color}20` }}>
                      {typeInfo.icon}
                    </div>
                    {/* info */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {brief.companyName}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                        {isAr ? typeInfo.nameAr : typeInfo.name} &middot; {brief.clientName}
                      </div>
                    </div>
                    {/* status */}
                    <span className="status-badge" style={{ background: badge.bg, color: badge.color }}>{badge.label}</span>
                    {/* score ring */}
                    <div className="score-ring" style={{ width: 46, height: 46, fontSize: 13, border: `3px solid ${sc}`, color: sc, flexShrink: 0 }}>
                      {brief.completenessScore}%
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* active projects */}
          <div className="glass-card" style={{ padding: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
              <h2 style={{ fontSize: 17, fontWeight: 600 }}>{isAr ? 'المشاريع النشطة' : 'Active Projects'}</h2>
              <button className="btn-secondary" style={{ padding: '6px 14px', fontSize: 12 }}
                onClick={() => dispatch({ type: 'SET_VIEW', payload: 'projects' })}>
                {isAr ? 'عرض الكل' : 'View All'} <ArrowLeft size={14} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {activeProjectsList.map(proj => {
                const typeInfo = PROJECT_TYPE_INFO[proj.type];
                const badge    = getStatusBadge(proj.status, isAr);
                return (
                  <div key={proj.id} className="glass-card-hover"
                    onClick={() => { dispatch({ type: 'SELECT_PROJECT', payload: proj.id }); dispatch({ type: 'SET_VIEW', payload: 'projects' }); }}
                    style={{ padding: '16px 18px', borderRadius: 12, cursor: 'pointer', background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)', transition: 'all 0.2s' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{ fontSize: 18 }}>{typeInfo.icon}</span>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 14 }}>{isAr ? proj.nameAr : proj.name}</div>
                          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{proj.client}</div>
                        </div>
                      </div>
                      <span className="status-badge" style={{ background: badge.bg, color: badge.color }}>{badge.label}</span>
                    </div>
                    {/* progress */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ flex: 1, height: 6, borderRadius: 3, background: 'var(--bg-hover)' }}>
                        <div style={{ width: `${proj.progress}%`, height: '100%', borderRadius: 3, background: typeInfo.color, transition: 'width 0.4s' }} />
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 600, color: typeInfo.color, minWidth: 36, textAlign: 'center' }}>{proj.progress}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* right sidebar column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* team capacity */}
          <div className="glass-card" style={{ padding: 24 }}>
            <h2 style={{ fontSize: 17, fontWeight: 600, marginBottom: 16 }}>{isAr ? 'سعة الفريق' : 'Team Capacity'}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {team.map(member => {
                const roleInfo = TEAM_ROLE_INFO[member.role];
                const capColor = member.capacity >= 85 ? 'var(--danger)' : member.capacity >= 60 ? 'var(--warning)' : 'var(--success)';
                return (
                  <div key={member.id}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 16 }}>{member.avatar}</span>
                        <div>
                          <span style={{ fontSize: 13, fontWeight: 600 }}>{isAr ? member.nameAr : member.name}</span>
                          <span style={{ fontSize: 11, color: 'var(--text-muted)', marginRight: 6, marginLeft: 6 }}>
                            {isAr ? roleInfo.nameAr : roleInfo.name}
                          </span>
                        </div>
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 700, color: capColor }}>{member.capacity}%</span>
                    </div>
                    <div style={{ height: 5, borderRadius: 3, background: 'var(--bg-hover)' }}>
                      <div style={{ width: `${member.capacity}%`, height: '100%', borderRadius: 3, background: capColor, transition: 'width 0.4s' }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* recent alerts */}
          <div className="glass-card" style={{ padding: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <h2 style={{ fontSize: 17, fontWeight: 600 }}>{isAr ? 'آخر التنبيهات' : 'Recent Alerts'}</h2>
              <button className="btn-secondary" style={{ padding: '5px 12px', fontSize: 11 }}
                onClick={() => dispatch({ type: 'SET_VIEW', payload: 'alerts' })}>
                {isAr ? 'الكل' : 'All'} <ArrowLeft size={12} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {recentAlerts.map(alert => (
                <div key={alert.id}
                  onClick={() => dispatch({ type: 'MARK_ALERT_READ', payload: alert.id })}
                  style={{
                    display: 'flex', alignItems: 'flex-start', gap: 10, padding: '12px 14px', borderRadius: 10,
                    background: alertBg(alert.type), cursor: 'pointer', opacity: alert.read ? 0.6 : 1, transition: 'opacity 0.2s',
                    border: `1px solid ${alert.read ? 'transparent' : 'var(--border-primary)'}`,
                  }}>
                  <div style={{ marginTop: 2, flexShrink: 0 }}>{alertIcon(alert.type)}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 2 }}>{isAr ? alert.titleAr : alert.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {isAr ? alert.messageAr : alert.message}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{relativeTime(alert.createdAt, isAr)}</div>
                  </div>
                  {!alert.read && <div style={{ width: 8, height: 8, borderRadius: 4, background: 'var(--accent-primary)', flexShrink: 0, marginTop: 4 }} />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
