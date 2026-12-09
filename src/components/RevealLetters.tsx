import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { DURATION_REDUCED_FADE, EASE_PREMIUM, useAppReducedMotion } from '../utils/motion';

interface RevealLettersProps {
  firstWord: string;
  secondWord: string;
  start?: boolean;
  firstWordDelay?: number;
  secondWordDelay?: number;
  shineDelay?: number;
}

// Diagonal specular sweep using only theme --text and --accent so Blue & Gold themes stay cohesive
const GRADIENT_BG =
  'linear-gradient(135deg, var(--text) 6%, var(--accent) 33%, var(--accent) 44%, var(--text) 50%, var(--accent) 56%, var(--text) 68%, var(--accent) 92%)';

export default function RevealLetters({
  firstWord,
  secondWord,
  start = true,
  firstWordDelay = 0.4,
  secondWordDelay = 0.7,
  shineDelay = 1.5,
}: RevealLettersProps) {
  const prefersReducedMotion = useAppReducedMotion();
  const [secondSettled, setSecondSettled] = useState<boolean>(prefersReducedMotion);

  const firstLetters = firstWord.split('');
  const secondLetters = secondWord.split('');

  useEffect(() => {
    if (prefersReducedMotion) {
      setSecondSettled(true);
      return;
    }
    if (!start) {
      setSecondSettled(false);
      return;
    }

    // Wait until the final letter of secondWord finishes its 0.7s reveal (0.7 + 6*0.045 + 0.7 ≈ 1.67s)
    // or swap right after 1.68s and trigger the single diagonal shine sweep cleanly
    const totalMs = Math.max(
      Math.round(shineDelay * 1000),
      Math.round((secondWordDelay + Math.max(0, secondLetters.length - 1) * 0.045 + 0.7) * 1000)
    );
    const timer = window.setTimeout(() => {
      setSecondSettled(true);
    }, totalMs);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion, start, secondWordDelay, secondLetters.length, shineDelay]);

  const fullName = `${firstWord} ${secondWord}`;

  if (prefersReducedMotion) {
    return (
      <motion.span
        aria-label={fullName}
        initial={{ opacity: 0 }}
        animate={start ? { opacity: 1 } : { opacity: 0 }}
        transition={{
          duration: DURATION_REDUCED_FADE,
          delay: firstWordDelay,
          ease: EASE_PREMIUM,
        }}
        className="inline-flex flex-wrap items-baseline justify-center lg:justify-start gap-x-[0.26em]"
      >
        <span aria-hidden="true" className="text-[var(--text)]">
          {firstWord}
        </span>
        <span aria-hidden="true" className="text-accent-gradient">
          {secondWord}
        </span>
      </motion.span>
    );
  }

  return (
    <span aria-label={fullName} className="inline-flex flex-wrap items-baseline justify-center lg:justify-start gap-x-[0.26em]">
      {/* Word 1: "Lohith" */}
      <span
        aria-hidden="true"
        className="relative inline-block whitespace-nowrap overflow-hidden align-bottom px-1 -mx-1 pt-1 -mt-1 pb-3 -mb-3"
      >
        <span className="opacity-0 select-none pointer-events-none">{firstWord}</span>
        <span className="absolute inset-0 px-1 pt-1 pb-3 inline-flex items-baseline">
          {firstLetters.map((char, idx) => (
            <motion.span
              key={idx}
              initial={
                prefersReducedMotion
                  ? { y: '0%', opacity: 1, filter: 'none' }
                  : { y: '110%', opacity: 0, filter: 'blur(8px)' }
              }
              animate={
                start || prefersReducedMotion
                  ? { y: '0%', opacity: 1, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }
                  : { y: '110%', opacity: 0, filter: 'blur(8px)' }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.7,
                delay: prefersReducedMotion ? 0 : firstWordDelay + idx * 0.045,
                ease: EASE_PREMIUM,
              }}
              className="inline-block text-[var(--text)] will-change-transform"
            >
              {char}
            </motion.span>
          ))}
        </span>
      </span>

      {/* Word 2: "Basetti" + single diagonal shine sweep via background-position */}
      <span
        aria-hidden="true"
        className="relative inline-block whitespace-nowrap overflow-hidden align-bottom px-1.5 -mx-1.5 pt-1 -mt-1 pb-3 -mb-3"
      >
        {/* Width-reserving spacer + unified gradient shine target once settled */}
        <motion.span
          style={{
            backgroundImage: GRADIENT_BG,
            backgroundSize: '260% 100%',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
          initial={{ backgroundPosition: '100% 50%' }}
          animate={
            secondSettled
              ? { backgroundPosition: ['100% 50%', '0% 50%'] }
              : { backgroundPosition: '100% 50%' }
          }
          transition={{
            duration: 0.8,
            ease: EASE_PREMIUM,
          }}
          className={
            secondSettled
              ? 'inline-block opacity-100'
              : 'inline-block opacity-0 select-none pointer-events-none'
          }
        >
          {secondWord}
        </motion.span>

        {/* Letter-by-letter masked blur rise before unified shine */}
        {!secondSettled && (
          <span className="absolute inset-0 px-1.5 pt-1 pb-3 inline-flex items-baseline pointer-events-none">
            {secondLetters.map((char, idx) => (
              <motion.span
                key={idx}
                initial={{ y: '110%', opacity: 0, filter: 'blur(8px)' }}
                animate={
                  start
                    ? { y: '0%', opacity: 1, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }
                    : { y: '110%', opacity: 0, filter: 'blur(8px)' }
                }
                transition={{
                  duration: 0.7,
                  delay: secondWordDelay + idx * 0.045,
                  ease: EASE_PREMIUM,
                }}
                className="inline-block text-accent-gradient will-change-transform"
              >
                {char}
              </motion.span>
            ))}
          </span>
        )}
      </span>
    </span>
  );
}
