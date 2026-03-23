export type Lang = 'en' | 'ar';

export const Translations = {
  en: {
    // Home
    greeting: 'Good morning',
    name: 'Ayal',
    n8nConnected: 'n8n Connected',
    active: 'Active',
    activeWf: 'Active Workflows',
    seeAll: 'See all',
    recentActivity: 'Recent Activity',
    runToday: 'runs today',

    // Workflows
    workflows: 'Workflows',
    quickBuild: 'Quick Build',
    myWorkflows: 'My Workflows',
    connectedTo: 'Connected · railway.app',

    // Chat
    howHelp: 'How can I help?',
    showStatus: 'Show workflow status',
    tryChain: 'Try AI Chain mode',
    chain: 'Chain:',
    placeholder: 'Assign a task or ask anything...',
    via: 'via n8n · Eyal',
    thinking: 'thinking...',
    connFailed: '⚠ Connection failed — check n8n',

    // Profile
    profile: 'Profile',
    credits: 'Credits',
    upgrade: 'Upgrade',
    connected: 'Connected',
    connectedPlats: 'Connected Platforms',
    addPlatform: 'Add Platform',
    services: 'Services',
    aiAgents: 'AI Agents',
    connectors: 'Connectors',
    settings: 'Settings',
    language: 'Language',
    security: 'Security',
    general: 'General',
    signOut: 'Sign Out',

    // Sheets
    openInChat: 'Open in Chat',
    close: 'Close',
    newWorkflow: 'New Workflow',
    buildSub: 'Creating in n8n automatically',
    done: 'Done! Open Workflow',
    chooseAgent: 'Choose Agent',
    connectPlatform: 'Connect Platform',
    platformUrl: 'Platform URL',
    apiKey: 'API Key',
    urlHint: 'URL where your platform is running',
    keyHint: 'Find it in Settings → API Keys',
    connect: 'Connect',

    // Nav
    home: 'Home',
    chat: 'Chat',

    // Build
    building: 'Building ',
    done2: ' — Done!',

    // WF
    wfNames: ['Chat Agent', 'Content Gen', 'Data Analysis', 'Notifications'],
    wfMetas: ['3 nodes · 85 runs today', '4 nodes · 32 runs today', '5 nodes · Paused', '2 nodes · Error'],
    wfBadge: ['Active', 'Active', 'Paused', 'Error'] as string[],

    // Activity
    actNames: ['Chat Agent — replied', 'Instagram post generated', 'YOUGO sales analysis', 'Auto notification'],
    actSubs: ['Claude · Success', 'Gemini · Success', 'Claude · Success', 'Error — Webhook timeout'],

    // Quick
    quickNames: ['AI Chat Agent', 'Content Gen', 'Data Analysis', 'Smart Alerts', 'Auto Email', 'Client CRM'],
    quickDescs: ['webhook → Claude → reply', 'Gemini creates posts daily', 'CSV → AI → report', 'Events → notifications', 'Automated email sending', 'AI client management'],

    // Agents
    agentDescs: {
      claude: 'Analysis · Writing · Code',
      gemini: 'Search · Data · Images',
      grok: 'Speed · Creativity · Analysis',
    },

    // Platforms
    platNames: ['n8n', 'Make', 'Zapier', 'Custom API'],
    platDescs: ['Self-hosted automation', 'Visual workflow builder', '7000+ integrations', 'Any REST API'],

    // Build steps
    buildSteps: {
      chat: ['Creating Webhook node...', 'Connecting Claude API...', 'Setting HTTP Response...', 'Activating workflow...'],
      content: ['Creating Schedule trigger...', 'Connecting Gemini API...', 'Setting Instagram node...', 'Activating workflow...'],
      analysis: ['Creating file reader...', 'Connecting Claude API...', 'Setting Google Sheets...', 'Activating workflow...'],
      notif: ['Creating Webhook trigger...', 'Connecting FCM...', 'Activating workflow...'],
      email: ['Creating trigger...', 'Connecting SMTP...', 'Setting template...', 'Activating workflow...'],
      crm: ['Creating CRM schema...', 'Connecting Supabase...', 'Connecting Claude AI...', 'Activating workflow...'],
    } as Record<string, string[]>,
  },

  ar: {
    // Home
    greeting: 'صباح الخير',
    name: 'Ayal',
    n8nConnected: 'n8n متصل',
    active: 'شغال',
    activeWf: 'Workflows الشغالة',
    seeAll: 'الكل',
    recentActivity: 'آخر النشاطات',
    runToday: 'تشغيل اليوم',

    // Workflows
    workflows: 'Workflows',
    quickBuild: 'بناء سريع',
    myWorkflows: 'الـ Workflows الخاصة بك',
    connectedTo: 'متصل · railway.app',

    // Chat
    howHelp: 'كيف يمكنني مساعدتك؟',
    showStatus: 'اعرض حالة الـ Workflows',
    tryChain: 'جرب وضع AI Chain',
    chain: 'السلسلة:',
    placeholder: 'قم بتعيين مهمة أو اسأل أي شيء...',
    via: 'via n8n · Eyal',
    thinking: 'يفكر...',
    connFailed: '⚠ تعذر الاتصال — تأكد من ربط n8n',

    // Profile
    profile: 'الملف الشخصي',
    credits: 'رصيد',
    upgrade: 'ترقية',
    connected: 'متصل',
    connectedPlats: 'المنصات المتصلة',
    addPlatform: 'إضافة منصة',
    services: 'الخدمات',
    aiAgents: 'AI Agents',
    connectors: 'الموصلات',
    settings: 'الإعدادات',
    language: 'اللغة',
    security: 'الأمان',
    general: 'عام',
    signOut: 'تسجيل الخروج',

    // Sheets
    openInChat: 'فتح في الـ Chat',
    close: 'إغلاق',
    newWorkflow: 'Workflow جديد',
    buildSub: 'يتم الإنشاء في n8n تلقائياً',
    done: 'تم! فتح الـ Workflow',
    chooseAgent: 'اختر الـ AI Agent',
    connectPlatform: 'ربط منصة',
    platformUrl: 'رابط المنصة',
    apiKey: 'API Key',
    urlHint: 'الرابط الذي تعمل عليه المنصة',
    keyHint: 'احصل عليه من الإعدادات ← API Keys',
    connect: 'ربط',

    // Nav
    home: 'الرئيسية',
    chat: 'Chat',

    // Build
    building: 'بناء ',
    done2: ' — تم!',

    // WF
    wfNames: ['Chat Agent', 'توليد المحتوى', 'تحليل البيانات', 'الإشعارات'],
    wfMetas: ['٣ nodes · ٨٥ تشغيل', '٤ nodes · ٣٢ تشغيل', '٥ nodes · متوقف', '٢ nodes · خطأ'],
    wfBadge: ['شغال', 'شغال', 'متوقف', 'خطأ'] as string[],

    // Activity
    actNames: ['Chat Agent — رد على رسالة', 'إنشاء منشور إنستغرام', 'تحليل مبيعات YOUGO', 'إشعار تلقائي'],
    actSubs: ['Claude · نجح', 'Gemini · نجح', 'Claude · نجح', 'خطأ — Webhook timeout'],

    // Quick
    quickNames: ['AI Chat Agent', 'توليد المحتوى', 'تحليل البيانات', 'إشعارات ذكية', 'بريد تلقائي', 'إدارة العملاء'],
    quickDescs: ['webhook → Claude → رد', 'Gemini ينشئ posts يومياً', 'CSV → AI → تقرير', 'أحداث → إشعارات', 'إيميل تلقائي', 'إدارة عملاء بالـ AI'],

    // Agents
    agentDescs: {
      claude: 'تحليل · كتابة · كود',
      gemini: 'بحث · بيانات · صور',
      grok: 'سرعة · إبداع · تحليل',
    },

    // Platforms
    platNames: ['n8n', 'Make', 'Zapier', 'Custom API'],
    platDescs: ['أتمتة self-hosted', 'محرر Workflow مرئي', '٧٠٠٠+ تكامل', 'أي REST API'],

    // Build steps
    buildSteps: {
      chat: ['إنشاء Webhook node...', 'ربط Claude API...', 'ضبط HTTP Response...', 'تفعيل الـ Workflow...'],
      content: ['إنشاء Schedule trigger...', 'ربط Gemini API...', 'ضبط Instagram node...', 'تفعيل الـ Workflow...'],
      analysis: ['إنشاء file reader...', 'ربط Claude API...', 'ضبط Google Sheets...', 'تفعيل الـ Workflow...'],
      notif: ['إنشاء Webhook trigger...', 'ربط FCM...', 'تفعيل الـ Workflow...'],
      email: ['إنشاء trigger...', 'ربط SMTP...', 'ضبط قالب الإيميل...', 'تفعيل الـ Workflow...'],
      crm: ['إنشاء CRM schema...', 'ربط Supabase...', 'ربط Claude AI...', 'تفعيل الـ Workflow...'],
    } as Record<string, string[]>,
  },
} as const;
