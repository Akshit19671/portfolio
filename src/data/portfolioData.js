export const PROFILE = {
  name: 'Akshit',
  role: 'BCA Scholar & Full-Stack / AI-Assisted Developer',
  tagline:
    'Building responsive web apps, intelligent Python systems, and resilient network tools — powered by strong CS fundamentals and modern AI workflows.',
  summary:
    'Analytical BCA student (9.4 CGPA) with hands-on experience in C, C++, Java, Python, JavaScript, and SQL, and a strong track record of using AI tools (ChatGPT, Claude, Copilot, Gemini API) to accelerate documentation, requirement analysis, and testing. Selected to represent Chitkara University on an international exchange at Telkom University, Indonesia, delivering team projects in networking, HCI, and AI.',
  location: 'Himachal Pradesh, India',
  email: 'akshit6002.bca24@chitkarauniversity.edu.in',
  phone: '+91 8607465634',
  linkedin: 'https://www.linkedin.com/in/akshit-ror-007969330',
  github: 'https://github.com/Akshit19671',
  languages: ['English', 'Hindi'],
};

export const STATS = [
  { label: 'Chitkara CGPA', value: '9.4', accent: 'cyan' },
  { label: 'Projects Built', value: '5+', accent: 'indigo' },
  { label: 'Global Exchange', value: 'Indonesia', accent: 'violet' },
  { label: 'Core Languages', value: '6', accent: 'emerald' },
];

export const EDUCATION = [
  {
    institution: 'Chitkara University, Himachal Pradesh, India',
    degree: 'Bachelor of Computer Applications (BCA)',
    metric: 'CGPA: 9.4',
    highlight: 'Academic Excellence & AI-Accelerated Engineering',
    description:
      'Focused on Data Structures & Algorithms, OOP, Operating Systems, Computer Networks, and modern full-stack web development.',
  },
  {
    institution: 'Telkom University, Indonesia',
    degree: 'International Semester Exchange Program',
    metric: 'CGPA: 7.8',
    highlight: 'Global Cross-Cultural Collaboration',
    description:
      'Selected to represent Chitkara University in a competitive international exchange. Delivered team projects in Computer Networks, HCI, and AI alongside peers from diverse cultural backgrounds.',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'Code2',
    items: ['C', 'C++', 'Java', 'JavaScript', 'Python', 'SQL'],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    icon: 'Globe',
    items: ['HTML5', 'CSS3', 'React', 'Responsive Design', 'UI Prototyping'],
  },
  {
    id: 'ai',
    title: 'AI & Productivity',
    icon: 'Sparkles',
    items: [
      'Google Gemini API',
      'Prompt Engineering',
      'ChatGPT',
      'Claude',
      'GitHub Copilot',
      'AI Automation Tools',
    ],
  },
  {
    id: 'concepts',
    title: 'Core CS & Concepts',
    icon: 'Cpu',
    items: [
      'Data Structures & Algorithms',
      'OOP',
      'Computer Networks',
      'Operating Systems',
      'Agile / SDLC',
      'Requirement Analysis',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    icon: 'Wrench',
    items: ['Git', 'GitHub', 'VS Code', 'Wireshark', 'Linux', 'MS Office'],
  },
  {
    id: 'soft',
    title: 'Leadership & Soft Skills',
    icon: 'Users',
    items: [
      'Leadership',
      'Teamwork',
      'Communication',
      'Problem Solving',
      'Adaptability',
      'Time Management',
    ],
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'Web & Full-Stack',
  'AI & Data',
  'Systems & Networking',
  'UX Design',
];

export const PROJECTS = [
  {
    id: 'zenfit',
    title: 'ZenFit – Fitness Web Application',
    category: 'Web & Full-Stack',
    badge: 'Responsive Web App',
    gradient: 'from-cyan-500/20 via-teal-500/10 to-transparent',
    accentColor: '#22d3ee',
    shortDesc:
      'A mobile-first fitness web platform featuring an interactive BMI calculator, calorie estimator, and daily water intake tracker.',
    highlights: [
      'Engineered a fully responsive fitness website using HTML, CSS, and JavaScript.',
      'Built real-time interactive tools: BMI calculator, calorie estimator, and water intake tracker.',
      'Designed a mobile-first, user-friendly interface adaptable across all screen sizes.',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
  },
  {
    id: 'event-mate',
    title: 'Event Mate',
    category: 'Web & Full-Stack',
    badge: 'Full-Stack App',
    gradient: 'from-indigo-500/20 via-blue-500/10 to-transparent',
    accentColor: '#818cf8',
    shortDesc:
      'A full-stack event management web application built to simplify planning, coordination, and attendee engagement.',
    highlights: [
      'Built a full-stack event management web application to streamline planning and coordination.',
      'Designed an intuitive interface that simplified event organization and boosted user engagement.',
    ],
    tech: ['Full-Stack Web', 'JavaScript', 'UI/UX', 'Database'],
  },
  {
    id: 'tel-u-eat',
    title: 'Tel-U Eat – Food Ordering Mobile App',
    category: 'UX Design',
    badge: 'Telkom University UX',
    gradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
    accentColor: '#fbbf24',
    shortDesc:
      'Led end-to-end UX design for a campus food-ordering app at Telkom University, evolving from wireframes to a 5-screen interactive prototype.',
    highlights: [
      'Led UX design for a campus food-ordering mobile app during the exchange at Telkom University.',
      'Iterated from low-fidelity wireframes to a polished 5-screen interactive prototype.',
      'Applied user-centered design methodology to solve real friction points in campus dining.',
    ],
    tech: ['UX Research', 'Wireframing', 'Interactive Prototyping', 'HCI'],
  },
  {
    id: 'network-proxy',
    title: 'Network Server & Proxy Suite',
    category: 'Systems & Networking',
    badge: 'Team Capstone',
    gradient: 'from-emerald-500/20 via-green-500/10 to-transparent',
    accentColor: '#34d399',
    shortDesc:
      'A Python-based TCP/HTTP web server, UDP echo server, caching proxy server, and dual-mode network client built for Computer Networks.',
    highlights: [
      'Engineered a Python-based TCP/HTTP web server, UDP echo server, and caching proxy server.',
      'Built a dual-mode network client and collaborated in a team to implement core networking protocols and caching logic.',
    ],
    tech: ['Python', 'TCP/IP', 'HTTP', 'UDP', 'Caching Proxy'],
  },
  {
    id: 'heart-disease-fuzzy',
    title: 'Fuzzy Logic Heart Disease Predictor',
    category: 'AI & Data',
    badge: 'AI / Soft Computing',
    gradient: 'from-purple-500/20 via-fuchsia-500/10 to-transparent',
    accentColor: '#c084fc',
    shortDesc:
      'A fuzzy inference system in Python modeling heart disease risk on the UCI Heart Disease dataset, comparing Mamdani and Sugeno approaches.',
    highlights: [
      'Built a fuzzy inference system in Python modeling heart disease risk using the UCI Heart Disease dataset.',
      'Implemented and compared Mamdani and Sugeno inference approaches within a Jupyter notebook.',
    ],
    tech: ['Python', 'Fuzzy Logic', 'Jupyter', 'UCI Dataset', 'Mamdani & Sugeno'],
  },
];
