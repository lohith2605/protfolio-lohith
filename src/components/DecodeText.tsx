import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { EASE_PREMIUM, useAppReducedMotion } from '../utils/motion';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*+<>';

interface DecodeTextProps {
  text: string;
  start?: boolean;
  delayMs?: number;
  durationMs?: number;
  className?: string;
}

export default function DecodeText({
  text,
  start = true,
  delayMs = 400,
  durationMs = 680,
  className = '',
}: DecodeTextProps) {
  const prefersReducedMotion = useAppReducedMotion();
  const [displayText, setDisplayText] = useState<string>(text);
  const [decoding, setDecoding] = useState<boolean>(false);
  const [settled, setSettled] = useState<boolean>(prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayText(text);
      setDecoding(false);
      setSettled(true);
      return;
    }

    if (!start) {
      setDisplayText(text);
      setDecoding(false);
      setSettled(false);
      return;
    }

    setSettled(false);
    setDecoding(false);
    const chars = text.split('');
    const total = chars.length;
    let intervalId = 0;

    const startTimeout = window.setTimeout(() => {
      setDecoding(true);
      const startTime = performance.now();

      const step = () => {
        const elapsed = performance.now() - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        const lockedCount = Math.floor(progress * total);

        let next = '';
        for (let i = 0; i < total; i++) {
          const ch = chars[i];
          if (ch === ' ' || i < lockedCount || progress >= 1) {
            next += ch;
          } else {
            next += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
          }
        }
        setDisplayText(next);

        if (progress >= 1) {
          window.clearInterval(intervalId);
          setDisplayText(text);
          setDecoding(false);
          setSettled(true);
        }
      };

      step();
      intervalId = window.setInterval(step, 34);
    }, delayMs);

    return () => {
      window.clearTimeout(startTimeout);
      window.clearInterval(intervalId);
    };
  }, [text, start, delayMs, durationMs, prefersReducedMotion]);

  const words = text.split(' ');
  let charOffset = 0;

  return (
    <span
      aria-label={text}
      className={`relative inline-block overflow-hidden pb-1.5 -mb-1.5 ${className}`}
    >
      {settled || prefersReducedMotion ? (
        <span aria-hidden="true" className="text-accent-gradient">
          {text}
        </span>
      ) : (
        <span aria-hidden="true" className="inline">
          {words.map((word, wIdx) => {
            const wordStart = charOffset;
            charOffset += word.length + 1;
            const letters = word.split('');
            return (
              <span key={`${word}-${wIdx}`}>
                {wIdx > 0 ? ' ' : null}
                <span className="inline-block whitespace-nowrap">
                  {letters.map((realChar, cIdx) => {
                    const globalIdx = wordStart + cIdx;
                    const animChar = decoding
                      ? displayText[globalIdx] ?? realChar
                      : realChar;
                    return (
                      <span key={cIdx} className="relative inline-block">
                        <span className="opacity-0 select-none pointer-events-none">
                          {realChar}
                        </span>
                        {decoding && (
                          <span className="absolute inset-0 flex items-center justify-center text-accent-gradient">
                            {animChar}
                          </span>
                        )}
                      </span>
                    );
                  })}
                </span>
              </span>
            );
          })}
        </span>
      )}

      {/* One-time diagonal shine sweep using theme gradient variables */}
      {settled && !prefersReducedMotion && (
        <motion.span
          aria-hidden="true"
          initial={{ x: '-125%', opacity: 0.9 }}
          animate={{ x: '140%', opacity: 0 }}
          transition={{ duration: 0.78, ease: EASE_PREMIUM }}
          style={{
            background:
              'linear-gradient(112deg, transparent 20%, var(--accent-champagne, var(--accent)) 46%, var(--text) 52%, transparent 80%)',
          }}
          className="pointer-events-none absolute inset-y-0 w-1/2 skew-x-[-18deg] opacity-40 mix-blend-screen will-change-transform"
        />
      )}
    </span>
  );
}
