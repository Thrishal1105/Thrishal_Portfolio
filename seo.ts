export const SITE_URL = 'https://dharshanojthrishal.vercel.app';
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PROFILE_IMAGE_URL =
  'https://res.cloudinary.com/dalmvzwgj/image/upload/v1783519401/Gemini_fmvcz1.jpg';
export const OG_IMAGE_URL = `${SITE_URL}/og-image.jpg`;
export const CONTACT_EMAIL = 'dharshanojthrishal11@gmail.com';

export const SOCIAL_PROFILES = [
  'https://www.linkedin.com/in/dharshanojthrishal/',
  'https://github.com/Thrishal1105',
  'https://www.hackerrank.com/profile/dharshanojthris1',
  'https://leetcode.com/u/Dharshanoj_Thrishal/',
] as const;

import type { SectionId } from './types';

export interface RouteMeta {
  id: SectionId;
  path: string;
  label: string;
  title: string;
  description: string;
  canonical: string;
  changefreq: string;
  priority: string;
}

export const ROUTES: Record<SectionId, RouteMeta> = {
  home: {
    id: 'home',
    path: '/',
    label: 'Home',
    title: 'Dharshanoj Thrishal | Software Engineer & AI Developer',
    description:
      'Portfolio of Dharshanoj Thrishal, a Software Engineer specializing in AI, machine learning, RAG systems, and full-stack development with Python, React, and AWS.',
    canonical: `${SITE_URL}/`,
    changefreq: 'monthly',
    priority: '1.0',
  },
  about: {
    id: 'about',
    path: '/about',
    label: 'About',
    title: 'About | Dharshanoj Thrishal',
    description:
      'Learn about Dharshanoj Thrishal, a B.Tech Computer Science Engineering graduate from JPNCE building AI applications, RAG pipelines, and full-stack web software.',
    canonical: `${SITE_URL}/about`,
    changefreq: 'monthly',
    priority: '0.8',
  },
  resume: {
    id: 'resume',
    path: '/resume',
    label: 'Resume',
    title: 'Resume | Dharshanoj Thrishal',
    description:
      'Experience, education, and technical skills of Dharshanoj Thrishal, including Python Developer internship at CodeSpeedy Tech, B.Tech CSE at JPNCE, and AI/ML stack.',
    canonical: `${SITE_URL}/resume`,
    changefreq: 'monthly',
    priority: '0.9',
  },
  projects: {
    id: 'projects',
    path: '/projects',
    label: 'Projects',
    title: 'Projects | Dharshanoj Thrishal',
    description:
      'Explore AI, machine learning, full-stack, IoT, and data science projects by Dharshanoj Thrishal, including offline RAG systems, SwiftBite, and sales forecasting.',
    canonical: `${SITE_URL}/projects`,
    changefreq: 'monthly',
    priority: '0.9',
  },
  achievements: {
    id: 'achievements',
    path: '/achievements',
    label: 'Achievements',
    title: 'Achievements | Dharshanoj Thrishal',
    description:
      'Hackathon milestones and technical achievements of Dharshanoj Thrishal, including Smart India Hackathon 2025 Grand Finale shortlist and Zignasa Hackathon 2024.',
    canonical: `${SITE_URL}/achievements`,
    changefreq: 'monthly',
    priority: '0.8',
  },
  contact: {
    id: 'contact',
    path: '/contact',
    label: 'Contact',
    title: 'Contact | Dharshanoj Thrishal',
    description:
      'Get in touch with Dharshanoj Thrishal for software engineering roles, AI development collaborations, and full-stack project inquiries.',
    canonical: `${SITE_URL}/contact`,
    changefreq: 'monthly',
    priority: '0.7',
  },
};

export const ROUTE_LIST: RouteMeta[] = [
  ROUTES.home,
  ROUTES.about,
  ROUTES.resume,
  ROUTES.projects,
  ROUTES.achievements,
  ROUTES.contact,
];

export function pathToSection(pathname: string): SectionId {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const match = ROUTE_LIST.find((route) => route.path === normalized);
  return match ? match.id : 'home';
}

export function buildStructuredData(route: RouteMeta): Record<string, unknown> {
  const personEntity = {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Dharshanoj Thrishal',
    url: `${SITE_URL}/`,
    image: PROFILE_IMAGE_URL,
    jobTitle: 'Software Engineer',
    description:
      'Computer Science and Engineering graduate building AI, machine learning, RAG systems, and modern full-stack software solutions using Python, React, LangChain, ChromaDB, and AWS.',
    email: `mailto:${CONTACT_EMAIL}`,
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'Jayaprakash Narayan College of Engineering',
        alternateName: 'JPNCE',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Mahabubnagar',
          addressCountry: 'IN',
        },
      },
      {
        '@type': 'CollegeOrUniversity',
        name: 'Gayathri Institute of Technology and Science',
        alternateName: 'GITS',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Wanaparthy',
          addressCountry: 'IN',
        },
      },
    ],
    knowsAbout: [
      'Python',
      'SQL',
      'JavaScript',
      'React.js',
      'Node.js',
      'LangChain',
      'Large Language Models (LLMs)',
      'Retrieval-Augmented Generation (RAG)',
      'Generative AI',
      'OpenCV',
      'Ollama',
      'MySQL',
      'MongoDB',
      'AWS',
      'ChromaDB',
      'CI/CD',
      'GitHub Actions',
    ],
    sameAs: [...SOCIAL_PROFILES],
  };

  const websiteEntity = {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: 'Dharshanoj Thrishal',
    author: { '@id': PERSON_ID },
    inLanguage: 'en',
  };

  const profilePageEntity = {
    '@type': 'ProfilePage',
    '@id': `${route.canonical}#profilepage`,
    url: route.canonical,
    name: route.title,
    description: route.description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: { '@id': PERSON_ID },
  };

  const graph: Record<string, unknown>[] = [personEntity, websiteEntity, profilePageEntity];

  if (route.id !== 'home') {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${route.canonical}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: route.label,
          item: route.canonical,
        },
      ],
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
