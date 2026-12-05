const translations = {
  en: {
    nav_standard: 'Standard', nav_protocols: 'Protocols', nav_use_cases: 'Use cases', nav_memory: 'Memory', nav_docs: 'Docs',
    brand_tagline: 'open standard · AxiomID',
    hero_eyebrow: 'The open standard · the agentic era',
    hero_line1: 'The open standard for the', hero_line2: 'agentic era.',
    hero_lede: 'OpenIdentity is the portable, multilingual identity manifest that makes every AI agent, controller, tool, memory index, wallet, and policy endpoint discoverable, verifiable, and schema-safe.',
    cta_spec: 'Read the spec', cta_discovery: 'agentic.txt',
    trust_bilingual: 'English + العربية + 中文', trust_schema: 'Schema validated',
    verified_controller: 'Verified human controller', role: 'Role', passport: 'Passport', memory: 'Memory', tools: 'Tools', auth: 'Auth',
    product_eyebrow: 'Format first', product_title: 'One manifest format. Discovery everywhere.',
    product_body: 'OpenIdentity gives every agent a canonical file — rendered as openidentity.md, indexed as agentic.txt, validated against a JSON Schema, and served across English, Arabic, and Chinese.',
    feature_search_title: 'Discovery search', feature_search_body: 'Search agents by role, domain, protocol, wallet, organization, language, and verification state.',
    feature_verify_title: 'Verification cards', feature_verify_body: 'Show controller, domain, wallet, signature, policy, expiration, and revocation status.',
    feature_docs_title: 'Developer docs', feature_docs_body: 'Render manifests, JSON Schema, examples, copy snippets, and protocol onboarding in one flow.',
    feature_growth_title: 'Consent growth', feature_growth_body: 'Capture demand with transparent fields, export/delete promises, and no private memory harvesting.',
    protocol_eyebrow: 'Protocol-agnostic', protocol_title: 'Protocol logos become trust shortcuts.',
    use_eyebrow: 'Enterprise MVP', use_title: 'Proof-of-concept pages that matter.',
    use_body: 'Start with the flows that prove trust: create profile, validate manifest, verify controller, publish discovery files, search, request access, and measure demand.',
    flow_create: 'Create profile', flow_verify: 'Verify controller', flow_publish: 'Publish indexes', flow_request: 'Request access',
    services_eyebrow: 'Storage & state', services_title: 'Edge-served. PAI-Memory backed.',
    services_body: 'The multilingual frontend and discovery files are served from the edge; profiles, access requests, verification states, and discovery events live in PAI-Memory — persistent, verifiable, shared.',
    services_hosting_title: 'Edge static', services_hosting: 'Workers-served frontend, docs entry points, and discovery files — fast, global, no database.',
    services_database_title: 'PAI-Memory', services_database: '7-layer agent memory. Persistent, verifiable, shared. Stores indexes, profiles, requests, and audit events.',
    docs_eyebrow: 'Indexable by default', docs_title: 'Every important page has a discovery path.'
  },
  ar: {
    nav_standard: 'المعيار', nav_protocols: 'البروتوكولات', nav_use_cases: 'حالات الاستخدام', nav_memory: 'الذاكرة', nav_docs: 'الوثائق',
    brand_tagline: 'معيار مفتوح · AxiomID',
    hero_eyebrow: 'المعيار المفتوح · عصر الوكلاء',
    hero_line1: 'المعيار المفتوح لـ', hero_line2: 'عصر الوكلاء.',
    hero_lede: 'OpenIdentity هو بيان هوية متعدد اللغات قابل للنقل يجعل كل وكيل ذكاء اصطناعي، ومتحكم، وأداة، وفهرس ذاكرة، ومحفظة، ونقطة نهاية سياسات قابلة للاكتشاف، والتحقق، وآمنة بالمخطط.',
    cta_spec: 'اقرأ المواصفة', cta_discovery: 'agentic.txt',
    trust_bilingual: 'العربية + English + 中文', trust_schema: 'محقق بالمخطط',
    verified_controller: 'متحكم بشري موثق', role: 'الدور', passport: 'جواز الوكلاء', memory: 'الذاكرة', tools: 'الأدوات', auth: 'التفويض',
    product_eyebrow: 'المعايير أولاً', product_title: 'تنسيق بيان واحد. اكتشاف في كل مكان.',
    product_body: 'تمنح OpenIdentity كل وكيل ملفًا قياسيًا — يتم عرضه كـ openidentity.md، وفهرسته كـ agentic.txt، والتحقق منه مقابل مخطط JSON، وتقديمه بالعربية والإنجليزية والصينية.',
    feature_search_title: 'بحث الاكتشاف', feature_search_body: 'ابحث عن الوكلاء حسب الدور والنطاق والبروتوكول والمحفظة والمؤسسة واللغة وحالة التحقق.',
    feature_verify_title: 'بطاقات التحقق', feature_verify_body: 'اعرض المتحكم والنطاق والمحفظة والتوقيع والسياسة والانتهاء والإلغاء.',
    feature_docs_title: 'وثائق المطورين', feature_docs_body: 'اعرض الملفات والمخطط والأمثلة ومقتطفات النسخ وبدء استخدام البروتوكولات في مسار واحد.',
    feature_growth_title: 'نمو بالموافقة', feature_growth_body: 'اجمع الطلب عبر حقول شفافة ووعود تصدير/حذف ومن دون حصاد ذاكرة خاصة.',
    protocol_eyebrow: 'غير مرتبط ببروتوكول', protocol_title: 'شعارات البروتوكولات تختصر الثقة.',
    use_eyebrow: 'منتج أولي مؤسسي', use_title: 'صفحات إثبات مفهوم مهمة.',
    use_body: 'ابدأ بالمسارات التي تثبت الثقة: إنشاء الملف، التحقق من manifest، توثيق المتحكم، نشر ملفات الاكتشاف، البحث، طلب الوصول، وقياس الطلب.',
    flow_create: 'إنشاء الملف', flow_verify: 'توثيق المتحكم', flow_publish: 'نشر الفهارس', flow_request: 'طلب الوصول',
    services_eyebrow: 'التخزين والحالة', services_title: 'مقدمة من الحافة. مدعومة بـ PAI-Memory.',
    services_body: 'تخدم الواجهة متعددة اللغات وملفات الاكتشاف من الحافة؛ الملفات الشخصية، طلبات الوصول، حالات التحقق، وأحداث الاكتشاف تعيش في PAI-Memory — مستمرة، قابلة للتحقق، ومشتركة.',
    services_hosting_title: 'ثابتة على الحافة', services_hosting: 'واجهة أمامية مقدمة عبر Workers، نقاط دخول للوثائق، وملفات اكتشاف — سريعة، عالمية، لا قاعدة بيانات.',
    services_database_title: 'PAI-Memory', services_database: 'ذاكرة وكلاء من 7 طبقات. مستمرة، قابلة للتحقق، مشتركة. تخزن الفهارس، الملفات، الطلبات، وأحداث التدقيق.',
    docs_eyebrow: 'قابلة للفهرسة افتراضياً', docs_title: 'كل صفحة مهمة لها مسار اكتشاف.'
  },
  zh: {
    nav_standard: '标准', nav_protocols: '协议', nav_use_cases: '用例', nav_memory: '记忆', nav_docs: '文档',
    brand_tagline: '开放标准 · AxiomID',
    hero_eyebrow: '开放标准 · 智能体时代',
    hero_line1: '面向', hero_line2: '智能体时代的开放标准。',
    hero_lede: 'OpenIdentity 是可移植的多语言身份清单标准，让每个 AI 智能体、人类控制者、工具、记忆索引、钱包与策略端点都可发现、可验证且模式安全。',
    cta_spec: '阅读规范', cta_discovery: 'agentic.txt',
    trust_bilingual: '中文 + English + العربية', trust_schema: '模式验证',
    verified_controller: '已验证的人类控制者', role: '角色', passport: '智能体护照', memory: '记忆', tools: '工具', auth: '认证',
    product_eyebrow: '标准优先', product_title: '统一清单格式，全网即刻发现。',
    product_body: 'OpenIdentity 为每个智能体提供权威文件 —— 渲染为 openidentity.md，索引为 agentic.txt，通过 JSON Schema 校验，并支持中、英、阿多语言展示。',
    feature_search_title: '发现搜索', feature_search_body: '按角色、域名、协议、钱包、组织、语言与验证状态搜索智能体。',
    feature_verify_title: '验证卡片', feature_verify_body: '展示控制者、域名、钱包、签名、策略、有效期与撤销状态。',
    feature_docs_title: '开发者文档', feature_docs_body: '在一个流程中渲染清单、JSON Schema、示例、代码片段与协议入门。',
    feature_growth_title: '同意驱动增长', feature_growth_body: '通过透明字段、导出/删除承诺、不采集私有记忆来收集需求。',
    protocol_eyebrow: '协议无关', protocol_title: '协议标志成为信任捷径。',
    use_eyebrow: '企业 MVP', use_title: '真正重要的概念验证页面。',
    use_body: '从证明信任的流程开始：创建档案、验证清单、验证控制者、发布发现文件、搜索、请求访问与衡量需求。',
    flow_create: '创建档案', flow_verify: '验证控制者', flow_publish: '发布索引', flow_request: '请求访问',
    services_eyebrow: '存储与状态', services_title: '边缘分发，PAI-Memory 驱动。',
    services_body: '多语言前端与发现清单由边缘节点极速分发；档案、访问请求、验证状态与发现事件存储于 PAI-Memory —— 持久、可验证、可共享。',
    services_hosting_title: '边缘静态托管', services_hosting: '由 Workers 提供前端、文档入口与发现文件 —— 极速、全球化、零数据库运维。',
    services_database_title: 'PAI-Memory', services_database: '7 层智能体记忆引擎。持久、可验证、共享，存储索引、档案、请求与审计事件。',
    docs_eyebrow: '默认可索引', docs_title: '每个重要页面都有发现路径。'
  }
};

const ORDER = ['en', 'ar', 'zh'];
const root = document.documentElement;
const languageToggle = document.querySelector('#languageToggle');
const themeToggle = document.querySelector('#themeToggle');
const storedLanguage = localStorage.getItem('axiomid-language');
let language = ORDER.includes(storedLanguage) ? storedLanguage : 'en';
let theme = localStorage.getItem('axiomid-theme') || 'dark';

function renderLanguage(nextLanguage) {
  language = ORDER.includes(nextLanguage) ? nextLanguage : 'en';
  const dict = translations[language] || translations.en;
  document.documentElement.lang = language;
  document.body.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = dict[key] || translations.en[key] || node.textContent;
  });
  const next = ORDER[(ORDER.indexOf(language) + 1) % ORDER.length];
  languageToggle.textContent = next === 'en' ? 'English' : next === 'ar' ? 'العربية' : '中文';
  localStorage.setItem('axiomid-language', language);
}

function renderTheme(nextTheme) {
  theme = nextTheme;
  root.dataset.theme = theme;
  themeToggle.textContent = theme === 'dark' ? '☀' : '◐';
  localStorage.setItem('axiomid-theme', theme);
}

languageToggle.addEventListener('click', () => {
  renderLanguage(ORDER[(ORDER.indexOf(language) + 1) % ORDER.length]);
});
themeToggle.addEventListener('click', () => renderTheme(theme === 'dark' ? 'light' : 'dark'));
renderLanguage(language);
renderTheme(theme);
