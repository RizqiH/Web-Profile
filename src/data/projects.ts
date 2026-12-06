import type { ImageMetadata } from 'astro'
import kontenaImg from '../assets/images/kontena.png'
import tradingImg from '../assets/images/p4.png'
import faceVerificationImg from '../assets/images/face-verification.jpg'
import labQrScannerImg from '../assets/images/lab-qr-scanner.jpg'
import animalMartImg from '../assets/images/p1.png'
import auctionHubImg from '../assets/images/auctionhub.jpg'
import villageWebImg from '../assets/images/p.png'
import sk8ConsignImg from '../assets/images/p3.png'

export type ProjectCategory = 'ai' | 'fullstack' | 'mobile'

export interface ProjectItem {
  id: number
  category: ProjectCategory
  role: string
  duration: string
  title: string
  shortDescription: string
  description: string
  highlights: string[]
  link: string
  linkType: 'live' | 'github'
  applicationCategory: 'WebApplication' | 'MobileApplication'
  operatingSystem: string
  techStack: string[]
  image: ImageMetadata
  imageAlt: string
}

export const projects: ProjectItem[] = [
  {
    id: 1,
    category: 'ai',
    role: 'Full-Stack AI Project',
    duration: 'September 2026',
    title: 'Kontena AI',
    shortDescription:
      'AI Content Strategist platform that generates 1-30 day video calendars and scripts in natural Indonesian.',
    description:
      'Built an AI Content Strategist web platform using Next.js, FastAPI, and Supabase PostgreSQL to generate 1-30 day content calendars and short-video scripts (TikTok, Reels, Shorts) in natural spoken Indonesian. Architected a 4-role multi-LLM pipeline (Generator, Judge, Auto-Refiner, and Action-Triggered Chat Engine) across Cerebras and Groq APIs using gpt-oss-120b, qwen-3.8-27b, and gpt-oss-20b with automated rate-limit fallback routing. Implemented a Hybrid Retrieval (RAG) engine combining normalized BM25 and TF-IDF cosine similarity (alpha = 0.5) over 2,657 chunks from 11 marketing books, enriched with live TikTok trend scraping (Apify) and web search (Serper). Engineered a deterministic 6-dimension LLM-as-a-Judge evaluator (temperature 0.15) paired with an iterative Script Refiner loop, reference video link verification, and Excel export.',
    highlights: [
      '4-role multi-LLM pipeline with Cerebras and Groq fallback routing',
      'Hybrid RAG (BM25 + TF-IDF) over 2,657 chunks from 11 marketing books',
      'Deterministic 6-dimension LLM-as-a-Judge with iterative auto-refinement',
    ],
    link: 'https://kontena.tech/',
    linkType: 'live',
    applicationCategory: 'WebApplication',
    operatingSystem: 'Web',
    techStack: [
      'Next.js',
      'FastAPI',
      'Python',
      'Supabase',
      'Groq',
      'Cerebras',
      'Hybrid RAG',
      'Docker',
    ],
    image: kontenaImg,
    imageAlt:
      'Kontena AI workspace generating structured Indonesian video scripts',
  },
  {
    id: 2,
    category: 'fullstack',
    role: 'Individual Full-Stack Project',
    duration: 'June 2025',
    title: 'Trading Simulation Platform',
    shortDescription:
      'Stock trading simulator with real-time WebSocket data streaming and advanced order execution.',
    description:
      'A stock trading simulation platform utilizing a Go backend structured with Clean Architecture patterns, Nuxt 3 and TypeScript frontend, MySQL database, and Redis for low-latency WebSocket market feeds, advanced order matching (Limit, Stop-Loss, OCO), 25+ REST endpoints with JWT authentication, and interactive portfolio analytics.',
    highlights: [
      'Go backend with Clean Architecture and Gin framework',
      'Redis + WebSocket for live orderbook updates and 25+ REST endpoints',
      'Advanced order execution: Limit, Stop-Loss, and OCO logic',
    ],
    link: 'https://stock-simulation-frontend.vercel.app/',
    linkType: 'live',
    applicationCategory: 'WebApplication',
    operatingSystem: 'Web',
    techStack: [
      'Nuxt 3',
      'Go',
      'MySQL',
      'Redis',
      'Docker',
      'Jenkins',
      'WebSocket',
      'JWT',
    ],
    image: tradingImg,
    imageAlt: 'Trading Simulation Platform dashboard interface',
  },
  {
    id: 3,
    category: 'mobile',
    role: 'Individual Full-Stack Mobile Project',
    duration: 'December 2025',
    title: 'Face Verification System',
    shortDescription:
      'Smart attendance system with biometric facial recognition and GPS-based clock in/out.',
    description:
      'An attendance and identity verification system built with a decoupled 3-tier architecture: cross-platform Flutter mobile client (Clean Architecture + BLoC), Go Gin backend for business logic, GPS clock-in/out validation, and JWT authentication, plus a Python microservice using InsightFace for facial vector embedding.',
    highlights: [
      '3-tier architecture: Flutter (BLoC) + Go (Gin) + Python microservice',
      'InsightFace deep learning model for real-time face matching',
      'GPS-based clock in/out verification and JWT token exchange',
    ],
    link: 'https://github.com/RizqiH/Face-verification-absen',
    linkType: 'github',
    applicationCategory: 'MobileApplication',
    operatingSystem: 'Android/iOS',
    techStack: [
      'Flutter',
      'Go (Gin)',
      'Python (InsightFace)',
      'MySQL',
      'JWT',
      'Cloudinary',
    ],
    image: faceVerificationImg,
    imageAlt: 'Face Verification System Flutter attendance check-in interface',
  },
  {
    id: 4,
    category: 'mobile',
    role: 'Individual Native Android Project',
    duration: 'November 2025',
    title: 'Lab QR Scanner',
    shortDescription:
      'Android laboratory inventory and equipment lending app with instant QR scanning.',
    description:
      'A laboratory inventory management Android application featuring a QR-based equipment loan, borrowing approval workflow, and return verification system. Engineered using Kotlin, Jetpack Compose Material3, ML Kit Barcode Scanning via CameraX, reactive StateFlow, Hilt dependency injection, and Firebase Cloud Firestore.',
    highlights: [
      'Android UI built with Kotlin and Jetpack Compose Material3',
      'CameraX and Google ML Kit Barcode Scanner for QR verification',
      'Hilt dependency injection, StateFlow, and borrowing approval workflow',
    ],
    link: 'https://github.com/RizqiH/kotlin-peminjaman-barang-app-using-firebase',
    linkType: 'github',
    applicationCategory: 'MobileApplication',
    operatingSystem: 'Android',
    techStack: [
      'Kotlin',
      'Jetpack Compose',
      'Firebase',
      'ML Kit',
      'CameraX',
      'Hilt',
      'Cloudinary',
    ],
    image: labQrScannerImg,
    imageAlt:
      'Lab QR Scanner Android Material 3 QR scanning and equipment loan UI',
  },
  {
    id: 5,
    category: 'fullstack',
    role: 'Individual Full-Stack Project',
    duration: 'May 2025',
    title: 'Animal Mart',
    shortDescription:
      'Full-featured e-commerce platform with persistent cart and admin analytics.',
    description:
      'An end-to-end e-commerce platform developed with a Next.js 14 App Router and TypeScript frontend, Express.js backend API, and Firebase Firestore database. Features automated order processing, customer review mechanisms, persistent shopping cart, and an admin dashboard with inventory tracking.',
    highlights: [
      'Next.js 14 App Router and TypeScript with responsive Tailwind CSS',
      'Express.js RESTful API integrated with Firebase Firestore',
      'Order management, persistent cart, reviews, and admin analytics',
    ],
    link: 'https://animal-marts.vercel.app/',
    linkType: 'live',
    applicationCategory: 'WebApplication',
    operatingSystem: 'Web',
    techStack: [
      'Next.js 14',
      'Express',
      'TypeScript',
      'Firebase',
      'Cloudinary',
      'TailwindCSS',
    ],
    image: animalMartImg,
    imageAlt: 'Animal Mart e-commerce storefront interface',
  },
  {
    id: 6,
    category: 'fullstack',
    role: 'Individual Full-Stack Project',
    duration: 'May 2025',
    title: 'AuctionHub Online Auction System',
    shortDescription:
      'Web-based online bidding and auction management system with role-based access control.',
    description:
      'An online auction and bidding platform engineered with PHP 8.1, MySQL, and AdminLTE. Features multi-role authentication (Admin, Staff, Public Bidder), automated highest-bid evaluation, live status dashboards, and containerized Docker deployment.',
    highlights: [
      'PHP 8.1 MVC architecture with MySQL relational database',
      'Multi-role RBAC access control for administrators, staff, and bidders',
      'Containerized Docker deployment for reproducible hosting',
    ],
    link: 'https://uaspemweb.wasmer.app/',
    linkType: 'live',
    applicationCategory: 'WebApplication',
    operatingSystem: 'Web',
    techStack: ['PHP 8.1', 'MySQL', 'AdminLTE', 'Docker', 'REST API'],
    image: auctionHubImg,
    imageAlt: 'AuctionHub online auction bidding and active bids dashboard',
  },
  {
    id: 7,
    category: 'fullstack',
    role: 'Group Full-Stack Project',
    duration: 'August 2024',
    title: 'Village Web Platform',
    shortDescription:
      'Community digital platform supporting local creative initiatives for Arus Bawah Creator.',
    description:
      'Contributed in a team of 4 to the design and development of a digital community portal for Arus Bawah Creator (Wersah Gang III). Showcases youth-driven programs, community history, event calendars, and multimedia galleries.',
    highlights: [
      'Built in a team of 4 for Arus Bawah Creator community initiatives',
      'Next.js and TypeScript frontend with responsive Tailwind CSS UI',
      'Community event scheduler, program tracking, and multimedia gallery',
    ],
    link: 'https://arusbawahcreator.vercel.app/',
    linkType: 'live',
    applicationCategory: 'WebApplication',
    operatingSystem: 'Web',
    techStack: ['Next.js', 'TypeScript', 'Express', 'Firebase', 'TailwindCSS'],
    image: villageWebImg,
    imageAlt: 'Village Web Platform for Arus Bawah Creator community',
  },
  {
    id: 8,
    category: 'fullstack',
    role: 'Frontend Developer',
    duration: 'May 2025',
    title: 'SK8Consign',
    shortDescription:
      'Curated consignment marketplace focused on item verification and community trust.',
    description:
      'A client-side consignment marketplace focusing on verified authentication of consigned items, fast search, and an active gaming and streetwear community.',
    highlights: [
      'Reactive interface built with Svelte, Vite, and Tailwind CSS',
      'Consignment verification flow for item authenticity checks',
      'Streamlined catalog browsing for streetwear and gaming gear',
    ],
    link: 'https://sk-8-consign.vercel.app/',
    linkType: 'live',
    applicationCategory: 'WebApplication',
    operatingSystem: 'Web',
    techStack: ['Svelte', 'Vite', 'TailwindCSS'],
    image: sk8ConsignImg,
    imageAlt: 'SK8Consign marketplace interface',
  },
]
