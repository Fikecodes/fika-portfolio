import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Download,
  ExternalLink,
  FileText,
  Phone,
  Mail,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import { PROFILE } from '../../data/profile';
import { getSocialIcon } from '../common/SocialIcons';

export default function CvSection() {
  const cvPdfUrl = PROFILE.cvUrl || '/cv/Fikadu-Indrias-CV.pdf';

  return (
    <section id="cv" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Curriculum Vitae & Cover Letter"
          title="Resume & Introduction Letter"
          description="Read my cover letter, inspect my full CV online, or download the print-ready PDF with all verified contact links."
        />

        {/* Top Action Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass-card rounded-3xl p-6 sm:p-8 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#F97316]/15 border border-[#F97316]/35 flex items-center justify-center text-[#F97316] shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display font-bold text-xl text-[#23140B] dark:text-white">
                {PROFILE.name} &mdash; Professional CV (PDF)
              </h3>
              <p className="text-sm text-[#5C4030] dark:text-orange-50/80 mt-1">
                Includes Phone, Email, LinkedIn, GitHub, Upwork, and YouTube links, plus verified education and project experience.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <a
              href={cvPdfUrl}
              download={PROFILE.cvFilename}
              className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#9A582D] shadow-glow hover:opacity-95 transition-all"
            >
              <Download className="w-4 h-4" />
              Download CV (PDF)
            </a>
            <a
              href={cvPdfUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm glass-panel text-[#23140B] dark:text-white hover:border-[#F97316]/60 transition-all"
            >
              Open Full PDF
              <ExternalLink className="w-4 h-4 text-[#F97316]" />
            </a>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Cover / Introduction Letter */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="lg:col-span-6 glass-card rounded-3xl p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-[#E7D8CC] dark:border-[#9A582D]/30 pb-4">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-[#EA580C] dark:text-[#FB923C]">
                  Cover Letter
                </p>
                <h3 className="font-display font-bold text-xl text-[#23140B] dark:text-white mt-1">
                  Application &amp; Collaboration Letter
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-[#7C3F1C]/15 dark:bg-[#7C3F1C]/35 text-[#EA580C] dark:text-[#FB923C] border border-[#9A582D]/40">
                Available
              </span>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#5C4030] dark:text-white/90 leading-relaxed">
              <p className="font-semibold text-[#23140B] dark:text-white">
                Dear Hiring Manager / Client,
              </p>
              <p>
                I am <strong>Fikadu Indrias</strong>, a Computer Science undergraduate student at{' '}
                <strong>Arba Minch University (2023 &ndash; 2027)</strong> and a former Software Engineering Intern at{' '}
                <strong>DZ Software Engineering PLC</strong> in Addis Ababa. I am writing to express my interest in contributing to your software engineering team, digital product builds, or creative media initiatives.
              </p>
              <p>
                My technical toolkit centers on full-stack JavaScript development using{' '}
                <strong>React.js, Node.js, Express.js, NestJS, MySQL, and Tailwind CSS</strong>. Through projects such as{' '}
                <strong>PLS Electronics</strong>, <strong>Siftno</strong>, <strong>Elshaday Charity Association</strong>, and{' '}
                <strong>AMU-SEMS</strong>, I have practiced turning business requirements into clean, user-friendly interfaces and structured backend workflows.
              </p>
              <p>
                Alongside software development, I bring hands-on creative execution in{' '}
                <strong>graphic branding, logo design, Adobe Premiere Pro video editing, AI-assisted content creation, and digital marketing</strong>—allowing teams and international freelance clients to rely on one collaborative partner from concept through launch.
              </p>
              <p>
                Thank you for considering my application. I welcome the opportunity to discuss how my engineering discipline and creative skills can add immediate value to your goals.
              </p>
              <div className="pt-2">
                <p className="text-xs font-mono uppercase tracking-wider text-[#7C3F1C] dark:text-[#FB923C]">
                  Sincerely,
                </p>
                <p className="font-display font-bold text-lg text-[#23140B] dark:text-white mt-0.5">
                  {PROFILE.name}
                </p>
                <p className="text-xs text-[#7C4A2D] dark:text-orange-100/75">
                  {PROFILE.role}
                </p>
              </div>
            </div>

            {/* Verified Direct Links inside Letter */}
            <div className="pt-5 border-t border-[#E7D8CC] dark:border-[#9A582D]/30 space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-[#7C3F1C] dark:text-[#FB923C]">
                Direct Contact &amp; Verified Profiles
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={PROFILE.contact.phoneHref}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium glass-panel text-[#23140B] dark:text-white hover:border-[#F97316]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#F97316]" />
                  {PROFILE.contact.phoneNumber}
                </a>
                {PROFILE.contact.email && (
                  <a
                    href={`mailto:${PROFILE.contact.email}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium glass-panel text-[#23140B] dark:text-white hover:border-[#F97316]"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#F97316]" />
                    {PROFILE.contact.email}
                  </a>
                )}
                {PROFILE.socials
                  .filter((s) => !s.isPlaceholder)
                  .map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium glass-panel text-[#23140B] dark:text-white hover:border-[#F97316]"
                    >
                      <span className="text-[#F97316]">{getSocialIcon(social.id, 'w-3.5 h-3.5')}</span>
                      {social.label}
                    </a>
                  ))}
              </div>
            </div>
          </motion.article>

          {/* Embedded PDF Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-6 glass-card rounded-3xl p-4 sm:p-6 space-y-4"
          >
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#7C3F1C] dark:text-[#FB923C]">
                <CheckCircle2 className="w-4 h-4 text-[#F97316]" />
                <span>Live PDF Preview</span>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#EA580C] dark:text-[#FB923C] hover:underline"
              >
                Call Me
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[#E7D8CC] dark:border-[#9A582D]/35 bg-white h-[620px]">
              <iframe
                src={cvPdfUrl}
                title="Fikadu Indrias CV Preview"
                className="w-full h-full"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
