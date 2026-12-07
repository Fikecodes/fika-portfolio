/**
 * Editable Personal Profile & Contact Configuration
 * -------------------------------------------------
 * Replace placeholder URLs, photo path, CV path, email, and WhatsApp details
 * with your verified personal information before deploying.
 */

export const PROFILE = {
  name: 'Fikadu Indrias',
  initials: 'FI',
  role: 'Full-Stack Developer & Creative Digital Specialist',
  headline: 'Turning Ideas Into Powerful Digital Experiences.',
  supportingText:
    'I build modern web applications, create engaging visual content, and develop digital experiences that help businesses grow.',
  heroIntro:
    'Computer Science student at Arba Minch University and software engineering intern alumnus at DZ Software Engineering PLC (Addis Ababa). Blending full-stack engineering, visual branding, video production, AI workflows, and digital marketing for ambitious teams and international clients.',
  location: 'Ethiopia (Available Globally / Remote)',
  availability: 'Open for Freelance, Upwork & Internship Opportunities',

  // Place your portrait image in public/images/profile.jpg and set photoUrl: '/images/profile.jpg'
  // Leave as '' to display the built-in studio placeholder frame.
  photoUrl: '/images/profile.jpg',
  photoAlt: 'Fikadu Indrias — Full-Stack Developer & Creative Digital Specialist',

  // Place your CV PDF in public/cv/Fikadu-Indrias-CV.pdf and set cvUrl: '/cv/Fikadu-Indrias-CV.pdf'
  // Leave as '' until your PDF is added.
  cvUrl: '/cv/Fikadu-Indrias-CV.pdf',
  cvFilename: 'Fikadu-Indrias-CV.pdf',

  // Verified phone & email contact
  contact: {
    phoneNumber: '+251 934 287 380  +251 957 927 839',
    phoneHref: 'tel:+251934287380',
    email: 'fikaduindrias@gmail.com',
  },

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@Fikecodes',
      url: 'https://github.com/Fikecodes/fikadu-portifolio',
      isPlaceholder: false,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/fikadu-indrias-eltamo3480',
      url: 'https://www.linkedin.com/in/fikadu-indrias-eltamo3480/',
      isPlaceholder: false,
    },
    {
      id: 'upwork',
      label: 'Upwork',
      handle: 'Upwork Freelancer Profile',
      url: 'https://www.upwork.com/freelancers/~01b729e8ecb3e84dcd',
      isPlaceholder: false,
    },
    {
      id: 'youtube',
      label: 'YouTube',
      handle: '@CampusStay4',
      url: 'https://www.youtube.com/@CampusStay4',
      isPlaceholder: false,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@your-instagram',
      url: 'https://www.instagram.com/your-instagram',
      isPlaceholder: true,
    },
  ],
};

export const ABOUT_HIGHLIGHTS = [
  {
    label: 'University',
    value: 'Arba Minch University (2023-2027 Estimated)',
    detail: 'B.Sc. Computer Science Student',
  },
  {
    label: 'Industry Experience',
    value: 'DZ Software Engineering PLC',
    detail: 'Software Engineering Intern — Addis Ababa',
  },
  {
    label: 'Core Disciplines',
    value: 'Code • Design • Video • AI',
    detail: 'End-to-end digital product & media delivery',
  },
  {
    label: 'Portfolio Showcase',
    value: '5 Featured Works',
    detail: 'Web platforms, branding & media production',
  },
];

export const ABOUT_STORY = [
  'I am a Computer Science student at Arba Minch University with a multidisciplinary focus spanning full-stack web engineering, creative visual design, video editing, AI-assisted workflows, and digital marketing.',
  'Through my internship at DZ Software Engineering PLC in Addis Ababa and hands-on product builds, I have learned how to translate business goals into clean, maintainable software architectures and compelling user interfaces.',
  'Beyond code, I craft brand identities, edit motion-driven video content, and build digital campaigns—giving startups, businesses, and international Upwork clients a unified partner for both technical execution and visual storytelling.',
];
