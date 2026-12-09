import { MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { navLinks, personalInfo } from '../data/portfolioData';
import {
  GithubIcon,
  LinkedinIcon,
  LeetcodeIcon,
  YoutubeIcon,
} from '../components/Icons';
import { scrollToSection } from '../utils/scroll';
import {
  createFadeUpVariants,
  createStaggerContainer,
  useAppReducedMotion,
  VIEWPORT_FOOTER,
} from '../utils/motion';

export default function Footer() {
  const prefersReducedMotion = useAppReducedMotion();

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToSection(href, 80);
  };

  const socialItems = [
    { label: 'GitHub', href: personalInfo.socials.github, Icon: GithubIcon, external: true },
    { label: 'LinkedIn', href: personalInfo.socials.linkedin, Icon: LinkedinIcon, external: true },
    { label: 'LeetCode', href: personalInfo.socials.leetcode, Icon: LeetcodeIcon, external: true },
    { label: 'YouTube', href: personalInfo.socials.youtube, Icon: YoutubeIcon, external: true },
    { label: 'Email', href: `mailto:${personalInfo.email}`, Icon: Mail, external: false },
  ];

  return (
    <footer className="bg-[var(--bg)] text-[var(--text)]">
      <motion.div
        variants={createStaggerContainer(prefersReducedMotion, 0.12, 0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_FOOTER}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-14"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[var(--border)]">
          {/* Identity */}
          <motion.div
            variants={createFadeUpVariants(prefersReducedMotion, 28, 0.68, 0.98)}
            className="md:col-span-5 space-y-3"
          >
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="group inline-flex items-center gap-2.5"
            >
              <span className="w-8 h-8 rounded-lg glass-card border-[var(--border-accent)] flex items-center justify-center font-display text-xs font-bold text-[var(--accent)] group-hover:shadow-glow transition-shadow">
                {personalInfo.initials}
              </span>
              <span className="font-display text-lg font-bold tracking-tight">
                {personalInfo.fullName}
                <span className="text-[var(--accent)]">.</span>
              </span>
            </a>

            <p className="text-xs sm:text-sm text-[var(--muted)] max-w-md leading-relaxed">
              {personalInfo.roleTitle}
            </p>
            <p className="font-mono text-[11px] text-[var(--muted)]">
              {personalInfo.college} &bull; Class of 2027
            </p>
          </motion.div>

          {/* Quick Navigation */}
          <motion.div
            variants={createFadeUpVariants(prefersReducedMotion, 28, 0.68, 0.98)}
            className="md:col-span-4"
          >
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)] mb-3.5">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="group relative text-[var(--muted)] hover:text-[var(--accent)] transition-colors w-fit pb-0.5"
                >
                  <span>{link.name}</span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 right-0 bottom-0 h-[1.5px] rounded-full bg-[var(--accent)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                  />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Socials */}
          <motion.div
            variants={createFadeUpVariants(prefersReducedMotion, 28, 0.68, 0.98)}
            className="md:col-span-3 flex flex-col md:items-end justify-start gap-4"
          >
            <div className="flex items-center gap-2">
              {socialItems.map(({ label, href, Icon, external }) => (
                <motion.a
                  key={label}
                  href={href}
                  {...(external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  aria-label={label}
                  whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.07 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                  transition={{ duration: 0.18 }}
                  className="p-2.5 rounded-lg glass-card text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--border-accent)] hover:shadow-glow transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={createFadeUpVariants(prefersReducedMotion, 20, 0.65, 0.99)}
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--muted)]"
        >
          <p>
            &copy; {new Date().getFullYear()} {personalInfo.fullName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">
            Built with React, Vite, Tailwind CSS &amp; Framer Motion
          </p>
        </motion.div>
      </motion.div>
    </footer>
  );
}
