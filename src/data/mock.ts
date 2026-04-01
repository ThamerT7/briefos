import { Brief, Project, TeamMember, Alert } from '@/types';

export const initialTeam: TeamMember[] = [
  { id: 'tm-1', name: 'Fahad Al-Rashid', nameAr: 'فهد الراشد', role: 'account_manager', avatar: '👔', email: 'fahad@agency.com', capacity: 75, activeProjects: 6, activeTasks: 12, skills: ['client_management', 'strategy', 'presentation'] },
  { id: 'tm-2', name: 'Noura Al-Qahtani', nameAr: 'نورة القحطاني', role: 'strategist', avatar: '🧠', email: 'noura@agency.com', capacity: 60, activeProjects: 4, activeTasks: 8, skills: ['brand_strategy', 'research', 'creative_direction'] },
  { id: 'tm-3', name: 'Sara Al-Mutairi', nameAr: 'سارة المطيري', role: 'copywriter', avatar: '✍️', email: 'sara@agency.com', capacity: 90, activeProjects: 5, activeTasks: 15, skills: ['arabic_copywriting', 'english_copywriting', 'social_media'] },
  { id: 'tm-4', name: 'Ahmed Al-Dosari', nameAr: 'أحمد الدوسري', role: 'designer', avatar: '🎨', email: 'ahmed@agency.com', capacity: 85, activeProjects: 7, activeTasks: 18, skills: ['brand_design', 'social_media_design', 'ui_design'] },
  { id: 'tm-5', name: 'Khalid Al-Harbi', nameAr: 'خالد الحربي', role: 'motion_designer', avatar: '🎬', email: 'khalid@agency.com', capacity: 40, activeProjects: 3, activeTasks: 6, skills: ['after_effects', '3d_animation', 'video_editing'] },
  { id: 'tm-6', name: 'Mona Al-Shehri', nameAr: 'منى الشهري', role: 'traffic_manager', avatar: '🚦', email: 'mona@agency.com', capacity: 70, activeProjects: 12, activeTasks: 25, skills: ['project_coordination', 'resource_planning', 'scheduling'] },
  { id: 'tm-7', name: 'Omar Al-Zahrani', nameAr: 'عمر الزهراني', role: 'producer', avatar: '🎥', email: 'omar@agency.com', capacity: 55, activeProjects: 3, activeTasks: 9, skills: ['video_production', 'photography', 'location_scouting'] },
  { id: 'tm-8', name: 'Lama Al-Otaibi', nameAr: 'لمى العتيبي', role: 'quality_reviewer', avatar: '✅', email: 'lama@agency.com', capacity: 50, activeProjects: 8, activeTasks: 14, skills: ['quality_assurance', 'brand_compliance', 'proofreading'] },
];

export const initialBriefs: Brief[] = [
  {
    id: 'br-1', clientName: 'عبدالله المنصور', clientEmail: 'abdullah@client.com', companyName: 'شركة الأفق للتقنية',
    projectType: 'product_launch', status: 'approved', completenessScore: 92,
    originalContent: {
      objective: 'إطلاق تطبيق جديد للتوصيل في السوق السعودي',
      audience: 'شباب وشابات من 18-35 سنة في المدن الرئيسية',
      message: 'التوصيل أسرع وأرخص مع تطبيق وصّل',
      tone: 'شبابي وعصري',
      platforms: ['instagram', 'twitter', 'tiktok', 'snapchat'],
      deliverables: 'حملة إطلاق كاملة مع فيديوهات وتصاميم',
      timeline: '6 أسابيع',
      budget: '150,000 ريال',
      kpis: '100,000 تحميل في أول شهر',
    },
    enhancedContent: {
      objective: 'إطلاق تطبيق "وصّل" للتوصيل السريع في السوق السعودي مع تحقيق 100,000 تحميل خلال أول 30 يوم من الإطلاق',
      audience: 'الفئة العمرية 18-35 سنة، سكان المدن الرئيسية (الرياض، جدة، الدمام)، مستخدمي تطبيقات التوصيل الحاليين، الباحثين عن بدائل أسرع وأوفر',
      message: 'الرسالة الرئيسية: "وصّل — توصيلك في دقائق بسعر يناسبك"\nالرسائل الداعمة:\n1. سرعة التوصيل (أقل من 30 دقيقة)\n2. أسعار تنافسية\n3. تجربة مستخدم سلسة',
      tone: 'شبابي، عصري، واثق، مرح بدون مبالغة',
      platforms: ['Instagram (Reels + Stories + Feed)', 'Twitter/X', 'TikTok', 'Snapchat', 'Google Ads'],
      deliverables: ['1 فيديو إطلاق رئيسي (30 ثانية + 15 ثانية)', '3 فيديوهات Teaser (10 ثوانٍ لكل منها)', '12 تصميم سوشيال ميديا', '6 Stories تفاعلية', '4 Reels/TikTok', 'نسخ إعلانية لجميع المنصات', 'مواد صحفية (Press Kit)'],
      timeline: 'المرحلة 1: التحضير (أسبوع 1-2)\nالمرحلة 2: Teaser (أسبوع 3)\nالمرحلة 3: الإطلاق (أسبوع 4)\nالمرحلة 4: التفعيل (أسبوع 5-6)',
      budget: '150,000 ريال (تشمل الإنتاج والميديا)',
      kpis: '100,000 تحميل / 500,000 وصول / 50,000 تفاعل / CAC أقل من 5 ريال',
    },
    missingFields: [], suggestedQuestions: [], attachments: [],
    createdAt: '2026-03-10T08:00:00Z', updatedAt: '2026-03-11T14:30:00Z',
  },
  {
    id: 'br-2', clientName: 'ريم الخالدي', clientEmail: 'reem@client.com', companyName: 'مؤسسة نقاء الصحية',
    projectType: 'awareness_campaign', status: 'reviewing', completenessScore: 68,
    originalContent: {
      objective: 'نبي حملة توعوية عن الصحة النفسية', audience: 'الكل',
      message: 'الصحة النفسية مهمة', tone: '', platforms: ['سوشيال ميديا'],
      deliverables: 'تصاميم وفيديو', timeline: 'في أقرب وقت',
    },
    enhancedContent: {
      objective: 'حملة توعوية رقمية لتعزيز الوعي بأهمية الصحة النفسية وتشجيع طلب المساعدة المتخصصة',
      audience: 'الفئة الأساسية: شباب وشابات 20-40 سنة في المملكة العربية السعودية\nالفئة الثانوية: أولياء الأمور والمعلمين',
      message: 'الرسالة الرئيسية: "صحتك النفسية قوة، مو ضعف"\nرسائل داعمة: كسر الوصمة، تطبيع طلب المساعدة، موارد متاحة',
      tone: 'إنساني، دافئ، تشجيعي، غير وعظي',
    },
    missingFields: ['kpis', 'budget', 'specific_platforms', 'timeline_details'],
    suggestedQuestions: ['ما الميزانية المتاحة للحملة؟', 'هل يوجد تاريخ محدد مرتبط بالحملة (يوم عالمي مثلاً)؟', 'ما المنصات المحددة المطلوبة؟', 'هل يوجد شراكات مع جهات صحية؟', 'ما مؤشرات النجاح المطلوبة؟', 'هل المحتوى بالعربي فقط أم عربي وإنجليزي؟'],
    attachments: [], createdAt: '2026-03-14T10:00:00Z', updatedAt: '2026-03-14T10:00:00Z',
  },
  {
    id: 'br-3', clientName: 'محمد العمري', clientEmail: 'mohammed@client.com', companyName: 'مجموعة الوسام',
    projectType: 'social_content', status: 'submitted', completenessScore: 45,
    originalContent: {
      objective: 'محتوى سوشيال للشهر الجاي', audience: '', message: '', tone: '',
      platforms: [], deliverables: 'بوستات', timeline: 'الشهر الجاي',
    },
    missingFields: ['audience', 'message', 'tone', 'platforms', 'deliverables_count', 'kpis', 'brand_guidelines'],
    suggestedQuestions: ['من هو الجمهور المستهدف؟', 'كم عدد المنشورات المطلوبة؟', 'ما المنصات المطلوبة بالتحديد؟', 'هل يوجد دليل هوية بصرية؟', 'ما الرسائل أو المحاور الأساسية؟', 'هل يشمل المحتوى Reels أو Stories؟', 'ما النبرة المطلوبة؟', 'هل يوجد محتوى سابق يمكن الرجوع إليه؟'],
    attachments: [], createdAt: '2026-03-16T09:00:00Z', updatedAt: '2026-03-16T09:00:00Z',
  },
  {
    id: 'br-4', clientName: 'هند السبيعي', clientEmail: 'hind@client.com', companyName: 'شركة ذروة العقارية',
    projectType: 'brand_identity', status: 'approved', completenessScore: 88,
    originalContent: {
      objective: 'تطوير هوية بصرية جديدة للشركة مع تغيير الشعار',
      audience: 'مستثمرين عقاريين ومشترين للعقارات الفاخرة',
      message: 'الفخامة والثقة والابتكار في العقار', tone: 'رسمي وفاخر',
      deliverables: 'شعار جديد + هوية بصرية كاملة + Brand Guidelines',
      timeline: '8 أسابيع', budget: '80,000 ريال',
    },
    enhancedContent: {
      objective: 'تطوير هوية بصرية متكاملة لشركة ذروة العقارية تعكس مكانتها في سوق العقارات الفاخرة',
      audience: 'مستثمرون عقاريون، مشترون للعقارات الفاخرة، فئة عمرية 35-60، دخل مرتفع',
      message: 'ذروة — قمة الفخامة العقارية', tone: 'رسمي، فاخر، موثوق، عصري',
    },
    missingFields: [], suggestedQuestions: [], attachments: [],
    createdAt: '2026-03-08T12:00:00Z', updatedAt: '2026-03-09T16:00:00Z',
  },
];

export const initialProjects: Project[] = [
  {
    id: 'pr-1', briefId: 'br-1', name: 'Wassal App Launch Campaign', nameAr: 'حملة إطلاق تطبيق وصّل',
    type: 'product_launch', status: 'in_progress', priority: 'high', client: 'شركة الأفق للتقنية',
    startDate: '2026-03-12', dueDate: '2026-04-23', progress: 45,
    teamMembers: ['tm-1', 'tm-2', 'tm-3', 'tm-4', 'tm-5', 'tm-6'],
    deliverables: [
      { id: 'del-1', name: 'Launch Video', nameAr: 'فيديو الإطلاق', type: 'video', status: 'in_progress', assignedTo: 'tm-5', dueDate: '2026-04-10', specs: '30 seconds + 15 seconds cut', checklist: [
        { id: 'cl-1', text: 'Script approved', textAr: 'السكريبت معتمد', checked: true },
        { id: 'cl-2', text: 'Storyboard approved', textAr: 'الستوري بورد معتمد', checked: true },
        { id: 'cl-3', text: 'Animation complete', textAr: 'الأنيميشن مكتمل', checked: false },
        { id: 'cl-4', text: 'Sound design', textAr: 'تصميم الصوت', checked: false },
        { id: 'cl-5', text: 'Final render', textAr: 'التصدير النهائي', checked: false },
      ]},
      { id: 'del-2', name: 'Social Media Designs', nameAr: 'تصاميم سوشيال ميديا', type: 'design', status: 'in_progress', assignedTo: 'tm-4', dueDate: '2026-04-05', specs: '12 designs', checklist: [
        { id: 'cl-6', text: 'Concept approved', textAr: 'المفهوم معتمد', checked: true },
        { id: 'cl-7', text: 'First batch (4 designs)', textAr: 'الدفعة الأولى (4 تصاميم)', checked: true },
        { id: 'cl-8', text: 'Second batch (4 designs)', textAr: 'الدفعة الثانية (4 تصاميم)', checked: false },
        { id: 'cl-9', text: 'Third batch (4 designs)', textAr: 'الدفعة الثالثة (4 تصاميم)', checked: false },
        { id: 'cl-10', text: 'All sizes exported', textAr: 'جميع المقاسات مُصدّرة', checked: false },
      ]},
      { id: 'del-3', name: 'Ad Copy', nameAr: 'نسخ إعلانية', type: 'copy', status: 'review', assignedTo: 'tm-3', dueDate: '2026-03-28', specs: 'All platforms - AR + EN', checklist: [
        { id: 'cl-11', text: 'Headlines written', textAr: 'العناوين مكتوبة', checked: true },
        { id: 'cl-12', text: 'Body copy written', textAr: 'النسخ مكتوبة', checked: true },
        { id: 'cl-13', text: 'CTA variations', textAr: 'اختيارات CTA', checked: true },
        { id: 'cl-14', text: 'English translation', textAr: 'الترجمة الإنجليزية', checked: false },
        { id: 'cl-15', text: 'Internal review', textAr: 'المراجعة الداخلية', checked: false },
      ]},
    ],
    workflowStages: [
      { id: 'ws-1', name: 'Brief Approval', nameAr: 'اعتماد البريف', order: 1, status: 'completed', assignedRole: 'account_manager', estimatedDays: 1, actualDays: 1, requiresApproval: true, dependencies: [] },
      { id: 'ws-2', name: 'Strategy & Concept', nameAr: 'الاستراتيجية والمفهوم', order: 2, status: 'completed', assignedRole: 'strategist', estimatedDays: 3, actualDays: 2, requiresApproval: true, dependencies: ['ws-1'] },
      { id: 'ws-3', name: 'Copywriting', nameAr: 'كتابة المحتوى', order: 3, status: 'active', assignedRole: 'copywriter', estimatedDays: 4, requiresApproval: false, dependencies: ['ws-2'] },
      { id: 'ws-4', name: 'Design', nameAr: 'التصميم', order: 4, status: 'active', assignedRole: 'designer', estimatedDays: 5, requiresApproval: false, dependencies: ['ws-2'] },
      { id: 'ws-5', name: 'Motion & Video', nameAr: 'الموشن والفيديو', order: 5, status: 'active', assignedRole: 'motion_designer', estimatedDays: 7, requiresApproval: false, dependencies: ['ws-3', 'ws-4'] },
      { id: 'ws-6', name: 'Internal Review', nameAr: 'المراجعة الداخلية', order: 6, status: 'pending', assignedRole: 'quality_reviewer', estimatedDays: 2, requiresApproval: true, dependencies: ['ws-3', 'ws-4', 'ws-5'] },
      { id: 'ws-7', name: 'Client Delivery', nameAr: 'التسليم للعميل', order: 7, status: 'pending', assignedRole: 'account_manager', estimatedDays: 1, requiresApproval: true, dependencies: ['ws-6'] },
    ],
    currentStage: 'ws-3', estimatedHours: 120, actualHours: 54, revisionCount: 1, createdAt: '2026-03-12T08:00:00Z',
  },
  {
    id: 'pr-2', briefId: 'br-4', name: 'Therwah Brand Identity', nameAr: 'الهوية البصرية لذروة',
    type: 'brand_identity', status: 'strategy', priority: 'medium', client: 'شركة ذروة العقارية',
    startDate: '2026-03-15', dueDate: '2026-05-10', progress: 15,
    teamMembers: ['tm-1', 'tm-2', 'tm-4', 'tm-8'],
    deliverables: [
      { id: 'del-4', name: 'Brand Strategy Document', nameAr: 'وثيقة استراتيجية العلامة', type: 'strategy', status: 'in_progress', assignedTo: 'tm-2', dueDate: '2026-03-25', checklist: [
        { id: 'cl-16', text: 'Market research', textAr: 'بحث السوق', checked: true },
        { id: 'cl-17', text: 'Competitor analysis', textAr: 'تحليل المنافسين', checked: false },
        { id: 'cl-18', text: 'Brand positioning', textAr: 'تمركز العلامة', checked: false },
        { id: 'cl-19', text: 'Visual direction', textAr: 'التوجه البصري', checked: false },
      ]},
      { id: 'del-5', name: 'Logo Design', nameAr: 'تصميم الشعار', type: 'design', status: 'pending', assignedTo: 'tm-4', dueDate: '2026-04-15', checklist: [
        { id: 'cl-20', text: 'Concept sketches', textAr: 'رسومات أولية', checked: false },
        { id: 'cl-21', text: '3 concepts presented', textAr: 'عرض 3 مفاهيم', checked: false },
        { id: 'cl-22', text: 'Selected concept refined', textAr: 'تطوير المفهوم المختار', checked: false },
        { id: 'cl-23', text: 'Final logo approved', textAr: 'اعتماد الشعار النهائي', checked: false },
      ]},
    ],
    workflowStages: [
      { id: 'ws-8', name: 'Brief Approval', nameAr: 'اعتماد البريف', order: 1, status: 'completed', assignedRole: 'account_manager', estimatedDays: 1, actualDays: 1, requiresApproval: true, dependencies: [] },
      { id: 'ws-9', name: 'Brand Strategy', nameAr: 'استراتيجية العلامة', order: 2, status: 'active', assignedRole: 'strategist', estimatedDays: 5, requiresApproval: true, dependencies: ['ws-8'] },
      { id: 'ws-10', name: 'Visual Direction', nameAr: 'التوجه البصري', order: 3, status: 'pending', assignedRole: 'designer', estimatedDays: 3, requiresApproval: true, dependencies: ['ws-9'] },
      { id: 'ws-11', name: 'Logo Design', nameAr: 'تصميم الشعار', order: 4, status: 'pending', assignedRole: 'designer', estimatedDays: 10, requiresApproval: true, dependencies: ['ws-10'] },
      { id: 'ws-12', name: 'Identity System', nameAr: 'نظام الهوية', order: 5, status: 'pending', assignedRole: 'designer', estimatedDays: 8, requiresApproval: true, dependencies: ['ws-11'] },
      { id: 'ws-13', name: 'Brand Guidelines', nameAr: 'دليل الهوية', order: 6, status: 'pending', assignedRole: 'designer', estimatedDays: 5, requiresApproval: true, dependencies: ['ws-12'] },
    ],
    currentStage: 'ws-9', estimatedHours: 200, actualHours: 18, revisionCount: 0, createdAt: '2026-03-15T10:00:00Z',
  },
];

export const initialAlerts: Alert[] = [
  { id: 'al-1', type: 'warning', title: 'Brief Needs Clarification', titleAr: 'بريف يحتاج توضيح', message: 'Social content brief from مجموعة الوسام has a completeness score of only 45%', messageAr: 'بريف محتوى السوشيال من مجموعة الوسام نسبة اكتماله 45% فقط', read: false, createdAt: '2026-03-16T09:30:00Z' },
  { id: 'al-2', type: 'danger', title: 'Capacity Alert', titleAr: 'تنبيه سعة', message: 'Sara Al-Mutairi is at 90% capacity with 15 active tasks', messageAr: 'سارة المطيري عند 90% من سعتها مع 15 مهمة نشطة', read: false, createdAt: '2026-03-16T08:00:00Z' },
  { id: 'al-3', type: 'info', title: 'Brief Approved', titleAr: 'بريف معتمد', message: 'Therwah brand identity brief has been approved and converted to project', messageAr: 'تم اعتماد بريف الهوية البصرية لذروة وتحويله إلى مشروع', projectId: 'pr-2', read: true, createdAt: '2026-03-15T11:00:00Z' },
  { id: 'al-4', type: 'warning', title: 'Deadline Approaching', titleAr: 'موعد تسليم قريب', message: 'Ad copy for Wassal campaign is due in 2 days', messageAr: 'موعد تسليم النسخ الإعلانية لحملة وصّل بعد يومين', projectId: 'pr-1', read: false, createdAt: '2026-03-16T07:00:00Z' },
  { id: 'al-5', type: 'success', title: 'Stage Completed', titleAr: 'مرحلة مكتملة', message: 'Strategy & Concept stage completed for Wassal campaign', messageAr: 'اكتملت مرحلة الاستراتيجية والمفهوم لحملة وصّل', projectId: 'pr-1', read: true, createdAt: '2026-03-14T16:00:00Z' },
];
