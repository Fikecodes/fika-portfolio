/**
 * Portfolio Projects Configuration
 * --------------------------------
 * Easily add new projects by appending an object to `PROJECTS`.
 */

export const PROJECT_CATEGORIES = [
  'All',
  'Web Development',
  'UI/UX Design',
  'Graphic Design',
  'Video Editing',
  'Digital Marketing',
  'AI Projects',
];

export const PROJECT_STATUSES = [
  'All Statuses',
  'Completed',
  'Prototype',
  'Academic Project',
  'Work in Progress',
];

export const PROJECTS = [
  {
    id: 'pls-electronics',
    title: 'PLS Electronics',
    subtitle: 'E-Commerce & Inventory Management Platform',
    description:
      'An integrated e-commerce storefront and inventory management platform designed to streamline product browsing, stock tracking, and retail operations.',
    overview:
      'PLS Electronics combines a customer-facing shopping interface with structured inventory management workflows so electronics retailers can manage catalog listings, stock status, and orders from one unified system.',
    categories: ['Web Development', 'UI/UX Design'],
    status: 'Completed',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Tailwind CSS'],
    role: 'Full-Stack Developer & UI Designer',
    thumbnail: '',
    accentColor: '#F97316',
    liveUrl: '',
    githubUrl: 'https://github.com/Fikecodes/fikadu-portifolio',
    highlights: [
      'Structured product catalog and category browsing',
      'Inventory tracking and stock management interface',
      'Responsive storefront layout across desktop and mobile',
    ],
  },
  {
    id: 'siftno',
    title: 'Siftno',
    subtitle: 'Small Business Management Platform',
    description:
      'A small business management platform built to organize daily operations, products, orders, and bookings for growing teams.',
    overview:
      'Siftno provides small businesses with a clean digital workspace to centralize core business records, order tracking, and operational tasks.',
    categories: ['Web Development', 'UI/UX Design'],
    status: 'Completed',
    technologies: ['React.js', 'NestJS', 'MySQL', 'Tailwind CSS'],
    role: 'Full-Stack Developer',
    thumbnail: '',
    accentColor: '#9A582D',
    liveUrl: '',
    githubUrl: '',
    highlights: [
      'Centralized dashboard architecture for small business workflows',
      'Modular frontend and backend separation for scalability',
      'Clean UI designed for non-technical business operators',
    ],
  },
  {
    id: 'elshaday-charity',
    title: 'Elshaday Charity Association',
    subtitle: 'Charity Organization Website',
    description:
      'A welcoming, accessible web presence for Elshaday Charity Association highlighting community initiatives, mission storytelling, and supporter outreach.',
    overview:
      'Designed and built to communicate the mission and community impact of Elshaday Charity Association with clarity, trustworthiness, and accessible navigation for donors, volunteers, and partners.',
    categories: ['Web Development', 'Graphic Design'],
    status: 'Completed',
    technologies: ['React.js', 'HTML', 'CSS', 'Tailwind CSS', 'Graphic Design'],
    role: 'Web Developer & Visual Designer',
    thumbnail: '',
    accentColor: '#F97316',
    liveUrl: '',
    githubUrl: '',
    highlights: [
      'Mission-first storytelling and clear program presentation',
      'Custom visual assets aligned with organization identity',
      'Mobile-responsive layout for broad community access',
    ],
  },
  {
    id: 'campus-stay-logo',
    title: 'Campus Stay — Logo & Brand Identity',
    subtitle: 'Custom Emblem & Podcast Graphic Design',
    description:
      'Bold monochrome-and-gold circular emblem designed for Campus Stay, combining bilingual Amharic & English typography with a classic studio microphone mark.',
    overview:
      'Created as the core visual brand anchor for Campus Stay across YouTube, social banners, and video intros. Balanced high-contrast gold linework on deep black for unmistakable recognition at any scale.',
    categories: ['Graphic Design'],
    status: 'Completed',
    technologies: ['Logo Design', 'Brand Identity', 'Typography', 'Social Media Graphics'],
    role: 'Brand & Graphic Designer',
    thumbnail: '/images/campus-stay-logo.png',
    thumbnailFit: 'contain',
    accentColor: '#F59E0B',
    liveUrl: 'https://www.youtube.com/@CampusStay4',
    githubUrl: '',
    highlights: [
      'Bilingual Amharic and English emblem lockup',
      'High-contrast gold-on-black badge built for thumbnails and avatars',
      'Scalable brand system applied across YouTube and social media',
    ],
  },
  {
    id: 'campus-stay-video',
    title: 'Campus Stay — Motion Logo & Channel Intro',
    subtitle: 'Video Editing & Animated Brand Reveal',
    description:
      'Animated podcast & YouTube channel intro sequence uniting motion graphics, audio-visual timing, and Campus Stay branding.',
    overview:
      'Produced as an engaging opening bumper and visual signature for Campus Stay video episodes, pairing smooth motion transitions with crisp brand presentation.',
    categories: ['Video Editing', 'Digital Marketing'],
    status: 'Completed',
    technologies: ['Adobe Premiere Pro', 'Motion Graphics', 'Video Branding', 'Sound Sync'],
    role: 'Video Editor & Motion Designer',
    thumbnail: '/images/campus-stay-logo.png',
    videoUrl: '/videos/campus-stay-intro.mp4',
    accentColor: '#F97316',
    liveUrl: 'https://www.youtube.com/@CampusStay4',
    githubUrl: '',
    highlights: [
      'Animated logo reveal crafted for YouTube and podcast intros',
      'Clean pacing and visual identity consistency',
      'Optimized export for digital & social channels',
    ],
  },
  {
    id: 'pro-video-production',
    title: 'Creative Motion & Video Production Reel',
    subtitle: 'Video Editing & Visual Storytelling Showcase',
    description:
      'Full video editing showcase featuring crisp transitions, rhythm-driven cuts, color styling, and dynamic motion graphics for modern digital audiences.',
    overview:
      'Demonstrates hands-on video editing and visual pacing crafted to retain viewer attention across promotional content, social media storytelling, and brand presentations.',
    categories: ['Video Editing', 'Digital Marketing'],
    status: 'Completed',
    technologies: ['Adobe Premiere Pro', 'Motion Graphics', 'Color Grading', 'Visual Storytelling'],
    role: 'Video Editor & Creative Specialist',
    thumbnail: '',
    videoUrl: '/videos/pro-showcase.mp4',
    accentColor: '#9A582D',
    liveUrl: '',
    githubUrl: '',
    highlights: [
      'Clean visual pacing and transition choreography',
      'Motion-driven framing tailored for digital engagement',
      'End-to-end editing workflow ready for client campaigns',
    ],
  },
  {
    id: 'amu-sems',
    title: 'AMU-SEMS',
    subtitle: 'Digital Student Election Platform',
    description:
      'A digital student election management platform conceptualized for Arba Minch University to support transparent, structured campus voting workflows.',
    overview:
      'AMU-SEMS (Arba Minch University Student Election Management System) focuses on digitizing student election administration, candidate presentation, and structured voting processes in an academic environment.',
    categories: ['Web Development', 'UI/UX Design'],
    status: 'Academic Project',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Tailwind CSS'],
    role: 'Computer Science Student & Full-Stack Developer',
    thumbnail: '',
    accentColor: '#F97316',
    liveUrl: '',
    githubUrl: '',
    highlights: [
      'Structured voter and candidate workflow modeling',
      'Clear, distraction-free ballot and administration UI',
      'Built as an academic Computer Science initiative at Arba Minch University',
    ],
  },
  {
    id: 'school-portal',
    title: 'School Portal',
    subtitle: 'Academic School Management & Portal System',
    description:
      'An academic school portal application designed to organize student records, courses, and structured school administration workflows.',
    overview:
      'Developed as an academic web project providing structured school portal functionality. View the full repository and implementation details on GitHub.',
    categories: ['Web Development', 'UI/UX Design'],
    status: 'Academic Project',
    technologies: ['Web Development', 'JavaScript', 'Database Design', 'GitHub'],
    role: 'Full-Stack Developer',
    thumbnail: '',
    accentColor: '#F97316',
    liveUrl: '',
    githubUrl: 'https://github.com/Fikecodes/school-portal',
    highlights: [
      'Structured academic portal architecture',
      'Organized student and administrative workflows',
      'Source code available on GitHub',
    ],
  },
  {
    id: 'smart-supermarket-management-system',
    title: 'Smart Supermarket Management System',
    subtitle: 'Retail Operations & Inventory Management System',
    description:
      'A supermarket management system in active development focused on business operations, inventory tracking, and structured database workflows.',
    overview:
      'Currently being developed to streamline supermarket inventory, sales operations, and database management. Track ongoing progress on GitHub.',
    categories: ['Web Development', 'UI/UX Design'],
    status: 'Work in Progress',
    technologies: ['Full-Stack Web', 'Inventory Workflows', 'Database Structure', 'GitHub'],
    role: 'Full-Stack Developer',
    thumbnail: '',
    accentColor: '#9A582D',
    liveUrl: '',
    githubUrl: 'https://github.com/Fikecodes/smart_supermarket_management_system',
    highlights: [
      'Business operations and retail inventory structure',
      'Database modeling for products and transactions',
      'Active development tracked on GitHub',
    ],
  },
];
