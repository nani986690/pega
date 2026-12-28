/* ==========================================================================
   Pega Edge Solutions — Site Config & Course Data (Single Source of Truth)
   Update social profile URLs below with your exact channel/profile links.
   ========================================================================== */

window.PEGA_EDGE_CONFIG = {
  brandName: 'Pega Edge Solutions',
  email: 'pegaedgesolutions@gmail.com',
  whatsappNumber: '916364209061',
  whatsappDisplay: '+91 63642 09061',
  formatNote: 'Online sessions · Batch details on enquiry',
  social: {
    linkedin: 'https://www.linkedin.com/',
    instagram: 'https://www.instagram.com/',
    youtube: 'https://www.youtube.com/'
  }
};

window.PEGA_COURSES = [
  {
    id: 'pega-advanced-fast-track',
    code: '01',
    track: 'pega',
    trackLabel: 'Pega Core',
    badge: 'Flagship Program',
    isLive: true,
    coverTheme: 'violet',
    coverTag: 'CORE TO ADVANCED',
    coverIcon: 'layers',
    title: 'Pega Advanced Fast-Track Training',
    selectValue: 'Pega Advanced Fast-Track Training',
    shortDesc: 'Structured Pega application development from core foundations to advanced implementation patterns.',
    overview: [
      'A structured journey through Pega application development, built to take learners from foundational platform concepts to advanced implementation patterns used in real enterprise projects.',
      'Sessions focus on practical clarity — showing how case design, data modeling, rules, flows, and integrations connect together inside an end-to-end application.'
    ],
    modules: [
      {
        num: '01',
        title: 'Application and case design',
        detail: 'Understand how Pega applications are structured, define case types, map business stages, and design clear end-to-end lifecycles.'
      },
      {
        num: '02',
        title: 'Data model, data pages and integrations',
        detail: 'Work with properties, data classes, data pages, and integration patterns to connect case data reliably across systems.'
      },
      {
        num: '03',
        title: 'Flows, rules and reusable components',
        detail: 'Build maintainable workflows, configure core rule types, and structure reusable components for scalable development.'
      },
      {
        num: '04',
        title: 'Scenario-based practice and interview prep',
        detail: 'Apply concepts to realistic development scenarios and practise explaining your technical decisions clearly in interviews.'
      }
    ],
    highlights: [
      'Structured sessions from fundamentals to advanced topics',
      'Scenario-based learning aligned to workplace requirements',
      'Guided demos and practice-oriented exercises',
      'Interview preparation and technical concept review'
    ],
    audience: [
      { title: 'Beginners & Freshers', desc: 'Build a strong foundation in low-code Pega development.' },
      { title: 'Working Professionals', desc: 'Strengthen advanced patterns and reusable design skills.' },
      { title: 'Interview Candidates', desc: 'Practise explaining real-world implementation decisions.' }
    ]
  },
  {
    id: 'pega-constellation',
    code: '02',
    track: 'pega',
    trackLabel: 'Pega Core',
    badge: 'Modern UI',
    isLive: true,
    coverTheme: 'indigo',
    coverTag: 'CONSTELLATION UI',
    coverIcon: 'grid',
    title: 'Pega Constellation',
    selectValue: 'Pega Constellation Training',
    shortDesc: 'Explore modern Pega user experiences and build applications with Constellation-aligned patterns.',
    overview: [
      'Explore the modern Pega user experience architecture and learn how teams design and build applications using Constellation-aligned patterns.',
      'From Blueprint and App Studio orientation to hands-on views and data records, this track gives you practical confidence with modern Pega UI development.'
    ],
    modules: [
      {
        num: '01',
        title: 'Constellation architecture overview',
        detail: 'Understand how Constellation separates UI rendering from business logic and how it differs from traditional Pega UI approaches.'
      },
      {
        num: '02',
        title: 'Blueprint and App Studio orientation',
        detail: 'Navigate Blueprint and App Studio workflows to accelerate application planning, case creation, and collaborative design.'
      },
      {
        num: '03',
        title: 'Case types, views and data records',
        detail: 'Configure clean center-out views, structured case types, and reusable data records for consistent user experiences.'
      },
      {
        num: '04',
        title: 'Hands-on application development',
        detail: 'Bring everything together through guided exercises focused on building a modern Constellation-aligned application.'
      }
    ],
    highlights: [
      'Clear walkthrough of Constellation architecture principles',
      'Hands-on orientation across Blueprint and App Studio',
      'Practical configuration of views, case types, and data records',
      'Guidance for transitioning from traditional UI concepts'
    ],
    audience: [
      { title: 'Working Professionals', desc: 'Upgrade your skills with modern Constellation UI patterns.' },
      { title: 'Pega Learners', desc: 'Add current App Studio and Blueprint familiarity to your profile.' },
      { title: 'Interview Candidates', desc: 'Articulate modern Pega UI architecture clearly.' }
    ]
  },
  {
    id: 'csa-cssa-preparation',
    code: '03',
    track: 'pega',
    trackLabel: 'Pega Core',
    badge: 'Certification Prep',
    isLive: false,
    coverTheme: 'slate',
    coverTag: 'EXAM READINESS',
    coverIcon: 'award',
    title: 'CSA / CSSA Preparation',
    selectValue: 'Pega CSA / CSSA Preparation',
    shortDesc: 'Strengthen core platform concepts and prepare for certification-focused assessments.',
    overview: [
      'A focused preparation path designed to reinforce your understanding of key Pega platform concepts and build readiness for CSA and CSSA certification-style assessments.',
      'Rather than memorizing answers, sessions emphasize why each rule type and platform pattern works the way it does through scenario-based discussion and structured revision.'
    ],
    modules: [
      {
        num: '01',
        title: 'Core platform concepts and rule types',
        detail: 'Review essential Pega fundamentals, class structure, rule resolution concepts, and commonly tested rule types.'
      },
      {
        num: '02',
        title: 'Practice questions and explanations',
        detail: 'Walk through assessment-style questions with clear explanations of correct choices and common misconceptions.'
      },
      {
        num: '03',
        title: 'Scenario-based problem solving',
        detail: 'Evaluate real implementation prompts and identify the most appropriate platform feature or design approach.'
      },
      {
        num: '04',
        title: 'Revision and learning guidance',
        detail: 'Consolidate key topics with structured revision guidance and targeted clarity on weak areas.'
      }
    ],
    highlights: [
      'Concept-first review across CSA and CSSA core topics',
      'Detailed explanations for practice questions',
      'Scenario-based reasoning to build assessment confidence',
      'Focused revision guidance tailored to the batch'
    ],
    audience: [
      { title: 'Beginners & Freshers', desc: 'Build structured clarity around core CSA concepts.' },
      { title: 'Working Professionals', desc: 'Consolidate platform knowledge ahead of CSSA assessments.' },
      { title: 'Interview Candidates', desc: 'Sharpen your grasp of fundamental Pega rule types.' }
    ]
  },
  {
    id: 'pega-project-scenario-practice',
    code: '04',
    track: 'pega',
    trackLabel: 'Pega Core',
    badge: 'Real-World Practice',
    isLive: true,
    coverTheme: 'plum',
    coverTag: 'SCENARIO LABS',
    coverIcon: 'terminal',
    title: 'Pega Project & Scenario Practice',
    selectValue: 'Pega Project & Scenario Practice',
    shortDesc: 'Connect theory with real development workflows through implementation scenarios and project-style tasks.',
    overview: [
      'Bridge the gap between learning concepts and applying them in day-to-day development work by practising common Pega implementation scenarios and project-style tasks.',
      'Ideal for learners who already know the basics and want practical exposure to debugging, integrations, business rules, and project documentation workflows.'
    ],
    modules: [
      {
        num: '01',
        title: 'Case lifecycle and business rules',
        detail: 'Translate business requirements into working case lifecycles, validations, decisions, and process rules.'
      },
      {
        num: '02',
        title: 'Debugging and troubleshooting concepts',
        detail: 'Learn systematic approaches to tracing rule execution, inspecting data states, and isolating configuration issues.'
      },
      {
        num: '03',
        title: 'Integration and data scenarios',
        detail: 'Practise realistic data handling and integration scenarios typical of enterprise application workflows.'
      },
      {
        num: '04',
        title: 'Project documentation basics',
        detail: 'Understand how requirements, designs, and implementation notes are documented clearly for team collaboration.'
      }
    ],
    highlights: [
      'Hands-on focus on realistic implementation prompts',
      'Practical troubleshooting and debugging mindset',
      'Integration and data scenario walkthroughs',
      'Clear communication and documentation habits'
    ],
    audience: [
      { title: 'Working Professionals', desc: 'Sharpen troubleshooting and end-to-end delivery skills.' },
      { title: 'Career Transitioners', desc: 'See how concepts translate into practical team workflows.' },
      { title: 'Interview Candidates', desc: 'Discuss project-style tasks with confidence.' }
    ]
  },
  {
    id: 'rpa-low-code-automation',
    code: '05',
    track: 'automation',
    trackLabel: 'Automation & Data',
    badge: 'Automation',
    isLive: false,
    coverTheme: 'teal',
    coverTag: 'PROCESS AUTOMATION',
    coverIcon: 'cpu',
    title: 'RPA & Low-Code Automation',
    selectValue: 'RPA & Low-Code Automation',
    shortDesc: 'Explore leading automation platforms and learn to streamline repetitive business processes.',
    overview: [
      'Build practical familiarity across modern RPA and low-code automation platforms, learning how teams identify repetitive processes and streamline them effectively.',
      'This track introduces UiPath workflows, Microsoft Power Automate, real process automation use cases, and an overview of emerging agentic automation concepts.'
    ],
    modules: [
      {
        num: '01',
        title: 'UiPath fundamentals and workflows',
        detail: 'Explore UiPath basics, workflow design concepts, and how structured automations handle repetitive tasks.'
      },
      {
        num: '02',
        title: 'Microsoft Power Automate',
        detail: 'Understand triggers, actions, and low-code cloud flows for automating everyday business operations.'
      },
      {
        num: '03',
        title: 'Process automation use cases',
        detail: 'Learn how to evaluate workflows and recognize practical opportunities for automation impact.'
      },
      {
        num: '04',
        title: 'Introduction to agentic automation',
        detail: 'Get a clear introductory view of where modern agentic automation fits alongside traditional RPA.'
      }
    ],
    highlights: [
      'Exposure to both UiPath and Microsoft Power Automate',
      'Use-case thinking to evaluate automation suitability',
      'Clear introduction to agentic automation concepts',
      'Practical orientation suited for modern low-code roles'
    ],
    audience: [
      { title: 'Beginners & Freshers', desc: 'Start learning RPA and low-code workflow basics.' },
      { title: 'Career Transitioners', desc: 'Build structured familiarity for automation roles.' },
      { title: 'Working Professionals', desc: 'Broaden your low-code toolkit beyond a single platform.' }
    ]
  },
  {
    id: 'power-bi-sql-more',
    code: '06',
    track: 'automation',
    trackLabel: 'Automation & Data',
    badge: 'Data & Analytics',
    isLive: false,
    coverTheme: 'blue',
    coverTag: 'ANALYTICS & SQL',
    coverIcon: 'chart',
    title: 'Power BI, SQL & More',
    selectValue: 'Power BI, SQL & Automation Courses',
    shortDesc: 'Complementary analytics and automation foundations for modern data-driven roles.',
    overview: [
      'Build practical complementary skills alongside Pega and automation through introductory learning paths in reporting, querying, and low-code tools.',
      'Designed to help learners understand how data is queried, visualized, and connected across modern workplace applications.'
    ],
    modules: [
      {
        num: '01',
        title: 'Power BI reports and dashboards',
        detail: 'Learn the essentials of shaping data, creating clear visuals, and building readable dashboards in Power BI.'
      },
      {
        num: '02',
        title: 'SQL basics and querying',
        detail: 'Practise foundational SQL concepts for selecting, filtering, grouping, and understanding relational data.'
      },
      {
        num: '03',
        title: 'Power Apps overview',
        detail: 'Get oriented to low-code app building concepts and where Power Apps complements workflow tools.'
      },
      {
        num: '04',
        title: 'Automation Anywhere overview',
        detail: 'Explore core concepts and capabilities of Automation Anywhere within the broader RPA ecosystem.'
      }
    ],
    highlights: [
      'Clear introductory foundation in Power BI and SQL',
      'Overview of Power Apps and Automation Anywhere',
      'Complementary skill set for data and automation careers',
      'Online sessions tailored to the selected batch'
    ],
    audience: [
      { title: 'Beginners & Freshers', desc: 'Gain essential reporting and SQL fundamentals.' },
      { title: 'Career Transitioners', desc: 'Explore data and low-code pathways step by step.' },
      { title: 'Working Professionals', desc: 'Add complementary analytics awareness to your role.' }
    ]
  }
];
