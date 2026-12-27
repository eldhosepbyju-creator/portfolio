// Interactive behaviors for Eldhose P Byju's portfolio website

(function () {
  "use strict";

  // Bilingual dictionary (English & Malayalam)
  const translations = {
    en: {
      nav_about: "About",
      nav_skills: "Skills",
      nav_education: "Education",
      nav_work: "Work",
      nav_contact: "Contact",
      hero_eyebrow: "VHSE Plus Two Student · Web Developer · EV Technician",
      hero_subtitle: "Building for the web. Servicing the road ahead.",
      hero_intro:
        "I am a Plus Two VHSE Web Developer student and NSQF EV Technician learner from Kerala. I build clean, functional websites using HTML, CSS, JavaScript, PHP, and MySQL — and work hands-on repairing electric scooters.",
      hero_cta_primary: "Get in touch",
      hero_cta_secondary: "Explore skills",
      fact_focus_label: "Focus",
      fact_focus_val: "Web Dev & EV Tech",
      fact_tracks_label: "Tracks",
      fact_languages_label: "Languages",
      fact_languages_val: "English · Malayalam",
      hero_caption: "Eldhose P Byju · Web Developer & EV Technician",
      about_caption: "Web development fundamentals paired with hands-on EV diagnostics.",
      about_kicker: "About",
      about_lead: "Comfortable both behind a code editor and beside a scooter workbench.",
      about_p1:
        "I completed my SSLC and am currently pursuing Plus Two in VHSE with a specialization in Web Development. Alongside my academic track, I study as an EV Technician under the National Skills Qualifications Framework (NSQF).",
      about_p2:
        "This mix of software and practical electrical work shapes how I approach problems: step by step, testing thoroughly, and focusing on solutions that actually work in daily life. I communicate clearly in both English and Malayalam and am eager to learn through real-world projects, internships, and workshop collaborations.",
      meta_availability_label: "Status",
      meta_availability_val: "Open to internships, freelance starter projects & EV workshop learning",
      meta_base_label: "Languages",
      meta_base_val: "English & Malayalam (Bilingual)",
      skills_kicker: "Skills & Craft",
      skills_title: "Two practical disciplines.",
      skills_desc:
        "From structuring responsive pages and database-backed forms to diagnosing and repairing electric scooters.",
      skill_web_title: "Web Development",
      skill_web_sub: "VHSE Course Curriculum",
      skill_html: "Semantic structure & accessible page layouts",
      skill_css: "Responsive styling, flexbox, grid & clean typography",
      skill_js: "Interactive UI logic, validation & DOM scripting",
      skill_php: "Server-side form handling & dynamic web pages",
      skill_mysql: "Relational databases, tables & CRUD queries",
      skill_ev_title: "EV Technology & Repair",
      skill_ev_sub: "NSQF Skill Course",
      skill_scooter_name: "EV Scooter Repair",
      skill_scooter_desc: "Hands-on troubleshooting, teardown & servicing",
      skill_diag_name: "Electrical Diagnostics",
      skill_diag_desc: "Continuity checks, multimeter testing & wiring faults",
      skill_battery_name: "Battery & Drive Systems",
      skill_battery_desc: "Core inspection of packs, connectors & power flow",
      skill_maint_name: "Preventive Maintenance",
      skill_maint_desc: "Routine safety checks, inspection & component care",
      skill_safe_name: "Workshop Safety",
      skill_safe_desc: "Safe handling procedures for electric mobility systems",
      edu_kicker: "Education & Training",
      edu_title: "Academic foundation & skill track.",
      edu_desc:
        "Combining formal higher secondary studies in software with certified vocational training in electric mobility.",
      status_studying: "Currently Studying",
      status_skill: "Skill Course",
      status_completed: "Completed",
      edu_1_title: "Plus Two — Web Developer",
      edu_1_org: "Vocational Higher Secondary Education (VHSE)",
      edu_1_desc:
        "Core coursework covering web design and development using HTML, CSS, JavaScript, PHP, and MySQL database management.",
      edu_2_title: "EV Technician",
      edu_2_org: "National Skills Qualifications Framework (NSQF)",
      edu_2_desc:
        "Practical vocational training focused on electric scooter systems, fault finding, component inspection, and repair.",
      edu_3_title: "SSLC",
      edu_3_org: "Secondary School Leaving Certificate",
      edu_3_desc:
        "Completed secondary school foundation before specializing in vocational web development and EV technology.",
      work_kicker: "Work & Practice",
      work_title: "What I build & repair.",
      work_desc:
        "A snapshot of my coursework focus areas, practical workshop experience, and upcoming build concepts. Select any card for details.",
      filter_all: "All",
      filter_web: "Web Dev",
      filter_ev: "EV Tech",
      work_1_status: "Ongoing · VHSE",
      work_1_title: "Responsive Web & PHP Lab Work",
      work_1_summary:
        "Multi-page layouts, interactive forms, and database-driven CRUD exercises using HTML, CSS, JavaScript, PHP, and MySQL.",
      work_2_status: "Hands-on · NSQF",
      work_2_title: "Electric Scooter Servicing & Diagnostics",
      work_2_summary:
        "Practical fault finding, electrical inspection, connector checks, and scooter repair practiced under NSQF EV Technician training.",
      work_3_status: "Concept Build",
      work_3_title: "EV Service Log Web App",
      work_3_summary:
        "An idea bringing both skills together: a PHP & MySQL workshop tracker for recording scooter repairs, parts, and customer updates.",
      view_details: "View details →",
      contact_kicker: "Contact",
      contact_title: "Let's connect.",
      contact_desc:
        "Available for conversations about web development projects, student internships, or electric scooter repair work. Feel free to call, email, or write in English or Malayalam.",
      label_phone: "Phone",
      label_email: "Email",
      form_name: "Your name",
      form_email: "Your email",
      form_topic: "Topic",
      form_message: "Message",
      form_submit: "Compose Email",
      form_note: "Opens your email app with a pre-filled draft to eldhosepbyju@gmail.com.",
      footer_sub: "© 2026 · Web Developer Student & EV Technician Learner",
      back_to_top: "Back to top ↑"
    },
    ml: {
      nav_about: "കുറിച്ച്",
      nav_skills: "കഴിവുകൾ",
      nav_education: "വിദ്യാഭ്യാസം",
      nav_work: "പ്രവർത്തനങ്ങൾ",
      nav_contact: "ബന്ധപ്പെടുക",
      hero_eyebrow: "വി.എച്ച്.എസ്.ഇ പ്ലസ് ടു വിദ്യാർത്ഥി · വെബ് ഡെവലപ്പർ · ഇ.വി ടെക്നീഷ്യൻ",
      hero_subtitle: "വെബിനായി നിർമ്മിക്കുന്നു. ഇലക്ട്രിക് വാഹനങ്ങൾക്ക് ജീവൻ നൽകുന്നു.",
      hero_intro:
        "ഞാൻ കേരളത്തിൽ നിന്നുള്ള പ്ലസ് ടു വി.എച്ച്.എസ്.ഇ വെബ് ഡെവലപ്പർ വിദ്യാർത്ഥിയും എൻ.എസ്.ക്യു.എഫ് ഇ.വി ടെക്നീഷ്യൻ പഠിതാവുമാണ്. HTML, CSS, JavaScript, PHP, MySQL എന്നിവ ഉപയോഗിച്ച് വെബ്‌സൈറ്റുകൾ നിർമ്മിക്കുകയും ഇലക്ട്രിക് സ്കൂട്ടറുകൾ നന്നാക്കുകയും ചെയ്യുന്നു.",
      hero_cta_primary: "ബന്ധപ്പെടുക",
      hero_cta_secondary: "കഴിവുകൾ കാണുക",
      fact_focus_label: "മേഖല",
      fact_focus_val: "വെബ് ഡെവ് & ഇ.വി ടെക്",
      fact_tracks_label: "കോഴ്സുകൾ",
      fact_languages_label: "ഭാഷകൾ",
      fact_languages_val: "ഇംഗ്ലീഷ് · മലയാളം",
      hero_caption: "എൽദോസ് പി ബൈജു · വെബ് ഡെവലപ്പർ & ഇ.വി ടെക്നീഷ്യൻ",
      about_caption: "വെബ് ഡെവലപ്‌മെന്റ് പഠനവും ഇലക്ട്രിക് സ്കൂട്ടർ റിപ്പയർ പരിചയവും.",
      about_kicker: "കുറിച്ച്",
      about_lead: "കോഡ് എഡിറ്ററിലും സ്കൂട്ടർ വർക്ക്‌ബെഞ്ചിലും ഒരുപോലെ ശ്രദ്ധയോടെ.",
      about_p1:
        "എസ്.എസ്.എൽ.സി പൂർത്തിയാക്കി ഇപ്പോൾ വി.എച്ച്.എസ്.ഇ പ്ലസ് ടു വെബ് ഡെവലപ്പർ കോഴ്സിൽ പഠിച്ചുകൊണ്ടിരിക്കുന്നു. ഇതോടൊപ്പം നാഷണൽ സ്കിൽസ് ക്വാളിഫിക്കേഷൻസ് ഫ്രെയിംവർക്കിന് (NSQF) കീഴിൽ ഇ.വി ടെക്നീഷ്യൻ സ്കിൽ കോഴ്സും പഠിക്കുന്നു.",
      about_p2:
        "സോഫ്റ്റ്‌വെയർ പഠനവും പ്രായോഗിക ഇലക്ട്രിക്കൽ ജോലികളും പ്രശ്നങ്ങളെ കൃത്യമായി പരിശോധിക്കാനും പരിഹരിക്കാനും എന്നെ സഹായിക്കുന്നു. ഇംഗ്ലീഷിലും മലയാളത്തിലും ആശയവിനിമയം നടത്താനും പുതിയ പ്രോജക്ടുകളിൽ പങ്കാളിയാകാനും തയ്യാറാണ്.",
      meta_availability_label: "ലഭ്യത",
      meta_availability_val: "ഇന്റേൺഷിപ്പുകൾക്കും വെബ് പ്രോജക്ടുകൾക്കും ഇ.വി വർക്ക്‌ഷോപ്പ് പഠനത്തിനും ലഭ്യമാണ്",
      meta_base_label: "ഭാഷകൾ",
      meta_base_val: "ഇംഗ്ലീഷ് & മലയാളം",
      skills_kicker: "കഴിവുകൾ",
      skills_title: "രണ്ട് പ്രായോഗിക മേഖലകൾ.",
      skills_desc:
        "വെബ് പേജുകളും ഡാറ്റാബേസ് ആപ്പുകളും നിർമ്മിക്കുന്നതിൽ നിന്ന് ഇലക്ട്രിക് സ്കൂട്ടർ പരിശോധനയും റിപ്പയറിംഗും വരെ.",
      skill_web_title: "വെബ് ഡെവലപ്‌മെന്റ്",
      skill_web_sub: "വി.എച്ച്.എസ്.ഇ പാഠ്യപദ്ധതി",
      skill_html: "സെമാന്റിക് വെബ് ഘടനയും ലേഔട്ടുകളും",
      skill_css: "റെസ്പോൺസീവ് സ്റ്റൈലിംഗും ടൈപ്പോഗ്രാഫിയും",
      skill_js: "ഇന്ററാക്ടീവ് ലോജിക്കും ഫോം വാലിഡേഷനും",
      skill_php: "സെർവർ-സൈഡ് ഫോം പ്രോസസ്സിംഗും ഡൈനാമിക് പേജുകളും",
      skill_mysql: "ഡാറ്റാബേസ് ടേബിളുകളും CRUD ക്വറികളും",
      skill_ev_title: "ഇ.വി ടെക്നോളജി & റിപ്പയർ",
      skill_ev_sub: "എൻ.എസ്.ക്യു.എഫ് സ്കിൽ കോഴ്സ്",
      skill_scooter_name: "ഇ.വി സ്കൂട്ടർ റിപ്പയർ",
      skill_scooter_desc: "പ്രായോഗിക തകരാർ കണ്ടെത്തലും സർവീസിംഗും",
      skill_diag_name: "ഇലക്ട്രിക്കൽ ഡയഗ്നോസ്റ്റിക്സ്",
      skill_diag_desc: "മൾട്ടിമീറ്റർ പരിശോധനയും വയറിംഗ് ചെക്കുകളും",
      skill_battery_name: "ബാറ്ററി & ഡ്രൈവ് സിസ്റ്റംസ്",
      skill_battery_desc: "ബാറ്ററി പാക്കുകളും കണക്ടറുകളും പരിശോധിക്കൽ",
      skill_maint_name: "പതിവ് പരിപാലനം",
      skill_maint_desc: "സുരക്ഷാ പരിശോധനകളും ഘടകങ്ങളുടെ സംരക്ഷണവും",
      skill_safe_name: "വർക്ക്‌ഷോപ്പ് സുരക്ഷ",
      skill_safe_desc: "ഇലക്ട്രിക് വാഹനങ്ങളുമായി സുരക്ഷിതമായി പ്രവർത്തിക്കൽ",
      edu_kicker: "വിദ്യാഭ്യാസം",
      edu_title: "അക്കാദമിക് അടിത്തറയും സ്കിൽ കോഴ്സും.",
      edu_desc:
        "വെബ് ഡെവലപ്‌മെന്റ് പഠനത്തോടൊപ്പം ഇലക്ട്രിക് വാഹന സാങ്കേതിക പരിശീലനവും.",
      status_studying: "പഠിച്ചുകൊണ്ടിരിക്കുന്നു",
      status_skill: "സ്കിൽ കോഴ്സ്",
      status_completed: "പൂർത്തിയാക്കി",
      edu_1_title: "പ്ലസ് ടു — വെബ് ഡെവലപ്പർ",
      edu_1_org: "വൊക്കേഷണൽ ഹയർ സെക്കൻഡറി വിദ്യാഭ്യാസം (VHSE)",
      edu_1_desc:
        "HTML, CSS, JavaScript, PHP, MySQL എന്നിവ ഉപയോഗിച്ചുള്ള വെബ് ഡിസൈൻ, ഡെവലപ്‌മെന്റ് പഠനം.",
      edu_2_title: "ഇ.വി ടെക്നീഷ്യൻ",
      edu_2_org: "നാഷണൽ സ്കിൽസ് ക്വാളിഫിക്കേഷൻസ് ഫ്രെയിംവർക്ക് (NSQF)",
      edu_2_desc:
        "ഇലക്ട്രിക് സ്കൂട്ടർ സിസ്റ്റങ്ങൾ, തകരാർ കണ്ടെത്തൽ, റിപ്പയറിംഗ് എന്നിവയിലുള്ള പ്രായോഗിക പരിശീലനം.",
      edu_3_title: "എസ്.എസ്.എൽ.സി (SSLC)",
      edu_3_org: "സെക്കൻഡറി സ്കൂൾ ലീവിംഗ് സർട്ടിഫിക്കറ്റ്",
      edu_3_desc:
        "ഹയർ സെക്കൻഡറി വെബ് ഡെവലപ്‌മെന്റ് പഠനത്തിന് മുമ്പ് പത്താം ക്ലാസ് പൂർത്തിയാക്കി.",
      work_kicker: "പ്രവർത്തനങ്ങൾ",
      work_title: "ഞാൻ നിർമ്മിക്കുന്നതും നന്നാക്കുന്നതും.",
      work_desc:
        "എന്റെ കോഴ്സ് വർക്ക്, വർക്ക്‌ഷോപ്പ് അനുഭവം, ആശയങ്ങൾ എന്നിവ ഇവിടെ കാണാം. കൂടുതൽ വിവരങ്ങൾക്ക് ക്ലിക്ക് ചെയ്യുക.",
      filter_all: "എല്ലാം",
      filter_web: "വെബ് ഡെവ്",
      filter_ev: "ഇ.വി ടെക്",
      work_1_status: "പുരോഗമിക്കുന്നു · VHSE",
      work_1_title: "റെസ്പോൺസീവ് വെബ് & PHP ലാബ് വർക്ക്",
      work_1_summary:
        "HTML, CSS, JavaScript, PHP, MySQL എന്നിവ ഉപയോഗിച്ചുള്ള വെബ് പേജുകളും ഫോമുകളും.",
      work_2_status: "പ്രായോഗികം · NSQF",
      work_2_title: "ഇലക്ട്രിക് സ്കൂട്ടർ സർവീസിംഗും ഡയഗ്നോസ്റ്റിക്സും",
      work_2_summary:
        "NSQF പരിശീലനത്തിന്റെ ഭാഗമായുള്ള സ്കൂട്ടർ പരിശോധനയും റിപ്പയർ പ്രവർത്തനങ്ങളും.",
      work_3_status: "പുതിയ ആശയം",
      work_3_title: "ഇ.വി സർവീസ് ലോഗ് വെബ് ആപ്പ്",
      work_3_summary:
        "സ്കൂട്ടർ റിപ്പയർ വിവരങ്ങളും കസ്റ്റമർ റെക്കോർഡുകളും സൂക്ഷിക്കാൻ PHP & MySQL ഉപയോഗിച്ചുള്ള ആശയം.",
      view_details: "കൂടുതൽ കാണുക →",
      contact_kicker: "ബന്ധപ്പെടുക",
      contact_title: "നമുക്ക് സംസാരിക്കാം.",
      contact_desc:
        "വെബ് പ്രോജക്ടുകളെക്കുറിച്ചോ ഇന്റേൺഷിപ്പുകളെക്കുറിച്ചോ ഇലക്ട്രിക് സ്കൂട്ടർ റിപ്പയറിംഗിനെക്കുറിച്ചോ ബന്ധപ്പെടാം. ഇംഗ്ലീഷിലോ മലയാളത്തിലോ എഴുതാം.",
      label_phone: "ഫോൺ",
      label_email: "ഇമെയിൽ",
      form_name: "നിങ്ങളുടെ പേര്",
      form_email: "നിങ്ങളുടെ ഇമെയിൽ",
      form_topic: "വിഷയം",
      form_message: "സന്ദേശം",
      form_submit: "ഇമെയിൽ തയ്യാറാക്കുക",
      form_note: "eldhosepbyju@gmail.com എന്നതിലേക്ക് ഇമെയിൽ ആപ്പ് തുറക്കും.",
      footer_sub: "© 2026 · വെബ് ഡെവലപ്പർ വിദ്യാർത്ഥി & ഇ.വി ടെക്നീഷ്യൻ പഠിതാവ്",
      back_to_top: "മുകളിലേക്ക് ↑"
    }
  };

  // Detail modal data
  const projectDetails = {
    "web-coursework": {
      meta: "01 · WEB DEVELOPMENT · VHSE",
      title: "Responsive Web & PHP Lab Work",
      img: "assets/web-showcase.jpg",
      imgAlt: "Laptop on a warm linen desk showing a clean light-mode web layout",
      desc: "Ongoing coursework as part of my Plus Two VHSE Web Developer program, building strong fundamentals across both frontend interfaces and backend database connections.",
      points: [
        "Structured semantic pages using HTML5 and responsive layouts with CSS3.",
        "Added client-side interactivity and form validation with vanilla JavaScript.",
        "Built dynamic server-side forms connected to MySQL databases using PHP.",
        "Focused on clean, readable code and responsive layouts that work smoothly on both mobile and desktop screens."
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"]
    },
    "ev-repair": {
      meta: "02 · EV TECHNOLOGY · NSQF",
      title: "Electric Scooter Servicing & Diagnostics",
      img: "assets/ev-diagnostics.jpg",
      imgAlt: "Electric scooter lithium battery pack, multimeter, and precision tools on a clean workbench",
      desc: "Hands-on technical experience gained while studying the EV Technician skill course under NSQF, focused on diagnosing and repairing electric scooters safely and methodically.",
      points: [
        "Systematic troubleshooting of electric scooter power, wiring, and connector issues.",
        "Use of digital multimeter checks for continuity and basic electrical diagnostics.",
        "Practical disassembly, preventive maintenance, and component inspection.",
        "Strong awareness of workshop safety practices for electric mobility systems."
      ],
      tags: ["EV Scooters", "Diagnostics", "NSQF", "Maintenance"]
    },
    "service-tracker": {
      meta: "03 · HYBRID CONCEPT · WEB + EV",
      title: "EV Service Log Web App",
      img: "assets/ev-web-tracker.jpg",
      imgAlt: "Tablet displaying a minimalist service schedule table beside an electric scooter key fob and notebook",
      desc: "A practical project concept that unites both of my strengths — web development and EV servicing — into a simple tool small repair shops can actually use.",
      points: [
        "Customer and scooter check-in forms built with HTML, CSS, and JavaScript.",
        "Repair status tracking and service history stored in a MySQL database via PHP.",
        "Clean mobile-friendly view so technicians can update job status from the workshop.",
        "Planned as a showcase capstone project combining VHSE and NSQF learning."
      ],
      tags: ["Concept", "PHP", "MySQL", "EV Workshop"]
    }
  };

  // Current year in footer
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Sticky header border on scroll
  const header = document.getElementById("site-header");
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // Mobile navigation drawer
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuToggle && mobileNav) {
    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
      mobileNav.hidden = true;
    };

    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      menuToggle.setAttribute("aria-label", expanded ? "Open navigation menu" : "Close navigation menu");
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  // Language switcher (EN / മലയാളം)
  const langButtons = document.querySelectorAll(".lang-btn");
  const setLanguage = (lang) => {
    const dict = translations[lang];
    if (!dict) return;

    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    langButtons.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  };

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setLanguage(btn.getAttribute("data-lang"));
    });
  });

  // Work category filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const workCards = document.querySelectorAll(".work-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      workCards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(" ");
        const show = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Project Detail Modal
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close-btn");
  const modalImg = document.getElementById("modal-img");
  const modalMeta = document.getElementById("modal-meta");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalPoints = document.getElementById("modal-points");
  const modalTags = document.getElementById("modal-tags");
  let lastFocused = null;

  const openModal = (key) => {
    const data = projectDetails[key];
    if (!data || !modal) return;

    lastFocused = document.activeElement;
    modalImg.src = data.img;
    modalImg.alt = data.imgAlt;
    modalMeta.textContent = data.meta;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;

    modalPoints.innerHTML = "";
    data.points.forEach((pt) => {
      const li = document.createElement("li");
      li.textContent = pt;
      modalPoints.appendChild(li);
    });

    modalTags.innerHTML = "";
    data.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "modal-tag";
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  };

  document.querySelectorAll("[data-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.getAttribute("data-project"));
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Toast helper
  const toast = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  };

  // Copy contact info buttons
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        // Fallback copy method
        const temp = document.createElement("input");
        temp.value = value;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        showToast(`Copied: ${value}`);
      }
    });
  });

  // Contact form -> pre-filled mailto draft (works on any static host!)
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("sender-name").value.trim();
      const email = document.getElementById("sender-email").value.trim();
      const topic = document.getElementById("sender-topic").value;
      const message = document.getElementById("sender-message").value.trim();

      if (!name || !email || !message) {
        showToast("Please fill in your name, email, and message.");
        return;
      }

      const subject = encodeURIComponent(`[Portfolio] ${topic} — from ${name}`);
      const body = encodeURIComponent(
        `Hi Eldhose,\n\n${message}\n\n---\nFrom: ${name}\nReply-to: ${email}\nTopic: ${topic}`
      );
      window.location.href = `mailto:eldhosepbyju@gmail.com?subject=${subject}&body=${body}`;
      showToast("Opening your email app...");
    });
  }

  // Active nav highlight & scroll reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));

    const navLinks = document.querySelectorAll(".desktop-nav a");
    const sections = document.querySelectorAll("main section[id]");
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((a) => {
              a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => sectionObserver.observe(sec));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
