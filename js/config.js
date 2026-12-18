// =========================================
// CONFIGURATION - Content Data
// =========================================

const CONFIG = {
    site: {
        name: "محمد سالم الدوسري",
        nameEn: "Mohammed Salem Aldossary",
        title: "مهندس تقنية معلومات | مستشار تحول رقمي والذكاء الاصطناعي",
        titleEn: "IT Engineer | Digital Transformation & AI Consultant",
        location: "الرياض، المملكة العربية السعودية",
        locationEn: "Riyadh, Kingdom of Saudi Arabia",
        email: "msaldossary.sa@gmail.com",
        phone: "+966 55 533 3748",
        phoneRaw: "+966555333748"
    },
    
    social: {
        linkedin: "https://www.linkedin.com/in/mohammed-aldossary-737454208",
        tiktok: "https://www.tiktok.com/@msd.net",
        website: "https://msd.net.sa/",
        store: "https://store.msd.net.sa/",
        email: "mailto:msaldossary.sa@gmail.com",
        phone: "tel:+966555333748"
    },
    
    metrics: [
        { value: "20+", label: "سنة من الخبرة المهنية", labelEn: "Years of Professional Experience", icon: "����" },
        { value: "50+", label: "مشروع تم تنفيذه", labelEn: "Projects Delivered", icon: "𓂀" },
        { value: "50+", label: "دورة تدريبية معتمدة", labelEn: "Certified Training Courses", icon: "𓂃" }
    ],
    
    about: {
        ar: `أنا قائد تقني استراتيجي أمتلك أكثر من عقدين من الخبرة في بناء الإدارات التقنية، تطوير الأنظمة المؤسسية، قيادة مبادرات التحول الرقمي، وتطبيق حلول الذكاء الاصطناعي وأتمتة سير العمل في مؤسسات حكومية وخاصة رائدة.`,
        en: `I am a strategic technology leader with over two decades of experience in building IT departments, developing enterprise systems, leading digital transformation initiatives, and applying AI and workflow automation solutions in leading government and private institutions.`
    },
    
    aboutSecondary: {
        ar: `تخصصي الأساسي يشمل تطوير حلول Oracle ERP وOracle APEX، تحليل البيانات باستخدام Power BI، إدارة المشاريع التقنية، تصميم البنية التحتية الرقمية، وتكامل الأنظمة. أؤمن بأن النجاح التقني لا يأتي من التكنولوجيا وحدها، بل من الجمع بين الفهم العميق للأعمال، روح الفريق، والرؤية الاستراتيجية الواضحة.`,
        en: `My core expertise includes developing Oracle ERP and Oracle APEX solutions, data analysis with Power BI, technical project management, digital infrastructure design, and systems integration. I believe technical success doesn't come from technology alone, but from combining deep business understanding, team spirit, and a clear strategic vision.`
    },
    
    experience: [
        {
            org: "الإدارة العامة للتعليم بمنطقة الرياض",
            orgEn: "General Administration of Education in Riyadh",
            date: "2012 – حتى الآن",
            dateEn: "2012 – Present",
            role: "معلم تقنية رقمية للمرحلة الثانوية | مستشار تقني بإدارة الموارد البشرية",
            roleEn: "Digital Technology Teacher | HR Technical Consultant",
            details: [
                "تطوير أنظمة الموارد البشرية باستخدام Oracle APEX وربطها بالشبكة الداخلية",
                "تصميم لوحات متابعة الأداء باستخدام Power BI لمسارات التحول وإغلاق الإدارات",
                "توثيق الأنظمة وتدريب المستخدمين",
                "تطوير نظام \"الملف المهني\" وإدارته وتحديثه دوريًا"
            ],
            detailsEn: [
                "Developing HR systems using Oracle APEX integrated with internal network",
                "Designing performance monitoring dashboards using Power BI",
                "Systems documentation and user training",
                "Developing and managing the Professional File system"
            ]
        },
        {
            org: "وزارة التعليم – وكالة الموارد البشرية",
            orgEn: "Ministry of Education – Human Resources Agency",
            date: "سبتمبر 2023 – ديسمبر 2024",
            dateEn: "September 2023 – December 2024",
            role: "محلل بيانات | عضو لجنة تطوير بوابة \"قادة المستقبل\"",
            roleEn: "Data Analyst | Member of \"Future Leaders\" Portal Development Committee",
            details: [
                "تحليل بيانات تحسين مستويات 17,700 معلمة باستخدام Power BI",
                "المشاركة في تطوير البوابة الرسمية لوكالة الموارد البشرية"
            ],
            detailsEn: [
                "Analysis of improvement level data for 17,700 teachers using Power BI",
                "Participation in developing the official portal for HR Agency"
            ]
        },
        {
            org: "شركة مملكة التقسيط",
            orgEn: "Kingdom Installment Company",
            date: "2006 – 2011",
            dateEn: "2006 – 2011",
            role: "مدير تقنية المعلومات واستشاري تطبيقات Oracle ERP",
            roleEn: "IT Manager & Oracle ERP Applications Consultant",
            details: [
                "تأسيس إدارة تقنية المعلومات والبنية التحتية الرقمية",
                "تنفيذ مشاريع الشبكات وخدمات الاتصال وأمن المعلومات",
                "تطوير الأنظمة المالية وتكاملها باستخدام Oracle ERP"
            ],
            detailsEn: [
                "Establishing IT department and digital infrastructure",
                "Implementing network projects, communication services, and information security",
                "Developing financial systems and integration using Oracle ERP"
            ]
        },
        {
            org: "شركة إعمار البيادر",
            orgEn: "Emaar Al-Bayader Company",
            date: "2004 – 2006",
            dateEn: "2004 – 2006",
            role: "قائد مشاريع تقنية – مبرمج Oracle ERP",
            roleEn: "Technical Project Leader - Oracle ERP Programmer",
            details: [
                "تنفيذ مشاريع ERP لصالح مؤسسات حكومية وخاصة رائدة",
                "قيادة تطوير الأنظمة لمؤسسات وطنية أبرزها البريد السعودي ووزارة الاتصالات"
            ],
            detailsEn: [
                "Implementing ERP projects for leading government and private institutions",
                "Leading system development for national institutions including Saudi Post and Ministry of Communications"
            ]
        }
    ],
    
    expertise: [
        {
            title: "أنظمة المؤسسات",
            titleEn: "Enterprise Systems",
            icon: "����",
            items: ["Oracle ERP", "Oracle APEX", "هندسة قواعد البيانات"],
            itemsEn: ["Oracle ERP", "Oracle APEX", "Database Architecture"]
        },
        {
            title: "تحليل البيانات والذكاء",
            titleEn: "Data Intelligence",
            icon: "𓂀",
            items: ["Power BI", "تحليل البيانات", "ذكاء الأعمال"],
            itemsEn: ["Power BI", "Data Analytics", "Business Intelligence"]
        },
        {
            title: "الذكاء الاصطناعي",
            titleEn: "Artificial Intelligence",
            icon: "🤖",
            items: ["تكامل الذكاء الاصطناعي", "الأتمتة الذكية", "سير عمل الذكاء الاصطناعي"],
            itemsEn: ["AI Integration", "Intelligent Automation", "AI Workflows"]
        },
        {
            title: "القيادة التقنية",
            titleEn: "Technology Leadership",
            icon: "👔",
            items: ["إدارة تقنية المعلومات", "التحول الرقمي", "إدارة المشاريع"],
            itemsEn: ["IT Management", "Digital Transformation", "Project Management"]
        },
        {
            title: "البنية التحتية",
            titleEn: "Infrastructure",
            icon: "🏗️",
            items: ["تكامل الأنظمة", "أمن المعلومات", "الحلول المؤسسية"],
            itemsEn: ["Systems Integration", "Information Security", "Enterprise Solutions"]
        }
    ],
    
    projects: [
        {
            title: "حضوري إكسترا",
            titleEn: "Haduri Extra",
            category: "نظام حضور وانصراف",
            categoryEn: "Attendance Management System",
            description: "منصة ذكية لإدارة الحضور والانصراف والإعدادات التقارير للمؤسسات التعليمية",
            descriptionEn: "Smart attendance management and reporting platform for educational institutions",
            technologies: ["Oracle APEX", "قواعد بيانات", "واجهة ويب"],
            technologiesEn: ["Oracle APEX", "Databases", "Web Interface"],
            image: "assets/images/projects/haduri-extra.jpg",
            link: "#",
            linkText: "عرض المشروع",
            linkTextEn: "View Project"
        },
        {
            title: "نظام الملف المهني للموظف",
            titleEn: "Professional Employee File System",
            category: "إدارة الموارد البشرية",
            categoryEn: "Human Resources Management",
            description: "نظام لتطوير وإدارة الملفات المهنية للموظفين وتحديثها دوريًا",
            descriptionEn: "System for developing and managing employee professional files with regular updates",
            technologies: ["Oracle APEX", "إدارة موظفين", "توثيق"],
            technologiesEn: ["Oracle APEX", "Employee Management", "Documentation"],
            image: "assets/images/projects/professional-file.jpg",
            link: "#",
            linkText: "عرض المشروع",
            linkTextEn: "View Project"
        },
        {
            title: "حلول Oracle APEX المؤسسية",
            titleEn: "Oracle APEX Enterprise Solutions",
            category: "تطوير الأنظمة المؤسسية",
            categoryEn: "Enterprise Systems Development",
            description: "تحديث الأنظمة المؤسسية وسير العمل باستخدام Oracle APEX الحديث",
            descriptionEn: "Modernizing enterprise systems and workflows using modern Oracle APEX",
            technologies: ["Oracle APEX", "Oracle ERP", "تكامل الأنظمة"],
            technologiesEn: ["Oracle APEX", "Oracle ERP", "Systems Integration"],
            image: "assets/images/projects/oracle-apex.jpg",
            link: "#",
            linkText: "عرض المشروع",
            linkTextEn: "View Project"
        },
        {
            title: "حلول تحليل البيانات Power BI",
            titleEn: "Power BI Analytics Solutions",
            category: "تحليل البيانات",
            categoryEn: "Data Analytics",
            description: "لوحات معلومات متقدمة وأداء مؤسسي للتحليلات الاستراتيجية",
            descriptionEn: "Advanced dashboards and institutional performance analytics for strategic insights",
            technologies: ["Power BI", "تحليل بيانات", "لوحات معلومات"],
            technologiesEn: ["Power BI", "Data Analysis", "Dashboards"],
            image: "assets/images/projects/power-bi.jpg",
            link: "#",
            linkText: "عرض المشروع",
            linkTextEn: "View Project"
        },
        {
            title: "الذكاء الاصطناعي وأتمتة سير العمل",
            titleEn: "AI & Workflow Automation",
            category: "أتمتة الذكاء الاصطناعي",
            categoryEn: "AI Automation",
            description: "سير عمل ذكي وأتمتة إجراءات الأعمال في المؤسسات",
            descriptionEn: "Intelligent workflows and business process automation for institutions",
            technologies: ["الذكاء الاصطناعي", "n8n", "أتمتة"],
            technologiesEn: ["AI", "n8n", "Automation"],
            image: "assets/images/projects/ai-automation.jpg",
            link: "#",
            linkText: "عرض المشروع",
            linkTextEn: "View Project"
        }
    ],
    
    achievements: [
        {
            title: "ترقية نظام الموارد البشرية",
            titleEn: "HR System Upgrade",
            description: "ترقية نظام الموارد البشرية من Oracle Forms إلى Oracle APEX الحديث",
            descriptionEn: "Upgrading HR system from Oracle Forms to modern Oracle APEX"
        },
        {
            title: "توحيد قاعدة بيانات الموظفين",
            titleEn: "Employee Database Unification",
            description: "توحيد قاعدة بيانات الموظفين وتحسين كفاءة العمليات الإدارية",
            descriptionEn: "Unifying employee database and improving administrative process efficiency"
        },
        {
            title: "نظام الملف المهني",
            titleEn: "Professional File System",
            description: "تطوير وإدارة نظام الملف المهني وتحسينه بشكل مستمر",
            descriptionEn: "Development and management of Professional File system with continuous improvement"
        },
        {
            title: "لوحات مؤشرات الأداء",
            titleEn: "KPI Dashboards",
            description: "تصميم لوحات مؤشرات الأداء لمتابعة مسارات التحول والإغلاق",
            descriptionEn: "Designing performance indicator dashboards for transformation paths and closures"
        },
        {
            title: "أنظمة ذكية لوزارة التعليم",
            titleEn: "Intelligent Systems for Ministry of Education",
            description: "بناء أنظمة ذكية لدعم قرارات تحسين مستويات الموظفين",
            descriptionEn: "Building intelligent systems to support employee level improvement decisions"
        },
        {
            title: "رخصة مهنية تعليمية",
            titleEn: "Professional Teaching License",
            description: "رخصة مهنية تعليمية من هيئة تقويم التعليم والتدريب – تخصص حاسب آلي",
            descriptionEn: "Professional teaching license from Education and Training Evaluation Commission - Computer Science"
        }
    ],
    
    education: [
        {
            degree: "بكالوريوس تقنية معلومات وحاسب آلي",
            degreeEn: "Bachelor's Degree in Information Technology and Computer Science",
            institution: "جامعة سعودية",
            institutionEn: "Saudi University",
            details: "تخصص حاسب آلي وتقنيات المعلومات",
            detailsEn: "Computer Science and Information Technology"
        },
        {
            degree: "رخصة مهنية تعليمية",
            degreeEn: "Professional Teaching License",
            institution: "هيئة تقويم التعليم والتدريب",
            institutionEn: "Education and Training Evaluation Commission",
            details: "تخصص حاسب آلي",
            detailsEn: "Computer Science Specialization"
        }
    ]
};