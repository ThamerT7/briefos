import { BriefTemplate } from '@/types';

export const briefTemplates: BriefTemplate[] = [
  {
    id: 'tpl-awareness', type: 'awareness_campaign', name: 'Awareness Campaign', nameAr: 'حملة توعوية', icon: '📢',
    description: 'Awareness or educational campaign', descriptionAr: 'حملة توعوية أو تثقيفية',
    steps: [
      { id: 'step-1', title: 'About Your Campaign', titleAr: 'عن حملتك', description: 'Tell us about the campaign', descriptionAr: 'أخبرنا عن الحملة التي تفكر فيها', fields: [
        { id: 'campaign_topic', label: 'Campaign Topic', labelAr: 'موضوع الحملة', type: 'text', placeholderAr: 'مثال: التوعية بالصحة النفسية', hintAr: 'ما القضية أو الموضوع الذي تتناوله الحملة؟', required: true },
        { id: 'campaign_objective', label: 'Campaign Goal', labelAr: 'هدف الحملة', type: 'textarea', placeholderAr: 'مثال: زيادة الوعي بأهمية الصحة النفسية وتشجيع طلب المساعدة', hintAr: 'ما الذي تريد تحقيقه من هذه الحملة؟', required: true },
      ]},
      { id: 'step-2', title: 'Target Audience', titleAr: 'الجمهور المستهدف', description: 'Who do you want to reach?', descriptionAr: 'من تريد الوصول إليه؟', fields: [
        { id: 'audience', label: 'Target Audience', labelAr: 'الجمهور المستهدف', type: 'textarea', placeholderAr: 'مثال: شباب وشابات من 18-35 سنة في المملكة', hintAr: 'صِف من تريد أن تصل إليه هذه الحملة', required: true },
        { id: 'desired_action', label: 'Desired Action', labelAr: 'الفعل المطلوب', type: 'textarea', placeholderAr: 'مثال: زيارة الموقع / مشاركة الهاشتاق / تغيير سلوك', hintAr: 'ما الذي تريد أن يفعله الجمهور بعد رؤية الحملة؟', required: false },
      ]},
      { id: 'step-3', title: 'Message & Tone', titleAr: 'الرسالة والنبرة', description: 'What and how?', descriptionAr: 'ماذا تريد أن تقول وكيف؟', fields: [
        { id: 'key_message', label: 'Key Message', labelAr: 'الرسالة الرئيسية', type: 'textarea', placeholderAr: 'مثال: صحتك النفسية قوة، مو ضعف', hintAr: 'الرسالة الأساسية التي تريد أن يتذكرها الناس', required: true },
        { id: 'tone', label: 'Tone of Voice', labelAr: 'نبرة التواصل', type: 'select', required: true, options: [
          { value: 'formal', label: 'Formal & Professional', labelAr: 'رسمي واحترافي' },
          { value: 'friendly', label: 'Friendly & Warm', labelAr: 'ودي ودافئ' },
          { value: 'bold', label: 'Bold & Confident', labelAr: 'جريء وواثق' },
          { value: 'inspiring', label: 'Inspiring & Motivational', labelAr: 'ملهم وتحفيزي' },
          { value: 'youthful', label: 'Youthful & Fun', labelAr: 'شبابي ومرح' },
          { value: 'educational', label: 'Educational & Informative', labelAr: 'تعليمي وتثقيفي' },
        ]},
        { id: 'hashtag', label: 'Campaign Hashtag', labelAr: 'هاشتاق الحملة', type: 'text', placeholderAr: 'مثال: #صحتك_النفسية_تهمنا', hintAr: 'إذا كان لديك هاشتاق (اختياري)', required: false },
      ]},
      { id: 'step-4', title: 'Deliverables & Platforms', titleAr: 'المخرجات والمنصات', description: 'What and where?', descriptionAr: 'ماذا تحتاج وأين سيُنشر؟', fields: [
        { id: 'platforms', label: 'Platforms', labelAr: 'المنصات', type: 'multiselect', required: true, options: [
          { value: 'instagram', label: 'Instagram', labelAr: 'انستقرام' }, { value: 'twitter', label: 'Twitter/X', labelAr: 'تويتر/إكس' },
          { value: 'tiktok', label: 'TikTok', labelAr: 'تيك توك' }, { value: 'snapchat', label: 'Snapchat', labelAr: 'سناب شات' },
          { value: 'youtube', label: 'YouTube', labelAr: 'يوتيوب' }, { value: 'linkedin', label: 'LinkedIn', labelAr: 'لينكد إن' },
        ]},
        { id: 'deliverables', label: 'Required Deliverables', labelAr: 'المخرجات المطلوبة', type: 'multiselect', required: true, options: [
          { value: 'static_designs', label: 'Static Designs', labelAr: 'تصاميم ثابتة' }, { value: 'video', label: 'Video', labelAr: 'فيديو' },
          { value: 'motion', label: 'Motion Graphics', labelAr: 'موشن جرافيك' }, { value: 'reels', label: 'Reels/Short Videos', labelAr: 'ريلز/فيديوهات قصيرة' },
          { value: 'stories', label: 'Stories', labelAr: 'ستوريز' }, { value: 'copy', label: 'Copywriting', labelAr: 'نصوص إعلانية' },
        ]},
      ]},
      { id: 'step-5', title: 'Timeline & Budget', titleAr: 'التوقيت والميزانية', description: 'When and budget?', descriptionAr: 'متى تحتاجه وما ميزانيتك؟', fields: [
        { id: 'deadline', label: 'Desired Deadline', labelAr: 'الموعد المطلوب', type: 'date', hintAr: 'متى تحتاج أن تكون الحملة جاهزة؟', required: true },
        { id: 'budget', label: 'Budget Range', labelAr: 'نطاق الميزانية', type: 'select', required: false, options: [
          { value: 'under_25k', label: 'Under 25,000 SAR', labelAr: 'أقل من 25,000 ريال' },
          { value: '25k_50k', label: '25,000 - 50,000 SAR', labelAr: '25,000 - 50,000 ريال' },
          { value: '50k_100k', label: '50,000 - 100,000 SAR', labelAr: '50,000 - 100,000 ريال' },
          { value: '100k_200k', label: '100,000 - 200,000 SAR', labelAr: '100,000 - 200,000 ريال' },
        ]},
        { id: 'kpis', label: 'Success Metrics', labelAr: 'مؤشرات النجاح', type: 'textarea', placeholderAr: 'مثال: مليون وصول، 50 ألف تفاعل', hintAr: 'كيف ستقيس نجاح هذه الحملة؟', required: false },
      ]},
      { id: 'step-6', title: 'References & Notes', titleAr: 'مراجع وملاحظات', description: 'Anything else?', descriptionAr: 'أي شيء آخر يجب أن نعرفه؟', fields: [
        { id: 'references', label: 'References', labelAr: 'مراجع أو أمثلة', type: 'textarea', placeholderAr: 'روابط لحملات أعجبتك، صور، أو وصف', required: false },
        { id: 'additional_notes', label: 'Additional Notes', labelAr: 'ملاحظات إضافية', type: 'textarea', placeholderAr: 'أي تفاصيل أو قيود أو متطلبات أخرى', required: false },
      ]},
    ],
  },
  {
    id: 'tpl-social', type: 'social_content', name: 'Social Media Content', nameAr: 'محتوى سوشيال ميديا', icon: '📱',
    description: 'Social media content plan', descriptionAr: 'خطة محتوى سوشيال ميديا',
    steps: [
      { id: 'step-1', title: 'About Your Content', titleAr: 'عن المحتوى', description: 'Tell us what you need', descriptionAr: 'أخبرنا عن المحتوى الذي تحتاجه', fields: [
        { id: 'content_objective', label: 'Content Objective', labelAr: 'هدف المحتوى', type: 'select', required: true, options: [
          { value: 'awareness', label: 'Brand Awareness', labelAr: 'زيادة الوعي' }, { value: 'engagement', label: 'Increase Engagement', labelAr: 'زيادة التفاعل' },
          { value: 'sales', label: 'Drive Sales', labelAr: 'زيادة المبيعات' }, { value: 'traffic', label: 'Website Traffic', labelAr: 'زيارات الموقع' },
        ]},
        { id: 'posts_count', label: 'Number of Posts', labelAr: 'عدد المنشورات', type: 'number', placeholderAr: 'مثال: 12', required: true },
        { id: 'content_period', label: 'Content Period', labelAr: 'فترة المحتوى', type: 'select', required: true, options: [
          { value: '1_week', label: '1 Week', labelAr: 'أسبوع' }, { value: '2_weeks', label: '2 Weeks', labelAr: 'أسبوعين' },
          { value: '1_month', label: '1 Month', labelAr: 'شهر' }, { value: '3_months', label: '3 Months', labelAr: '3 أشهر' },
        ]},
      ]},
      { id: 'step-2', title: 'Audience & Message', titleAr: 'الجمهور والرسالة', description: 'Who is this for?', descriptionAr: 'لمن هذا المحتوى؟', fields: [
        { id: 'audience', label: 'Target Audience', labelAr: 'الجمهور المستهدف', type: 'textarea', placeholderAr: 'مثال: شباب مهتمين بالتقنية، 20-35 سنة', required: true },
        { id: 'content_pillars', label: 'Content Pillars', labelAr: 'محاور المحتوى', type: 'textarea', placeholderAr: 'مثال: تعليمي، ترفيهي، إلهامي، ترويجي', hintAr: 'ما المحاور التي يغطيها المحتوى؟', required: false },
        { id: 'tone', label: 'Tone', labelAr: 'النبرة', type: 'select', required: true, options: [
          { value: 'formal', label: 'Formal', labelAr: 'رسمي' }, { value: 'friendly', label: 'Friendly', labelAr: 'ودي' },
          { value: 'bold', label: 'Bold', labelAr: 'جريء' }, { value: 'youthful', label: 'Youthful', labelAr: 'شبابي' },
        ]},
      ]},
      { id: 'step-3', title: 'Platforms & Formats', titleAr: 'المنصات والأشكال', description: 'Where and what format?', descriptionAr: 'أين وبأي شكل؟', fields: [
        { id: 'platforms', label: 'Platforms', labelAr: 'المنصات', type: 'multiselect', required: true, options: [
          { value: 'instagram', label: 'Instagram', labelAr: 'انستقرام' }, { value: 'twitter', label: 'Twitter/X', labelAr: 'تويتر/إكس' },
          { value: 'tiktok', label: 'TikTok', labelAr: 'تيك توك' }, { value: 'snapchat', label: 'Snapchat', labelAr: 'سناب شات' },
        ]},
        { id: 'formats', label: 'Content Formats', labelAr: 'أشكال المحتوى', type: 'multiselect', required: true, options: [
          { value: 'static', label: 'Static Posts', labelAr: 'منشورات ثابتة' }, { value: 'carousel', label: 'Carousels', labelAr: 'كاروسيل' },
          { value: 'reels', label: 'Reels', labelAr: 'ريلز' }, { value: 'stories', label: 'Stories', labelAr: 'ستوريز' },
        ]},
      ]},
      { id: 'step-4', title: 'Timeline', titleAr: 'التوقيت', description: 'When?', descriptionAr: 'متى؟', fields: [
        { id: 'deadline', label: 'Content Start Date', labelAr: 'تاريخ بداية النشر', type: 'date', required: true },
        { id: 'references', label: 'References', labelAr: 'مراجع', type: 'textarea', placeholderAr: 'حسابات أو محتوى يعجبك كمرجع', required: false },
      ]},
    ],
  },
  {
    id: 'tpl-video', type: 'video', name: 'Video Production', nameAr: 'إنتاج فيديو', icon: '🎬',
    description: 'Video or film production', descriptionAr: 'إنتاج فيديو أو فيلم',
    steps: [
      { id: 'step-1', title: 'About Your Video', titleAr: 'عن الفيديو', description: 'Tell us about the video', descriptionAr: 'أخبرنا عن الفيديو', fields: [
        { id: 'video_type', label: 'Video Type', labelAr: 'نوع الفيديو', type: 'select', required: true, options: [
          { value: 'commercial', label: 'Commercial/Ad', labelAr: 'إعلان تجاري' }, { value: 'corporate', label: 'Corporate Video', labelAr: 'فيديو مؤسسي' },
          { value: 'social', label: 'Social Media Video', labelAr: 'فيديو سوشيال' }, { value: 'explainer', label: 'Explainer Video', labelAr: 'فيديو توضيحي' },
        ]},
        { id: 'video_objective', label: 'Video Objective', labelAr: 'هدف الفيديو', type: 'textarea', placeholderAr: 'مثال: تعريف الجمهور بخدماتنا الجديدة', required: true },
        { id: 'duration', label: 'Duration', labelAr: 'المدة', type: 'select', required: true, options: [
          { value: '15s', label: '15 seconds', labelAr: '15 ثانية' }, { value: '30s', label: '30 seconds', labelAr: '30 ثانية' },
          { value: '60s', label: '1 minute', labelAr: 'دقيقة' }, { value: '2_3m', label: '2-3 minutes', labelAr: '2-3 دقائق' },
        ]},
      ]},
      { id: 'step-2', title: 'Script & Style', titleAr: 'السكريبت والأسلوب', description: 'Content and style', descriptionAr: 'المحتوى والأسلوب', fields: [
        { id: 'key_message', label: 'Key Message', labelAr: 'الرسالة الرئيسية', type: 'textarea', placeholderAr: 'ما الرسالة التي يوصلها الفيديو؟', required: true },
        { id: 'style', label: 'Video Style', labelAr: 'أسلوب الفيديو', type: 'select', required: true, options: [
          { value: 'live_action', label: 'Live Action', labelAr: 'تصوير حقيقي' }, { value: 'animation_2d', label: '2D Animation', labelAr: 'أنيميشن ثنائي' },
          { value: 'animation_3d', label: '3D Animation', labelAr: 'أنيميشن ثلاثي' }, { value: 'mixed', label: 'Mixed', labelAr: 'مزيج' },
        ]},
        { id: 'deadline', label: 'Deadline', labelAr: 'الموعد النهائي', type: 'date', required: true },
      ]},
    ],
  },
  {
    id: 'tpl-motion', type: 'motion_graphics', name: 'Motion Graphics', nameAr: 'موشن جرافيك', icon: '✨',
    description: 'Animated motion graphics', descriptionAr: 'موشن جرافيك متحرك',
    steps: [
      { id: 'step-1', title: 'About Your Motion', titleAr: 'عن الموشن', description: 'Tell us what you need', descriptionAr: 'أخبرنا عن الموشن', fields: [
        { id: 'motion_objective', label: 'Objective', labelAr: 'الهدف', type: 'textarea', placeholderAr: 'مثال: شرح خطوات استخدام التطبيق', required: true },
        { id: 'duration', label: 'Duration', labelAr: 'المدة', type: 'select', required: true, options: [
          { value: '15s', label: '15 seconds', labelAr: '15 ثانية' }, { value: '30s', label: '30 seconds', labelAr: '30 ثانية' },
          { value: '60s', label: '1 minute', labelAr: 'دقيقة' }, { value: '2m', label: '2 minutes', labelAr: 'دقيقتين' },
        ]},
        { id: 'style', label: 'Animation Style', labelAr: 'أسلوب الأنيميشن', type: 'select', required: true, options: [
          { value: 'flat', label: 'Flat Design', labelAr: 'تصميم مسطح' }, { value: 'isometric', label: 'Isometric', labelAr: 'أيزومتريك' },
          { value: '3d', label: '3D', labelAr: 'ثلاثي الأبعاد' }, { value: 'character', label: 'Character Animation', labelAr: 'أنيميشن شخصيات' },
        ]},
      ]},
      { id: 'step-2', title: 'Details & Timeline', titleAr: 'التفاصيل والتوقيت', description: 'Details and timeline', descriptionAr: 'التفاصيل والتوقيت', fields: [
        { id: 'voiceover', label: 'Voiceover?', labelAr: 'تعليق صوتي؟', type: 'select', required: true, options: [
          { value: 'yes_ar', label: 'Yes - Arabic', labelAr: 'نعم - عربي' }, { value: 'yes_en', label: 'Yes - English', labelAr: 'نعم - إنجليزي' },
          { value: 'no', label: 'No', labelAr: 'لا' },
        ]},
        { id: 'deadline', label: 'Deadline', labelAr: 'الموعد النهائي', type: 'date', required: true },
        { id: 'references', label: 'Style References', labelAr: 'مراجع أسلوبية', type: 'textarea', placeholderAr: 'روابط لفيديوهات أو أساليب تعجبك', required: false },
      ]},
    ],
  },
  {
    id: 'tpl-product', type: 'product_launch', name: 'Product Launch', nameAr: 'إطلاق منتج', icon: '🚀',
    description: 'Product launch campaign', descriptionAr: 'حملة إطلاق منتج',
    steps: [
      { id: 'step-1', title: 'About Your Product', titleAr: 'عن منتجك', description: 'Tell us about the product', descriptionAr: 'أخبرنا عن المنتج', fields: [
        { id: 'product_name', label: 'Product Name', labelAr: 'اسم المنتج', type: 'text', required: true },
        { id: 'product_description', label: 'Product Description', labelAr: 'وصف المنتج', type: 'textarea', placeholderAr: 'صِف المنتج أو الخدمة بشكل مختصر', required: true },
        { id: 'usp', label: 'Unique Selling Point', labelAr: 'الميزة التنافسية', type: 'textarea', placeholderAr: 'ما الذي يميز منتجك عن المنافسين؟', required: true },
        { id: 'launch_date', label: 'Launch Date', labelAr: 'تاريخ الإطلاق', type: 'date', required: true },
      ]},
      { id: 'step-2', title: 'Audience & Campaign', titleAr: 'الجمهور والحملة', description: 'Who and how?', descriptionAr: 'من تستهدف وكيف؟', fields: [
        { id: 'audience', label: 'Target Audience', labelAr: 'الجمهور المستهدف', type: 'textarea', required: true },
        { id: 'platforms', label: 'Platforms', labelAr: 'المنصات', type: 'multiselect', required: true, options: [
          { value: 'instagram', label: 'Instagram', labelAr: 'انستقرام' }, { value: 'twitter', label: 'Twitter/X', labelAr: 'تويتر/إكس' },
          { value: 'tiktok', label: 'TikTok', labelAr: 'تيك توك' }, { value: 'snapchat', label: 'Snapchat', labelAr: 'سناب شات' },
          { value: 'youtube', label: 'YouTube', labelAr: 'يوتيوب' },
        ]},
        { id: 'kpis', label: 'Success Metrics', labelAr: 'مؤشرات النجاح', type: 'textarea', placeholderAr: 'مثال: 100,000 تحميل، 500,000 وصول', required: false },
      ]},
    ],
  },
  {
    id: 'tpl-brand', type: 'brand_identity', name: 'Brand Identity', nameAr: 'هوية بصرية', icon: '🎨',
    description: 'Brand identity design', descriptionAr: 'تصميم هوية بصرية',
    steps: [
      { id: 'step-1', title: 'About Your Brand', titleAr: 'عن علامتك', description: 'Tell us about your brand', descriptionAr: 'أخبرنا عن علامتك', fields: [
        { id: 'brand_type', label: 'Project Type', labelAr: 'نوع المشروع', type: 'select', required: true, options: [
          { value: 'new', label: 'New Brand Identity', labelAr: 'هوية جديدة' }, { value: 'refresh', label: 'Brand Refresh', labelAr: 'تحديث الهوية' },
          { value: 'rebrand', label: 'Full Rebrand', labelAr: 'إعادة بناء كاملة' },
        ]},
        { id: 'brand_values', label: 'Brand Values', labelAr: 'قيم العلامة', type: 'textarea', placeholderAr: 'مثال: الابتكار، الثقة، الجودة', required: true },
        { id: 'industry', label: 'Industry', labelAr: 'القطاع', type: 'text', placeholderAr: 'مثال: عقارات فاخرة', required: true },
      ]},
      { id: 'step-2', title: 'Deliverables', titleAr: 'المخرجات', description: 'What do you need?', descriptionAr: 'ماذا تحتاج؟', fields: [
        { id: 'deliverables', label: 'Required Deliverables', labelAr: 'المخرجات المطلوبة', type: 'multiselect', required: true, options: [
          { value: 'logo', label: 'Logo', labelAr: 'شعار' }, { value: 'colors', label: 'Color Palette', labelAr: 'لوحة ألوان' },
          { value: 'typography', label: 'Typography', labelAr: 'خطوط' }, { value: 'stationery', label: 'Stationery', labelAr: 'مطبوعات' },
          { value: 'guidelines', label: 'Brand Guidelines', labelAr: 'دليل الهوية' },
        ]},
        { id: 'competitors', label: 'Competitors', labelAr: 'المنافسون', type: 'textarea', placeholderAr: 'من هم أبرز منافسيك؟', required: false },
        { id: 'deadline', label: 'Deadline', labelAr: 'الموعد النهائي', type: 'date', required: true },
      ]},
    ],
  },
  {
    id: 'tpl-event', type: 'event', name: 'Event', nameAr: 'فعالية', icon: '🎪',
    description: 'Event creative materials', descriptionAr: 'مواد إبداعية لفعالية',
    steps: [
      { id: 'step-1', title: 'About Your Event', titleAr: 'عن فعاليتك', description: 'Tell us about the event', descriptionAr: 'أخبرنا عن الفعالية', fields: [
        { id: 'event_name', label: 'Event Name', labelAr: 'اسم الفعالية', type: 'text', required: true },
        { id: 'event_type', label: 'Event Type', labelAr: 'نوع الفعالية', type: 'select', required: true, options: [
          { value: 'conference', label: 'Conference', labelAr: 'مؤتمر' }, { value: 'exhibition', label: 'Exhibition', labelAr: 'معرض' },
          { value: 'launch', label: 'Launch Event', labelAr: 'حفل إطلاق' }, { value: 'ceremony', label: 'Ceremony', labelAr: 'حفل' },
        ]},
        { id: 'event_date', label: 'Event Date', labelAr: 'تاريخ الفعالية', type: 'date', required: true },
      ]},
      { id: 'step-2', title: 'Creative Needs', titleAr: 'الاحتياجات الإبداعية', description: 'What materials?', descriptionAr: 'ما المواد المطلوبة؟', fields: [
        { id: 'deliverables', label: 'Required Materials', labelAr: 'المواد المطلوبة', type: 'multiselect', required: true, options: [
          { value: 'identity', label: 'Event Identity', labelAr: 'هوية الفعالية' }, { value: 'invitations', label: 'Invitations', labelAr: 'دعوات' },
          { value: 'backdrop', label: 'Stage Backdrop', labelAr: 'خلفية المسرح' }, { value: 'social', label: 'Social Campaign', labelAr: 'حملة سوشيال' },
          { value: 'video', label: 'Event Video', labelAr: 'فيديو الفعالية' },
        ]},
        { id: 'deadline', label: 'Materials Deadline', labelAr: 'موعد التسليم', type: 'date', required: true },
      ]},
    ],
  },
  {
    id: 'tpl-report', type: 'annual_report', name: 'Annual Report', nameAr: 'تقرير سنوي', icon: '📊',
    description: 'Annual report design', descriptionAr: 'تصميم تقرير سنوي',
    steps: [
      { id: 'step-1', title: 'About Your Report', titleAr: 'عن التقرير', description: 'Tell us about the report', descriptionAr: 'أخبرنا عن التقرير', fields: [
        { id: 'report_type', label: 'Report Type', labelAr: 'نوع التقرير', type: 'select', required: true, options: [
          { value: 'annual', label: 'Annual Report', labelAr: 'تقرير سنوي' }, { value: 'sustainability', label: 'Sustainability Report', labelAr: 'تقرير استدامة' },
          { value: 'corporate', label: 'Corporate Profile', labelAr: 'ملف الشركة' },
        ]},
        { id: 'pages', label: 'Estimated Pages', labelAr: 'عدد الصفحات التقريبي', type: 'number', required: true },
        { id: 'languages', label: 'Languages', labelAr: 'اللغات', type: 'multiselect', required: true, options: [
          { value: 'arabic', label: 'Arabic', labelAr: 'عربي' }, { value: 'english', label: 'English', labelAr: 'إنجليزي' },
        ]},
        { id: 'deadline', label: 'Deadline', labelAr: 'الموعد النهائي', type: 'date', required: true },
      ]},
    ],
  },
];
