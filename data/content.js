/*
 * Konten profil & teks antarmuka (ID/EN), dipakai oleh index.html dan spa/.
 * Edit file ini untuk mengubah teks halaman. Data project ada di data/projects.js
 * (dihasilkan dari Excel lewat tools/build_data.py).
 * Placeholder {apps}, {screenshots}, {videos} diisi otomatis dari data project.
 */
window.PORTFOLIO_CONTENT = {
  profile: {
    name: "Kiki Noviandi",
    email: "noviandi_pakuan@yahoo.com",
    linkedin: "https://www.linkedin.com/in/kiki-noviandi-391a0359",
    github: "https://github.com/noviandipakuan",
    cv: "assets/cv/CV-Kiki-Noviandi.pdf",
    location: "Bogor, Indonesia"
  },

  marquee: ["GPT-4", "Claude", "Gemini", "Qwen", "Llama", "DeepSeek", "RAG", "LangChain", "n8n", "Dify",
    "OpenWebUI", "Vue.js", "Laravel", "Node.js", "Python", "PHP", "Docker", "Jenkins", "SAP Business One",
    "Active Directory", "OAuth2", "MySQL", "SQL Server", "Linux"],

  skills: [
    {
      icon: "spark",
      chips: ["GPT-4", "Claude", "Gemini", "Qwen", "Llama", "DeepSeek", "RAG", "LangChain", "n8n", "Dify", "OpenWebUI"],
      title: { id: "AI & Large Language Model", en: "AI & Large Language Models" },
      text: {
        id: "Integrasi multi-LLM, sistem RAG untuk knowledge management, chatbot internal, dan otomasi workflow AI yang memangkas pekerjaan manual.",
        en: "Multi-LLM integration, RAG for knowledge management, internal chatbots and AI workflow automation that cuts manual work."
      }
    },
    {
      icon: "code",
      chips: ["JavaScript", "PHP", "Python", "Vue.js", "Laravel", "Node.js", "CodeIgniter", ".NET", "MySQL", "MariaDB", "SQL Server"],
      title: { id: "Full Stack Development", en: "Full Stack Development" },
      text: {
        id: "Aplikasi web internal dari frontend, backend, sampai database, dibangun untuk kebutuhan skala enterprise.",
        en: "Internal web applications from frontend and backend to database, built for enterprise scale."
      }
    },
    {
      icon: "shield",
      chips: ["Single Sign-On", "OAuth2", "Active Directory", "SAP HANA B1", "Axapta 2009", "Crystal Reports"],
      title: { id: "Integrasi Enterprise & Keamanan", en: "Enterprise Integration & Security" },
      text: {
        id: "Arsitektur Single Sign-On terpusat sebagai lapisan autentikasi, terhubung ke Active Directory dan ERP SAP Business One.",
        en: "A centralised Single Sign-On architecture as the authentication layer, connected to Active Directory and SAP Business One."
      }
    },
    {
      icon: "server",
      chips: ["Docker", "Jenkins", "GitHub", "Git", "Linux", "Windows Server", "NAS"],
      title: { id: "DevOps & Infrastruktur", en: "DevOps & Infrastructure" },
      text: {
        id: "Pipeline CI/CD untuk project internal dan aplikasi vendor, containerization, serta administrasi server Linux dan Windows.",
        en: "CI/CD pipelines for internal and vendor applications, containerisation, and Linux and Windows server administration."
      }
    }
  ],

  integrations: [
    { name: "Active Directory", via: "LDAP", text: { id: "Verifikasi login, kelola akun dan OU", en: "Login verification, accounts and OUs" } },
    { name: "Google Workspace", via: "Google API", text: { id: "Akun email dan Google Calendar", en: "Email accounts and Google Calendar" } },
    { name: "Mekari Talenta", via: "REST API", text: { id: "Data karyawan, kehadiran, dan payroll", en: "Employee, attendance and payroll data" } },
    { name: "SAP Business One", via: "Service Layer", text: { id: "Master data, kurs, dokumen pembelian dan penjualan", en: "Master data, rates, purchasing and sales documents" } },
    { name: "e-Procurement · Tender · 3-Way Matching", via: "OAuth2", text: { id: "Aplikasi lain login lewat portal", en: "Other apps sign in through the portal" } }
  ],

  experience: [
    {
      company: "PT. Agrinesia Raya",
      period: { id: "Okt 2022 — Sekarang", en: "Oct 2022 — Present" },
      role: "AI Engineer & IT Technical Lead",
      industry: { id: "F&B · Manufaktur · Retail", en: "F&B · Manufacturing · Retail" },
      current: true,
      points: {
        id: [
          "Merancang solusi AI dengan integrasi multi-LLM (GPT-4, Claude, Gemini, Qwen, Llama, DeepSeek).",
          "Membangun otomasi workflow AI dengan n8n, Dify, OpenWebUI, dan LangChain, serta chatbot RAG untuk support dan knowledge management.",
          "Merancang arsitektur SSO terpusat dan aplikasi enterprise di portfolio ini, mengelola CI/CD, dan mendukung ERP SAP HANA B1."
        ],
        en: [
          "Architected AI solutions with multi-LLM integration (GPT-4, Claude, Gemini, Qwen, Llama, DeepSeek).",
          "Built AI workflow automation with n8n, Dify, OpenWebUI and LangChain, plus RAG chatbots for support and knowledge management.",
          "Designed the centralised SSO architecture and the enterprise apps in this portfolio, ran CI/CD and supported SAP HANA B1 ERP."
        ]
      }
    },
    {
      company: "PT. Andalan Fluid Sistem",
      period: { id: "Sep 2021 — Okt 2022", en: "Sep 2021 — Oct 2022" },
      role: "Software Developer",
      industry: { id: "Otomotif · Manufaktur", en: "Automotive · Manufacturing" },
      points: {
        id: ["Membangun mini ERP Supply Chain Management dengan Vue.js dan Laravel.", "Mengembangkan middleware pertukaran data yang aman dan menerapkan Docker di seluruh infrastruktur."],
        en: ["Built a supply chain management mini-ERP with Vue.js and Laravel.", "Developed secure data-exchange middleware and rolled out Docker across the infrastructure."]
      }
    },
    {
      company: "PT Hanatekindo Mulia Abadi",
      period: { id: "Jun 2020 — Sep 2021", en: "Jun 2020 — Sep 2021" },
      role: "IT Supervisor Software Development",
      industry: { id: "IT Consulting & Engineering", en: "IT Consulting & Engineering" },
      points: {
        id: ["Merancang dan menerapkan platform e-learning yang terintegrasi dengan BigBlueButton.", "Memimpin alokasi tim pengembangan dari desain sistem sampai deployment."],
        en: ["Designed and deployed an e-learning platform integrated with BigBlueButton.", "Led development resourcing from system design through deployment."]
      }
    },
    {
      company: "Lemindo Abadi Jaya",
      period: { id: "Jun 2012 — Des 2019", en: "Jun 2012 — Dec 2019" },
      role: "Information Technology Section Head",
      industry: { id: "Manufaktur · Kimia", en: "Manufacturing · Chemicals" },
      points: {
        id: ["Memimpin analisa proses bisnis, desain arsitektur database, dan siklus hidup aplikasi perusahaan.", "Merencanakan infrastruktur IT bersama manajemen dan mendukung ERP Microsoft Axapta 2009."],
        en: ["Led business process analysis, database architecture and the full lifecycle of corporate applications.", "Planned IT infrastructure with senior management and supported Microsoft Axapta 2009 ERP."]
      }
    },
    {
      company: "PT. Tranka Kabel",
      period: { id: "Des 2008 — Jul 2011", en: "Dec 2008 — Jul 2011" },
      role: "Senior Programmer",
      industry: { id: "Manufaktur · Kabel", en: "Manufacturing · Cables" },
      points: {
        id: ["Membangun Warehouse Management System dan laporan Crystal Reports, serta mengelola SQL Server, MySQL, dan Active Directory."],
        en: ["Built a Warehouse Management System and Crystal Reports analytics, and administered SQL Server, MySQL and Active Directory."]
      }
    }
  ],

  education: {
    degree: { id: "S1 Ilmu Komputer", en: "Bachelor's Degree in Computer Science" },
    school: "Universitas Pakuan, Bogor",
    year: "2007"
  },

  certifications: [
    { title: { id: "Auditor Ahli Teknologi Informasi", en: "Expert Information Technology Auditor" }, year: "2023" },
    { title: { id: "Analis Keamanan Siber", en: "Cyber Security Analyst" }, year: "2023" },
    { title: { id: "Senior Programmer", en: "Senior Programmer" }, note: { id: "Diakui di ASEAN", en: "Recognised across ASEAN" }, year: "2023" },
    { title: { id: "Junior Web Programmer", en: "Junior Web Programmer" }, year: "2023" },
    { title: { id: "Junior Mobile Programmer", en: "Junior Mobile Programmer" }, year: "2020" }
  ],

  categories: [
    { key: "all", label: { id: "Semua", en: "All" } },
    { key: "procurement", label: { id: "Procurement & Keuangan", en: "Procurement & Finance" } },
    { key: "people", label: { id: "SDM & Training", en: "HR & People" } },
    { key: "platform", label: { id: "Platform & Data", en: "Platform & Data" } },
    { key: "retail", label: { id: "Operasional Retail", en: "Retail Operations" } }
  ],

  /* Teks antarmuka. Nilai yang mengandung <em> dirender sebagai HTML. */
  ui: {
    id: {
      metaTitle: "Kiki Noviandi — AI Engineer & Full Stack Developer",
      skip: "Lewati ke konten",
      "nav.expertise": "Keahlian", "nav.projects": "Project", "nav.architecture": "Arsitektur",
      "nav.experience": "Pengalaman", "nav.certs": "Sertifikasi", "nav.contact": "Kontak",
      "nav.cv": "Unduh CV", "nav.menu": "Menu", "nav.lang": "Ganti bahasa",
      "hero.hello": "Halo, saya",
      "hero.role": "AI Engineer & Full Stack Developer · IT Technical Lead",
      "hero.lead": "15+ tahun merancang, membangun, dan memimpin delivery sistem enterprise, dari integrasi LLM dan otomasi workflow AI sampai Single Sign-On, ERP, dan DevOps.",
      "hero.ctaProjects": "Lihat project", "hero.ctaCv": "Unduh CV",
      "stat.years": "Tahun pengalaman", "stat.apps": "Aplikasi enterprise", "stat.llm": "Model LLM terintegrasi", "stat.certs": "Sertifikasi BNSP",
      "hero.scroll": "Gulir",
      "skills.eyebrow": "Keahlian",
      "skills.title": "Dari model AI hingga <em>infrastruktur</em>.",
      "skills.lead": "Saya menggabungkan rekayasa AI, pengembangan full stack, dan kepemimpinan teknis untuk mengubah proses bisnis menjadi sistem yang efisien.",
      "projects.eyebrow": "Project",
      "projects.title": "Sistem yang sudah saya <em>bangun</em>.",
      "projects.lead": "{apps} aplikasi enterprise, {screenshots} screenshot, dan {videos} video demo. Klik sebuah project untuk melihat detailnya.",
      "projects.demo": "Video demo", "projects.featured": "Unggulan", "projects.shots": "screenshot", "projects.open": "Lihat detail",
      "projects.note": "Seluruh data pada screenshot dan video adalah data demo.",
      "arch.eyebrow": "Arsitektur",
      "arch.title": "Satu portal, <em>semua</em> sistem terhubung.",
      "arch.lead": "Sebagai Technical Lead, saya merancang portal Single Sign-On sebagai pintu masuk tunggal. Setiap modul memakai satu akun dan satu hak akses, sementara data mengalir dari direktori, HR, dan ERP.",
      "arch.open": "Perbesar diagram",
      "exp.eyebrow": "Pengalaman",
      "exp.title": "Perjalanan <em>karier</em>.",
      "exp.now": "Saat ini", "exp.education": "Pendidikan",
      "certs.eyebrow": "Sertifikasi",
      "certs.title": "Kompetensi <em>tersertifikasi</em>.",
      "certs.issuer": "Badan Nasional Sertifikasi Profesi (BNSP)",
      "certs.languages": "Bahasa", "certs.langList": "Indonesia (native) · Inggris (profesional)",
      "contact.eyebrow": "Kontak",
      "contact.title": "Mari bangun sesuatu yang <em>berdampak</em>.",
      "contact.lead": "Terbuka untuk diskusi seputar AI, integrasi sistem, dan pengembangan aplikasi enterprise.",
      "contact.email": "Kirim email", "contact.copy": "Salin", "contact.copied": "Tersalin!",
      "footer.built": "Dibuat dengan HTML, CSS & jQuery", "footer.builtVue": "Dibuat dengan Vue.js 3",
      "footer.alt": "Versi Vue.js", "footer.altBack": "Versi utama", "footer.top": "Kembali ke atas",
      "dlg.close": "Tutup", "dlg.prev": "Sebelumnya", "dlg.next": "Berikutnya",
      "dlg.fullscreen": "Layar penuh", "dlg.original": "Buka file asli",
      "dlg.hint": "Gunakan ← → untuk berpindah, Esc untuk menutup", "dlg.video": "Video", "dlg.image": "Screenshot",
      "dlg.label": "Detail project"
    },
    en: {
      metaTitle: "Kiki Noviandi — AI Engineer & Full Stack Developer",
      skip: "Skip to content",
      "nav.expertise": "Expertise", "nav.projects": "Projects", "nav.architecture": "Architecture",
      "nav.experience": "Experience", "nav.certs": "Certifications", "nav.contact": "Contact",
      "nav.cv": "Download CV", "nav.menu": "Menu", "nav.lang": "Switch language",
      "hero.hello": "Hi, I'm",
      "hero.role": "AI Engineer & Full Stack Developer · IT Technical Lead",
      "hero.lead": "15+ years architecting, building and leading the delivery of enterprise systems, from LLM integration and AI workflow automation to Single Sign-On, ERP and DevOps.",
      "hero.ctaProjects": "View projects", "hero.ctaCv": "Download CV",
      "stat.years": "Years of experience", "stat.apps": "Enterprise apps", "stat.llm": "LLMs integrated", "stat.certs": "BNSP certifications",
      "hero.scroll": "Scroll",
      "skills.eyebrow": "Expertise",
      "skills.title": "From AI models to <em>infrastructure</em>.",
      "skills.lead": "I combine AI engineering, full stack development and technical leadership to turn business processes into efficient systems.",
      "projects.eyebrow": "Selected work",
      "projects.title": "Systems I have <em>built</em>.",
      "projects.lead": "{apps} enterprise applications, {screenshots} screenshots and {videos} demo videos. Open a project to see it in detail.",
      "projects.demo": "Demo video", "projects.featured": "Featured", "projects.shots": "screenshots", "projects.open": "View details",
      "projects.note": "All data shown in screenshots and videos is demo data.",
      "arch.eyebrow": "Architecture",
      "arch.title": "One portal, <em>every</em> system connected.",
      "arch.lead": "As Technical Lead, I designed a Single Sign-On portal as the single front door. Every module shares one account and one set of permissions, while data flows in from the directory, HR and ERP.",
      "arch.open": "View diagram",
      "exp.eyebrow": "Experience",
      "exp.title": "Career <em>journey</em>.",
      "exp.now": "Current", "exp.education": "Education",
      "certs.eyebrow": "Certifications",
      "certs.title": "<em>Certified</em> competence.",
      "certs.issuer": "Indonesian Professional Certification Authority (BNSP)",
      "certs.languages": "Languages", "certs.langList": "Indonesian (native) · English (professional working)",
      "contact.eyebrow": "Contact",
      "contact.title": "Let's build something <em>meaningful</em>.",
      "contact.lead": "Open to conversations about AI, system integration and enterprise application development.",
      "contact.email": "Send an email", "contact.copy": "Copy", "contact.copied": "Copied!",
      "footer.built": "Built with HTML, CSS & jQuery", "footer.builtVue": "Built with Vue.js 3",
      "footer.alt": "Vue.js version", "footer.altBack": "Main version", "footer.top": "Back to top",
      "dlg.close": "Close", "dlg.prev": "Previous", "dlg.next": "Next",
      "dlg.fullscreen": "Fullscreen", "dlg.original": "Open original",
      "dlg.hint": "Use ← → to browse, Esc to close", "dlg.video": "Video", "dlg.image": "Screenshot",
      "dlg.label": "Project details"
    }
  }
};
