import { profile } from '../data/profile'
import { projects } from '../data/projects'

export interface PersonStructuredData {
  '@context': string
  '@type': string
  name: string
  jobTitle: string
  description: string
  url: string
  image: string
  sameAs: string[]
  alumniOf?: {
    '@type': string
    name: string
  }
  email?: string
  address?: {
    '@type': string
    addressLocality: string
    addressRegion: string
    addressCountry: string
  }
  knowsAbout: string[]
}

export interface WebSiteStructuredData {
  '@context': string
  '@type': string
  name: string
  description: string
  url: string
  author: {
    '@type': string
    name: string
  }
}

export interface WebPageStructuredData {
  '@context': string
  '@type': string
  '@id': string
  url: string
  name: string
  description: string
  inLanguage: string
  isPartOf: {
    '@type': string
    name: string
    url: string
  }
  about: {
    '@type': string
    name: string
  }
}

export function createPersonStructuredData(
  siteURL: string,
): PersonStructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.fullName,
    jobTitle: profile.role,
    description: `${profile.summaryLead} ${profile.summaryDetail}`,
    url: siteURL,
    image: new URL('/og-image.png', siteURL).href,
    sameAs: [
      profile.socials.github,
      profile.socials.linkedin,
      profile.socials.instagram,
    ],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Universitas Pembangunan Nasional "Veteran" East Java',
    },
    email: profile.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Surabaya',
      addressRegion: 'Jawa Timur',
      addressCountry: 'ID',
    },
    knowsAbout: [
      'Full Stack Development',
      'Web Development',
      'Laravel',
      'PHP',
      'Vue.js',
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'Node.js',
      'Express.js',
      'Go',
      'Python',
      'Flutter',
      'Kotlin',
      'Docker',
      'Redis',
      'MySQL',
      'PostgreSQL',
      'RESTful APIs',
      'Clean Architecture',
      'CI/CD',
    ],
  }
}

export function createWebSiteStructuredData(
  siteURL: string,
): WebSiteStructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `${profile.shortName} - ${profile.role} Portfolio`,
    description: profile.metaSummary,
    url: siteURL,
    author: {
      '@type': 'Person',
      name: profile.fullName,
    },
  }
}

export function createWebPageStructuredData(
  siteURL: string,
  pageURL: string,
  pageName: string,
  pageDescription: string,
): WebPageStructuredData {
  const normalizedPath =
    pageURL === '/' ? '/' : pageURL.endsWith('/') ? pageURL : `${pageURL}/`
  const resolvedUrl = new URL(normalizedPath, siteURL).href
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': resolvedUrl,
    url: resolvedUrl,
    name: pageName,
    description: pageDescription,
    inLanguage: 'en-US',
    isPartOf: {
      '@type': 'WebSite',
      name: `${profile.shortName} - ${profile.role} Portfolio`,
      url: siteURL,
    },
    about: {
      '@type': 'Person',
      name: profile.fullName,
    },
  }
}

export function createPortfolioStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Portfolio Projects',
    description: `Collection of web and mobile development projects by ${profile.shortName}`,
    itemListElement: projects.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'SoftwareApplication',
        name: project.title,
        description: project.shortDescription,
        url: project.link,
        applicationCategory: project.applicationCategory,
        operatingSystem: project.operatingSystem,
      },
    })),
  }
}
