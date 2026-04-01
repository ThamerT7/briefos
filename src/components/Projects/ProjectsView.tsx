'use client';
import React from 'react';
import { useApp } from '@/store';
import { PROJECT_TYPE_INFO, TEAM_ROLE_INFO } from '@/types';
import type { ProjectStatus, Priority, Project } from '@/types';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Calendar,
  Timer,
  RotateCcw,
  AlertCircle,
  Lock,
  Users,
} from 'lucide-react';

/* ---------- helpers ---------- */

const STATUS_MAP: Record<string, { en: string; ar: string; bg: string; color: string }> = {
  intake:        { en: 'Intake',         ar: 'استقبال',        bg: 'rgba(106,106,128,0.2)', color: '#a0a0b5' },
  strategy:      { en: 'Strategy',       ar: 'استراتيجية',     bg: 'rgba(139,92,246,0.2)',  color: '#8b5cf6' },
  in_progress:   { en: 'In Progress',    ar: 'قيد التنفيذ',    bg: 'rgba(59,130,246,0.2)',  color: '#3b82f6' },
  review:        { en: 'Review',         ar: 'مراجعة',         bg: 'rgba(245,158,11,0.2)',  color: '#f59e0b' },
  client_review: { en: 'Client Review',  ar: 'مراجعة العميل',  bg: 'rgba(236,72,153,0.2)',  color: '#ec4899' },
  revision:      { en: 'Revision',       ar: 'تعديلات',        bg: 'rgba(249,115,22,0.2)',  color: '#f97316' },
  delivered:     { en: 'Delivered',       ar: 'تم التسليم',     bg: 'rgba(16,185,129,0.2)',  color: '#10b981' },
  completed:     { en: 'Completed',       ar: 'مكتمل',          bg: 'rgba(16,185,129,0.25)', color: '#34d399' },
};

const PRIORITY_MAP: Record<Priority, { en: string; ar: string; color: string }> = {
  low:    { en: 'Low',    ar: 'منخفض', color: '#6a6a80' },
  medium: { en: 'Medium', ar: 'متوسط', color: '#3b82f6' },
  high:   { en: 'High',   ar: 'عالي',   color: '#f59e0b' },
  urgent: { en: 'Urgent', ar: 'عاجل',   color: '#ef4444' },
};

function getStatusBadge(status: ProjectStatus, isAr: boolean) {
  const e = STATUS_MAP[status] ?? { en: status, ar: status, bg: 'rgba(106,106,128,0.2)', color: '#a0a0b5' };
  return { label: isAr ? e.ar : e.en, bg: e.bg, color: e.color };
}

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('ar-SA', { month: 'short', day: 'numeric' });
}

function daysLeft(d: string) {
  return Math.max(0, Math.ceil((new Date(d).getTime() - Date.now()) / 86400000));
}

/* ---------- component ---------- */

export default function ProjectsView() {
  const { state, dispatch } = useApp();
  const { projects, team, language, selectedProject } = state;
  const isAr = language === 'ar';

  const detail = selectedProject ? projects.find(p => p.id === selectedProject) : null;

  if (detail) return <ProjectDetail project={detail} team={team} isAr={isAr} dispatch={dispatch} />;

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <h1 style={{ fontSize: 24, fontWeight: 700 }}>{isAr ? 'المشاريع' : 'Projects'}</h1>

      {/* project grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 16 }}>
        {projects.map(proj => {
          const typeInfo = PROJECT_TYPE_INFO[proj.type];
          const badge = getStatusBadge(proj.status, isAr);
          const pri = PRIORITY_MAP[proj.priority];
          const dl = daysLeft(proj.dueDate);
          const memberObjs = team.filter(m => proj.teamMembers.includes(m.id));

          return (
            <div
              key={proj.id}
              className="glass-card glass-card-hover"
              onClick={() => dispatch({ type: 'SELECT_PROJECT', payload: proj.id })}
              style={{ padding: 22, cursor: 'pointer', transition: 'all 0.2s' }}
            >
              {/* top row */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12, display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontSize: 20, background: `${typeInfo.color}20`,
                  }}>
                    {typeInfo.icon}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 2 }}>{isAr ? proj.nameAr : proj.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{proj.client}</div>
                  </div>
                </div>
              </div>

              {/* badges */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
                <span className="status-badge" style={{ background: badge.bg, color: badge.color }}>{badge.label}</span>
                <span className="status-badge" style={{ background: `${pri.color}20`, color: pri.color }}>
                  {isAr ? pri.ar : pri.en}
                </span>
              </div>

              {/* progress */}
              <div style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 12, color: 'var(--text-secondary)' }}>
                  <span>{isAr ? 'التقدم' : 'Progress'}</span>
                  <span style={{ fontWeight: 700, color: typeInfo.color }}>{proj.progress}%</span>
                </div>
                <div style={{ height: 6, borderRadius: 3, background: 'var(--bg-hover)' }}>
                  <div style={{ width: `${proj.progress}%`, height: '100%', borderRadius: 3, background: typeInfo.color, transition: 'width 0.4s' }} />
                </div>
              </div>

              {/* footer */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: dl <= 5 ? '#ef4444' : 'var(--text-muted)' }}>
                  <Calendar size={13} />
                  {fmtDate(proj.dueDate)} ({dl} {isAr ? 'يوم' : 'd'})
                </div>
                {/* team member icons */}
                <div style={{ display: 'flex' }}>
                  {memberObjs.slice(0, 4).map((m, i) => (
                    <div key={m.id} style={{
                      width: 28, height: 28, borderRadius: 14, background: 'var(--bg-hover)',
                      border: '2px solid var(--bg-card)', display: 'flex', alignItems: 'center',
                      justifyContent: 'center', fontSize: 13, marginLeft: i > 0 ? -8 : 0,
                    }}>
                      {m.avatar}
                    </div>
                  ))}
                  {memberObjs.length > 4 && (
                    <div style={{
                      width: 28, height: 28, borderRadius: 14, background: 'var(--bg-hover)',
                      border: '2px solid var(--bg-card)', display: 'flex', alignItems: 'center',
                      justifyContent: 'center', fontSize: 10, color: 'var(--text-muted)', marginLeft: -8,
                    }}>
                      +{memberObjs.length - 4}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- detail ---------- */

function ProjectDetail({
  project: p,
  team,
  isAr,
  dispatch,
}: {
  project: Project;
  team: any[];
  isAr: boolean;
  dispatch: React.Dispatch<any>;
}) {
  const typeInfo = PROJECT_TYPE_INFO[p.type];
  const badge = getStatusBadge(p.status, isAr);
  const dl = daysLeft(p.dueDate);
  const memberObjs = team.filter((m: any) => p.teamMembers.includes(m.id));

  const quickStats = [
    { labelAr: 'تاريخ البدء', labelEn: 'Start Date', value: fmtDate(p.startDate), icon: Calendar, color: '#6366f1' },
    { labelAr: 'الموعد النهائي', labelEn: 'Deadline', value: `${fmtDate(p.dueDate)} (${dl} ${isAr ? 'يوم' : 'd'})`, icon: Clock, color: dl <= 5 ? '#ef4444' : '#f59e0b' },
    { labelAr: 'الساعات', labelEn: 'Hours', value: `${p.actualHours} / ${p.estimatedHours}`, icon: Timer, color: '#3b82f6' },
    { labelAr: 'التعديلات', labelEn: 'Revisions', value: p.revisionCount, icon: RotateCcw, color: '#ec4899' },
  ];

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* back */}
      <button className="btn-secondary" style={{ alignSelf: 'flex-start', padding: '8px 18px', fontSize: 13 }}
        onClick={() => dispatch({ type: 'SELECT_PROJECT', payload: null })}>
        <ArrowRight size={16} />
        {isAr ? 'العودة للمشاريع' : 'Back to Projects'}
      </button>

      {/* header */}
      <div className="glass-card" style={{ padding: '24px 28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
          <div style={{
            width: 52, height: 52, borderRadius: 14, display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: 24, background: `${typeInfo.color}20`,
          }}>
            {typeInfo.icon}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
              <h2 style={{ fontSize: 22, fontWeight: 700 }}>{isAr ? p.nameAr : p.name}</h2>
              <span className="status-badge" style={{ background: badge.bg, color: badge.color }}>{badge.label}</span>
            </div>
            <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{p.client}</div>
          </div>
        </div>
        {/* progress bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ flex: 1, height: 8, borderRadius: 4, background: 'var(--bg-hover)' }}>
            <div style={{ width: `${p.progress}%`, height: '100%', borderRadius: 4, background: typeInfo.color, transition: 'width 0.4s' }} />
          </div>
          <span style={{ fontWeight: 700, fontSize: 15, color: typeInfo.color }}>{p.progress}%</span>
        </div>
      </div>

      {/* quick stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {quickStats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="glass-card" style={{ padding: '18px 16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', background: `${s.color}20` }}>
                  <Icon size={16} style={{ color: s.color }} />
                </div>
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 2 }}>{s.value}</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{isAr ? s.labelAr : s.labelEn}</div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* workflow stages - vertical timeline */}
        <div className="glass-card" style={{ padding: 24 }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20 }}>{isAr ? 'مراحل العمل' : 'Workflow Stages'}</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {p.workflowStages.sort((a, b) => a.order - b.order).map((stage, idx) => {
              const isCompleted = stage.status === 'completed';
              const isActive = stage.status === 'active';
              const isBlocked = stage.status === 'blocked';
              const stageColor = isCompleted ? '#10b981' : isActive ? '#3b82f6' : isBlocked ? '#ef4444' : '#6a6a80';
              const roleInfo = TEAM_ROLE_INFO[stage.assignedRole];

              return (
                <div key={stage.id} style={{ display: 'flex', gap: 14 }}>
                  {/* timeline line + circle */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 28 }}>
                    <div style={{
                      width: 24, height: 24, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: isCompleted ? '#10b981' : 'transparent',
                      border: `2.5px solid ${stageColor}`,
                      boxShadow: isActive ? `0 0 0 4px rgba(59,130,246,0.2)` : 'none',
                      flexShrink: 0,
                    }}>
                      {isCompleted && <CheckCircle2 size={14} style={{ color: '#fff' }} />}
                      {isBlocked && <Lock size={11} style={{ color: '#ef4444' }} />}
                    </div>
                    {idx < p.workflowStages.length - 1 && (
                      <div style={{ width: 2, flex: 1, minHeight: 30, background: isCompleted ? '#10b981' : 'var(--border-primary)' }} />
                    )}
                  </div>

                  {/* stage info */}
                  <div style={{
                    flex: 1, paddingBottom: 20,
                    background: isActive ? 'rgba(59,130,246,0.05)' : 'transparent',
                    borderRadius: isActive ? 10 : 0,
                    padding: isActive ? '10px 14px' : '0 0 20px 0',
                    border: isActive ? '1px solid rgba(59,130,246,0.2)' : 'none',
                  }}>
                    <div style={{ fontWeight: 600, fontSize: 14, color: stageColor, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
                      {isAr ? stage.nameAr : stage.name}
                      {stage.requiresApproval && <Lock size={12} style={{ color: 'var(--text-muted)' }} />}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span>{roleInfo.icon} {isAr ? roleInfo.nameAr : roleInfo.name}</span>
                      <span>&middot;</span>
                      <span>{stage.estimatedDays} {isAr ? 'أيام' : 'days'}</span>
                      {stage.actualDays !== undefined && (
                        <>
                          <span>&middot;</span>
                          <span style={{ color: stage.actualDays <= stage.estimatedDays ? '#10b981' : '#f59e0b' }}>
                            {isAr ? `فعلي: ${stage.actualDays} يوم` : `Actual: ${stage.actualDays}d`}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* deliverables + team */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* deliverables */}
          <div className="glass-card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>{isAr ? 'المخرجات' : 'Deliverables'}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {p.deliverables.map(del => {
                const checked = del.checklist.filter(c => c.checked).length;
                const total = del.checklist.length;
                const pct = total > 0 ? Math.round((checked / total) * 100) : 0;
                const assignee = team.find((m: any) => m.id === del.assignedTo);
                return (
                  <div key={del.id} style={{ background: 'var(--bg-tertiary)', padding: 16, borderRadius: 12, border: '1px solid var(--border-primary)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{isAr ? del.nameAr : del.name}</div>
                        {assignee && (
                          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                            {assignee.avatar} {isAr ? assignee.nameAr : assignee.name}
                          </div>
                        )}
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 700, color: pct === 100 ? '#10b981' : '#3b82f6' }}>{pct}%</span>
                    </div>
                    <div style={{ height: 5, borderRadius: 3, background: 'var(--bg-hover)' }}>
                      <div style={{ width: `${pct}%`, height: '100%', borderRadius: 3, background: pct === 100 ? '#10b981' : '#3b82f6', transition: 'width 0.4s' }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* team */}
          <div className="glass-card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Users size={18} />
              {isAr ? 'فريق المشروع' : 'Project Team'}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {memberObjs.map((m: any) => {
                const roleInfo = TEAM_ROLE_INFO[m.role as keyof typeof TEAM_ROLE_INFO];
                const capColor = m.capacity >= 85 ? '#ef4444' : m.capacity >= 60 ? '#f59e0b' : '#10b981';
                return (
                  <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 10, background: 'var(--bg-tertiary)' }}>
                    <span style={{ fontSize: 18 }}>{m.avatar}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{isAr ? m.nameAr : m.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{isAr ? roleInfo.nameAr : roleInfo.name}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 40, height: 5, borderRadius: 3, background: 'var(--bg-hover)' }}>
                        <div style={{ width: `${m.capacity}%`, height: '100%', borderRadius: 3, background: capColor }} />
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 700, color: capColor }}>{m.capacity}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
