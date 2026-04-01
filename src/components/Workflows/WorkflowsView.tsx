'use client';
import React from 'react';
import { useApp } from '@/store';
import { PROJECT_TYPE_INFO, TEAM_ROLE_INFO } from '@/types';
import { CheckCircle2, Play, Clock, Lock, ArrowLeft, ChevronLeft } from 'lucide-react';

/* ---------- workflow templates ---------- */

const WORKFLOW_TEMPLATES = [
  {
    id: 'wt-1',
    nameAr: 'محتوى سوشيال ميديا',
    nameEn: 'Social Media Content',
    icon: '📱',
    color: '#8b5cf6',
    stages: [
      { nameAr: 'البريف', nameEn: 'Brief' },
      { nameAr: 'الاستراتيجية', nameEn: 'Strategy' },
      { nameAr: 'كتابة المحتوى', nameEn: 'Copywriting' },
      { nameAr: 'التصميم', nameEn: 'Design' },
      { nameAr: 'المراجعة', nameEn: 'Review' },
      { nameAr: 'النشر', nameEn: 'Publish' },
    ],
  },
  {
    id: 'wt-2',
    nameAr: 'هوية بصرية',
    nameEn: 'Brand Identity',
    icon: '🎨',
    color: '#3b82f6',
    stages: [
      { nameAr: 'البريف', nameEn: 'Brief' },
      { nameAr: 'بحث السوق', nameEn: 'Research' },
      { nameAr: 'الاستراتيجية', nameEn: 'Strategy' },
      { nameAr: 'التوجه البصري', nameEn: 'Visual Direction' },
      { nameAr: 'تصميم الشعار', nameEn: 'Logo Design' },
      { nameAr: 'نظام الهوية', nameEn: 'Identity System' },
      { nameAr: 'دليل الهوية', nameEn: 'Brand Guide' },
    ],
  },
  {
    id: 'wt-3',
    nameAr: 'إنتاج فيديو',
    nameEn: 'Video Production',
    icon: '🎬',
    color: '#ec4899',
    stages: [
      { nameAr: 'البريف', nameEn: 'Brief' },
      { nameAr: 'السكريبت', nameEn: 'Script' },
      { nameAr: 'ستوري بورد', nameEn: 'Storyboard' },
      { nameAr: 'التصوير', nameEn: 'Production' },
      { nameAr: 'المونتاج', nameEn: 'Editing' },
      { nameAr: 'المراجعة', nameEn: 'Review' },
      { nameAr: 'التسليم', nameEn: 'Delivery' },
    ],
  },
  {
    id: 'wt-4',
    nameAr: 'إطلاق منتج',
    nameEn: 'Product Launch',
    icon: '🚀',
    color: '#10b981',
    stages: [
      { nameAr: 'البريف', nameEn: 'Brief' },
      { nameAr: 'الاستراتيجية', nameEn: 'Strategy' },
      { nameAr: 'المحتوى', nameEn: 'Content' },
      { nameAr: 'التصميم', nameEn: 'Design' },
      { nameAr: 'الموشن', nameEn: 'Motion' },
      { nameAr: 'المراجعة', nameEn: 'Review' },
      { nameAr: 'الإطلاق', nameEn: 'Launch' },
    ],
  },
];

/* ---------- helpers ---------- */

function stageIcon(status: string) {
  switch (status) {
    case 'completed': return <CheckCircle2 size={18} style={{ color: '#fff' }} />;
    case 'active':    return <Play size={16} style={{ color: '#fff' }} />;
    case 'blocked':   return <Lock size={14} style={{ color: '#fff' }} />;
    default:          return <Clock size={16} style={{ color: '#6a6a80' }} />;
  }
}

function stageColor(status: string): string {
  switch (status) {
    case 'completed': return '#10b981';
    case 'active':    return '#3b82f6';
    case 'blocked':   return '#ef4444';
    default:          return '#2a2a4a';
  }
}

/* ---------- component ---------- */

export default function WorkflowsView() {
  const { state } = useApp();
  const { projects, language } = state;
  const isAr = language === 'ar';

  const activeProjects = projects.filter(p => !['completed', 'delivered'].includes(p.status));

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <h1 style={{ fontSize: 24, fontWeight: 700 }}>{isAr ? 'سير العمل' : 'Workflows'}</h1>

      {/* active project workflows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {activeProjects.map(proj => {
          const typeInfo = PROJECT_TYPE_INFO[proj.type];
          const sortedStages = [...proj.workflowStages].sort((a, b) => a.order - b.order);

          return (
            <div key={proj.id} className="glass-card" style={{ padding: 24 }}>
              {/* project header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <span style={{ fontSize: 20 }}>{typeInfo.icon}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>{isAr ? proj.nameAr : proj.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{proj.client}</div>
                </div>
              </div>

              {/* horizontal flow */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 0, overflowX: 'auto', paddingBottom: 10 }}>
                {sortedStages.map((stage, idx) => {
                  const bg = stageColor(stage.status);
                  const roleInfo = TEAM_ROLE_INFO[stage.assignedRole];
                  const isLast = idx === sortedStages.length - 1;

                  return (
                    <React.Fragment key={stage.id}>
                      <div style={{
                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                        minWidth: 110, flexShrink: 0,
                      }}>
                        {/* stage circle */}
                        <div style={{
                          width: 44, height: 44, borderRadius: '50%', display: 'flex', alignItems: 'center',
                          justifyContent: 'center', background: bg, position: 'relative',
                          boxShadow: stage.status === 'active' ? `0 0 0 4px rgba(59,130,246,0.25)` : 'none',
                          transition: 'all 0.3s',
                        }}>
                          {stageIcon(stage.status)}
                          {/* lock badge for approval stages */}
                          {stage.requiresApproval && (
                            <div style={{
                              position: 'absolute', top: -4, left: -4,
                              width: 18, height: 18, borderRadius: 9,
                              background: '#f59e0b', display: 'flex', alignItems: 'center',
                              justifyContent: 'center',
                            }}>
                              <Lock size={10} style={{ color: '#fff' }} />
                            </div>
                          )}
                        </div>

                        {/* stage name */}
                        <div style={{
                          fontSize: 12, fontWeight: 600, textAlign: 'center',
                          color: stage.status === 'active' ? '#3b82f6' : stage.status === 'completed' ? '#10b981' : 'var(--text-muted)',
                          maxWidth: 100,
                        }}>
                          {isAr ? stage.nameAr : stage.name}
                        </div>

                        {/* role */}
                        <div style={{ fontSize: 10, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 3 }}>
                          {roleInfo.icon} {isAr ? roleInfo.nameAr : roleInfo.name}
                        </div>
                      </div>

                      {/* arrow connector */}
                      {!isLast && (
                        <div style={{
                          display: 'flex', alignItems: 'center', flexShrink: 0, marginBottom: 36,
                        }}>
                          <div style={{
                            width: 30, height: 2,
                            background: stage.status === 'completed' ? '#10b981' : 'var(--border-primary)',
                          }} />
                          <ChevronLeft size={16} style={{
                            color: stage.status === 'completed' ? '#10b981' : 'var(--border-secondary)',
                            transform: isAr ? 'rotate(0deg)' : 'rotate(180deg)',
                            marginRight: -4,
                            marginLeft: -4,
                          }} />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* workflow template library */}
      <div>
        <h2 style={{ fontSize: 19, fontWeight: 600, marginBottom: 16 }}>{isAr ? 'مكتبة القوالب' : 'Template Library'}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          {WORKFLOW_TEMPLATES.map(tmpl => (
            <div key={tmpl.id} className="glass-card glass-card-hover" style={{ padding: 22, transition: 'all 0.2s' }}>
              {/* header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 20, background: `${tmpl.color}20`,
                }}>
                  {tmpl.icon}
                </div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{isAr ? tmpl.nameAr : tmpl.nameEn}</div>
              </div>

              {/* stage pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {tmpl.stages.map((s, i) => (
                  <span key={i} style={{
                    padding: '5px 12px', borderRadius: 16, fontSize: 11, fontWeight: 600,
                    background: i === 0 ? `${tmpl.color}20` : 'var(--bg-hover)',
                    color: i === 0 ? tmpl.color : 'var(--text-secondary)',
                    border: '1px solid var(--border-primary)',
                  }}>
                    {isAr ? s.nameAr : s.nameEn}
                  </span>
                ))}
              </div>

              {/* stages count */}
              <div style={{ marginTop: 14, fontSize: 12, color: 'var(--text-muted)' }}>
                {tmpl.stages.length} {isAr ? 'مراحل' : 'stages'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
