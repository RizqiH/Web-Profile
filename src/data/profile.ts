import logoMarkDesign from '../assets/images/logo.png'
import logoAksamedia from '../assets/images/aksamedia.svg'
import logoWootix from '../assets/images/wootix.png'
import fotokuImg from '../assets/images/fotoku.jpg'

export const profile = {
  fullName: 'Muhammad Rizqi Amanan Habibullah',
  shortName: 'Rizqi Amanan',
  brandName: 'Rizqi',
  role: 'Full Stack Web Developer',
  location: 'Surabaya, Indonesia',
  email: 'rizkiamanan@gmail.com',
  phoneDisplay: '+62 812 1781 0896',
  phoneHref: 'tel:+6281217810896',
  cvUrl: '/assets/CV_RizqiAmanan.pdf',
  photo: {
    src: fotokuImg,
    alt: 'Muhammad Rizqi Amanan Habibullah - Full Stack Web Developer',
  },
  socials: {
    github: 'https://github.com/RizqiH',
    linkedin: 'https://www.linkedin.com/in/rizki-amanan/',
    instagram: 'https://www.instagram.com/rizkiimanan_',
  },
  summaryLead:
    'Full Stack Web Developer with about 1.5 years of professional experience across internship and contract roles, building web applications with Laravel, PHP, Vue.js, Next.js, React, TypeScript, Node.js, Go, MySQL, and PostgreSQL.',
  summaryDetail:
    'Experienced in Clean Architecture, MVC, RESTful APIs, Docker deployment, and payment gateway integration. Final-year Informatics student (GPA 3.8/4.00) at UPN "Veteran" East Java in Surabaya, available for full-time onsite work and remote contracts.',
  metaSummary:
    'Full Stack Web Developer with about 1.5 years of professional experience across internship and contract roles, specializing in Laravel, Vue.js, Next.js, React, TypeScript, Node.js, Go, MySQL, PostgreSQL, Clean Architecture, and Docker deployment.',
}

export const experiences = [
  {
    company: 'PT. Aksamedia',
    mode: 'Remote, Project-Based',
    period: 'September 2025 - July 2026',
    role: 'Full Stack Web Developer (Contract)',
    shortSummary:
      'Built an e-commerce platform with Laravel and Next.js, integrated the Doku Payment Gateway, and developed modular UI components with React and Vue via GitLab code reviews.',
    bullets: [
      'Engineered e-commerce platform architecture with Laravel and Next.js.',
      'Integrated Doku Payment Gateway for automated transaction processing.',
      'Developed modular UI components using React and Vue.js with GitLab code reviews.',
    ],
  },
  {
    company: 'Wootix (Looyal Subsidiary)',
    mode: 'Onsite',
    period: 'October 2025 - July 2026',
    role: 'Full Stack Web Developer (Contract)',
    shortSummary:
      'Core engineer on an online event ticketing platform. Built automated ID-card validation using Python OCR (RapidOCR), i18n support, role-based access, and event creator dashboards with Next.js, TypeScript, and Express.',
    bullets: [
      'Worked on the Wootix online event ticketing and management platform as part of the core engineering team.',
      'Built an automated identity-card validation system using Python OCR (RapidOCR) for event participant check-in.',
      'Implemented multi-language support (i18n), per-session check-in limits, and role-based access control.',
      'Integrated transactional email validation API and Google Geocoding API.',
      'Developed the event creator dashboard and dynamic payment calculator using Next.js, TypeScript, and Express.',
    ],
  },
  {
    company: 'Mark Design Startup',
    mode: 'Onsite',
    period: 'June 2022 - December 2022',
    role: 'Web Developer (Internship)',
    shortSummary:
      'Built a responsive corporate profile website with ReactJS, NodeJS, and MySQL. Authored 15+ articles for digital platforms and handled basic network troubleshooting.',
    bullets: [
      'Developed a responsive corporate profile website using ReactJS, NodeJS, and MySQL.',
      'Authored 15+ articles for digital platforms and assisted with network troubleshooting.',
    ],
  },
]

export const companyLogos = [
  {
    name: 'Mark Design',
    alt: 'Mark Design logo',
    src: logoMarkDesign,
    width: 112,
    imgClass: 'max-h-10 sm:max-h-12 w-auto object-contain rounded-lg',
  },
  {
    name: 'PT. Aksamedia Mulia Digital',
    alt: 'PT. Aksamedia Mulia Digital logo',
    src: logoAksamedia,
    width: 96,
    imgClass: 'max-h-10 sm:max-h-12 w-auto object-contain',
  },
  {
    name: 'Wootix (Looyal Subsidiary)',
    alt: 'Wootix logo',
    src: logoWootix,
    width: 240,
    imgClass: 'max-h-7 sm:max-h-9 w-auto object-contain',
  },
]

export const skillGroups = [
  {
    label: 'Frontend Technologies',
    items: [
      'JavaScript',
      'TypeScript',
      'ReactJS',
      'NextJS',
      'VueJS',
      'Svelte',
      'Angular',
      'TailwindCSS',
      'Flutter',
    ],
  },
  {
    label: 'Backend and Frameworks',
    items: [
      'NodeJS',
      'ExpressJS',
      'Laravel',
      'PHP',
      'Go',
      'Python',
      'Gin',
      'Fiber',
      'Flask',
    ],
  },
  {
    label: 'Databases, DevOps and Testing',
    items: [
      'MySQL',
      'PostgreSQL',
      'Firebase',
      'Redis',
      'MongoDB',
      'Docker',
      'Jenkins',
      'CI/CD',
      'Git',
      'Unit & API Testing',
    ],
  },
  {
    label: 'Architecture and Patterns',
    items: [
      'Clean Architecture',
      'MVC',
      'Repository Pattern',
      'DDD',
      'Microservices',
      'Atomic Design',
    ],
  },
]

export const education = [
  {
    institution: 'Universitas Pembangunan Nasional "Veteran" East Java',
    period: '2023 - Present (7th Semester)',
    degree: 'Bachelor of Informatics, GPA 3.8 / 4.00',
  },
  {
    institution: 'SMK Telkom Malang',
    period: '2021 - 2023',
    degree: 'Software Engineering',
  },
]

export const certifications = [
  {
    title: 'Data Science & Generative AI',
    issuer:
      'Celerates Acceleration Mastery Program Batch 4 (PT Mitra Talenta Grup)',
    date: 'July 2026',
  },
  {
    title: 'NodeJS Competency Certification',
    issuer: 'BNSP',
    date: 'March 2023',
  },
  {
    title: 'IT Specialist in JavaScript',
    issuer: 'Certiport',
    date: 'December 2022',
  },
  {
    title: 'Telkom Digi Up Junior Web Developer',
    issuer: 'BNSP',
    date: 'November 2022',
  },
]
