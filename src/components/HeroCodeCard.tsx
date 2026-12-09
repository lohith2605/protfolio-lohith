import { useEffect, useState } from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';
import { useTilt } from '../hooks/useTilt';
import { DURATION_REDUCED_FADE, EASE_PREMIUM, useAppReducedMotion } from '../utils/motion';

interface HeroCodeCardProps {
  start: boolean;
  delayMs?: number;
  scrollYProgress: MotionValue<number>;
  isHeroInView: boolean;
}

const CODE_LINES = [
  'const lohith = {',
  '  role: "Full Stack Developer",',
  '  stack: ["React", "Node", "MongoDB"],',
  '  learning: "AI & ML",',
  '  openToWork: true',
  '};',
];

const FULL_CODE = CODE_LINES.join('\n');

interface CodeToken {
  text: string;
  tone: 'keyword' | 'key' | 'string' | 'muted' | 'text';
}

function tokenizeLine(line: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  const regex =
    /("[^"]*"|\b(?:const|true|false)\b|\b(?:lohith|role|stack|learning|openToWork)\b|[{}[\]:,=;])/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ text: line.slice(lastIndex, match.index), tone: 'text' });
    }
    const val = match[0];
    if (val.startsWith('"')) {
      tokens.push({ text: val, tone: 'string' });
    } else if (val === 'const' || val === 'true' || val === 'false') {
      tokens.push({ text: val, tone: 'keyword' });
    } else if (/^[a-zA-Z]+$/.test(val)) {
      tokens.push({ text: val, tone: 'key' });
    } else {
      tokens.push({ text: val, tone: 'muted' });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push({ text: line.slice(lastIndex), tone: 'text' });
  }
  return tokens;
}

function renderColoredCode(text: string) {
  const lines = text.split('\n');
  return lines.map((line, lIdx) => {
    const tokens = tokenizeLine(line);
    return (
      <div key={lIdx} className="leading-[1.65] whitespace-pre">
        {tokens.length === 0 ? '\u00A0' : null}
        {tokens.map((tok, tIdx) => {
          if (tok.tone === 'keyword') {
            return (
              <span key={tIdx} className="text-[var(--accent)] font-semibold">
                {tok.text}
              </span>
            );
          }
          if (tok.tone === 'string') {
            return (
              <span
                key={tIdx}
                style={{ color: 'var(--accent-champagne, var(--accent))' }}
                className="opacity-95"
              >
                {tok.text}
              </span>
            );
          }
          if (tok.tone === 'muted') {
            return (
              <span key={tIdx} className="text-[var(--muted)]">
                {tok.text}
              </span>
            );
          }
          return (
            <span key={tIdx} className="text-[var(--text)]">
              {tok.text}
            </span>
          );
        })}
      </div>
    );
  });
}

export default function HeroCodeCard({
  start,
  delayMs = 2000,
  scrollYProgress,
  isHeroInView,
}: HeroCodeCardProps) {
  const prefersReducedMotion = useAppReducedMotion();
  const { tilt, handlers } = useTilt(5);
  const [typedLength, setTypedLength] = useState<number>(
    prefersReducedMotion ? FULL_CODE.length : 0
  );
  const [isDesktop, setIsDesktop] = useState(false);

  const chipReactY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const chipNodeY = useTransform(scrollYProgress, [0, 1], [0, 24]);
  const chipMongoY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px) and (pointer: fine)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedLength(FULL_CODE.length);
      return;
    }
    if (!start) {
      setTypedLength(0);
      return;
    }

    let timer = 0;
    const delayTimer = window.setTimeout(() => {
      timer = window.setInterval(() => {
        setTypedLength((prev) => {
          if (prev >= FULL_CODE.length) {
            window.clearInterval(timer);
            return FULL_CODE.length;
          }
          return Math.min(FULL_CODE.length, prev + 3);
        });
      }, 10);
    }, delayMs);

    return () => {
      window.clearTimeout(delayTimer);
      window.clearInterval(timer);
    };
  }, [start, delayMs, prefersReducedMotion]);

  const displayedCode = FULL_CODE.slice(0, typedLength);
  const isTyping = !prefersReducedMotion && typedLength > 0 && typedLength < FULL_CODE.length;

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? { opacity: 0, x: 0 }
          : { opacity: 0, x: 40 }
      }
      animate={
        start
          ? { opacity: 1, x: 0 }
          : { opacity: 0, x: prefersReducedMotion ? 0 : 40 }
      }
      transition={{
        duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.65,
        delay: delayMs / 1000,
        ease: EASE_PREMIUM,
      }}
      className="relative w-full max-w-[460px] ml-auto"
    >
      {/* Floating Tech Chips with Scroll Parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: chipReactY }}
        animate={
          prefersReducedMotion || !isHeroInView
            ? undefined
            : { y: [0, -7, 0] }
        }
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-4 -left-5 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-card border-[var(--border-accent)] shadow-glow will-change-transform"
      >
        <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
        <span className="font-mono text-[11px] font-semibold text-[var(--text)]">
          React
        </span>
      </motion.div>

      <motion.div
        style={prefersReducedMotion ? undefined : { y: chipNodeY }}
        animate={
          prefersReducedMotion || !isHeroInView
            ? undefined
            : { y: [0, 7, 0] }
        }
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="absolute top-14 -right-5 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-card border-[var(--border-accent)] shadow-glow will-change-transform"
      >
        <span className="w-2 h-2 rounded-full bg-[var(--accent)] opacity-85" />
        <span className="font-mono text-[11px] font-semibold text-[var(--text)]">
          Node.js
        </span>
      </motion.div>

      <motion.div
        style={prefersReducedMotion ? undefined : { y: chipMongoY }}
        animate={
          prefersReducedMotion || !isHeroInView
            ? undefined
            : { y: [0, -6, 0] }
        }
        transition={{ duration: 4.9, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
        className="absolute -bottom-4 right-8 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-card border-[var(--border-accent)] shadow-glow will-change-transform"
      >
        <span className="w-2 h-2 rounded-full bg-[var(--accent)] opacity-75" />
        <span className="font-mono text-[11px] font-semibold text-[var(--text)]">
          MongoDB
        </span>
      </motion.div>

      {/* Glass Editor Window with Subtle 3D Tilt on Desktop */}
      <div
        {...(isDesktop && !prefersReducedMotion ? handlers : {})}
        style={{
          transform:
            isDesktop && !prefersReducedMotion
              ? `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`
              : undefined,
        }}
        className="relative rounded-2xl glass-card glass-card-hover border-[var(--border-accent)] shadow-glow overflow-hidden transition-transform duration-150 ease-out"
      >
        {/* Cursor spotlight */}
        {isDesktop && !prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: tilt.isHovered ? 1 : 0,
              background: `radial-gradient(320px circle at ${tilt.spotlightX}% ${tilt.spotlightY}%, var(--glow-soft), transparent 55%)`,
            }}
          />
        )}

        {/* Editor Window Header */}
        <div className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-[var(--border)] bg-[var(--surface)]/75">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)] opacity-85" />
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--muted)] opacity-50" />
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-accent)] opacity-80" />
          </div>
          <span className="font-mono text-[11px] text-[var(--muted)]">
            lohith.ts
          </span>
        </div>

        {/* Code Body (width & height reserved via hidden spacer) */}
        <div className="relative z-10 p-5 font-mono text-xs sm:text-[13px] text-left">
          <div aria-hidden="true" className="opacity-0 select-none pointer-events-none">
            {renderColoredCode(FULL_CODE)}
          </div>
          <div className="absolute inset-0 p-5">
            {renderColoredCode(displayedCode)}
            {isTyping && (
              <span
                aria-hidden="true"
                className="inline-block w-[7px] h-[15px] align-middle ml-0.5 bg-[var(--accent)] animate-pulse"
              />
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
