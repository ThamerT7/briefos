import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const client = new Anthropic();

export async function POST(req: NextRequest) {
  try {
    const { briefText, projectType, teamMembers } = await req.json();

    if (!briefText || briefText.trim().length < 10) {
      return NextResponse.json({ error: 'البريف قصير جداً' }, { status: 400 });
    }

    const teamInfo = teamMembers.map((m: any) => `- ${m.nameAr} (${m.role})`).join('\n');

    const systemPrompt = `أنت خبير استراتيجي في التسويق والإعلان مع خبرة 15 سنة في الوكالات الإبداعية بالسوق السعودي والخليجي.
مهمتك: تحليل البريف المقدم من العميل وتحسينه وتحويله لخطة عمل مفصّلة.

يجب أن تكون إجابتك بصيغة JSON فقط (بدون أي نص قبله أو بعده) بالهيكل التالي:
{
  "summary": "ملخص تحليلي للبريف يوضح ما فهمته وما ستفعله — 3-4 جمل مخصصة للبريف",
  "objectives": ["هدف 1 محدد وقابل للقياس مرتبط بالبريف", "هدف 2", "هدف 3", "هدف 4", "هدف 5"],
  "targetAudience": {
    "primary": "وصف دقيق للجمهور الأساسي بناءً على البريف",
    "secondary": "وصف الجمهور الثانوي",
    "demographics": ["خاصية 1", "خاصية 2", "خاصية 3", "خاصية 4"],
    "psychographics": ["سلوك 1", "سلوك 2", "سلوك 3", "سلوك 4"]
  },
  "strategy": {
    "approach": "شرح مفصل للاستراتيجية المقترحة مخصصة 100% لهذا البريف — ما هي المنهجية وليش اخترتها ؟ 3-5 جمل",
    "channels": ["قناة 1 مع توضيح نوع المحتوى", "قناة 2", "..."],
    "keyMessages": ["الرسالة الرئيسية المخصصة للبريف", "رسالة داعمة 1", "رسالة داعمة 2"],
    "tone": "وصف النبرة والأسلوب المناسب لهذا البريف تحديداً"
  },
  "executionPlan": [
    {
      "id": "task-1",
      "task": "وصف المهمة بالتفصيل",
      "responsible": "اسم الشخص من الفريق المتاح",
      "role": "الدور الوظيفي (account_manager/strategist/copywriter/designer/motion_designer/producer/quality_reviewer/traffic_manager)",
      "duration": "المدة المتوقعة",
      "priority": "high/medium/low",
      "dependencies": [],
      "deliverables": [
        {"name": "اسم المخرج", "format": "صيغة الملف (PDF/PSD/MP4/DOCX/XLSX/AI/etc)", "specs": "المواصفات التقنية والتفاصيل"}
      ]
    }
  ],
  "timeline": [
    {"phase": "اسم المرحلة", "duration": "المدة", "tasks": ["مهمة 1", "مهمة 2"]}
  ],
  "kpis": [
    {"metric": "المؤشر", "target": "الهدف الرقمي", "measurement": "طريقة وتكرار القياس"}
  ],
  "risks": [
    {"risk": "وصف المخاطرة", "mitigation": "خطة التخفيف"}
  ],
  "budget": [
    {"item": "بند الميزانية", "percentage": "النسبة%"}
  ],
  "recommendations": ["توصية 1 مخصصة للبريف", "توصية 2", "..."]
}

قواعد مهمة:
1. كل المحتوى يجب أن يكون مخصص 100% للبريف المقدم — لا تعطي إجابات عامة أبداً
2. الرسائل والأهداف يجب أن تعكس فعلاً موضوع البريف
3. خطة التنفيذ يجب أن تستخدم أعضاء الفريق المتاحين فقط
4. المخرجات لكل مهمة يجب أن تكون واقعية مع صيغ الملفات الفعلية
5. KPIs يجب أن تكون قابلة للقياس ومرتبطة بأهداف البريف
6. التوصيات يجب أن تكون عملية ومحددة لهذا المشروع
7. اكتب بالعربية (اللهجة السعودية المهنية) مع المصطلحات التسويقية الإنجليزية عند الحاجة
8. أجب بـ JSON فقط بدون أي markdown أو نص إضافي`;

    const userPrompt = `البريف المقدم من العميل:
"""
${briefText}
"""

نوع المشروع: ${projectType}

فريق العمل المتاح:
${teamInfo}

حلّل هذا البريف وأنشئ خطة عمل مفصّلة مخصصة له. تأكد أن كل شيء مرتبط فعلاً بمحتوى البريف.`;

    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      messages: [
        { role: 'user', content: userPrompt }
      ],
      system: systemPrompt,
    });

    const textContent = message.content.find(c => c.type === 'text');
    if (!textContent || textContent.type !== 'text') {
      return NextResponse.json({ error: 'لم يتم الحصول على إجابة' }, { status: 500 });
    }

    // Parse the JSON response
    let result;
    try {
      // Try to extract JSON from the response (in case there's extra text)
      const jsonMatch = textContent.text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        result = JSON.parse(jsonMatch[0]);
      } else {
        result = JSON.parse(textContent.text);
      }
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      console.error('Raw response:', textContent.text);
      return NextResponse.json({ error: 'خطأ في تحليل الإجابة' }, { status: 500 });
    }

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('API Error:', error);

    // If no API key, return a specific error
    if (error?.status === 401 || error?.message?.includes('API key')) {
      return NextResponse.json(
        { error: 'مفتاح API غير موجود. أضف ANTHROPIC_API_KEY في ملف .env.local', fallback: true },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { error: error?.message || 'حدث خطأ في التحليل' },
      { status: 500 }
    );
  }
}
