'use client';
import React from 'react';
import { useApp } from '@/store';
import { Info, AlertTriangle, CheckCircle2 } from 'lucide-react';

/* ---------- helpers ---------- */

function alertIcon(type: string) {
  switch (type) {
    case 'info':    return <Info size={18} style={{ color: '#3b82f6' }} />;
    case 'warning': return <AlertTriangle size={18} style={{ color: '#f59e0b' }} />;
    case 'danger':  return <AlertTriangle size={18} style={{ color: '#ef4444' }} />;
    case 'success': return <CheckCircle2 size={18} style={{ color: '#10b981' }} />;
    default:        return <Info size={18} style={{ color: '#3b82f6' }} />;
  }
}

function alertBorderColor(type: string): string {
  switch (type) {
    case 'info':    return 'rgba(59,130,246,0.25)';
    case 'warning': return 'rgba(245,158,11,0.25)';
    case 'danger':  return 'rgba(239,68,68,0.25)';
    case 'success': return 'rgba(16,185,129,0.25)';
    default:        return 'var(--border-primary)';
  }
}

function alertBg(type: string): string {
  switch (type) {
    case 'info':    return 'rgba(59,130,246,0.06)';
    case 'warning': return 'rgba(245,158,11,0.06)';
    case 'danger':  return 'rgba(239,68,68,0.06)';
    case 'success': return 'rgba(16,185,129,0.06)';
    default:        return 'var(--bg-tertiary)';
  }
}

function fmtDate(d: string, isAr: boolean) {
  const diff = Date.now() - new Date(d).getTime();
  const mins = Math.floor(diff / 60000);
  const hrs = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 60) return isAr ? `منذ ${mins} دقيقة` : `${mins}m ago`;
  if (hrs < 24)  return isAr ? `منذ ${hrs} ساعة` : `${hrs}h ago`;
  return isAr ? `منذ ${days} يوم` : `${days}d ago`;
}

/* ---------- component ---------- */

export default function AlertsView() {
  const { state, dispatch } = useApp();
  const { alerts, language } = state;
  const isAr = language === 'ar';

  const sorted = [...alerts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const unreadCount = alerts.filter(a => !a.read).length;

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <h1 style={{ fontSize: 24, fontWeight: 700 }}>{isAr ? 'التنبيهات' : 'Alerts'}</h1>
          {unreadCount > 0 && (
            <span style={{
              padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700,
              background: 'rgba(99,102,241,0.2)', color: '#818cf8',
            }}>
              {unreadCount} {isAr ? 'غير مقروء' : 'unread'}
            </span>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {sorted.map(alert => (
          <div
            key={alert.id}
            onClick={() => !alert.read && dispatch({ type: 'MARK_ALERT_READ', payload: alert.id })}
            style={{
              display: 'flex', alignItems: 'flex-start', gap: 14, padding: '18px 20px',
              borderRadius: 14, cursor: alert.read ? 'default' : 'pointer',
              background: alertBg(alert.type),
              border: `1px solid ${alertBorderColor(alert.type)}`,
              opacity: alert.read ? 0.6 : 1,
              transition: 'all 0.2s',
            }}
          >
            {/* icon */}
            <div style={{
              width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center',
              justifyContent: 'center', background: 'var(--bg-card)', flexShrink: 0, marginTop: 2,
            }}>
              {alertIcon(alert.type)}
            </div>

            {/* content */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>
                {isAr ? alert.titleAr : alert.title}
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 6 }}>
                {isAr ? alert.messageAr : alert.message}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                {fmtDate(alert.createdAt, isAr)}
              </div>
            </div>

            {/* unread dot */}
            {!alert.read && (
              <div style={{
                width: 10, height: 10, borderRadius: 5, background: 'var(--accent-primary)',
                flexShrink: 0, marginTop: 6,
              }} />
            )}
          </div>
        ))}

        {sorted.length === 0 && (
          <div className="glass-card" style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>
            {isAr ? 'لا توجد تنبيهات' : 'No alerts'}
          </div>
        )}
      </div>
    </div>
  );
}
