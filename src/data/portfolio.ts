import type { Education, Experience, Language, Project, SkillGroup } from '../types/portfolio';

export const skillGroups: readonly SkillGroup[] = [
  {
    title: 'Languages',
    description: 'Languages used across interfaces, services, and machine learning work.',
    skills: ['JavaScript', 'TypeScript', 'Python', 'C++', 'Java'],
  },
  {
    title: 'Frontend',
    description: 'Interfaces and browser experiences built with modern web tools.',
    skills: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: 'Frameworks & APIs',
    description: 'Application services, APIs, and real-time features.',
    skills: ['Node.js', 'NestJS', 'Express.js', 'RESTful APIs', 'WebSockets'],
  },
  {
    title: 'Databases & ORM',
    description: 'Database modeling, querying, and persistence across SQL and document stores.',
    skills: ['PostgreSQL', 'MongoDB', 'TypeORM', 'SQL'],
  },
  {
    title: 'Tools',
    description: 'Day-to-day development tools.',
    skills: ['Git', 'npm', 'Linux', 'Zod'],
  },
  {
    title: 'Concepts',
    description: 'Design and security fundamentals used in the work.',
    skills: ['OOP', 'JWT', 'Authentication', 'Authorization', 'API Integration'],
  },
];

export const experiences: readonly Experience[] = [
  {
    role: 'Software Developer',
    company: 'Freelance',
    location: 'Remote',
    period: '11/2024 — Present',
    points: [
      'Developed RESTful APIs and application logic for a charity management platform using Node.js, Express.js, and PostgreSQL to support daily operations and data management.',
      'Developed application services for an Android money tracker using TypeScript and NestJS, implementing multi-currency support and multi-account distribution logic.',
    ],
  },
  {
    role: 'Full-Stack Developer Intern',
    company: 'CodeAlpha',
    location: 'Remote',
    period: '04/2025 — 10/2025',
    points: [
      'Worked on live software development projects under the guidance of experienced industry mentors.',
      'Applied full-stack development concepts to practical project requirements, building hands-on experience in frontend and backend development.',
    ],
  },
  {
    role: 'Teacher',
    company: 'German Board',
    location: 'As-Suwayda, Syria',
    period: '01/2025 — 06/2025',
    points: [
      'Taught a course on AI in daily life and design, improving student AI proficiency scores by 25% within one month.',
      'Designed and delivered two project-based learning units, increasing student engagement by 30%.',
    ],
    certificate: {
      title: 'Teaching Certificate',
      url: `${import.meta.env.BASE_URL}certificates/german-board-teaching.jpg`,
    },
  },
];

export const projects: readonly Project[] = [
  {
    index: '01',
    title: 'PharmaLink Backend',
    period: '10/2025 — 10/2026',
    type: 'API & Data Platform',
    description:
      'A pharmaceutical management platform for inventory, orders, and offers, with relational data and real-time updates.',
    points: [
      'Designed relational database models with PostgreSQL and TypeORM to support pharmaceutical inventory management and maintain data integrity.',
      'Developed RESTful APIs with Node.js and worked on stock movement, order, and offer management workflows.',
      'Implemented real-time system updates using WebSockets to support responsive application services.',
    ],
    stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'TypeORM', 'REST', 'WebSockets'],
    visual: 'system',
  },
  {
    index: '02',
    title: 'NestJS Boilerplate',
    period: '10/2026 — 10/2026',
    type: 'Backend Foundation',
    description:
      'A reusable NestJS foundation for REST APIs, with modular services, authentication, database access, and validation.',
    points: [
      'Organized features into maintainable NestJS modules.',
      'Added JWT authentication, role-based access control, and input validation.',
      'Included PostgreSQL, TypeORM, centralized error handling, and automated tests.',
    ],
    stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'TypeORM', 'JWT', 'Jest'],
    visual: 'backend',
  },
  {
    index: '03',
    title: 'Lung Cancer Classification',
    period: '02/2024 — 07/2024',
    type: 'AI / Machine Learning',
    description:
      'A medical-image classification project built in Python to predict lung cancer types from CT scan imagery.',
    points: [
      'Built an AI classification model for CT scan images.',
      'Achieved a reported 97% accuracy rate.',
    ],
    stack: ['Python', 'PyTorch', 'Scikit-learn', 'Data Analysis'],
    visual: 'ml',
    metric: { value: '97%', label: 'reported accuracy' },
  },
  {
    index: '04',
    title: 'Book Recommendation System',
    period: '05/2026 — 08/2026',
    type: 'AI / Machine Learning',
    description:
      'An advanced deep learning recommendation engine built in Python using a Hybrid Neural Matrix Factorization (NeuMF) architecture to deliver personalized book suggestions by combining collaborative filtering with rich content features.',
    points: [
      'Focus on Neural Architecture.',
      'Focus on Solving Limitations.',
      'Focus on End-to-End ML Pipeline.',
    ],
    stack: ['Python', 'PyTorch', 'Scikit-learn', 'Data Analysis'],
    visual: 'ml',
    layout: 'full-width',
    showMlPipeline: false,
    metric: { value: '71.92%', label: 'test accuracy' },
  },
];

export const education: Education = {
  period: '09/2019 — 09/2026',
  institution: 'Latakia University',
  degree: 'Bachelor of Technology — Artificial Intelligence Engineering',
  location: 'Latakia, Syria',
};

export const languages: readonly Language[] = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'Intermediate' },
];
