export const projects = [
  {
    id: 'accessibility-gap-analyzer',
    name: 'Accessibility Gap Analyzer',
    shortName: 'AGA',
    microDescription: 'AI-powered accessibility scanning & reporting',
    category: 'AI + Accessibility Platform',
    bg: '#0a0a0a',
    textColor: 'white',
    accent: '#e0e0e0',
    overview:
      'A tool that automatically scans digital content and interfaces to identify accessibility gaps, helping developers and designers create more inclusive products.',
    problem:
      'Many digital products are built without considering accessibility for users with disabilities. Identifying these gaps manually is slow, inconsistent, and often overlooked in fast-paced development cycles.',
    features: [
      'Automated accessibility scanning against WCAG 2.2 standards',
      'AI-driven recommendations for remediation',
      'Visual report generation with severity scoring',
      'Integration with design and dev workflows',
    ],
    technologies: ['Python', 'OpenAI API', 'React', 'Playwright', 'WCAG Checker'],
    status: 'In Development',
    challenges:
      'Accurately interpreting context-dependent accessibility issues that go beyond simple rule checks required combining rule-based scanning with LLM reasoning.',
    impact:
      'Aims to reduce the time developers spend on accessibility audits while improving compliance and inclusivity across digital platforms.',
    github: null,
    demo: null,
  },
  {
    id: 'echosoul',
    name: 'EchoSoul',
    shortName: 'ES',
    microDescription: 'Emotional support & guided wellness via AI',
    category: 'AI-Powered Emotional Wellness Platform',
    bg: '#0d0a14',
    textColor: 'white',
    accent: '#c4a8e8',
    overview:
      'An AI assistant built to provide emotional support, guided journaling, and mental wellness tools — creating a safe, non-judgmental space for self-reflection.',
    problem:
      'Access to mental health support is limited by cost, stigma, and availability. Many individuals need an always-available, empathetic presence to process emotions and build healthier habits.',
    features: [
      'Conversational emotional support via LLM',
      'Guided journaling prompts and mood tracking',
      'Personalised wellness insights over time',
      'Privacy-first, no data shared externally',
    ],
    technologies: ['React', 'OpenAI API', 'Node.js', 'Supabase'],
    status: 'Prototype',
    challenges:
      'Balancing empathetic tone with safety guardrails — ensuring the AI never replaces professional help while still being genuinely supportive.',
    impact:
      'Provides a low-barrier first touchpoint for emotional wellness, with early users reporting improved self-awareness and reduced anxiety.',
    github: null,
    demo: null,
  },
  {
    id: 'nss-web-app',
    name: 'NSS Web App',
    shortName: 'NSS',
    microDescription: 'Volunteer & event management for NSS chapters',
    category: 'Community Management Web Application',
    bg: '#070a07',
    textColor: 'white',
    accent: '#a8c4a8',
    overview:
      'A dedicated web platform for managing NSS (National Service Scheme) chapter activities, volunteer tracking, event coordination, and report generation.',
    problem:
      'NSS chapters operated largely through WhatsApp groups and manual spreadsheets, leading to lost data, poor visibility, and inefficient coordination across officers and volunteers.',
    features: [
      'Volunteer registration and attendance tracking',
      'Event creation and management dashboard',
      'Automated report generation for submissions',
      'Officer and volunteer role-based access',
    ],
    technologies: ['React', 'Firebase', 'Tailwind CSS', 'Node.js'],
    status: 'In Development',
    challenges:
      'Designing a system simple enough for non-technical coordinators while powerful enough to handle the reporting demands of a formal government-recognised programme.',
    impact:
      'Streamlines operations for NSS chapters, reducing administrative overhead and improving volunteer engagement tracking.',
    github: null,
    demo: null,
  },
  {
    id: 'cs-connect',
    name: 'CS Connect',
    shortName: 'CS+',
    microDescription: 'Closed community for CS students to share & collaborate',
    category: 'Student Community Platform',
    bg: '#06060f',
    textColor: 'white',
    accent: '#9999dd',
    overview:
      'A closed community platform built exclusively for CS students at college — a space to share projects, knowledge, resources, and collaborate on ideas.',
    problem:
      'CS students lacked a centralised, structured space to connect beyond scattered group chats. Knowledge sharing was fragmented and collaboration opportunities were missed.',
    features: [
      'Project showcase and peer feedback boards',
      'Resource library curated by seniors',
      'Collaboration request and team-matching system',
      'Event announcements and hackathon boards',
    ],
    technologies: ['React', 'Firebase', 'Tailwind CSS'],
    status: 'Live',
    challenges:
      'Building a community with genuine engagement required careful onboarding design and consistent value delivery to overcome the inertia of existing group chats.',
    impact:
      'Active community of CS students collaborating, sharing resources, and forming teams for projects and hackathons.',
    github: null,
    demo: null,
  },
  {
    id: 'class-notify',
    name: 'Class-Notify',
    shortName: 'CN',
    microDescription: 'Automated class alerts so students never miss a session',
    category: 'Student Automation System',
    bg: '#0a0a0a',
    textColor: 'white',
    accent: '#cccccc',
    overview:
      'An automated notification system that alerts students about upcoming classes, schedule changes, and deadlines — ensuring they never miss a session.',
    problem:
      'Students frequently missed classes or were caught off guard by schedule changes communicated through informal channels with no reliable notification layer.',
    features: [
      'Automated WhatsApp / SMS alerts before each class',
      'Timetable parsing and smart scheduling engine',
      'Admin dashboard for schedule management',
      'Custom alert preferences per student',
    ],
    technologies: ['Python', 'Twilio API', 'Google Sheets API', 'Flask'],
    status: 'Live',
    challenges:
      'Reliably parsing varied timetable formats and ensuring zero missed notifications required robust error handling and multiple delivery fallbacks.',
    impact:
      'Significant reduction in class absences. Students reported feeling more organised and less stressed about schedule management.',
    github: null,
    demo: null,
  },
  {
    id: 'brain-bot',
    name: 'Brain-Bot',
    shortName: 'BB',
    microDescription: 'Conversational AI study companion for students',
    category: 'Educational AI Prototype',
    bg: '#080808',
    textColor: 'white',
    accent: '#d4d4d4',
    overview:
      'An AI-powered study companion that helps students understand complex topics through conversational explanations, quizzes, and concept breakdowns.',
    problem:
      'Students often struggle to get immediate help when stuck on a concept outside classroom hours. Tutors are expensive and not always available.',
    features: [
      'Conversational topic explanation in simple language',
      'Auto-generated quizzes from uploaded notes',
      'Concept mapping and summary generation',
      'Subject-aware context retention per session',
    ],
    technologies: ['Python', 'OpenAI API', 'Streamlit', 'LangChain'],
    status: 'Prototype',
    challenges:
      'Keeping explanations pedagogically sound and age-appropriate without over-simplifying required careful prompt engineering and iterative testing.',
    impact:
      'Students using Brain-Bot reported faster concept comprehension and improved confidence before exams.',
    github: null,
    demo: null,
  },
];

export const initiative = {
  id: 'wizbo',
  name: 'WizBo',
  category: 'AI Education Initiative',
  description:
    'An AI education initiative focused on spreading AI awareness, conducting workshops, helping students learn practical AI tools, and encouraging innovation through community learning.',
  highlights: [
    'Workshops on practical AI tools',
    'Community-driven learning programmes',
    'Hands-on project mentorship',
    'AI awareness campaigns across campuses',
  ],
};