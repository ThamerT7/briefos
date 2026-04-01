'use client';
import React from 'react';
import { useApp } from '@/store';
import { PROJECT_TYPE_INFO } from '@/types';
import { CheckCircle2, ListChecks, BarChart3 } from 'lucide-react';

export default function QualityView() {
  const { state } = useApp();
  const { projects, language } = state;
  const isAr = language === 'ar';

  /* compute stats */
  const allDeliverables = projects.flatMap(p => p.deliverables);
  const totalDeliverables = allDeliverables.length;
  const allChecks = allDeliverables.flatMap(d => d.checklist);
  const checksCompleted = allChecks.filter(c => c.checked).length;
  const checksTotal = allChecks.length;
  const qualityRate = checksTotal > 0 ? Math.round((checksCompleted / checksTotal) * 100) : 0;

  const statsCards = [
    { labelAr: 'إجمالي المخرجات', labelEn: 'Total Deliverables', value: totalDeliverables, icon: ListChecks, color: '#6366f1' },
    { labelAr: 'الفحوصات', labelEn: 'Checks', value: `${checksCompleted}/${checksTotal}`, icon: CheckCircle2, color: '#3b82f6' },
    { labelAr: 'نسبة الجودة', labelEn: 'Quality Rate', value: `${qualityRate}%`, icon: BarChart3, color: qualityRate >= 70 ? '#10b981' : '#f59e0b' },
  ];

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <h1 style={{ fontSize: 24, fontWeight: 700 }}>{isAr ? 'ضبط الجودة' : 'Quality Control'}</h1>

      {/* stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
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

      {/* per project deliverables */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {projects.map(proj => {
          const typeInfo = PROJECT_TYPE_INFO[proj.type];

          return (
            <div key={proj.id} className="glass-card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                <span style={{ fontSize: 20 }}>{typeInfo.icon}</span>
                <h2 style={{ fontSize: 17, fontWeight: 600 }}>{isAr ? proj.nameAr : proj.name}</h2>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 }}>
                {proj.deliverables.map(del => {
                  const checked = del.checklist.filter(c => c.checked).length;
                  const total = del.checklist.length;
                  const pct = total > 0 ? Math.round((checked / total) * 100) : 0;
                  const ringColor = pct === 100 ? '#10b981' : pct >= 50 ? '#3b82f6' : '#f59e0b';

                  return (
                    <div key={del.id} style={{
                      background: 'var(--bg-tertiary)', padding: 18, borderRadius: 12,
                      border: '1px solid var(--border-primary)',
                    }}>
                      {/* header with completion ring */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{isAr ? del.nameAr : del.name}</div>
                          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                            {checked}/{total} {isAr ? 'مكتمل' : 'completed'}
                          </div>
                        </div>
                        {/* completion ring */}
                        <div style={{ position: 'relative', width: 48, height: 48 }}>
                          <svg width={48} height={48} viewBox="0 0 48 48">
                            <circle cx={24} cy={24} r={20} fill="none" stroke="var(--bg-hover)" strokeWidth={4} />
                            <circle
                              cx={24} cy={24} r={20} fill="none" stroke={ringColor} strokeWidth={4}
                              strokeDasharray={`${(pct / 100) * 125.66} 125.66`}
                              strokeLinecap="round"
                              transform="rotate(-90 24 24)"
                            />
                          </svg>
                          <div style={{
                            position: 'absolute', inset: 0, display: 'flex', alignItems: 'center',
                            justifyContent: 'center', fontWeight: 700, fontSize: 11, color: ringColor,
                          }}>
                            {pct}%
                          </div>
                        </div>
                      </div>

                      {/* checklist items */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        {del.checklist.map(item => (
                          <div key={item.id} style={{
                            display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px',
                            borderRadius: 8, background: item.checked ? 'rgba(16,185,129,0.06)' : 'rgba(106,106,128,0.06)',
                          }}>
                            <div style={{
                              width: 20, height: 20, borderRadius: 5, display: 'flex', alignItems: 'center',
                              justifyContent: 'center', flexShrink: 0,
                              background: item.checked ? '#10b981' : 'transparent',
                              border: item.checked ? 'none' : '2px solid var(--border-secondary)',
                            }}>
                              {item.checked && <CheckCircle2 size={13} style={{ color: '#fff' }} />}
                            </div>
                            <span style={{
                              fontSize: 13, color: item.checked ? 'var(--text-secondary)' : 'var(--text-primary)',
                              textDecoration: item.checked ? 'line-through' : 'none',
                              opacity: item.checked ? 0.7 : 1,
                            }}>
                              {isAr ? item.textAr : item.text}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
