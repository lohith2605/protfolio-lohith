import { useState, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Loader2,
  Copy,
  Check,
  X,
} from 'lucide-react';
import { personalInfo, contactConfig } from '../data/portfolioData';
import SectionHeader from '../components/SectionHeader';
import {
  GithubIcon,
  LinkedinIcon,
  LeetcodeIcon,
  YoutubeIcon,
} from '../components/Icons';
import {
  createFadeUpVariants,
  createSlideVariants,
  DURATION_REDUCED_FADE,
  useAppReducedMotion,
  VIEWPORT_REVEAL,
} from '../utils/motion';

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function Contact() {
  const prefersReducedMotion = useAppReducedMotion();

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{ open: boolean; text: string }>({
    open: false,
    text: '',
  });
  const [copied, setCopied] = useState(false);

  const showToast = (text: string) => {
    setToast({ open: true, text });
    window.setTimeout(() => {
      setToast((prev) => ({ ...prev, open: false }));
    }, 5000);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (
      !form.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);

    try {
      if (contactConfig.formspreeEndpoint) {
        const res = await fetch(contactConfig.formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            message: form.message,
          }),
        });
        if (!res.ok) throw new Error('Submission failed');
        showToast('Message sent! Thank you for reaching out — I will reply soon.');
      } else {
        // Fallback mailto dispatch when Formspree ID is not yet added
        const mailto = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
          `[Portfolio] Message from ${form.name}`
        )}&body=${encodeURIComponent(
          `From: ${form.name} (${form.email})\n\n${form.message}`
        )}`;
        await new Promise((r) => setTimeout(r, 500));
        window.location.href = mailto;
        showToast(
          `Opening your email app to send directly to ${personalInfo.email}.`
        );
      }

      setForm({ name: '', email: '', message: '' });
      setErrors({});
    } catch {
      showToast(`Could not send automatically. Please email ${personalInfo.email}.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 md:py-28 bg-[var(--surface)] border-b border-[var(--border)] overflow-hidden"
    >
      {/* Floating Success Toast */}
      <AnimatePresence>
        {toast.open && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.25 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[min(92vw,440px)] p-4 rounded-2xl glass-card border-[var(--border-accent)] shadow-glow flex items-start gap-3"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[var(--text)] flex-1 leading-relaxed">
              {toast.text}
            </p>
            <button
              type="button"
              onClick={() => setToast((prev) => ({ ...prev, open: false }))}
              aria-label="Dismiss notification"
              className="text-[var(--muted)] hover:text-[var(--text)]"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="07 / Contact"
          title={contactConfig.heading}
          description={contactConfig.subheading}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Direct Channels */}
          <motion.div
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: prefersReducedMotion ? 0.04 : 0.12,
                  delayChildren: prefersReducedMotion ? 0 : 0.05,
                },
              },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_REVEAL}
            className="lg:col-span-5 space-y-4"
          >
            <motion.div
              variants={createSlideVariants(prefersReducedMotion, 'left', 26, 0.7)}
              className="p-6 rounded-2xl glass-card glass-card-hover space-y-4"
            >
              <div className="p-3.5 rounded-xl bg-[var(--bg)]/70 border border-[var(--border)] hover:border-[var(--border-accent)] transition-colors flex items-center justify-between gap-3">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <div className="p-2.5 rounded-lg bg-[var(--glow-soft)] text-[var(--accent)] transition-transform duration-200 group-hover:scale-110">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
                      Email
                    </p>
                    <p className="text-sm font-semibold text-[var(--text)] truncate group-hover:text-[var(--accent)] transition-colors">
                      {personalInfo.email}
                    </p>
                  </div>
                </a>

                <motion.button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                  className="p-2 rounded-lg glass-card text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--border-accent)] flex-shrink-0 transition-colors"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </motion.button>
              </div>

              <div className="group p-3.5 rounded-xl bg-[var(--bg)]/70 border border-[var(--border)] hover:border-[var(--border-accent)] transition-colors flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-[var(--glow-soft)] text-[var(--accent)] transition-transform duration-200 group-hover:scale-110">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-[var(--text)]">
                    {personalInfo.location}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Social Channels Card */}
            <motion.div
              variants={createSlideVariants(prefersReducedMotion, 'left', 26, 0.7)}
              className="p-5 rounded-2xl glass-card glass-card-hover flex items-center justify-between gap-4"
            >
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                Socials
              </span>
              <div className="flex items-center gap-2">
                {[
                  { label: 'GitHub', href: personalInfo.socials.github, Icon: GithubIcon },
                  { label: 'LinkedIn', href: personalInfo.socials.linkedin, Icon: LinkedinIcon },
                  { label: 'LeetCode', href: personalInfo.socials.leetcode, Icon: LeetcodeIcon },
                  { label: 'YouTube', href: personalInfo.socials.youtube, Icon: YoutubeIcon },
                ].map(({ label, href, Icon }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.08 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                    transition={{ duration: 0.18 }}
                    className="p-2.5 rounded-xl bg-[var(--bg)]/80 border border-[var(--border)] text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--border-accent)] hover:shadow-glow transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Slide-Up Glass Form with Floating Labels & Focus Glow */}
          <div className="lg:col-span-7">
            <motion.form
              onSubmit={handleSubmit}
              noValidate
              variants={{
                ...createFadeUpVariants(prefersReducedMotion, 36, 0.72, 0.97),
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.72,
                    ease: [0.22, 1, 0.36, 1],
                    staggerChildren: prefersReducedMotion ? 0.05 : 0.1,
                    delayChildren: prefersReducedMotion ? 0 : 0.12,
                  },
                },
              }}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_REVEAL}
              className="p-6 sm:p-8 rounded-2xl glass-card space-y-6"
            >
              {/* Floating Label: Name */}
              <motion.div variants={createFadeUpVariants(prefersReducedMotion, 22, 0.6, 0.99)}>
                <div className="relative">
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder=" "
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    className={`floating-field peer w-full px-4 pt-6 pb-2.5 rounded-xl bg-[var(--bg)]/80 border text-sm text-[var(--text)] transition-all focus:outline-none focus:border-[var(--accent)] focus:shadow-glow ${
                      errors.name ? 'border-rose-500/70' : 'border-[var(--border)]'
                    }`}
                  />
                  <label
                    htmlFor="contact-name"
                    className="floating-label pointer-events-none absolute left-4 top-4 text-sm text-[var(--muted)] origin-left transition-all duration-200"
                  >
                    Your Name
                  </label>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 right-4 bottom-0 h-[1.5px] rounded-full bg-[var(--accent)] scale-x-0 peer-focus:scale-x-100 origin-center transition-transform duration-300"
                  />
                </div>
                {errors.name && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                )}
              </motion.div>

              {/* Floating Label: Email */}
              <motion.div variants={createFadeUpVariants(prefersReducedMotion, 22, 0.6, 0.99)}>
                <div className="relative">
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder=" "
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    className={`floating-field peer w-full px-4 pt-6 pb-2.5 rounded-xl bg-[var(--bg)]/80 border text-sm text-[var(--text)] transition-all focus:outline-none focus:border-[var(--accent)] focus:shadow-glow ${
                      errors.email ? 'border-rose-500/70' : 'border-[var(--border)]'
                    }`}
                  />
                  <label
                    htmlFor="contact-email"
                    className="floating-label pointer-events-none absolute left-4 top-4 text-sm text-[var(--muted)] origin-left transition-all duration-200"
                  >
                    Email Address
                  </label>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 right-4 bottom-0 h-[1.5px] rounded-full bg-[var(--accent)] scale-x-0 peer-focus:scale-x-100 origin-center transition-transform duration-300"
                  />
                </div>
                {errors.email && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                )}
              </motion.div>

              {/* Floating Label: Message */}
              <motion.div variants={createFadeUpVariants(prefersReducedMotion, 22, 0.6, 0.99)}>
                <div className="relative">
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder=" "
                    value={form.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    className={`floating-field peer w-full px-4 pt-6 pb-2.5 rounded-xl bg-[var(--bg)]/80 border text-sm text-[var(--text)] transition-all focus:outline-none focus:border-[var(--accent)] focus:shadow-glow resize-y ${
                      errors.message ? 'border-rose-500/70' : 'border-[var(--border)]'
                    }`}
                  />
                  <label
                    htmlFor="contact-message"
                    className="floating-label pointer-events-none absolute left-4 top-4 text-sm text-[var(--muted)] origin-left transition-all duration-200"
                  >
                    Your Message
                  </label>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 right-4 bottom-0 h-[1.5px] rounded-full bg-[var(--accent)] scale-x-0 peer-focus:scale-x-100 origin-center transition-transform duration-300"
                  />
                </div>
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                )}
              </motion.div>

              <motion.div variants={createFadeUpVariants(prefersReducedMotion, 18, 0.58, 0.99)}>
                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold bg-[var(--accent)] text-[var(--accent-contrast)] shadow-glow hover:opacity-90 transition-opacity disabled:opacity-60 gold-metallic-btn"
                >
                  {submitting ? (
                    <>
                      <Loader2 className={`w-4 h-4 ${prefersReducedMotion ? '' : 'animate-spin'}`} />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send
                        className={`w-4 h-4 ${
                          prefersReducedMotion
                            ? ''
                            : 'transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                        }`}
                      />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>
              </motion.div>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
