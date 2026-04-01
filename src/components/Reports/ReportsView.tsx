'use client';
import React from 'react';
import { useApp } from '@/store';
import { PROJECT_TYPE_INFO, TEAM_ROLE_INFO } from '@/types';
import {
  FileText, FolderKanban, Target, RotateCcw, Timer, Clock,
} from 'lucide-react';

export default function ReportsView() {
  const { state } = useApp();
  const { briefs, projects, team, language } = state;
  const isAr = language === 'ar';

  /* metrics */
  const totalBriefs = briefs.length;
  const activeProjects = projects.filter(p => !['completed', 'delivered'].includes(p.status)).length;
  const avgBriefScore = briefs.length > 0 ? Math.round(briefs.reduce((s, b) => s + b.completenessScore, 0) / briefs.length) : 0;
  const totalRevisions = projects.reduce((s, p) => s + p.revisionCount, 0);
  const hoursWorked = projects.reduce((s, p) => s + p.actualHours, 0);
  const estimatedHours = projects.reduce((s, p) => s + p.estimatedHours, 0);

  const metricCards = [
    { labelAr: 'إجمالي البريفات', labelEn: 'Total Briefs', value: totalBriefs, icon: FileText, color: '#6366f1' },
    { labelAr: 'مشاريع نشطة', labelEn: 'Active Projects', value: activeProjects, icon: FolderKanban, color: '#8b5cf6' },
    { labelAr: 'متوسط نقاط البريف', labelEn: 'Avg Brief Score', value: `${avgBriefScore}%`, icon: Target, color: '#10b981' },
    { labelAr: 'إجمالي التعديلات', labelEn: 'Total Revisions', value: totalRevisions, icon: RotateCcw, color: '#ec4899' },
    { labelAr: 'ساعات العمل', labelEn: 'Hours Worked', value: hoursWorked, icon: Timer, color: '#3b82f6' },
    { labelAr: 'ساعات مقدّرة', labelEn: 'Estimated Hours', value: estimatedHours, icon: Clock, color: '#f59e0b' },
  ];

  /* brief quality distribution */
  const excellent = briefs.filter(b => b.completenessScore >= 90).length;
  const good = briefs.filter(b => b.completenessScore >= 70 && b.completenessScore < 90).length;
  const fair = briefs.filter(b => b.completenessScore >= 50 && b.completenessScore < 70).length;
  const poor = briefs.filter(b => b.completenessScore < 50).length;

  const qualityBars = [
    { labelAr: 'ممتاز', labelEn: 'Excellent', count: excellent, color: '#10b981' },
    { labelAr: 'جيد', labelEn: 'Good', count: good, color: '#3b82f6' },
    { labelAr: 'مقبول', labelEn: 'Fair', count: fair, color: '#f59e0b' },
    { labelAr: 'ضعيف', labelEn: 'Poor', count: poor, color: '#ef4444' },
  ];
  const maxBar = Math.max(...qualityBars.map(b => b.count), 1);

  /* insights */
  const insights = [
    {
      icon: '📊',
      textAr: 'البريفات ذات النقاط العالية (+85%) تنتج مشاريع بتعديلات أقل بنسبة 60%',
      textEn: 'High-scoring briefs (85%+) produce projects with 60% fewer revisions',
    },
    {
      icon: '⏱️',
      textAr: 'متوسط وقت المراجعة يقل بمقدار يومين عندما تكون الحقول مكتملة',
      textEn: 'Avg review time drops by 2 days when fields are fully complete',
    },
    {
      icon: '👥',
      textAr: 'الفريق يعمل بكفاءة أعلى 25% في المشاريع ذات البريفات المُحسّنة',
      textEn: 'Team works 25% more efficiently on projects with enhanced briefs',
    },
    {
      icon: '🎯',
      textAr: 'مشاريع إطلاق المنتجات تحقق أعلى معدلات رضا العملاء',
      textEn: 'Product launch projects achieve highest client satisfaction rates',
    },
  ];

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <h1 style={{ fontSize: 24, fontWeight: 700 }}>{isAr ? 'التقارير' : 'Reports'}</h1>

      {/* 6 metric cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 14 }}>
        {metricCards.map((c, i) => {
          const Icon = c.icon;
          return (
            <div key={i} className="glass-card" style={{ padding: '18px 16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: `${c.color}20` }}>
                  <Icon size={17} style={{ color: c.color }} />
                </div>
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 2 }}>{c.value}</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{isAr ? c.labelAr : c.labelEn}</div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* brief quality distribution */}
        <div className="glass-card" style={{ padding: 24 }}>
          <h2 style={{ fontSize: 17, fontWeight: 600, marginBottom: 20 }}>{isAr ? 'توزيع جودة البريفات' : 'Brief Quality Distribution'}</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {qualityBars.map((bar, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                  <span style={{ color: bar.color, fontWeight: 600 }}>{isAr ? bar.labelAr : bar.labelEn}</span>
                  <span style={{ fontWeight: 700 }}>{bar.count}</span>
                </div>
                <div style={{ height: 28, borderRadius: 8, background: 'var(--bg-hover)', overflow: 'hidden' }}>
                  <div style={{
                    width: `${(bar.count / maxBar) * 100}%`, height: '100%', borderRadius: 8,
                    background: bar.color, transition: 'width 0.4s',
                    display: 'flex', alignItems: 'center', paddingRight: 10, paddingLeft: 10,
                    minWidth: bar.count > 0 ? 30 : 0,
                  }}>
                    {bar.count > 0 && <span style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>{bar.count}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* project progress */}
        <div className="glass-card" style={{ padding: 24 }}>
          <h2 style={{ fontSize: 17, fontWeight: 600, marginBottom: 20 }}>{isAr ? 'تقدم المشاريع' : 'Project Progress'}</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {projects.map(proj => {
              const typeInfo = PROJECT_TYPE_INFO[proj.type];
              return (
                <div key={proj.id}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 16 }}>{typeInfo.icon}</span>
                      <span style={{ fontWeight: 600, fontSize: 13 }}>{isAr ? proj.nameAr : proj.name}</span>
                    </div>
                    <span style={{ fontWeight: 700, fontSize: 14, color: typeInfo.color }}>{proj.progress}%</span>
                  </div>
                  <div style={{ height: 8, borderRadius: 4, background: 'var(--bg-hover)', marginBottom: 6 }}>
                    <div style={{ width: `${proj.progress}%`, height: '100%', borderRadius: 4, background: typeInfo.color, transition: 'width 0.4s' }} />
                  </div>
                  <div style={{ display: 'flex', gap: 16, fontSize: 11, color: 'var(--text-muted)' }}>
                    <span>{proj.actualHours}/{proj.estimatedHours} {isAr ? 'ساعة' : 'hrs'}</span>
                    <span>{proj.revisionCount} {isAr ? 'تعديلات' : 'revisions'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* team performance table */}
      <div className="glass-card" style={{ padding: 24 }}>
        <h2 style={{ fontSize: 17, fontWeight: 600, marginBottom: 18 }}>{isAr ? 'أداء الفريق' : 'Team Performance'}</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr>
                {[
                  isAr ? 'العضو' : 'Member',
                  isAr ? 'الدور' : 'Role',
                  isAr ? 'السعة' : 'Capacity',
                  isAr ? 'المشاريع' : 'Projects',
                  isAr ? 'المهام' : 'Tasks',
                  isAr ? 'الحالة' : 'Status',
                ].map(h => (
                  <th key={h} style={{ textAlign: 'right', padding: '12px 14px', borderBottom: '1px solid var(--border-primary)', color: 'var(--text-secondary)', fontWeight: 600 }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {team.map(member => {
                const roleInfo = TEAM_ROLE_INFO[member.role];
                const capColor = member.capacity >= 85 ? '#ef4444' : member.capacity >= 60 ? '#f59e0b' : '#10b981';
                const statusLabel = member.capacity >= 85
                  ? (isAr ? 'فوق الطاقة' : 'Overloaded')
                  : member.capacity >= 60
                    ? (isAr ? 'مشغول' : 'Busy')
                    : (isAr ? 'متاح' : 'Available');

                return (
                  <tr key={member.id}>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid var(--border-primary)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span>{member.avatar}</span>
                        <span style={{ fontWeight: 600 }}>{isAr ? member.nameAr : member.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid var(--border-primary)', color: 'var(--text-secondary)' }}>
                      {isAr ? roleInfo.nameAr : roleInfo.name}
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid var(--border-primary)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 60, height: 6, borderRadius: 3, background: 'var(--bg-hover)' }}>
                          <div style={{ width: `${member.capacity}%`, height: '100%', borderRadius: 3, background: capColor }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 700, color: capColor }}>{member.capacity}%</span>
                      </div>
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid var(--border-primary)', fontWeight: 600 }}>
                      {member.activeProjects}
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid var(--border-primary)', fontWeight: 600 }}>
                      {member.activeTasks}
                    </td>
                    <td style={{ padding: '12px 14px', borderBottom: '1px solid var(--border-primary)' }}>
                      <span style={{
                        padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 600,
                        background: `${capColor}20`, color: capColor,
                      }}>
                        {statusLabel}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* smart insights */}
      <div className="glass-card" style={{ padding: 24 }}>
        <h2 style={{ fontSize: 17, fontWeight: 600, marginBottom: 18 }}>{isAr ? 'رؤى ذكية' : 'Smart Insights'}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
          {insights.map((ins, i) => (
            <div key={i} style={{
              padding: 18, borderRadius: 12, background: 'var(--bg-tertiary)',
              border: '1px solid var(--border-primary)', display: 'flex', alignItems: 'flex-start', gap: 14,
            }}>
              <span style={{ fontSize: 28 }}>{ins.icon}</span>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                {isAr ? ins.textAr : ins.textEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
