'use client';
import React, { useState, useMemo, useCallback } from 'react';
import { useApp } from '@/store';
import { PROJECT_TYPE_INFO } from '@/types';
import type { ProjectType, BriefField, BriefStep, BriefTemplate } from '@/types';
import { briefTemplates } from '@/data/brief-templates';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Upload,
  Mic,
  Sparkles,
  FileText,
  Send,
  PlusCircle,
  Eye,
} from 'lucide-react';

/* ---------- uuid helper ---------- */
function uuid(): string {
  return 'br-' + Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
}

/* ---------- AI suggestion presets ---------- */
const AI_SUGGESTIONS: Record<string, { ar: string; en: string }[]> = {
  campaign_objective: [
    { ar: 'زيادة الوعي بالعلامة التجارية بنسبة 30% خلال 3 أشهر', en: 'Increase brand awareness by 30% within 3 months' },
    { ar: 'تعزيز التفاعل مع الجمهور المستهدف عبر المنصات الرقمية', en: 'Boost engagement with target audience across digital platforms' },
    { ar: 'تثقيف المجتمع حول القضية وتغيير السلوك', en: 'Educate the community and drive behavioral change' },
  ],
  audience: [
    { ar: 'شباب وشابات من 18-35 سنة في المدن الرئيسية بالمملكة', en: 'Young adults aged 18-35 in major Saudi cities' },
    { ar: 'صناع القرار ورجال الأعمال من 30-55 سنة', en: 'Decision makers and business professionals aged 30-55' },
    { ar: 'أمهات وآباء لديهم أطفال أقل من 12 سنة', en: 'Parents with children under 12 years old' },
  ],
  key_message: [
    { ar: 'رسالة قصيرة وقوية تعلق في الذهن وتحفز على الفعل', en: 'A short, powerful message that sticks and drives action' },
    { ar: 'نحن هنا لنجعل حياتك أسهل وأفضل', en: 'We are here to make your life easier and better' },
    { ar: 'معًا نصنع الفرق ونبني المستقبل', en: 'Together we make a difference and build the future' },
  ],
  content_pillars: [
    { ar: 'تعليمي: نصائح وإرشادات \u2022 ترفيهي: محتوى تفاعلي \u2022 ترويجي: عروض ومنتجات \u2022 إلهامي: قصص نجاح', en: 'Educational: tips \u2022 Entertaining: interactive \u2022 Promotional: offers \u2022 Inspirational: success stories' },
    { ar: 'خلف الكواليس \u2022 شهادات العملاء \u2022 محتوى تعليمي \u2022 أخبار وتحديثات', en: 'Behind the scenes \u2022 Testimonials \u2022 Educational \u2022 News & updates' },
  ],
  video_objective: [
    { ar: 'تقديم المنتج/الخدمة بطريقة جذابة تشجع على التجربة', en: 'Present the product/service in an engaging way that encourages trial' },
    { ar: 'بناء الثقة من خلال قصة إنسانية مؤثرة', en: 'Build trust through a compelling human story' },
    { ar: 'شرح خطوات الاستخدام بأسلوب بسيط ومرئي', en: 'Explain usage steps in a simple visual style' },
  ],
  brand_values: [
    { ar: 'الابتكار \u2022 الثقة \u2022 الجودة \u2022 الشفافية', en: 'Innovation \u2022 Trust \u2022 Quality \u2022 Transparency' },
    { ar: 'الأصالة \u2022 التميز \u2022 المسؤولية المجتمعية', en: 'Authenticity \u2022 Excellence \u2022 Social responsibility' },
  ],
  motion_objective: [
    { ar: 'شرح عملية أو خدمة بطريقة متحركة وسهلة الفهم', en: 'Explain a process or service with engaging animation' },
    { ar: 'تقديم إحصائيات ومعلومات بشكل مرئي جذاب', en: 'Present statistics and data in an engaging visual format' },
  ],
  product_description: [
    { ar: 'منتج/خدمة مبتكرة تحل مشكلة حقيقية للمستخدم بطريقة بسيطة وفعالة', en: 'An innovative product/service that solves a real user problem simply and effectively' },
    { ar: 'حل تقني متكامل يوفر تجربة استخدام سلسة ومتميزة', en: 'A complete tech solution providing a seamless and premium experience' },
  ],
  usp: [
    { ar: 'الأسرع في السوق مع تجربة مستخدم لا مثيل لها', en: 'Fastest in the market with an unmatched user experience' },
    { ar: 'أول حل سعودي 100% مصمم خصيصًا للسوق المحلي', en: 'The first 100% Saudi solution designed specifically for the local market' },
    { ar: 'جودة عالمية بسعر محلي تنافسي', en: 'World-class quality at a competitive local price' },
  ],
};

/* ---------- score calculator ---------- */
function calcScore(template: BriefTemplate, fieldValues: Record<string, string | string[]>): number {
  let totalWeight = 0;
  let filledWeight = 0;
  for (const step of template.steps) {
    for (const field of step.fields) {
      const w = field.required ? 2 : 1;
      totalWeight += w;
      const val = fieldValues[field.id];
      if (val !== undefined && val !== '' && !(Array.isArray(val) && val.length === 0)) {
        filledWeight += w;
      }
    }
  }
  return totalWeight === 0 ? 0 : Math.round((filledWeight / totalWeight) * 100);
}

function scoreColor(score: number): string {
  if (score >= 90) return '#10b981';
  if (score >= 70) return '#3b82f6';
  if (score >= 50) return '#f59e0b';
  return '#ef4444';
}

/* ---------- types ---------- */
type Phase = 'select_type' | 'fill_brief' | 'review' | 'submitted';

/* ---------- component ---------- */
export default function BriefBuilder() {
  const { state, dispatch } = useApp();
  const isAr = state.language === 'ar';

  /* wizard state */
  const [phase, setPhase]               = useState<Phase>('select_type');
  const [clientName, setClientName]     = useState('');
  const [clientEmail, setClientEmail]   = useState('');
  const [companyName, setCompanyName]   = useState('');
  const [selectedType, setSelectedType] = useState<ProjectType | null>(null);
  const [currentStep, setCurrentStep]   = useState(0);
  const [fieldValues, setFieldValues]   = useState<Record<string, string | string[]>>({});
  const [openSuggestion, setOpenSuggestion] = useState<string | null>(null);
  const [submittedScore, setSubmittedScore] = useState(0);

  /* derived */
  const template = useMemo(() => briefTemplates.find(t => t.type === selectedType) ?? null, [selectedType]);
  const availableTypes = useMemo(() => {
    const tplSet = new Set(briefTemplates.map(t => t.type));
    return (Object.keys(PROJECT_TYPE_INFO) as ProjectType[]).map(type => ({
      type,
      info: PROJECT_TYPE_INFO[type],
      hasTemplate: tplSet.has(type),
    }));
  }, []);

  const score = useMemo(() => (template ? calcScore(template, fieldValues) : 0), [template, fieldValues]);

  /* field change */
  const setField = useCallback((id: string, val: string | string[]) => {
    setFieldValues(prev => ({ ...prev, [id]: val }));
  }, []);

  const toggleMultiselect = useCallback((fieldId: string, optionValue: string) => {
    setFieldValues(prev => {
      const current = (prev[fieldId] as string[] | undefined) ?? [];
      return {
        ...prev,
        [fieldId]: current.includes(optionValue)
          ? current.filter(v => v !== optionValue)
          : [...current, optionValue],
      };
    });
  }, []);

  /* navigation */
  const canProceedToFill = clientName.trim() !== '' && selectedType !== null;
  const totalSteps       = template?.steps.length ?? 0;
  const isLastStep       = currentStep === totalSteps - 1;

  /* submit */
  const handleSubmit = () => {
    if (!template) return;
    const finalScore = calcScore(template, fieldValues);
    const missingFields: string[] = [];
    for (const step of template.steps) {
      for (const field of step.fields) {
        if (field.required) {
          const val = fieldValues[field.id];
          if (val === undefined || val === '' || (Array.isArray(val) && val.length === 0)) {
            missingFields.push(field.id);
          }
        }
      }
    }

    const briefId = uuid();
    const now = new Date().toISOString();

    dispatch({
      type: 'ADD_BRIEF',
      payload: {
        id: briefId,
        clientName,
        clientEmail,
        companyName,
        projectType: selectedType!,
        status: 'submitted',
        completenessScore: finalScore,
        originalContent: { ...fieldValues },
        missingFields,
        suggestedQuestions: [],
        attachments: [],
        createdAt: now,
        updatedAt: now,
      },
    });

    dispatch({
      type: 'ADD_ALERT',
      payload: {
        id: 'al-' + Date.now(),
        type: finalScore >= 70 ? 'success' : 'warning',
        title: 'New Brief Submitted',
        titleAr: 'بريف جديد مُرسل',
        message: `New ${PROJECT_TYPE_INFO[selectedType!].name} brief from ${companyName} (score: ${finalScore}%)`,
        messageAr: `بريف ${PROJECT_TYPE_INFO[selectedType!].nameAr} جديد من ${companyName} (النتيجة: ${finalScore}%)`,
        read: false,
        createdAt: now,
      },
    });

    setSubmittedScore(finalScore);
    setPhase('submitted');
  };

  /* reset */
  const resetWizard = () => {
    setPhase('select_type');
    setClientName('');
    setClientEmail('');
    setCompanyName('');
    setSelectedType(null);
    setCurrentStep(0);
    setFieldValues({});
    setOpenSuggestion(null);
  };

  /* ===================== RENDER ===================== */

  /* ---------- PHASE: select_type ---------- */
  if (phase === 'select_type') {
    return (
      <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 900, margin: '0 auto' }}>
        {/* client info */}
        <div className="glass-card" style={{ padding: 28 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 18 }}>
            {isAr ? 'معلومات العميل' : 'Client Information'}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
            <div>
              <label style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6, display: 'block' }}>
                {isAr ? 'اسم العميل *' : 'Client Name *'}
              </label>
              <input className="input-field" value={clientName} onChange={e => setClientName(e.target.value)}
                placeholder={isAr ? 'مثال: عبدالله المنصور' : 'e.g. Abdullah Al-Mansour'} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6, display: 'block' }}>
                {isAr ? 'البريد الإلكتروني' : 'Email'}
              </label>
              <input className="input-field" type="email" value={clientEmail} onChange={e => setClientEmail(e.target.value)}
                placeholder={isAr ? 'client@company.com' : 'client@company.com'} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6, display: 'block' }}>
                {isAr ? 'اسم الشركة' : 'Company Name'}
              </label>
              <input className="input-field" value={companyName} onChange={e => setCompanyName(e.target.value)}
                placeholder={isAr ? 'مثال: شركة الأفق' : 'e.g. Horizon Co.'} />
            </div>
          </div>
        </div>

        {/* project type grid */}
        <div className="glass-card" style={{ padding: 28 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>
            {isAr ? 'نوع المشروع' : 'Project Type'}
          </h2>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 20 }}>
            {isAr ? 'اختر نوع المشروع لتحديد قالب البريف المناسب' : 'Choose a project type to determine the right brief template'}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
            {availableTypes.map(({ type, info, hasTemplate }) => {
              const isSelected = selectedType === type;
              return (
                <button key={type}
                  onClick={() => hasTemplate && setSelectedType(type)}
                  disabled={!hasTemplate}
                  style={{
                    padding: '22px 16px', borderRadius: 14, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
                    background: isSelected ? `${info.color}18` : 'var(--bg-tertiary)',
                    border: isSelected ? `2px solid ${info.color}` : '1px solid var(--border-primary)',
                    cursor: hasTemplate ? 'pointer' : 'not-allowed',
                    opacity: hasTemplate ? 1 : 0.4,
                    transition: 'all 0.2s',
                  }}>
                  <span style={{ fontSize: 30 }}>{info.icon}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: isSelected ? info.color : 'var(--text-primary)' }}>
                    {isAr ? info.nameAr : info.name}
                  </span>
                  {isSelected && <CheckCircle2 size={16} style={{ color: info.color }} />}
                </button>
              );
            })}
          </div>
        </div>

        {/* proceed */}
        <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
          <button className="btn-primary" disabled={!canProceedToFill} style={{ opacity: canProceedToFill ? 1 : 0.4 }}
            onClick={() => { setCurrentStep(0); setPhase('fill_brief'); }}>
            {isAr ? 'ابدأ تعبئة البريف' : 'Start Filling Brief'}
            <ArrowLeft size={16} />
          </button>
        </div>
      </div>
    );
  }

  /* ---------- PHASE: fill_brief ---------- */
  if (phase === 'fill_brief' && template) {
    const step: BriefStep = template.steps[currentStep];
    return (
      <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 820, margin: '0 auto' }}>
        {/* progress header */}
        <div className="glass-card" style={{ padding: '18px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 22 }}>{PROJECT_TYPE_INFO[selectedType!].icon}</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>{isAr ? template.nameAr : template.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{companyName} &middot; {clientName}</div>
              </div>
            </div>
            {/* score badge */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 20, background: `${scoreColor(score)}18`, border: `1px solid ${scoreColor(score)}40` }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: scoreColor(score) }}>{score}%</span>
              <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{isAr ? 'اكتمال' : 'Complete'}</span>
            </div>
          </div>
          {/* step indicators */}
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            {template.steps.map((s, i) => (
              <React.Fragment key={s.id}>
                <button onClick={() => setCurrentStep(i)}
                  style={{
                    width: 30, height: 30, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 12, fontWeight: 700, cursor: 'pointer', border: 'none', transition: 'all 0.2s',
                    background: i === currentStep ? 'var(--accent-gradient)' : i < currentStep ? `${PROJECT_TYPE_INFO[selectedType!].color}30` : 'var(--bg-tertiary)',
                    color: i === currentStep ? '#fff' : i < currentStep ? PROJECT_TYPE_INFO[selectedType!].color : 'var(--text-muted)',
                  }}>
                  {i < currentStep ? <Check size={14} /> : i + 1}
                </button>
                {i < template.steps.length - 1 && (
                  <div style={{ flex: 1, height: 2, borderRadius: 1, background: i < currentStep ? `${PROJECT_TYPE_INFO[selectedType!].color}50` : 'var(--border-primary)' }} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* step content */}
        <div className="glass-card fade-in" style={{ padding: 28 }} key={step.id}>
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>
            {isAr ? step.titleAr : step.title}
          </h3>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 22 }}>
            {isAr ? step.descriptionAr : step.description}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {step.fields.map(field => (
              <FieldRenderer key={field.id} field={field} value={fieldValues[field.id]} isAr={isAr}
                onChange={val => setField(field.id, val)}
                onToggleMulti={val => toggleMultiselect(field.id, val)}
                openSuggestion={openSuggestion}
                setOpenSuggestion={setOpenSuggestion}
              />
            ))}
          </div>

          {/* upload & voice note on last step */}
          {isLastStep && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 24 }}>
              <div style={{ padding: 20, borderRadius: 12, border: '2px dashed var(--border-secondary)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <Upload size={24} style={{ color: 'var(--text-muted)' }} />
                <span style={{ fontSize: 13, fontWeight: 600 }}>{isAr ? 'ارفع ملفات' : 'Upload Files'}</span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{isAr ? 'صور، PDF، ملفات تصميم' : 'Images, PDFs, design files'}</span>
              </div>
              <div style={{ padding: 20, borderRadius: 12, border: '2px dashed var(--border-secondary)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <Mic size={24} style={{ color: 'var(--text-muted)' }} />
                <span style={{ fontSize: 13, fontWeight: 600 }}>{isAr ? 'ملاحظة صوتية' : 'Voice Note'}</span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{isAr ? 'سجّل ملاحظاتك صوتيًا' : 'Record your notes'}</span>
              </div>
            </div>
          )}
        </div>

        {/* nav */}
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <button className="btn-secondary" onClick={() => {
            if (currentStep === 0) { setPhase('select_type'); } else { setCurrentStep(s => s - 1); }
          }}>
            <ArrowRight size={16} /> {isAr ? 'السابق' : 'Previous'}
          </button>
          {isLastStep ? (
            <button className="btn-primary" onClick={() => setPhase('review')}>
              <Eye size={16} /> {isAr ? 'مراجعة وإرسال' : 'Review & Submit'}
            </button>
          ) : (
            <button className="btn-primary" onClick={() => setCurrentStep(s => s + 1)}>
              {isAr ? 'التالي' : 'Next'} <ArrowLeft size={16} />
            </button>
          )}
        </div>
      </div>
    );
  }

  /* ---------- PHASE: review ---------- */
  if (phase === 'review' && template) {
    const sc = scoreColor(score);
    return (
      <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 820, margin: '0 auto' }}>
        {/* score hero */}
        <div className="glass-card" style={{ padding: 28, display: 'flex', alignItems: 'center', gap: 24 }}>
          <div style={{
            width: 90, height: 90, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 28, fontWeight: 800, border: `4px solid ${sc}`, color: sc, flexShrink: 0,
          }}>
            {score}%
          </div>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>
              {isAr ? 'مراجعة البريف' : 'Brief Review'}
            </h2>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              {score >= 80
                ? (isAr ? 'البريف مكتمل بشكل ممتاز! جاهز للإرسال.' : 'Brief is excellently complete! Ready to submit.')
                : score >= 50
                  ? (isAr ? 'البريف جيد، لكن يمكن تحسينه بإضافة المزيد من التفاصيل.' : 'Brief is good, but can be improved with more details.')
                  : (isAr ? 'البريف يحتاج المزيد من المعلومات قبل الإرسال.' : 'Brief needs more information before submitting.')}
            </p>
          </div>
        </div>

        {/* client info */}
        <div className="glass-card" style={{ padding: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>{isAr ? 'معلومات العميل' : 'Client Info'}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
            {[
              { label: isAr ? 'الاسم' : 'Name', value: clientName },
              { label: isAr ? 'البريد' : 'Email', value: clientEmail || '-' },
              { label: isAr ? 'الشركة' : 'Company', value: companyName || '-' },
            ].map((item, i) => (
              <div key={i} style={{ padding: '12px 14px', borderRadius: 10, background: 'var(--bg-tertiary)' }}>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>{item.label}</div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* steps & fields */}
        {template.steps.map(step => (
          <div key={step.id} className="glass-card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 14 }}>{isAr ? step.titleAr : step.title}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {step.fields.map(field => {
                const val = fieldValues[field.id];
                const filled = val !== undefined && val !== '' && !(Array.isArray(val) && val.length === 0);
                let displayValue = '-';
                if (filled) {
                  if (Array.isArray(val)) {
                    displayValue = val.map(v => {
                      const opt = field.options?.find(o => o.value === v);
                      return opt ? (isAr ? opt.labelAr : opt.label) : v;
                    }).join(', ');
                  } else if (field.type === 'select') {
                    const opt = field.options?.find(o => o.value === val);
                    displayValue = opt ? (isAr ? opt.labelAr : opt.label) : (val as string);
                  } else {
                    displayValue = val as string;
                  }
                }
                return (
                  <div key={field.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '10px 12px', borderRadius: 8, background: 'var(--bg-tertiary)' }}>
                    {filled
                      ? <CheckCircle2 size={16} style={{ color: 'var(--success)', marginTop: 2, flexShrink: 0 }} />
                      : <AlertCircle size={16} style={{ color: field.required ? 'var(--danger)' : 'var(--text-muted)', marginTop: 2, flexShrink: 0 }} />
                    }
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 2 }}>
                        {isAr ? field.labelAr : field.label} {field.required && '*'}
                      </div>
                      <div style={{ fontSize: 13, fontWeight: filled ? 500 : 400, color: filled ? 'var(--text-primary)' : 'var(--text-muted)', whiteSpace: 'pre-wrap' }}>
                        {displayValue}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <button className="btn-secondary" onClick={() => { setPhase('fill_brief'); setCurrentStep(0); }}>
            <ArrowRight size={16} /> {isAr ? 'تعديل البريف' : 'Edit Brief'}
          </button>
          <button className="btn-primary" onClick={handleSubmit}>
            <Send size={16} /> {isAr ? 'إرسال البريف' : 'Submit Brief'}
          </button>
        </div>
      </div>
    );
  }

  /* ---------- PHASE: submitted ---------- */
  if (phase === 'submitted') {
    const sc = scoreColor(submittedScore);
    return (
      <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 500, gap: 24 }}>
        {/* success animation */}
        <div style={{
          width: 120, height: 120, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(16,185,129,0.12)', border: '3px solid var(--success)',
          animation: 'fadeIn 0.5s ease-out',
        }}>
          <CheckCircle2 size={56} style={{ color: 'var(--success)' }} />
        </div>
        <h2 style={{ fontSize: 24, fontWeight: 700 }}>
          {isAr ? 'تم إرسال البريف بنجاح!' : 'Brief Submitted Successfully!'}
        </h2>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', textAlign: 'center', maxWidth: 400 }}>
          {isAr
            ? 'سيتم مراجعة البريف من قبل الفريق. يمكنك متابعة حالته من قائمة البريفات.'
            : 'The brief will be reviewed by the team. You can track its status from the briefs list.'}
        </p>
        {/* score display */}
        <div style={{
          width: 80, height: 80, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 22, fontWeight: 800, border: `4px solid ${sc}`, color: sc,
        }}>
          {submittedScore}%
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
          <button className="btn-primary" onClick={resetWizard}>
            <PlusCircle size={16} /> {isAr ? 'بريف جديد' : 'New Brief'}
          </button>
          <button className="btn-secondary" onClick={() => dispatch({ type: 'SET_VIEW', payload: 'briefs' })}>
            <FileText size={16} /> {isAr ? 'عرض البريفات' : 'View Briefs'}
          </button>
        </div>
      </div>
    );
  }

  return null;
}

/* ========== Field Renderer sub-component ========== */

interface FieldRendererProps {
  field: BriefField;
  value: string | string[] | undefined;
  isAr: boolean;
  onChange: (val: string | string[]) => void;
  onToggleMulti: (val: string) => void;
  openSuggestion: string | null;
  setOpenSuggestion: (id: string | null) => void;
}

function FieldRenderer({ field, value, isAr, onChange, onToggleMulti, openSuggestion, setOpenSuggestion }: FieldRendererProps) {
  const suggestions = AI_SUGGESTIONS[field.id];
  const hasSuggestions = field.type === 'textarea' && suggestions && suggestions.length > 0;
  const isSuggestOpen  = openSuggestion === field.id;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
        <label style={{ fontSize: 13, fontWeight: 600 }}>
          {isAr ? field.labelAr : field.label}
          {field.required && <span style={{ color: 'var(--danger)', marginRight: 4, marginLeft: 4 }}>*</span>}
        </label>
        {hasSuggestions && (
          <div style={{ position: 'relative' }}>
            <button onClick={() => setOpenSuggestion(isSuggestOpen ? null : field.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 4, padding: '4px 10px', borderRadius: 8, fontSize: 11, fontWeight: 600,
                background: 'rgba(139,92,246,0.15)', color: '#a78bfa', border: '1px solid rgba(139,92,246,0.3)', cursor: 'pointer',
              }}>
              <Sparkles size={12} /> {isAr ? 'اقتراحات AI' : 'AI Suggestions'} <ChevronDown size={12} />
            </button>
            {isSuggestOpen && (
              <div style={{
                position: 'absolute', top: '110%', left: isAr ? 'auto' : 0, right: isAr ? 0 : 'auto', zIndex: 50,
                minWidth: 300, background: 'var(--bg-secondary)', border: '1px solid var(--border-secondary)', borderRadius: 12,
                boxShadow: '0 8px 30px rgba(0,0,0,0.4)', padding: 8,
              }}>
                {suggestions.map((s, i) => (
                  <button key={i} onClick={() => { onChange(isAr ? s.ar : s.en); setOpenSuggestion(null); }}
                    style={{
                      display: 'block', width: '100%', textAlign: isAr ? 'right' : 'left', padding: '10px 12px',
                      borderRadius: 8, fontSize: 12, color: 'var(--text-primary)', background: 'transparent', border: 'none',
                      cursor: 'pointer', transition: 'background 0.15s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-hover)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                    {isAr ? s.ar : s.en}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* hint */}
      {(field.hintAr || field.hint) && (
        <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8 }}>
          {isAr ? field.hintAr : field.hint}
        </p>
      )}

      {/* input by type */}
      {field.type === 'text' && (
        <input className="input-field" value={(value as string) ?? ''} onChange={e => onChange(e.target.value)}
          placeholder={isAr ? (field.placeholderAr ?? '') : (field.placeholder ?? '')} />
      )}

      {field.type === 'textarea' && (
        <textarea className="input-field" rows={4} value={(value as string) ?? ''} onChange={e => onChange(e.target.value)}
          placeholder={isAr ? (field.placeholderAr ?? '') : (field.placeholder ?? '')}
          style={{ resize: 'vertical', minHeight: 80 }} />
      )}

      {field.type === 'number' && (
        <input className="input-field" type="number" value={(value as string) ?? ''} onChange={e => onChange(e.target.value)}
          placeholder={isAr ? (field.placeholderAr ?? '') : (field.placeholder ?? '')} />
      )}

      {field.type === 'date' && (
        <input className="input-field" type="date" value={(value as string) ?? ''} onChange={e => onChange(e.target.value)} />
      )}

      {field.type === 'select' && field.options && (
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(field.options.length, 4)}, 1fr)`, gap: 8 }}>
          {field.options.map(opt => {
            const selected = value === opt.value;
            return (
              <button key={opt.value} onClick={() => onChange(opt.value)}
                style={{
                  padding: '10px 12px', borderRadius: 10, fontSize: 13, fontWeight: 500, cursor: 'pointer',
                  background: selected ? 'rgba(99,102,241,0.2)' : 'var(--bg-tertiary)',
                  border: selected ? '2px solid var(--accent-primary)' : '1px solid var(--border-primary)',
                  color: selected ? 'var(--accent-primary)' : 'var(--text-primary)',
                  transition: 'all 0.15s',
                }}>
                {isAr ? opt.labelAr : opt.label}
              </button>
            );
          })}
        </div>
      )}

      {field.type === 'multiselect' && field.options && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {field.options.map(opt => {
            const selected = Array.isArray(value) && value.includes(opt.value);
            return (
              <button key={opt.value} onClick={() => onToggleMulti(opt.value)}
                style={{
                  padding: '8px 14px', borderRadius: 20, fontSize: 12, fontWeight: 500, cursor: 'pointer',
                  background: selected ? 'rgba(99,102,241,0.2)' : 'var(--bg-tertiary)',
                  border: selected ? '2px solid var(--accent-primary)' : '1px solid var(--border-primary)',
                  color: selected ? 'var(--accent-primary)' : 'var(--text-primary)',
                  transition: 'all 0.15s', display: 'flex', alignItems: 'center', gap: 6,
                }}>
                {selected && <Check size={12} />}
                {isAr ? opt.labelAr : opt.label}
              </button>
            );
          })}
        </div>
      )}

      {/* example */}
      {(field.exampleAr || field.example) && (
        <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>
          {isAr ? `مثال: ${field.exampleAr}` : `Example: ${field.example}`}
        </p>
      )}
    </div>
  );
}
