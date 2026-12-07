import { Github, Linkedin, Youtube, Instagram, Briefcase } from 'lucide-react';

export function getSocialIcon(id, className = 'w-4 h-4') {
  switch (id) {
    case 'github':
      return <Github className={className} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className={className} aria-hidden="true" />;
    case 'upwork':
      return <Briefcase className={className} aria-hidden="true" />;
    case 'youtube':
      return <Youtube className={className} aria-hidden="true" />;
    case 'instagram':
      return <Instagram className={className} aria-hidden="true" />;
    default:
      return <Briefcase className={className} aria-hidden="true" />;
  }
}
