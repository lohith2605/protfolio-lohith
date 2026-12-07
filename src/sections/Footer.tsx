import { MouseEvent } from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { navLinks, personalInfo } from '../data/portfolioData';
import {
  GithubIcon,
  LinkedinIcon,
  LeetcodeIcon,
  YoutubeIcon,
} from '../components/Icons';
import { scrollToSection } from '../utils/scroll';

export default function Footer() {
  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToSection(href, 80);
  };

  return (
    <footer className="bg-[var(--bg)] text-[var(--text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[var(--border)]">
          {/* Identity */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="inline-flex items-center gap-2.5"
            >
              <span className="w-8 h-8 rounded-lg glass-card border-[var(--border-accent)] flex items-center justify-center font-display text-xs font-bold text-[var(--accent)]">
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
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)] mb-3.5">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors w-fit"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Socials & Back to Top */}
          <div className="md:col-span-3 flex flex-col md:items-end justify-between gap-4">
            <div className="flex items-center gap-2">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-lg glass-card text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--border-accent)] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-lg glass-card text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--border-accent)] transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="p-2.5 rounded-lg glass-card text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--border-accent)] transition-colors"
              >
                <LeetcodeIcon className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="p-2.5 rounded-lg glass-card text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--border-accent)] transition-colors"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email"
                className="p-2.5 rounded-lg glass-card text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--border-accent)] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('#home', 0)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-card text-xs font-medium text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--border-accent)] transition-colors w-fit"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-[var(--accent)]" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--muted)]">
          <p>
            &copy; {new Date().getFullYear()} {personalInfo.fullName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">
            Built with React, Vite, Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
