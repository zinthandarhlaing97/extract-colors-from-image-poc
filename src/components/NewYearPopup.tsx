"use client";

import { CSSProperties, useCallback, useEffect, useRef, useState } from "react";
import styles from "../styles/NewYearPopup.module.css";
import { COUNTDOWN_SECONDS, isNewYearPreview, isNewYearWeek, onNewYearCountdown } from "../utils/newYear";

// One paint card per second, in the site's own muted tones.
const SWATCHES = [
  { hex: "#3D5948", ink: "#FAF8F1" },
  { hex: "#CBA968", ink: "#28352B" },
  { hex: "#B5634A", ink: "#FAF8F1" },
  { hex: "#A9B99C", ink: "#28352B" },
  { hex: "#56758A", ink: "#FAF8F1" },
];

const storageKey = (year: number) => `pixel-palette-new-year-${year}`;

const PaintCard = ({ value, color, className, style }: { value: string; color: number; className: string; style?: CSSProperties }) => {
  const { hex, ink } = SWATCHES[color % SWATCHES.length];
  return (
    <div className={`${styles.card} ${className}`} style={style}>
      <b style={{ background: hex, color: ink }}>{value}</b>
      <small>{hex}</small>
    </div>
  );
};

// Looks random but never changes, so the pieces hold still when the popup re-renders.
const scatter = (index: number, salt: number) => {
  const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
};

const CONFETTI_PIECES = 70;
const CONFETTI_SHAPES = [styles.paper, styles.dot, styles.strip];

const Confetti = () => (
  <div className={styles.confetti}>
    {Array.from({ length: CONFETTI_PIECES }, (_, index) => (
      <i
        key={index}
        className={CONFETTI_SHAPES[index % CONFETTI_SHAPES.length]}
        style={{
          left: `${((index + scatter(index, 1)) / CONFETTI_PIECES) * 100}%`,
          background: SWATCHES[Math.floor(scatter(index, 2) * SWATCHES.length)].hex,
          animationDelay: `${(scatter(index, 3) * 3.5).toFixed(2)}s`,
          animationDuration: `${(3.6 + scatter(index, 4) * 2.4).toFixed(2)}s`,
          "--drift": `${Math.round(scatter(index, 5) * 70 - 35)}px`,
          "--spin": `${Math.round(scatter(index, 6) * 720 - 360)}deg`,
        } as CSSProperties}
      />
    ))}
  </div>
);

const NewYearPopup = () => {
  // The moment the countdown reaches zero; null while the popup is closed.
  const [target, setTarget] = useState<number | null>(null);
  const [year, setYear] = useState(0);
  const [count, setCount] = useState(COUNTDOWN_SECONDS);
  const dialogRef = useRef<HTMLElement>(null);
  const isOpen = target !== null;

  const closePopup = useCallback(() => {
    if (!isNewYearPreview()) window.localStorage.setItem(storageKey(year), "dismissed");
    setTarget(null);
  }, [year]);

  useEffect(() => {
    const open = (newYear: number, zero: number) => {
      setYear(newYear);
      setCount(Math.max(0, Math.ceil((zero - Date.now()) / 1000)));
      setTarget(zero);
    };

    const now = new Date();
    const currentYear = now.getFullYear();
    const countFromNow = () => Date.now() + COUNTDOWN_SECONDS * 1000;

    if (isNewYearPreview()) {
      open(now.getMonth() === 0 ? currentYear : currentYear + 1, countFromNow());
      return;
    }

    if (isNewYearWeek(now) && window.localStorage.getItem(storageKey(currentYear)) !== "dismissed") {
      open(currentYear, countFromNow());
      return;
    }

    return onNewYearCountdown((midnight) => open(currentYear + 1, midnight));
  }, []);

  useEffect(() => {
    if (target === null) return;
    let timer: number;

    const tick = () => {
      const remaining = target - Date.now();
      const next = Math.max(0, Math.ceil(remaining / 1000));
      setCount(next);
      if (next > 0) timer = window.setTimeout(tick, remaining - (next - 1) * 1000);
    };

    tick();
    return () => window.clearTimeout(timer);
  }, [target]);

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const celebrating = count === 0;

  return (
    <div className={styles.backdrop}>
      <section ref={dialogRef} tabIndex={-1} className={styles.dialog} role="dialog" aria-modal="true" aria-label={`Happy New Year ${year}`}>
        <button className={styles.close} type="button" onClick={closePopup} aria-label="Close New Year greeting">×</button>
        <div className={styles.panel} aria-hidden="true">
          {celebrating ? (
            <>
              <Confetti />
              <div className={styles.year}>
                {String(year).split("").map((digit, index) => (
                  <PaintCard key={index} value={digit} color={index} className={styles.digit} style={{ animationDelay: `${index * 0.1}s` }} />
                ))}
              </div>
            </>
          ) : (
            <div className={styles.deck}>
              {Array.from({ length: COUNTDOWN_SECONDS }, (_, index) => {
                const value = index + 1;
                const depth = count - value;
                return (
                  <PaintCard
                    key={value}
                    value={String(value)}
                    color={COUNTDOWN_SECONDS - value}
                    className={depth < 0 ? styles.dealt : styles.stacked}
                    style={{ zIndex: value, "--depth": Math.max(0, depth) } as CSSProperties}
                  />
                );
              })}
            </div>
          )}
        </div>
        <div className={styles.message} aria-live="polite">
          {celebrating ? (
            <>
              <span className={styles.eyebrow}><span aria-hidden="true">✦</span> HAPPY NEW YEAR <span aria-hidden="true">✦</span></span>
              <h2>Here’s to a<br /><em>colorful {year}.</em></h2>
              <p>May the new year bring you good health, happy days, and plenty of fresh inspiration.</p>
              <button className={styles.dismiss} type="button" onClick={closePopup}>Back to the palette</button>
              <span className={styles.signature}>With love, Pixel Palette</span>
            </>
          ) : (
            <>
              <span className={styles.eyebrow}>ALMOST THERE</span>
              <h2>A fresh palette<br /><em>is on its way.</em></h2>
              <p>{year} begins in <strong className={styles.number}>{count}</strong></p>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default NewYearPopup;
