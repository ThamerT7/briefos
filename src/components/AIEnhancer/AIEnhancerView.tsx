'use client';
import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '@/store';
import { TEAM_ROLE_INFO, PROJECT_TYPE_INFO } from '@/types';
import type { TeamRole, ProjectType } from '@/types';
import { Sparkles, Send, Loader2, CheckCircle2, AlertTriangle, Target, Users, ListChecks, TrendingUp, Lightbulb, ChevronDown, ChevronUp, Copy, Download, RotateCcw, Zap, Brain, Rocket, ArrowLeft } from 'lucide-react';

interface TaskDeliverable {
  name: string;
  format: string;
  specs: string;
}

interface TaskAssignment {
  id: string;
  task: string;
  responsible: string;
  role: TeamRole;
  duration: string;
  priority: 'high' | 'medium' | 'low';
  dependencies: string[];
  deliverables: TaskDeliverable[];
}

interface EnhancedBrief {
  summary: string;
  objectives: string[];
  targetAudience: {
    primary: string;
    secondary: string;
    demographics: string[];
    psychographics: string[];
  };
  strategy: {
    approach: string;
    channels: string[];
    keyMessages: string[];
    tone: string;
  };
  executionPlan: TaskAssignment[];
  timeline: { phase: string; duration: string; tasks: string[] }[];
  kpis: { metric: string; target: string; measurement: string }[];
  risks: { risk: string; mitigation: string }[];
  budget: { item: string; percentage: string }[];
  recommendations: string[];
}

const projectTypeOptions: { value: ProjectType; label: string }[] = [
  { value: 'awareness_campaign', label: 'حملة توعوية' },
  { value: 'social_content', label: 'محتوى سوشيال ميديا' },
  { value: 'video', label: 'إنتاج فيديو' },
  { value: 'motion_graphics', label: 'موشن جرافيك' },
  { value: 'product_launch', label: 'إطلاق منتج' },
  { value: 'brand_identity', label: 'هوية بصرية' },
  { value: 'event', label: 'فعالية' },
  { value: 'annual_report', label: 'تقرير سنوي' },
];

function simulateAIAnalysis(briefText: string, projectType: ProjectType, teamMembers: any[]): EnhancedBrief {
  const typeInfo = PROJECT_TYPE_INFO[projectType];

  const strategies: Record<string, { approach: string; channels: string[]; keyMessages: string[]; tone: string }> = {
    awareness_campaign: {
      approach: 'استراتيجية حملة توعوية متعددة القنوات تجمع بين المحتوى التعليمي والعاطفي لتحقيق أقصى وصول وتأثير. نعتمد على نموذج AIDA (الانتباه، الاهتمام، الرغبة، الفعل) مع تكييفه للسوق السعودي.',
      channels: ['Instagram (Reels + Stories + Feed)', 'Twitter/X (Threads + Spaces)', 'TikTok', 'Snapchat', 'YouTube Shorts', 'Google Display Ads'],
      keyMessages: ['الرسالة الرئيسية تركز على التغيير الإيجابي', 'رسائل داعمة تبني الوعي تدريجياً', 'Call-to-Action واضح ومباشر في كل نقطة تواصل'],
      tone: 'إنساني، ملهم، تحفيزي، قريب من الجمهور — بدون تعالي أو وعظ مباشر'
    },
    social_content: {
      approach: 'استراتيجية محتوى اجتماعي تعتمد على Content Pillars (أعمدة المحتوى) مع مزيج من المحتوى التثقيفي (40%)، الترفيهي (30%)، والترويجي (30%). نستخدم Trend-Jacking الذكي وContent Calendar شهري.',
      channels: ['Instagram (Feed + Reels + Stories + Carousel)', 'TikTok', 'Twitter/X', 'Snapchat'],
      keyMessages: ['بناء هوية رقمية متسقة', 'تعزيز التفاعل مع الجمهور', 'تحويل المتابعين إلى عملاء'],
      tone: 'عصري، تفاعلي، قريب من ثقافة السوشيال — مع الحفاظ على هوية العلامة'
    },
    video: {
      approach: 'استراتيجية إنتاج فيديو متكاملة تبدأ من Pre-Production (سكريبت وستوريبورد) مروراً بالتصوير وصولاً لـ Post-Production. نركز على Hook قوي في أول 3 ثوانٍ وCTA واضح.',
      channels: ['YouTube', 'Instagram Reels', 'TikTok', 'إعلانات رقمية'],
      keyMessages: ['فيديو رئيسي يحكي قصة العلامة', 'نسخ مقتطفة لكل منصة', 'محتوى Behind-the-Scenes لبناء الأصالة'],
      tone: 'سينمائي واحترافي مع لمسة إنسانية'
    },
    motion_graphics: {
      approach: 'تصميم موشن جرافيك يبسّط المعلومات المعقدة ويحولها لمحتوى بصري جذاب. نعتمد على الأسلوب التوضيحي (Explainer) مع عناصر بصرية متحركة تتوافق مع الهوية البصرية.',
      channels: ['وسائل التواصل الاجتماعي', 'الموقع الإلكتروني', 'العروض التقديمية', 'الإعلانات الرقمية'],
      keyMessages: ['تبسيط المعلومات بصرياً', 'جذب الانتباه بالحركة', 'تعزيز الهوية البصرية'],
      tone: 'احترافي، مبتكر، سلس — يجمع بين الجمال والوظيفة'
    },
    product_launch: {
      approach: 'استراتيجية إطلاق منتج على 4 مراحل: Teaser (التشويق) → Reveal (الكشف) → Launch (الإطلاق) → Sustain (الاستدامة). نستخدم Influencer Marketing + Performance Marketing + PR للوصول الأقصى.',
      channels: ['Instagram', 'Twitter/X', 'TikTok', 'Snapchat', 'Google Ads', 'PR & Media', 'Influencer Partnerships'],
      keyMessages: ['بناء الترقب قبل الإطلاق', 'إبراز القيمة الفريدة للمنتج (USP)', 'تحفيز التجربة والتبني المبكر'],
      tone: 'حماسي، واثق، عصري — يعكس روح الابتكار'
    },
    brand_identity: {
      approach: 'منهجية بناء هوية بصرية متكاملة تبدأ من Brand Discovery (اكتشاف العلامة) → Strategy (الاستراتيجية) → Visual System (النظام البصري) → Guidelines (الدليل). نعتمد على أبحاث السوق والمنافسين.',
      channels: ['جميع نقاط الاتصال البصرية', 'المطبوعات', 'الرقمي', 'البيئي'],
      keyMessages: ['هوية بصرية تعكس قيم العلامة', 'تميز بصري عن المنافسين', 'مرونة التطبيق عبر الوسائط المختلفة'],
      tone: 'يتم تحديده حسب شخصية العلامة (Brand Personality)'
    },
    event: {
      approach: 'استراتيجية تنظيم فعالية شاملة تغطي: التخطيط → التسويق → التنفيذ → ما بعد الفعالية. نركز على تجربة الحضور (Attendee Experience) وتوليد محتوى قابل للمشاركة.',
      channels: ['Eventbrite / منصة تسجيل', 'سوشيال ميديا', 'Email Marketing', 'PR', 'بث مباشر'],
      keyMessages: ['بناء الترقب والتسجيل', 'تغطية لحظية خلال الفعالية', 'استثمار المحتوى بعد الفعالية'],
      tone: 'حماسي، احترافي، تفاعلي'
    },
    annual_report: {
      approach: 'تصميم تقرير سنوي يجمع بين البيانات والسرد البصري (Data Storytelling). نحول الأرقام والإنجازات لقصة مقنعة تعزز ثقة أصحاب المصلحة.',
      channels: ['تقرير مطبوع', 'نسخة رقمية تفاعلية', 'ملخص تنفيذي', 'إنفوجرافيك'],
      keyMessages: ['استعراض الإنجازات الرئيسية', 'الشفافية والمصداقية', 'رؤية مستقبلية واضحة'],
      tone: 'رسمي، موثوق، مهني — مع لمسة بصرية عصرية'
    },
  };

  const strategyData = strategies[projectType] || strategies.awareness_campaign;

  // Map team roles to tasks with detailed deliverables per task
  const roleTaskMap: Record<string, { task: string; duration: string; priority: 'high' | 'medium' | 'low'; deliverables: TaskDeliverable[] }[]> = {
    account_manager: [
      { task: 'إدارة العلاقة مع العميل واعتماد البريف', duration: '1-2 يوم', priority: 'high', deliverables: [
        { name: 'محضر اجتماع الانطلاق', format: 'PDF / DOCX', specs: 'يشمل الحضور والقرارات والخطوات القادمة' },
        { name: 'نموذج اعتماد البريف', format: 'PDF موقّع', specs: 'توقيع العميل على نطاق العمل والميزانية' },
      ]},
      { task: 'متابعة الجدول الزمني وتقارير التقدم', duration: 'مستمر', priority: 'medium', deliverables: [
        { name: 'تقرير التقدم الأسبوعي', format: 'PDF / PPTX', specs: 'نسبة الإنجاز، المهام المكتملة، العوائق' },
      ]},
      { task: 'عرض المخرجات النهائية واعتمادها', duration: '1-2 يوم', priority: 'high', deliverables: [
        { name: 'عرض التسليم النهائي', format: 'PPTX / PDF', specs: 'عرض شامل لجميع المخرجات مع الشرح' },
        { name: 'نموذج اعتماد التسليم', format: 'PDF موقّع', specs: 'توقيع العميل على استلام المخرجات' },
      ]},
    ],
    strategist: [
      { task: 'تحليل السوق والمنافسين', duration: '3-4 أيام', priority: 'high', deliverables: [
        { name: 'تقرير تحليل السوق', format: 'PDF / PPTX', specs: 'حجم السوق، الاتجاهات، الفرص' },
        { name: 'تحليل المنافسين', format: 'XLSX + PDF', specs: 'مقارنة 5-8 منافسين مع نقاط القوة والضعف' },
      ]},
      { task: 'تطوير الاستراتيجية والمفهوم الإبداعي', duration: '3-5 أيام', priority: 'high', deliverables: [
        { name: 'وثيقة الاستراتيجية', format: 'PDF / PPTX', specs: 'الأهداف، الجمهور، الرسائل، القنوات، KPIs' },
        { name: 'المفهوم الإبداعي (Creative Concept)', format: 'PPTX + Moodboard', specs: 'الفكرة الإبداعية مع أمثلة بصرية' },
      ]},
      { task: 'وضع خطة القنوات ومؤشرات الأداء', duration: '2-3 أيام', priority: 'medium', deliverables: [
        { name: 'خطة القنوات (Channel Plan)', format: 'XLSX', specs: 'القناة، نوع المحتوى، التكرار، الميزانية' },
        { name: 'مصفوفة KPIs', format: 'XLSX / PDF', specs: 'المؤشر، الهدف، طريقة القياس، التكرار' },
      ]},
    ],
    copywriter: [
      { task: 'كتابة النسخ الإعلانية والرسائل الرئيسية', duration: '3-5 أيام', priority: 'high', deliverables: [
        { name: 'النسخ الإعلانية', format: 'DOCX / Google Docs', specs: 'عناوين + نصوص + CTAs لكل منصة (عربي + إنجليزي)' },
        { name: 'دليل الرسائل (Messaging Guide)', format: 'PDF', specs: 'الرسائل الرئيسية والداعمة والنبرة' },
      ]},
      { task: 'كتابة سكريبتات الفيديو والموشن', duration: '2-4 أيام', priority: 'medium', deliverables: [
        { name: 'سكريبت الفيديو', format: 'DOCX / PDF', specs: 'النص + التوجيهات البصرية + التوقيت' },
        { name: 'سكريبت التعليق الصوتي (VO)', format: 'DOCX', specs: 'النص مع علامات التوقف والتأكيد' },
      ]},
      { task: 'محتوى السوشيال ميديا', duration: '3-5 أيام', priority: 'medium', deliverables: [
        { name: 'جدول المحتوى (Content Calendar)', format: 'XLSX', specs: 'التاريخ، المنصة، النص، الهاشتاقات، نوع المحتوى' },
        { name: 'نسخ البوستات', format: 'DOCX / Google Sheets', specs: 'النص + الهاشتاقات + CTA لكل بوست' },
      ]},
    ],
    designer: [
      { task: 'تطوير المفهوم البصري والتصاميم الأولية', duration: '3-5 أيام', priority: 'high', deliverables: [
        { name: 'المفهوم البصري (Visual Concept)', format: 'PDF / PPTX', specs: '2-3 اتجاهات بصرية للاختيار' },
        { name: 'Moodboard', format: 'PDF / PNG', specs: 'لوحة إلهام بصرية مع الألوان والخطوط' },
      ]},
      { task: 'تصميم المخرجات النهائية', duration: '5-8 أيام', priority: 'high', deliverables: [
        { name: 'تصاميم السوشيال ميديا', format: 'PSD + PNG + JPG', specs: 'كل تصميم بمقاسات المنصات (1080x1080, 1080x1920, 1200x628)' },
        { name: 'تصاميم الطباعة (إن وُجدت)', format: 'AI + PDF (CMYK)', specs: 'ملفات جاهزة للطباعة بدقة 300 DPI' },
        { name: 'ملفات المصدر', format: 'PSD / AI / FIGMA', specs: 'ملفات مفتوحة قابلة للتعديل مع الخطوط' },
      ]},
      { task: 'تجهيز Brand Guidelines', duration: '3-5 أيام', priority: 'medium', deliverables: [
        { name: 'دليل الهوية البصرية', format: 'PDF + AI', specs: 'الشعار، الألوان، الخطوط، قواعد الاستخدام' },
        { name: 'حزمة الشعار', format: 'AI + SVG + PNG + EPS', specs: 'جميع النسخ (ملون، أبيض، أسود) بصيغ متعددة' },
      ]},
    ],
    motion_designer: [
      { task: 'تصميم الأنيميشن والموشن جرافيك', duration: '5-7 أيام', priority: 'high', deliverables: [
        { name: 'فيديو موشن جرافيك رئيسي', format: 'MP4 (H.264)', specs: '1080p / 4K — 30 ثانية + 15 ثانية + 6 ثوانٍ' },
        { name: 'ملف المشروع', format: 'AEP (After Effects)', specs: 'ملف مفتوح مع جميع الطبقات والأصول' },
      ]},
      { task: 'إنتاج Reels و Stories متحركة', duration: '3-5 أيام', priority: 'medium', deliverables: [
        { name: 'فيديوهات Reels', format: 'MP4 (9:16)', specs: '1080x1920 — 15-30 ثانية لكل Reel' },
        { name: 'Stories متحركة', format: 'MP4 (9:16)', specs: '1080x1920 — 5-15 ثانية لكل Story' },
        { name: 'GIFs متحركة', format: 'GIF / WEBP', specs: 'للاستخدام في السوشيال والموقع' },
      ]},
      { task: 'مونتاج الفيديو وتصميم الصوت', duration: '3-5 أيام', priority: 'medium', deliverables: [
        { name: 'الفيديو النهائي', format: 'MP4 (H.264 / ProRes)', specs: 'نسخة كاملة + نسخ مقتطفة لكل منصة' },
        { name: 'ملف الترجمة', format: 'SRT / VTT', specs: 'ترجمة عربية + إنجليزية (إن لزم)' },
        { name: 'ملف الصوت', format: 'WAV / MP3', specs: 'الموسيقى + التعليق الصوتي منفصلين' },
      ]},
    ],
    producer: [
      { task: 'تنسيق الإنتاج وإدارة التصوير', duration: '2-3 أيام', priority: 'high', deliverables: [
        { name: 'خطة الإنتاج', format: 'PDF / XLSX', specs: 'الجدول، المواقع، المعدات، الفريق' },
        { name: 'Call Sheet', format: 'PDF', specs: 'جدول يوم التصوير بالتفصيل' },
      ]},
      { task: 'التعاقد مع المواهب والمؤثرين', duration: '3-5 أيام', priority: 'medium', deliverables: [
        { name: 'قائمة المواهب/المؤثرين', format: 'XLSX / PDF', specs: 'الاسم، المتابعين، التكلفة، نوع التعاون' },
        { name: 'عقود التعاون', format: 'PDF / DOCX', specs: 'شروط التعاون والحقوق والمقابل' },
      ]},
      { task: 'الإشراف على ما بعد الإنتاج والتسليم', duration: '2-4 أيام', priority: 'medium', deliverables: [
        { name: 'المواد الخام (Raw Footage)', format: 'MOV / MP4', specs: 'جميع اللقطات مصنّفة بمجلدات' },
        { name: 'الفيديوهات النهائية', format: 'MP4 (H.264 + ProRes)', specs: 'جميع النسخ بالمقاسات المطلوبة' },
      ]},
    ],
    quality_reviewer: [
      { task: 'مراجعة جودة المخرجات والتطابق مع البريف', duration: '2-3 أيام', priority: 'high', deliverables: [
        { name: 'تقرير مراجعة الجودة', format: 'PDF', specs: 'الملاحظات مصنّفة بالأولوية مع لقطات شاشة' },
        { name: 'قائمة التعديلات المطلوبة', format: 'XLSX', specs: 'المخرج، الملاحظة، الأولوية، الحالة' },
      ]},
      { task: 'فحص التطابق مع الهوية البصرية والنصوص', duration: '1-2 يوم', priority: 'high', deliverables: [
        { name: 'تقرير Brand Compliance', format: 'PDF', specs: 'فحص الشعار، الألوان، الخطوط، النبرة' },
        { name: 'شهادة اعتماد الجودة', format: 'PDF', specs: 'تأكيد جاهزية المخرجات للتسليم' },
      ]},
    ],
    traffic_manager: [
      { task: 'توزيع المهام على الفريق وإدارة السعة', duration: '1-2 يوم', priority: 'high', deliverables: [
        { name: 'جدول المشروع (Project Schedule)', format: 'XLSX / PDF', specs: 'المهام، المسؤول، تاريخ البدء والانتهاء' },
        { name: 'خريطة توزيع الموارد', format: 'XLSX', specs: 'سعة كل عضو ونسبة التخصيص' },
      ]},
      { task: 'متابعة التقدم وحل الاختناقات', duration: 'مستمر', priority: 'medium', deliverables: [
        { name: 'تقرير الحالة اليومي', format: 'Dashboard / PDF', specs: 'حالة كل مهمة ونسبة الإنجاز' },
      ]},
    ],
  };

  // Build execution plan from available team members
  const executionPlan: TaskAssignment[] = [];

  const roleOrder: TeamRole[] = ['account_manager', 'strategist', 'copywriter', 'designer', 'motion_designer', 'producer', 'quality_reviewer', 'traffic_manager'];

  // Filter roles based on project type relevance
  const relevantRoles: Record<string, TeamRole[]> = {
    awareness_campaign: ['account_manager', 'strategist', 'copywriter', 'designer', 'motion_designer', 'quality_reviewer', 'traffic_manager'],
    social_content: ['account_manager', 'strategist', 'copywriter', 'designer', 'quality_reviewer', 'traffic_manager'],
    video: ['account_manager', 'strategist', 'copywriter', 'designer', 'motion_designer', 'producer', 'quality_reviewer', 'traffic_manager'],
    motion_graphics: ['account_manager', 'strategist', 'copywriter', 'motion_designer', 'quality_reviewer', 'traffic_manager'],
    product_launch: ['account_manager', 'strategist', 'copywriter', 'designer', 'motion_designer', 'producer', 'quality_reviewer', 'traffic_manager'],
    brand_identity: ['account_manager', 'strategist', 'designer', 'quality_reviewer', 'traffic_manager'],
    event: ['account_manager', 'strategist', 'copywriter', 'designer', 'producer', 'quality_reviewer', 'traffic_manager'],
    annual_report: ['account_manager', 'strategist', 'copywriter', 'designer', 'quality_reviewer', 'traffic_manager'],
  };

  const activeRoles = relevantRoles[projectType] || roleOrder;

  let taskId = 1;
  activeRoles.forEach(role => {
    const member = teamMembers.find(m => m.role === role);
    if (member && roleTaskMap[role]) {
      roleTaskMap[role].forEach((taskInfo) => {
        executionPlan.push({
          id: `task-${taskId++}`,
          task: taskInfo.task,
          responsible: member.nameAr,
          role,
          duration: taskInfo.duration,
          priority: taskInfo.priority,
          dependencies: taskId > 2 ? [`task-${taskId - 2}`] : [],
          deliverables: taskInfo.deliverables,
        });
      });
    }
  });

  // Extract brief keywords for customization
  const hasDigital = briefText.includes('رقم') || briefText.includes('سوشيال') || briefText.includes('digital');
  const hasBrand = briefText.includes('هوية') || briefText.includes('شعار') || briefText.includes('brand');
  const hasVideo = briefText.includes('فيديو') || briefText.includes('موشن') || briefText.includes('video');
  const hasEvent = briefText.includes('فعالية') || briefText.includes('حدث') || briefText.includes('event');

  return {
    summary: `تحليل شامل للبريف المقدم — تم تحديد نوع المشروع كـ "${typeInfo.nameAr}". البريف يتضمن عناصر أساسية تحتاج لتطوير استراتيجي وتحويلها لخطة تنفيذ واضحة مع توزيع المهام على فريق العمل. تم تحسين البريف وفق أفضل الممارسات التسويقية ومعايير الصناعة.`,
    objectives: [
      'تحقيق الأهداف التسويقية المحددة في البريف مع قياس النتائج بشكل دوري',
      'بناء حضور قوي ومتسق عبر جميع القنوات المحددة',
      'تحقيق أقصى عائد على الاستثمار (ROI) من خلال توزيع ذكي للموارد',
      'تعزيز الوعي بالعلامة التجارية وبناء علاقة مستدامة مع الجمهور المستهدف',
      'قياس الأداء من خلال مؤشرات واضحة وقابلة للقياس (KPIs)',
    ],
    targetAudience: {
      primary: 'الفئة العمرية 25-45 سنة، سكان المدن الرئيسية في المملكة العربية السعودية، مهتمين بالمجال المحدد في البريف',
      secondary: 'صناع القرار في الشركات، المؤثرين في المجال، الشركاء المحتملين',
      demographics: ['العمر: 25-45 سنة', 'الموقع: المدن الرئيسية (الرياض، جدة، الدمام)', 'الدخل: متوسط إلى مرتفع', 'التعليم: جامعي فأعلى'],
      psychographics: ['يبحثون عن الجودة والابتكار', 'نشطون رقمياً ومتفاعلون مع المحتوى', 'يثقون بالتوصيات والمراجعات', 'يقدّرون التجربة المتميزة'],
    },
    strategy: strategyData,
    executionPlan,
    timeline: [
      { phase: 'المرحلة 1: التخطيط والاستراتيجية', duration: 'الأسبوع 1-2', tasks: ['تحليل البريف وأبحاث السوق', 'تطوير الاستراتيجية والمفهوم الإبداعي', 'اعتماد الخطة مع العميل'] },
      { phase: 'المرحلة 2: التطوير والإنتاج', duration: 'الأسبوع 3-5', tasks: ['كتابة المحتوى والنسخ', 'التصميم والإنتاج البصري', 'إنتاج الفيديو/الموشن (إن وُجد)'] },
      { phase: 'المرحلة 3: المراجعة والتعديل', duration: 'الأسبوع 6', tasks: ['مراجعة الجودة الداخلية', 'عرض على العميل', 'تنفيذ التعديلات'] },
      { phase: 'المرحلة 4: التسليم والإطلاق', duration: 'الأسبوع 7-8', tasks: ['تجهيز الملفات النهائية', 'الإطلاق/النشر', 'متابعة الأداء'] },
    ],
    kpis: [
      { metric: 'الوصول (Reach)', target: '+200% مقارنة بالأداء الحالي', measurement: 'أسبوعياً عبر Analytics' },
      { metric: 'التفاعل (Engagement)', target: 'معدل تفاعل 5%+', measurement: 'يومياً عبر لوحة التحكم' },
      { metric: 'التحويل (Conversion)', target: 'حسب أهداف البريف', measurement: 'شهرياً عبر تقارير الأداء' },
      { metric: 'رضا العميل', target: '90%+', measurement: 'استبيان بعد كل مرحلة' },
      { metric: 'الالتزام بالجدول', target: '95%+ من المواعيد', measurement: 'أسبوعياً عبر نظام التتبع' },
    ],
    risks: [
      { risk: 'تأخر اعتماد العميل للمخرجات', mitigation: 'تحديد مواعيد اعتماد واضحة مسبقاً مع بنود في العقد' },
      { risk: 'تغيير المتطلبات أثناء التنفيذ (Scope Creep)', mitigation: 'توثيق نطاق العمل بدقة واستخدام نموذج طلب تغيير' },
      { risk: 'ضغط على سعة الفريق', mitigation: 'مراقبة السعة أسبوعياً وتوفير بدائل احتياطية' },
      { risk: 'عدم تحقيق مؤشرات الأداء المستهدفة', mitigation: 'مراجعة أسبوعية وتعديل الاستراتيجية حسب البيانات' },
    ],
    budget: [
      { item: 'الاستراتيجية والتخطيط', percentage: '15%' },
      { item: 'الإنتاج الإبداعي (تصميم + محتوى)', percentage: '35%' },
      { item: 'الإنتاج المرئي (فيديو/موشن)', percentage: '25%' },
      { item: 'الميديا والإعلانات', percentage: '15%' },
      { item: 'إدارة المشروع ومراقبة الجودة', percentage: '10%' },
    ],
    recommendations: [
      'البدء بمرحلة Discovery قصيرة (2-3 أيام) لفهم أعمق لأهداف العميل والسوق',
      'استخدام A/B Testing في المحتوى الرقمي لتحسين الأداء باستمرار',
      'تخصيص ميزانية احتياطية (10-15%) للتعديلات والفرص غير المتوقعة',
      'عقد اجتماع أسبوعي مع العميل لمراجعة التقدم وضمان التوافق',
      'توثيق جميع القرارات والاعتمادات كتابياً لتجنب سوء الفهم',
      'تطبيق معايير Brand Compliance على جميع المخرجات قبل التسليم',
      'إعداد تقرير أداء شامل بعد انتهاء المشروع (Post-mortem) للتعلم والتحسين',
    ],
  };
}

export default function AIEnhancerView() {
  const { state } = useApp();
  const { language, team } = state;
  const isAr = language === 'ar';

  const [briefText, setBriefText] = useState('');
  const [projectType, setProjectType] = useState<ProjectType>('awareness_campaign');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [analysisStep, setAnalysisStep] = useState('');
  const [result, setResult] = useState<EnhancedBrief | null>(null);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['summary', 'strategy', 'execution', 'timeline']));
  const [copied, setCopied] = useState(false);
  const [exporting, setExporting] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const analysisSteps = [
    { text: 'تحليل نص البريف واستخراج المتطلبات...', icon: '🔍' },
    { text: 'تطبيق أطر العمل التسويقية (AIDA, RACE)...', icon: '🧠' },
    { text: 'تحليل الجمهور المستهدف والسوق...', icon: '👥' },
    { text: 'بناء الاستراتيجية والرسائل الرئيسية...', icon: '🎯' },
    { text: 'تصميم خطة التنفيذ وتوزيع المهام...', icon: '📋' },
    { text: 'تحديد مؤشرات الأداء والجدول الزمني...', icon: '📊' },
    { text: 'تقييم المخاطر ووضع التوصيات...', icon: '⚡' },
    { text: 'إنشاء التقرير النهائي...', icon: '✨' },
  ];

  const [aiMode, setAiMode] = useState<'ai' | 'local' | null>(null);

  const startProgressAnimation = () => {
    let step = 0;
    const totalSteps = analysisSteps.length;
    const interval = setInterval(() => {
      step++;
      const progress = Math.min((step / totalSteps) * 100, 95); // Stop at 95% until API returns
      setAnalysisProgress(progress);
      setAnalysisStep(step <= totalSteps ? analysisSteps[step - 1].text : analysisSteps[totalSteps - 1].text);
      if (step >= totalSteps) {
        clearInterval(interval);
      }
    }, 600);
    return interval;
  };

  const handleAnalyze = async () => {
    if (!briefText.trim()) return;
    setIsAnalyzing(true);
    setAnalysisProgress(0);
    setResult(null);
    setAiMode(null);

    const progressInterval = startProgressAnimation();

    // Try AI API first
    try {
      const response = await fetch('/api/enhance-brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          briefText,
          projectType,
          teamMembers: team.map(m => ({ nameAr: m.nameAr, role: m.role })),
        }),
      });

      const data = await response.json();

      if (response.ok && !data.error) {
        // AI API succeeded
        clearInterval(progressInterval);
        setAnalysisProgress(100);
        setAnalysisStep('✨ اكتمل التحليل بالذكاء الاصطناعي!');
        setAiMode('ai');

        setTimeout(() => {
          setResult(data);
          setIsAnalyzing(false);
          setTimeout(() => {
            resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 100);
        }, 500);
        return;
      }

      // API returned error — fall back to local
      console.log('AI API unavailable, using local analysis:', data.error);
    } catch (err) {
      console.log('AI API error, using local analysis:', err);
    }

    // Fallback to local simulation
    clearInterval(progressInterval);
    setAiMode('local');

    // Continue progress animation to 100%
    setAnalysisProgress(100);
    setAnalysisStep('✨ اكتمل التحليل!');

    setTimeout(() => {
      const enhanced = simulateAIAnalysis(briefText, projectType, team);
      setResult(enhanced);
      setIsAnalyzing(false);
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }, 500);
  };

  const toggleSection = (section: string) => {
    setExpandedSections(prev => {
      const next = new Set(prev);
      if (next.has(section)) next.delete(section);
      else next.add(section);
      return next;
    });
  };

  const handleCopy = () => {
    if (!result) return;
    const text = formatResultAsText(result);
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setBriefText('');
    setResult(null);
    setAnalysisProgress(0);
    setIsAnalyzing(false);
  };

  const handleExportPDF = async () => {
    if (!result) return;
    setExporting(true);
    try {
      const html2pdf = (await import('html2pdf.js')).default;

      const priorityLabelsMap: Record<string, string> = { high: 'عالية', medium: 'متوسطة', low: 'منخفضة' };
      const priorityColorsMap: Record<string, string> = { high: '#ef4444', medium: '#f59e0b', low: '#10b981' };
      const typeInfo = PROJECT_TYPE_INFO[projectType];

      const htmlContent = `
        <div dir="rtl" style="font-family: 'Segoe UI', Tahoma, Arial, sans-serif; color: #1a1a2e; padding: 40px; max-width: 800px; margin: 0 auto;">
          <!-- Header -->
          <div style="text-align: center; margin-bottom: 40px; padding-bottom: 24px; border-bottom: 3px solid #6366f1;">
            <h1 style="font-size: 28px; color: #6366f1; margin: 0 0 8px 0;">BriefOS — البريف المحسّن</h1>
            <p style="font-size: 14px; color: #666; margin: 0;">تم إنشاؤه بواسطة المحسّن الذكي • ${new Date().toLocaleDateString('ar-SA')}</p>
            <div style="margin-top: 12px; display: inline-block; background: ${typeInfo.color}20; color: ${typeInfo.color}; padding: 6px 16px; border-radius: 20px; font-size: 13px; font-weight: bold;">
              ${typeInfo.icon} ${typeInfo.nameAr}
            </div>
          </div>

          <!-- Summary -->
          <div style="margin-bottom: 32px;">
            <h2 style="font-size: 18px; color: #6366f1; border-right: 4px solid #6366f1; padding-right: 12px; margin-bottom: 12px;">📝 ملخص التحليل</h2>
            <p style="font-size: 13px; line-height: 2; color: #333;">${result.summary}</p>
          </div>

          <!-- Objectives -->
          <div style="margin-bottom: 32px;">
            <h2 style="font-size: 18px; color: #6366f1; border-right: 4px solid #6366f1; padding-right: 12px; margin-bottom: 12px;">🎯 الأهداف المحسّنة</h2>
            ${result.objectives.map((obj, i) => `
              <div style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
                <span style="background: #10b981; color: white; width: 22px; height: 22px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 11px; flex-shrink: 0; margin-top: 2px;">${i + 1}</span>
                <span style="font-size: 13px; line-height: 1.8; color: #333;">${obj}</span>
              </div>
            `).join('')}
          </div>

          <!-- Target Audience -->
          <div style="margin-bottom: 32px;">
            <h2 style="font-size: 18px; color: #ec4899; border-right: 4px solid #ec4899; padding-right: 12px; margin-bottom: 12px;">👥 الجمهور المستهدف</h2>
            <div style="background: #f8f9fa; padding: 16px; border-radius: 8px; margin-bottom: 8px;">
              <h4 style="font-size: 13px; color: #6366f1; margin: 0 0 6px 0;">الجمهور الأساسي:</h4>
              <p style="font-size: 12px; color: #444; margin: 0; line-height: 1.8;">${result.targetAudience.primary}</p>
            </div>
            <div style="background: #f8f9fa; padding: 16px; border-radius: 8px; margin-bottom: 12px;">
              <h4 style="font-size: 13px; color: #8b5cf6; margin: 0 0 6px 0;">الجمهور الثانوي:</h4>
              <p style="font-size: 12px; color: #444; margin: 0; line-height: 1.8;">${result.targetAudience.secondary}</p>
            </div>
            <div style="display: flex; gap: 12px;">
              <div style="flex: 1; background: #f8f9fa; padding: 12px; border-radius: 8px;">
                <h4 style="font-size: 12px; color: #333; margin: 0 0 8px 0;">📊 الديموغرافيا</h4>
                ${result.targetAudience.demographics.map(d => `<div style="font-size: 11px; color: #555; margin-bottom: 4px;">• ${d}</div>`).join('')}
              </div>
              <div style="flex: 1; background: #f8f9fa; padding: 12px; border-radius: 8px;">
                <h4 style="font-size: 12px; color: #333; margin: 0 0 8px 0;">🧠 السيكوغرافيا</h4>
                ${result.targetAudience.psychographics.map(p => `<div style="font-size: 11px; color: #555; margin-bottom: 4px;">• ${p}</div>`).join('')}
              </div>
            </div>
          </div>

          <!-- Strategy -->
          <div style="margin-bottom: 32px;">
            <h2 style="font-size: 18px; color: #f59e0b; border-right: 4px solid #f59e0b; padding-right: 12px; margin-bottom: 12px;">🧠 الاستراتيجية التسويقية</h2>
            <div style="background: #f8f9fa; padding: 16px; border-radius: 8px; margin-bottom: 12px;">
              <h4 style="font-size: 13px; color: #333; margin: 0 0 6px 0;">المنهجية:</h4>
              <p style="font-size: 12px; color: #444; line-height: 2; margin: 0;">${result.strategy.approach}</p>
            </div>
            <div style="display: flex; gap: 12px;">
              <div style="flex: 1; background: #f8f9fa; padding: 12px; border-radius: 8px;">
                <h4 style="font-size: 12px; color: #333; margin: 0 0 8px 0;">📡 القنوات</h4>
                ${result.strategy.channels.map(ch => `<div style="font-size: 11px; color: #555; margin-bottom: 4px;">⚡ ${ch}</div>`).join('')}
              </div>
              <div style="flex: 1; background: #f8f9fa; padding: 12px; border-radius: 8px;">
                <h4 style="font-size: 12px; color: #333; margin: 0 0 8px 0;">💬 الرسائل الرئيسية</h4>
                ${result.strategy.keyMessages.map((m, i) => `<div style="font-size: 11px; color: #555; margin-bottom: 4px;">${i + 1}. ${m}</div>`).join('')}
              </div>
            </div>
            <div style="background: #f8f9fa; padding: 12px; border-radius: 8px; margin-top: 8px;">
              <h4 style="font-size: 12px; color: #333; margin: 0 0 4px 0;">🎨 النبرة والأسلوب</h4>
              <p style="font-size: 11px; color: #555; margin: 0;">${result.strategy.tone}</p>
            </div>
          </div>

          <!-- Execution Plan -->
          <div style="margin-bottom: 32px; page-break-before: always;">
            <h2 style="font-size: 18px; color: #10b981; border-right: 4px solid #10b981; padding-right: 12px; margin-bottom: 12px;">📋 خطة التنفيذ وتوزيع المهام</h2>
            ${result.executionPlan.map((task, idx) => `
              <div style="background: #f8f9fa; padding: 14px; border-radius: 8px; margin-bottom: 10px; border-right: 3px solid ${priorityColorsMap[task.priority]};">
                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 6px;">
                  <span style="background: #6366f1; color: white; width: 24px; height: 24px; border-radius: 6px; display: inline-flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold;">${idx + 1}</span>
                  <span style="font-size: 13px; font-weight: bold; color: #1a1a2e;">${task.task}</span>
                </div>
                <div style="display: flex; gap: 12px; margin-bottom: ${task.deliverables.length > 0 ? '10px' : '0'}; font-size: 11px;">
                  <span style="background: #6366f120; color: #6366f1; padding: 3px 10px; border-radius: 12px;">${TEAM_ROLE_INFO[task.role].icon} ${task.responsible}</span>
                  <span style="color: #666;">⏱ ${task.duration}</span>
                  <span style="color: ${priorityColorsMap[task.priority]}; font-weight: bold;">${priorityLabelsMap[task.priority]}</span>
                </div>
                ${task.deliverables.length > 0 ? `
                  <div style="background: #10b98110; border: 1px solid #10b98130; padding: 10px; border-radius: 6px;">
                    <div style="font-size: 11px; font-weight: bold; color: #10b981; margin-bottom: 6px;">📦 المخرجات المطلوبة:</div>
                    ${task.deliverables.map(d => `
                      <div style="display: flex; align-items: flex-start; gap: 6px; margin-bottom: 5px;">
                        <span style="width: 5px; height: 5px; border-radius: 50%; background: #10b981; margin-top: 6px; flex-shrink: 0;"></span>
                        <div>
                          <span style="font-size: 11px; font-weight: 600; color: #333;">${d.name}</span>
                          <span style="font-size: 10px; background: #6366f115; color: #6366f1; padding: 1px 6px; border-radius: 4px; margin-right: 6px; font-family: monospace;">${d.format}</span>
                          <div style="font-size: 10px; color: #888; margin-top: 2px;">${d.specs}</div>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                ` : ''}
              </div>
            `).join('')}
          </div>

          <!-- Timeline -->
          <div style="margin-bottom: 32px;">
            <h2 style="font-size: 18px; color: #3b82f6; border-right: 4px solid #3b82f6; padding-right: 12px; margin-bottom: 12px;">📅 الجدول الزمني</h2>
            ${result.timeline.map((phase, idx) => `
              <div style="display: flex; align-items: flex-start; gap: 12px; margin-bottom: 16px;">
                <div style="background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: bold; flex-shrink: 0;">${idx + 1}</div>
                <div style="flex: 1; background: #f8f9fa; padding: 12px; border-radius: 8px;">
                  <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span style="font-size: 13px; font-weight: bold; color: #1a1a2e;">${phase.phase}</span>
                    <span style="font-size: 11px; background: #6366f115; color: #6366f1; padding: 2px 10px; border-radius: 12px;">${phase.duration}</span>
                  </div>
                  ${phase.tasks.map(t => `<div style="font-size: 11px; color: #555; margin-bottom: 3px;">✓ ${t}</div>`).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          <!-- KPIs -->
          <div style="margin-bottom: 32px;">
            <h2 style="font-size: 18px; color: #10b981; border-right: 4px solid #10b981; padding-right: 12px; margin-bottom: 12px;">📊 مؤشرات الأداء (KPIs)</h2>
            <table style="width: 100%; border-collapse: collapse; font-size: 12px;">
              <thead>
                <tr style="background: #6366f110;">
                  <th style="padding: 10px; text-align: right; border-bottom: 2px solid #6366f1; color: #6366f1;">المؤشر</th>
                  <th style="padding: 10px; text-align: right; border-bottom: 2px solid #6366f1; color: #6366f1;">الهدف</th>
                  <th style="padding: 10px; text-align: right; border-bottom: 2px solid #6366f1; color: #6366f1;">القياس</th>
                </tr>
              </thead>
              <tbody>
                ${result.kpis.map(kpi => `
                  <tr>
                    <td style="padding: 8px; border-bottom: 1px solid #eee; color: #333;">${kpi.metric}</td>
                    <td style="padding: 8px; border-bottom: 1px solid #eee; color: #6366f1; font-weight: 600;">${kpi.target}</td>
                    <td style="padding: 8px; border-bottom: 1px solid #eee; color: #666;">${kpi.measurement}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <!-- Budget -->
          <div style="margin-bottom: 32px;">
            <h2 style="font-size: 18px; color: #f59e0b; border-right: 4px solid #f59e0b; padding-right: 12px; margin-bottom: 12px;">💰 توزيع الميزانية المقترح</h2>
            ${result.budget.map((item, i) => {
              const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];
              const pct = parseInt(item.percentage);
              return `
                <div style="margin-bottom: 10px;">
                  <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                    <span style="font-size: 12px; color: #333;">${item.item}</span>
                    <span style="font-size: 12px; font-weight: bold; color: ${colors[i % colors.length]};">${item.percentage}</span>
                  </div>
                  <div style="width: 100%; height: 10px; background: #eee; border-radius: 5px; overflow: hidden;">
                    <div style="width: ${pct}%; height: 100%; background: ${colors[i % colors.length]}; border-radius: 5px;"></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <!-- Risks -->
          <div style="margin-bottom: 32px;">
            <h2 style="font-size: 18px; color: #ef4444; border-right: 4px solid #ef4444; padding-right: 12px; margin-bottom: 12px;">⚠️ المخاطر والتخفيف</h2>
            ${result.risks.map(risk => `
              <div style="background: #f8f9fa; padding: 12px; border-radius: 8px; margin-bottom: 8px;">
                <div style="font-size: 12px; font-weight: bold; color: #ef4444; margin-bottom: 4px;">⚠ ${risk.risk}</div>
                <div style="font-size: 11px; color: #10b981;">✅ ${risk.mitigation}</div>
              </div>
            `).join('')}
          </div>

          <!-- Recommendations -->
          <div style="margin-bottom: 32px;">
            <h2 style="font-size: 18px; color: #f59e0b; border-right: 4px solid #f59e0b; padding-right: 12px; margin-bottom: 12px;">💡 التوصيات الذكية</h2>
            ${result.recommendations.map((rec, i) => `
              <div style="display: flex; align-items: flex-start; gap: 10px; margin-bottom: 10px;">
                <span style="background: #f59e0b20; color: #f59e0b; width: 22px; height: 22px; border-radius: 6px; display: inline-flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; flex-shrink: 0;">${i + 1}</span>
                <span style="font-size: 12px; color: #444; line-height: 1.8;">${rec}</span>
              </div>
            `).join('')}
          </div>

          <!-- Footer -->
          <div style="text-align: center; padding-top: 20px; border-top: 2px solid #eee; margin-top: 40px;">
            <p style="font-size: 11px; color: #999;">تم إنشاء هذا التقرير بواسطة BriefOS — المحسّن الذكي للبريف</p>
            <p style="font-size: 10px; color: #bbb;">© ${new Date().getFullYear()} BriefOS. جميع الحقوق محفوظة</p>
          </div>
        </div>
      `;

      const container = document.createElement('div');
      container.innerHTML = htmlContent;
      container.style.position = 'fixed';
      container.style.top = '0';
      container.style.left = '0';
      container.style.width = '800px';
      container.style.zIndex = '-9999';
      container.style.opacity = '0';
      container.style.pointerEvents = 'none';
      container.style.background = 'white';
      document.body.appendChild(container);

      // Allow browser to layout before capturing
      await new Promise(resolve => setTimeout(resolve, 100));

      const opt = {
        margin: [10, 15, 10, 15],
        filename: `BriefOS-Enhanced-Brief-${new Date().toISOString().split('T')[0]}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, letterRendering: true, width: 800 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['css', 'legacy'], before: '.page-break' },
      };

      await html2pdf().set(opt).from(container.firstElementChild as HTMLElement).save();
      document.body.removeChild(container);
    } catch (err) {
      console.error('PDF export error:', err);
    } finally {
      setExporting(false);
    }
  };

  const formatResultAsText = (r: EnhancedBrief): string => {
    let text = `📋 تحليل البريف المحسّن\n${'='.repeat(50)}\n\n`;
    text += `📝 الملخص:\n${r.summary}\n\n`;
    text += `🎯 الأهداف:\n${r.objectives.map((o, i) => `${i + 1}. ${o}`).join('\n')}\n\n`;
    text += `👥 الجمهور المستهدف:\n- الأساسي: ${r.targetAudience.primary}\n- الثانوي: ${r.targetAudience.secondary}\n\n`;
    text += `🧠 الاستراتيجية:\n${r.strategy.approach}\n\n`;
    text += `📋 خطة التنفيذ:\n${r.executionPlan.map(t => {
      let line = `• ${t.task} — ${t.responsible} (${TEAM_ROLE_INFO[t.role].nameAr}) — ${t.duration}`;
      if (t.deliverables.length > 0) {
        line += `\n  المخرجات:\n${t.deliverables.map(d => `    - ${d.name} [${d.format}] — ${d.specs}`).join('\n')}`;
      }
      return line;
    }).join('\n\n')}\n\n`;
    text += `📅 الجدول الزمني:\n${r.timeline.map(p => `${p.phase} (${p.duration}):\n${p.tasks.map(t => `  - ${t}`).join('\n')}`).join('\n\n')}\n\n`;
    text += `📊 مؤشرات الأداء:\n${r.kpis.map(k => `• ${k.metric}: ${k.target}`).join('\n')}\n\n`;
    text += `💡 التوصيات:\n${r.recommendations.map((rec, i) => `${i + 1}. ${rec}`).join('\n')}`;
    return text;
  };

  const priorityColors: Record<string, string> = {
    high: 'var(--danger)',
    medium: 'var(--warning)',
    low: 'var(--success)',
  };
  const priorityLabels: Record<string, string> = {
    high: 'عالية',
    medium: 'متوسطة',
    low: 'منخفضة',
  };

  const SectionHeader = ({ id, icon, title, subtitle }: { id: string; icon: React.ReactNode; title: string; subtitle?: string }) => (
    <button
      onClick={() => toggleSection(id)}
      className="w-full flex items-center justify-between p-4 rounded-xl transition-all hover:bg-white/5"
      style={{ background: expandedSections.has(id) ? 'rgba(99,102,241,0.08)' : 'transparent', border: '1px solid var(--border-primary)' }}
    >
      <div className="flex items-center gap-3">
        {icon}
        <div className="text-right">
          <h3 className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>{title}</h3>
          {subtitle && <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{subtitle}</p>}
        </div>
      </div>
      {expandedSections.has(id) ? <ChevronUp size={18} style={{ color: 'var(--text-muted)' }} /> : <ChevronDown size={18} style={{ color: 'var(--text-muted)' }} />}
    </button>
  );

  return (
    <div className="max-w-5xl mx-auto space-y-6 fade-in">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-2xl p-8" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1), rgba(236,72,153,0.08))', border: '1px solid rgba(99,102,241,0.2)' }}>
        <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{ background: 'radial-gradient(circle at 20% 50%, #6366f1 0%, transparent 50%), radial-gradient(circle at 80% 50%, #8b5cf6 0%, transparent 50%)' }} />
        <div className="relative">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'var(--accent-gradient)' }}>
              <Brain size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold gradient-text">المحسّن الذكي للبريف</h1>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>AI Brief Enhancer</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed max-w-3xl" style={{ color: 'var(--text-secondary)' }}>
            الصق البريف الخام وسيقوم الذكاء الاصطناعي بتحسينه وفق أفضل الاستراتيجيات والممارسات التسويقية، مع اقتراح خطة تنفيذ مفصّلة وتوزيع المهام على فريق العمل.
          </p>
        </div>
      </div>

      {/* Input Section */}
      {!result && (
        <div className="glass-card p-6 space-y-5">
          {/* Project Type Selection */}
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
              نوع المشروع
            </label>
            <div className="grid grid-cols-4 gap-2">
              {projectTypeOptions.map(opt => {
                const info = PROJECT_TYPE_INFO[opt.value];
                const isSelected = projectType === opt.value;
                return (
                  <button
                    key={opt.value}
                    onClick={() => setProjectType(opt.value)}
                    className="p-3 rounded-xl text-center transition-all"
                    style={{
                      background: isSelected ? 'rgba(99,102,241,0.2)' : 'var(--bg-tertiary)',
                      border: isSelected ? '2px solid var(--accent-primary)' : '2px solid var(--border-primary)',
                      color: isSelected ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    }}
                  >
                    <span className="text-xl block mb-1">{info.icon}</span>
                    <span className="text-xs font-medium">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Brief Text Input */}
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
              نص البريف
            </label>
            <textarea
              value={briefText}
              onChange={e => setBriefText(e.target.value)}
              placeholder="الصق نص البريف هنا... مثال: نبي حملة توعوية عن الصحة النفسية تستهدف الشباب في السعودية، نبي تصاميم وفيديوهات للسوشيال ميديا..."
              className="input-field w-full"
              rows={8}
              style={{ resize: 'vertical', minHeight: '160px', lineHeight: '1.8' }}
            />
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {briefText.length > 0 ? `${briefText.length} حرف` : 'اكتب أو الصق البريف'}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs" style={{ color: briefText.length < 20 ? 'var(--warning)' : 'var(--success)' }}>
                  {briefText.length < 20 ? '⚠️ البريف قصير جداً — أضف تفاصيل أكثر' : '✅ جاهز للتحليل'}
                </span>
              </div>
            </div>
          </div>

          {/* Analyze Button */}
          <button
            onClick={handleAnalyze}
            disabled={briefText.trim().length < 10 || isAnalyzing}
            className="btn-primary w-full py-4 text-lg font-bold flex items-center justify-center gap-3 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {isAnalyzing ? (
              <>
                <Loader2 size={22} className="animate-spin" />
                جارِ التحليل...
              </>
            ) : (
              <>
                <Sparkles size={22} />
                حلّل وحسّن البريف بالذكاء الاصطناعي
              </>
            )}
          </button>
        </div>
      )}

      {/* Analysis Progress */}
      {isAnalyzing && (
        <div className="glass-card p-6 space-y-4 fade-in">
          <div className="flex items-center gap-3 mb-2">
            <Loader2 size={20} className="animate-spin" style={{ color: 'var(--accent-primary)' }} />
            <span className="font-medium" style={{ color: 'var(--text-primary)' }}>جارِ تحليل البريف...</span>
          </div>
          <div className="w-full h-3 rounded-full overflow-hidden" style={{ background: 'var(--bg-tertiary)' }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${analysisProgress}%`, background: 'var(--accent-gradient)' }}
            />
          </div>
          <div className="space-y-2">
            {analysisSteps.map((step, idx) => {
              const stepProgress = (analysisProgress / 100) * analysisSteps.length;
              const isComplete = idx < stepProgress - 1;
              const isCurrent = idx >= stepProgress - 1 && idx < stepProgress;
              return (
                <div key={idx} className="flex items-center gap-3 py-1.5 px-3 rounded-lg transition-all" style={{ opacity: isComplete || isCurrent ? 1 : 0.3 }}>
                  {isComplete ? (
                    <CheckCircle2 size={16} style={{ color: 'var(--success)' }} />
                  ) : isCurrent ? (
                    <Loader2 size={16} className="animate-spin" style={{ color: 'var(--accent-primary)' }} />
                  ) : (
                    <div className="w-4 h-4 rounded-full" style={{ border: '2px solid var(--border-secondary)' }} />
                  )}
                  <span className="text-sm" style={{ color: isComplete ? 'var(--success)' : isCurrent ? 'var(--accent-primary)' : 'var(--text-muted)' }}>
                    {step.icon} {step.text}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Results */}
      {result && (
        <div ref={resultRef} className="space-y-4 fade-in">
          {/* AI Mode Badge */}
          {aiMode && (
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm" style={{
              background: aiMode === 'ai' ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)',
              border: `1px solid ${aiMode === 'ai' ? 'rgba(16,185,129,0.3)' : 'rgba(245,158,11,0.3)'}`,
              color: aiMode === 'ai' ? 'var(--success)' : 'var(--warning)',
            }}>
              {aiMode === 'ai' ? (
                <><Brain size={16} /> تم التحليل بالذكاء الاصطناعي (Claude AI) — النتائج مخصصة 100% لبريفك</>
              ) : (
                <><Sparkles size={16} /> تحليل بالمحرك المحلي — أضف ANTHROPIC_API_KEY في .env.local للتحليل الذكي</>
              )}
            </div>
          )}

          {/* Action Bar */}
          <div className="flex items-center justify-between">
            <button onClick={handleReset} className="btn-secondary flex items-center gap-2 px-4 py-2">
              <RotateCcw size={16} />
              تحليل بريف جديد
            </button>
            <div className="flex items-center gap-2">
              <button onClick={handleCopy} className="btn-secondary flex items-center gap-2 px-4 py-2">
                {copied ? <CheckCircle2 size={16} style={{ color: 'var(--success)' }} /> : <Copy size={16} />}
                {copied ? 'تم النسخ!' : 'نسخ النتائج'}
              </button>
              <button onClick={handleExportPDF} disabled={exporting} className="btn-primary flex items-center gap-2 px-4 py-2">
                {exporting ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
                {exporting ? 'جارِ التصدير...' : 'تصدير PDF'}
              </button>
            </div>
          </div>

          {/* Summary */}
          <div className="glass-card p-5">
            <SectionHeader id="summary" icon={<Sparkles size={20} style={{ color: 'var(--accent-primary)' }} />} title="ملخص التحليل" subtitle="AI Analysis Summary" />
            {expandedSections.has('summary') && (
              <div className="mt-4 space-y-4 pr-2">
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)', lineHeight: '2' }}>{result.summary}</p>
                <div>
                  <h4 className="text-sm font-bold mb-2" style={{ color: 'var(--text-primary)' }}>🎯 الأهداف المحسّنة:</h4>
                  <ul className="space-y-2">
                    {result.objectives.map((obj, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        <CheckCircle2 size={14} className="mt-1 flex-shrink-0" style={{ color: 'var(--success)' }} />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Target Audience */}
          <div className="glass-card p-5">
            <SectionHeader id="audience" icon={<Users size={20} style={{ color: '#ec4899' }} />} title="الجمهور المستهدف" subtitle="Target Audience Analysis" />
            {expandedSections.has('audience') && (
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)' }}>
                  <h4 className="text-sm font-bold mb-2 flex items-center gap-2" style={{ color: 'var(--accent-primary)' }}>
                    <Target size={14} /> الجمهور الأساسي
                  </h4>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>{result.targetAudience.primary}</p>
                </div>
                <div className="p-4 rounded-xl" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)' }}>
                  <h4 className="text-sm font-bold mb-2 flex items-center gap-2" style={{ color: '#8b5cf6' }}>
                    <Users size={14} /> الجمهور الثانوي
                  </h4>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>{result.targetAudience.secondary}</p>
                </div>
                <div className="p-4 rounded-xl" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)' }}>
                  <h4 className="text-sm font-bold mb-2" style={{ color: 'var(--text-primary)' }}>📊 الديموغرافيا</h4>
                  <ul className="space-y-1.5">
                    {result.targetAudience.demographics.map((d, i) => (
                      <li key={i} className="text-sm flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'var(--accent-primary)' }} />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 rounded-xl" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)' }}>
                  <h4 className="text-sm font-bold mb-2" style={{ color: 'var(--text-primary)' }}>🧠 السيكوغرافيا</h4>
                  <ul className="space-y-1.5">
                    {result.targetAudience.psychographics.map((p, i) => (
                      <li key={i} className="text-sm flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#8b5cf6' }} />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Strategy */}
          <div className="glass-card p-5">
            <SectionHeader id="strategy" icon={<Brain size={20} style={{ color: '#f59e0b' }} />} title="الاستراتيجية التسويقية" subtitle="Marketing Strategy" />
            {expandedSections.has('strategy') && (
              <div className="mt-4 space-y-4">
                <div className="p-4 rounded-xl" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)' }}>
                  <h4 className="text-sm font-bold mb-2" style={{ color: 'var(--text-primary)' }}>📐 المنهجية</h4>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)', lineHeight: '2' }}>{result.strategy.approach}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="p-4 rounded-xl" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)' }}>
                    <h4 className="text-sm font-bold mb-2" style={{ color: 'var(--text-primary)' }}>📡 القنوات</h4>
                    <ul className="space-y-1.5">
                      {result.strategy.channels.map((ch, i) => (
                        <li key={i} className="text-xs flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                          <Zap size={10} style={{ color: 'var(--accent-primary)' }} />
                          {ch}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-4 rounded-xl" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)' }}>
                    <h4 className="text-sm font-bold mb-2" style={{ color: 'var(--text-primary)' }}>💬 الرسائل الرئيسية</h4>
                    <ul className="space-y-1.5">
                      {result.strategy.keyMessages.map((msg, i) => (
                        <li key={i} className="text-xs" style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                          {i + 1}. {msg}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-4 rounded-xl" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)' }}>
                    <h4 className="text-sm font-bold mb-2" style={{ color: 'var(--text-primary)' }}>🎨 النبرة والأسلوب</h4>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)', lineHeight: '2' }}>{result.strategy.tone}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Execution Plan */}
          <div className="glass-card p-5">
            <SectionHeader id="execution" icon={<ListChecks size={20} style={{ color: 'var(--success)' }} />} title="خطة التنفيذ وتوزيع المهام" subtitle="Execution Plan & Task Assignments" />
            {expandedSections.has('execution') && (
              <div className="mt-4 space-y-3">
                {result.executionPlan.map((task, idx) => (
                  <div key={task.id} className="p-4 rounded-xl transition-all hover:border-opacity-60" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)' }}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0" style={{ background: 'rgba(99,102,241,0.15)', color: 'var(--accent-primary)' }}>
                          {idx + 1}
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{task.task}</h4>
                          <div className="flex flex-wrap items-center gap-3 mt-2">
                            <span className="text-xs px-2 py-1 rounded-lg flex items-center gap-1" style={{ background: 'rgba(99,102,241,0.1)', color: 'var(--accent-primary)' }}>
                              {TEAM_ROLE_INFO[task.role].icon} {task.responsible}
                            </span>
                            <span className="text-xs px-2 py-1 rounded-lg" style={{ background: 'var(--bg-card)', color: 'var(--text-muted)' }}>
                              ⏱ {task.duration}
                            </span>
                            <span className="text-xs px-2 py-1 rounded-lg font-medium" style={{ background: `${priorityColors[task.priority]}20`, color: priorityColors[task.priority] }}>
                              {priorityLabels[task.priority]}
                            </span>
                          </div>
                          {task.deliverables.length > 0 && (
                            <div className="mt-3 p-3 rounded-lg" style={{ background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.15)' }}>
                              <div className="text-xs font-bold mb-2 flex items-center gap-1.5" style={{ color: 'var(--success)' }}>
                                📦 المخرجات المطلوبة:
                              </div>
                              <div className="space-y-2">
                                {task.deliverables.map((d, i) => (
                                  <div key={i} className="flex items-start gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: 'var(--success)' }} />
                                    <div className="flex-1">
                                      <div className="flex items-center gap-2 flex-wrap">
                                        <span className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>{d.name}</span>
                                        <span className="text-[10px] px-1.5 py-0.5 rounded font-mono" style={{ background: 'rgba(99,102,241,0.12)', color: 'var(--accent-primary)' }}>{d.format}</span>
                                      </div>
                                      <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>{d.specs}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Timeline */}
          <div className="glass-card p-5">
            <SectionHeader id="timeline" icon={<Rocket size={20} style={{ color: '#3b82f6' }} />} title="الجدول الزمني" subtitle="Project Timeline" />
            {expandedSections.has('timeline') && (
              <div className="mt-4 space-y-4">
                {result.timeline.map((phase, idx) => (
                  <div key={idx} className="relative">
                    {idx < result.timeline.length - 1 && (
                      <div className="absolute top-12 right-4 w-0.5 h-full" style={{ background: 'var(--border-secondary)' }} />
                    )}
                    <div className="flex items-start gap-4">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold" style={{ background: 'var(--accent-gradient)', color: 'white' }}>
                        {idx + 1}
                      </div>
                      <div className="flex-1 p-4 rounded-xl" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)' }}>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{phase.phase}</h4>
                          <span className="text-xs px-2 py-1 rounded-lg" style={{ background: 'rgba(99,102,241,0.1)', color: 'var(--accent-primary)' }}>{phase.duration}</span>
                        </div>
                        <ul className="space-y-1.5">
                          {phase.tasks.map((t, i) => (
                            <li key={i} className="text-sm flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                              <CheckCircle2 size={12} style={{ color: 'var(--text-muted)' }} />
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* KPIs */}
          <div className="glass-card p-5">
            <SectionHeader id="kpis" icon={<TrendingUp size={20} style={{ color: '#10b981' }} />} title="مؤشرات الأداء (KPIs)" subtitle="Key Performance Indicators" />
            {expandedSections.has('kpis') && (
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {result.kpis.map((kpi, i) => (
                  <div key={i} className="p-4 rounded-xl text-center" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)' }}>
                    <div className="text-lg mb-1">📊</div>
                    <h4 className="text-sm font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{kpi.metric}</h4>
                    <p className="text-xs font-medium mb-1" style={{ color: 'var(--accent-primary)' }}>{kpi.target}</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{kpi.measurement}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Budget Distribution */}
          <div className="glass-card p-5">
            <SectionHeader id="budget" icon={<span className="text-xl">💰</span>} title="توزيع الميزانية المقترح" subtitle="Budget Distribution" />
            {expandedSections.has('budget') && (
              <div className="mt-4 space-y-3">
                {result.budget.map((item, i) => {
                  const pct = parseInt(item.percentage);
                  const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];
                  return (
                    <div key={i} className="flex items-center gap-4">
                      <span className="text-sm font-medium w-48 text-left" style={{ color: 'var(--text-secondary)' }}>{item.percentage}</span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm" style={{ color: 'var(--text-primary)' }}>{item.item}</span>
                        </div>
                        <div className="w-full h-3 rounded-full overflow-hidden" style={{ background: 'var(--bg-tertiary)' }}>
                          <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${pct}%`, background: colors[i % colors.length] }} />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Risks */}
          <div className="glass-card p-5">
            <SectionHeader id="risks" icon={<AlertTriangle size={20} style={{ color: 'var(--warning)' }} />} title="المخاطر والتخفيف" subtitle="Risk Assessment" />
            {expandedSections.has('risks') && (
              <div className="mt-4 space-y-3">
                {result.risks.map((risk, i) => (
                  <div key={i} className="p-4 rounded-xl" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)' }}>
                    <div className="flex items-start gap-3">
                      <AlertTriangle size={16} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--warning)' }} />
                      <div>
                        <h4 className="text-sm font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{risk.risk}</h4>
                        <p className="text-sm flex items-center gap-1" style={{ color: 'var(--success)' }}>
                          <CheckCircle2 size={12} />
                          <span style={{ color: 'var(--text-secondary)' }}>{risk.mitigation}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recommendations */}
          <div className="glass-card p-5">
            <SectionHeader id="recommendations" icon={<Lightbulb size={20} style={{ color: '#f59e0b' }} />} title="التوصيات الذكية" subtitle="AI Recommendations" />
            {expandedSections.has('recommendations') && (
              <div className="mt-4 space-y-2">
                {result.recommendations.map((rec, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl transition-all hover:bg-white/3" style={{ background: i % 2 === 0 ? 'rgba(99,102,241,0.04)' : 'transparent' }}>
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold" style={{ background: 'rgba(245,158,11,0.15)', color: '#f59e0b' }}>
                      {i + 1}
                    </div>
                    <p className="text-sm leading-relaxed pt-1" style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>{rec}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
}
