'use client';
import React, { useState, useMemo } from 'react';
import { useApp } from '@/store';
import { PROJECT_TYPE_INFO } from '@/types';
import type { BriefStatus, Brief } from '@/types';
import {
  ArrowRight,
  Search,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  FileText,
  Clock,
  Mail,
  MessageSquare,
  ThumbsUp,
} from 'lucide-react';

/* ---------- helpers ---------- */

const STATUS_MAP: Record<string, { en: string; ar: string; bg: string; color: string }> = {
  draft:               { en: 'Draft',               ar: 'مسودة',          bg: 'rgba(106,106,128,0.2)', color: '#a0a0b5' },
  submitted:           { en: 'Submitted',            ar: 'مُرسل',          bg: 'rgba(99,102,241,0.2)',  color: '#818cf8' },
  reviewing:           { en: 'Reviewing',            ar: 'قيد المراجعة',   bg: 'rgba(245,158,11,0.2)',  color: '#f59e0b' },
  approved:            { en: 'Approved',             ar: 'معتمد',          bg: 'rgba(16,185,129,0.2)',  color: '#10b981' },
  needs_clarification: { en: 'Needs Clarification',  ar: 'يحتاج توضيح',   bg: 'rgba(239,68,68,0.2)',   color: '#ef4444' },
};

function getStatusBadge(status: BriefStatus, isAr: boolean) {
  const e = STATUS_MAP[status] ?? { en: status, ar: status, bg: 'rgba(106,106,128,0.2)', color: '#a0a0b5' };
  return { label: isAr ? e.ar : e.en, bg: e.bg, color: e.color };
}

function scoreColor(s: number) {
  if (s >= 90) return '#10b981';
  if (s >= 70) return '#3b82f6';
  if (s >= 50) return '#f59e0b';
  return '#ef4444';
}

function scoreLabel(s: number, isAr: boolean) {
  if (s >= 90) return isAr ? 'ممتاز' : 'Excellent';
  if (s >= 70) return isAr ? 'جيد' : 'Good';
  if (s >= 50) return isAr ? 'مقبول' : 'Fair';
  return isAr ? 'ضعيف' : 'Poor';
}

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString('ar-SA', { year: 'numeric', month: 'short', day: 'numeric' });
}

/* ---------- component ---------- */

export default function BriefsList() {
  const { state, dispatch } = useApp();
  const { briefs, language, selectedBrief } = state;
  const isAr = language === 'ar';

  const [filter, setFilter] = useState<'all' | BriefStatus>('all');
  const [search, setSearch] = useState('');

  /* tabs */
  const tabs: { key: 'all' | BriefStatus; labelAr: string; labelEn: string }[] = [
    { key: 'all',                 labelAr: 'الكل',           labelEn: 'All' },
    { key: 'submitted',           labelAr: 'مُرسل',          labelEn: 'Submitted' },
    { key: 'reviewing',           labelAr: 'قيد المراجعة',   labelEn: 'Reviewing' },
    { key: 'approved',            labelAr: 'معتمد',          labelEn: 'Approved' },
    { key: 'needs_clarification', labelAr: 'يحتاج توضيح',   labelEn: 'Needs Clarification' },
  ];

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: briefs.length };
    briefs.forEach(b => { c[b.status] = (c[b.status] || 0) + 1; });
    return c;
  }, [briefs]);

  const filtered = useMemo(() => {
    let list = briefs;
    if (filter !== 'all') list = list.filter(b => b.status === filter);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(b => b.companyName.toLowerCase().includes(q) || b.clientName.toLowerCase().includes(q));
    }
    return list;
  }, [briefs, filter, search]);

  /* detail view */
  const detail = selectedBrief ? briefs.find(b => b.id === selectedBrief) : null;

  if (detail) return <BriefDetail brief={detail} isAr={isAr} dispatch={dispatch} />;

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 style={{ fontSize: 24, fontWeight: 700 }}>{isAr ? 'البريفات' : 'Briefs'}</h1>
      </div>

      {/* search */}
      <div style={{ position: 'relative', maxWidth: 400 }}>
        <Search size={16} style={{ position: 'absolute', top: 13, right: 14, color: 'var(--text-muted)' }} />
        <input
          className="input-field"
          placeholder={isAr ? 'بحث بالشركة أو اسم العميل...' : 'Search by company or client name...'}
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ paddingRight: 38 }}
        />
      </div>

      {/* filter tabs */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {tabs.map(t => {
          const active = filter === t.key;
          return (
            <button
              key={t.key}
              onClick={() => setFilter(t.key)}
              style={{
                padding: '8px 18px',
                borderRadius: 20,
                border: active ? '1px solid var(--accent-primary)' : '1px solid var(--border-primary)',
                background: active ? 'rgba(99,102,241,0.15)' : 'var(--bg-tertiary)',
                color: active ? '#818cf8' : 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: 13,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                transition: 'all 0.2s',
              }}
            >
              {isAr ? t.labelAr : t.labelEn}
              <span style={{
                background: active ? 'rgba(99,102,241,0.25)' : 'var(--bg-hover)',
                padding: '2px 8px',
                borderRadius: 10,
                fontSize: 11,
              }}>
                {counts[t.key] || 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* brief cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.length === 0 && (
          <div className="glass-card" style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>
            {isAr ? 'لا توجد بريفات' : 'No briefs found'}
          </div>
        )}
        {filtered.map(brief => {
          const typeInfo = PROJECT_TYPE_INFO[brief.projectType];
          const badge = getStatusBadge(brief.status, isAr);
          const sc = scoreColor(brief.completenessScore);
          return (
            <div
              key={brief.id}
              className="glass-card glass-card-hover"
              onClick={() => dispatch({ type: 'SELECT_BRIEF', payload: brief.id })}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '18px 22px',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {/* type icon */}
              <div style={{
                width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: 22, background: `${typeInfo.color}20`, flexShrink: 0,
              }}>
                {typeInfo.icon}
              </div>

              {/* info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                  <span style={{ fontWeight: 700, fontSize: 15 }}>{brief.companyName}</span>
                  <span className="status-badge" style={{ background: badge.bg, color: badge.color }}>{badge.label}</span>
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span>{brief.clientName}</span>
                  <span>&middot;</span>
                  <span>{isAr ? typeInfo.nameAr : typeInfo.name}</span>
                  <span>&middot;</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Clock size={12} /> {fmtDate(brief.createdAt)}
                  </span>
                </div>
                {brief.missingFields.length > 0 && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6, color: '#f59e0b', fontSize: 12 }}>
                    <AlertTriangle size={13} />
                    {isAr ? `${brief.missingFields.length} حقول ناقصة` : `${brief.missingFields.length} missing fields`}
                  </div>
                )}
              </div>

              {/* score ring */}
              <div style={{ position: 'relative', width: 52, height: 52, flexShrink: 0 }}>
                <svg width={52} height={52} viewBox="0 0 52 52">
                  <circle cx={26} cy={26} r={22} fill="none" stroke="var(--bg-hover)" strokeWidth={4} />
                  <circle
                    cx={26} cy={26} r={22} fill="none" stroke={sc} strokeWidth={4}
                    strokeDasharray={`${(brief.completenessScore / 100) * 138.23} 138.23`}
                    strokeLinecap="round"
                    transform="rotate(-90 26 26)"
                  />
                </svg>
                <div style={{
                  position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, fontSize: 13, color: sc,
                }}>
                  {brief.completenessScore}%
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- detail sub-component ---------- */

function BriefDetail({
  brief,
  isAr,
  dispatch,
}: {
  brief: Brief;
  isAr: boolean;
  dispatch: React.Dispatch<any>;
}) {
  const typeInfo = PROJECT_TYPE_INFO[brief.projectType];
  const badge = getStatusBadge(brief.status, isAr);
  const sc = scoreColor(brief.completenessScore);
  const [tab, setTab] = useState<'original' | 'enhanced'>('enhanced');

  const content = tab === 'enhanced' && brief.enhancedContent ? brief.enhancedContent : brief.originalContent;

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* back */}
      <button
        className="btn-secondary"
        style={{ alignSelf: 'flex-start', padding: '8px 18px', fontSize: 13 }}
        onClick={() => dispatch({ type: 'SELECT_BRIEF', payload: null })}
      >
        <ArrowRight size={16} />
        {isAr ? 'العودة للقائمة' : 'Back to List'}
      </button>

      {/* header */}
      <div className="glass-card" style={{ padding: '24px 28px', display: 'flex', alignItems: 'center', gap: 18 }}>
        <div style={{
          width: 56, height: 56, borderRadius: 14, display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: 26, background: `${typeInfo.color}20`,
        }}>
          {typeInfo.icon}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
            <h2 style={{ fontSize: 22, fontWeight: 700 }}>{brief.companyName}</h2>
            <span className="status-badge" style={{ background: badge.bg, color: badge.color, fontSize: 13 }}>{badge.label}</span>
          </div>
          <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
            {isAr ? typeInfo.nameAr : typeInfo.name} &middot; {brief.clientName}
          </div>
        </div>

        {/* score circle */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ position: 'relative', width: 72, height: 72 }}>
            <svg width={72} height={72} viewBox="0 0 72 72">
              <circle cx={36} cy={36} r={30} fill="none" stroke="var(--bg-hover)" strokeWidth={5} />
              <circle
                cx={36} cy={36} r={30} fill="none" stroke={sc} strokeWidth={5}
                strokeDasharray={`${(brief.completenessScore / 100) * 188.5} 188.5`}
                strokeLinecap="round"
                transform="rotate(-90 36 36)"
              />
            </svg>
            <div style={{
              position: 'absolute', inset: 0, display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontWeight: 700, fontSize: 17, color: sc,
            }}>
              {brief.completenessScore}%
            </div>
          </div>
          <div style={{ fontSize: 12, color: sc, fontWeight: 600, marginTop: 4 }}>
            {scoreLabel(brief.completenessScore, isAr)}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
        {/* main content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* comparison tabs */}
          {brief.enhancedContent && (
            <div style={{ display: 'flex', gap: 8 }}>
              {(['original', 'enhanced'] as const).map(t => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  style={{
                    padding: '8px 20px', borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer',
                    border: tab === t ? '1px solid var(--accent-primary)' : '1px solid var(--border-primary)',
                    background: tab === t ? 'rgba(99,102,241,0.12)' : 'var(--bg-tertiary)',
                    color: tab === t ? '#818cf8' : 'var(--text-secondary)',
                    transition: 'all 0.2s',
                  }}
                >
                  {t === 'original' ? (isAr ? 'النص الأصلي' : 'Original') : (isAr ? 'النص المُحسّن' : 'Enhanced')}
                </button>
              ))}
            </div>
          )}

          {/* content fields */}
          <div className="glass-card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
              {tab === 'enhanced' && brief.enhancedContent ? (isAr ? 'المحتوى المُحسّن' : 'Enhanced Content') : (isAr ? 'المحتوى الأصلي' : 'Original Content')}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {Object.entries(content).map(([key, value]) => (
                <div key={key} style={{ background: 'var(--bg-tertiary)', padding: '14px 16px', borderRadius: 10, border: '1px solid var(--border-primary)' }}>
                  <div style={{ fontSize: 12, color: 'var(--accent-primary)', fontWeight: 600, marginBottom: 6, textTransform: 'capitalize' }}>
                    {key.replace(/_/g, ' ')}
                  </div>
                  <div style={{ fontSize: 14, color: 'var(--text-primary)', whiteSpace: 'pre-wrap', lineHeight: 1.7 }}>
                    {Array.isArray(value) ? value.join('\n') : String(value)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* actions */}
          {brief.status !== 'approved' && (
            <div style={{ display: 'flex', gap: 12 }}>
              <button
                className="btn-primary"
                onClick={() => dispatch({ type: 'UPDATE_BRIEF', payload: { id: brief.id, updates: { status: 'approved' } } })}
              >
                <ThumbsUp size={16} />
                {isAr ? 'اعتماد البريف' : 'Approve Brief'}
              </button>
              <button
                className="btn-secondary"
                onClick={() => dispatch({ type: 'UPDATE_BRIEF', payload: { id: brief.id, updates: { status: 'needs_clarification' } } })}
              >
                <HelpCircle size={16} />
                {isAr ? 'طلب توضيح' : 'Request Clarification'}
              </button>
            </div>
          )}
        </div>

        {/* sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* missing fields */}
          {brief.missingFields.length > 0 && (
            <div className="glass-card" style={{ padding: 20 }}>
              <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8, color: '#f59e0b' }}>
                <AlertTriangle size={16} />
                {isAr ? 'حقول ناقصة' : 'Missing Fields'}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {brief.missingFields.map((f, i) => (
                  <div key={i} style={{
                    padding: '8px 12px', borderRadius: 8, background: 'rgba(245,158,11,0.08)',
                    border: '1px solid rgba(245,158,11,0.15)', fontSize: 13, color: 'var(--text-secondary)',
                  }}>
                    {f.replace(/_/g, ' ')}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* suggested questions */}
          {brief.suggestedQuestions.length > 0 && (
            <div className="glass-card" style={{ padding: 20 }}>
              <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8, color: '#6366f1' }}>
                <MessageSquare size={16} />
                {isAr ? 'أسئلة مقترحة' : 'Suggested Questions'}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {brief.suggestedQuestions.map((q, i) => (
                  <div key={i} style={{
                    padding: '10px 12px', borderRadius: 8, background: 'rgba(99,102,241,0.06)',
                    border: '1px solid rgba(99,102,241,0.12)', fontSize: 13, color: 'var(--text-secondary)',
                    lineHeight: 1.6,
                  }}>
                    {q}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* meta */}
          <div className="glass-card" style={{ padding: 20 }}>
            <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>
              {isAr ? 'معلومات' : 'Info'}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13, color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Mail size={14} style={{ color: 'var(--text-muted)' }} />
                {brief.clientEmail}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <FileText size={14} style={{ color: 'var(--text-muted)' }} />
                {isAr ? 'تاريخ الإنشاء:' : 'Created:'} {fmtDate(brief.createdAt)}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Clock size={14} style={{ color: 'var(--text-muted)' }} />
                {isAr ? 'آخر تحديث:' : 'Updated:'} {fmtDate(brief.updatedAt)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
