'use client';
import React, { useState } from 'react';
import { useApp } from '@/store';
import { TEAM_ROLE_INFO } from '@/types';
import type { Comment } from '@/types';
import { Send, MessageSquare, Activity, Globe, Lock } from 'lucide-react';

/* ---------- sample data ---------- */

const SAMPLE_MESSAGES: Comment[] = [
  {
    id: 'sm-1', userId: 'tm-1', userName: 'فهد الراشد', content: 'تم اعتماد بريف حملة وصّل من العميل. نبدأ الشغل عليه اليوم.',
    isInternal: true, createdAt: '2026-03-16T08:30:00Z',
  },
  {
    id: 'sm-2', userId: 'tm-2', userName: 'نورة القحطاني', content: 'الاستراتيجية جاهزة لحملة وصّل. أرسلت الملف على الإيميل للمراجعة.',
    isInternal: true, createdAt: '2026-03-16T10:15:00Z',
  },
  {
    id: 'sm-3', userId: 'tm-3', userName: 'سارة المطيري', content: 'النسخ الإعلانية شبه جاهزة، باقي الترجمة الإنجليزية. أحتاج يومين إضافيين.',
    isInternal: true, createdAt: '2026-03-16T12:00:00Z',
  },
  {
    id: 'sm-4', userId: 'tm-4', userName: 'أحمد الدوسري', content: 'الدفعة الأولى من تصاميم السوشيال (4 تصاميم) جاهزة للمراجعة.',
    isInternal: false, createdAt: '2026-03-16T14:30:00Z',
  },
];

const SAMPLE_ACTIVITY = [
  { textAr: 'فهد اعتمد بريف حملة وصّل', textEn: 'Fahad approved Wassal campaign brief', time: '08:30', icon: '👔' },
  { textAr: 'نورة أكملت مرحلة الاستراتيجية', textEn: 'Noura completed strategy stage', time: '10:15', icon: '🧠' },
  { textAr: 'سارة رفعت النسخ الإعلانية للمراجعة', textEn: 'Sara uploaded ad copy for review', time: '12:00', icon: '✍️' },
  { textAr: 'أحمد أضاف 4 تصاميم سوشيال ميديا', textEn: 'Ahmed added 4 social media designs', time: '14:30', icon: '🎨' },
  { textAr: 'لمى بدأت مراجعة النسخ الإعلانية', textEn: 'Lama started reviewing ad copy', time: '15:00', icon: '✅' },
];

const TEAM_ROLE_BY_USER: Record<string, keyof typeof TEAM_ROLE_INFO> = {
  'tm-1': 'account_manager',
  'tm-2': 'strategist',
  'tm-3': 'copywriter',
  'tm-4': 'designer',
  'tm-5': 'motion_designer',
  'tm-6': 'traffic_manager',
  'tm-7': 'producer',
  'tm-8': 'quality_reviewer',
};

function fmtTime(d: string) {
  return new Date(d).toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
}

/* ---------- component ---------- */

export default function CollaborationView() {
  const { state, dispatch } = useApp();
  const { comments, language } = state;
  const isAr = language === 'ar';

  const [newComment, setNewComment] = useState('');
  const [isInternal, setIsInternal] = useState(true);

  const allMessages = [...SAMPLE_MESSAGES, ...comments].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  const handleSend = () => {
    if (!newComment.trim()) return;
    const comment: Comment = {
      id: `cm-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      userId: 'tm-6',
      userName: isAr ? 'منى الشهري' : 'Mona Al-Shehri',
      content: newComment.trim(),
      isInternal,
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_COMMENT', payload: comment });
    setNewComment('');
  };

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <h1 style={{ fontSize: 24, fontWeight: 700 }}>{isAr ? 'التعاون' : 'Collaboration'}</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
        {/* chat feed */}
        <div className="glass-card" style={{ padding: 24, display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: 17, fontWeight: 600, marginBottom: 18, display: 'flex', alignItems: 'center', gap: 8 }}>
            <MessageSquare size={18} />
            {isAr ? 'المحادثات' : 'Feed'}
          </h2>

          {/* messages */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20, maxHeight: 500, overflowY: 'auto' }}>
            {allMessages.map(msg => {
              const role = TEAM_ROLE_BY_USER[msg.userId];
              const roleInfo = role ? TEAM_ROLE_INFO[role] : null;

              return (
                <div key={msg.id} style={{
                  display: 'flex', gap: 12, padding: '14px 16px', borderRadius: 12,
                  background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)',
                }}>
                  {/* avatar */}
                  <div style={{
                    width: 40, height: 40, borderRadius: 12, display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontSize: 18, background: 'var(--bg-hover)', flexShrink: 0,
                  }}>
                    {roleInfo?.icon || '👤'}
                  </div>

                  {/* content */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                      <span style={{ fontWeight: 600, fontSize: 14 }}>{msg.userName}</span>
                      {roleInfo && (
                        <span style={{
                          padding: '2px 8px', borderRadius: 6, fontSize: 10, fontWeight: 600,
                          background: 'rgba(99,102,241,0.12)', color: '#818cf8',
                        }}>
                          {isAr ? roleInfo.nameAr : roleInfo.name}
                        </span>
                      )}
                      <span style={{
                        padding: '2px 8px', borderRadius: 6, fontSize: 10, fontWeight: 600,
                        background: msg.isInternal ? 'rgba(245,158,11,0.12)' : 'rgba(16,185,129,0.12)',
                        color: msg.isInternal ? '#f59e0b' : '#10b981',
                        display: 'flex', alignItems: 'center', gap: 3,
                      }}>
                        {msg.isInternal ? <Lock size={9} /> : <Globe size={9} />}
                        {msg.isInternal ? (isAr ? 'داخلي' : 'Internal') : (isAr ? 'مشترك' : 'Shared')}
                      </span>
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      {msg.content}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>
                      {fmtTime(msg.createdAt)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* input area */}
          <div style={{ borderTop: '1px solid var(--border-primary)', paddingTop: 16 }}>
            {/* toggle */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
              <button
                onClick={() => setIsInternal(true)}
                style={{
                  padding: '6px 14px', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer',
                  border: isInternal ? '1px solid #f59e0b' : '1px solid var(--border-primary)',
                  background: isInternal ? 'rgba(245,158,11,0.12)' : 'var(--bg-tertiary)',
                  color: isInternal ? '#f59e0b' : 'var(--text-secondary)',
                  display: 'flex', alignItems: 'center', gap: 4, transition: 'all 0.2s',
                }}
              >
                <Lock size={11} /> {isAr ? 'داخلي' : 'Internal'}
              </button>
              <button
                onClick={() => setIsInternal(false)}
                style={{
                  padding: '6px 14px', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer',
                  border: !isInternal ? '1px solid #10b981' : '1px solid var(--border-primary)',
                  background: !isInternal ? 'rgba(16,185,129,0.12)' : 'var(--bg-tertiary)',
                  color: !isInternal ? '#10b981' : 'var(--text-secondary)',
                  display: 'flex', alignItems: 'center', gap: 4, transition: 'all 0.2s',
                }}
              >
                <Globe size={11} /> {isAr ? 'مشترك' : 'Shared'}
              </button>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <textarea
                className="input-field"
                value={newComment}
                onChange={e => setNewComment(e.target.value)}
                placeholder={isAr ? 'اكتب تعليقك هنا...' : 'Write your comment...'}
                rows={2}
                style={{ resize: 'none', flex: 1 }}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
              />
              <button
                className="btn-primary"
                onClick={handleSend}
                style={{ padding: '10px 18px', alignSelf: 'flex-end' }}
                disabled={!newComment.trim()}
              >
                <Send size={16} />
                {isAr ? 'إرسال' : 'Send'}
              </button>
            </div>
          </div>
        </div>

        {/* activity log */}
        <div className="glass-card" style={{ padding: 24 }}>
          <h2 style={{ fontSize: 17, fontWeight: 600, marginBottom: 18, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Activity size={18} />
            {isAr ? 'سجل النشاط' : 'Activity Log'}
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {SAMPLE_ACTIVITY.map((act, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, paddingBottom: 16 }}>
                {/* timeline */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 24 }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: 8, display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontSize: 14, background: 'var(--bg-hover)', flexShrink: 0,
                  }}>
                    {act.icon}
                  </div>
                  {i < SAMPLE_ACTIVITY.length - 1 && (
                    <div style={{ width: 1, flex: 1, minHeight: 12, background: 'var(--border-primary)' }} />
                  )}
                </div>

                {/* content */}
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {isAr ? act.textAr : act.textEn}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
                    {act.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
