"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "../styles/ChristmasWishPopup.module.css";
import { isNewYearPreview, onNewYearCountdown } from "../utils/newYear";

const ChristmasWishPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closePopup = useCallback(() => {
    const year = new Date().getFullYear();
    window.localStorage.setItem(`pixel-palette-christmas-wish-${year}`, "dismissed");
    setIsOpen(false);
  }, []);

  useEffect(() => {
    const now = new Date();
    if (now.getMonth() !== 11 || isNewYearPreview()) return;

    const storageKey = `pixel-palette-christmas-wish-${now.getFullYear()}`;
    if (window.localStorage.getItem(storageKey) !== "dismissed") {
      setIsOpen(true);
    }

    // Make way for the New Year countdown if the page is still open at midnight.
    return onNewYearCountdown(() => setIsOpen(false));
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePopup();
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, closePopup]);

  if (!isOpen) return null;

  return (
    <div className={styles.backdrop} onMouseDown={(event) => event.target === event.currentTarget && closePopup()}>
      <section className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="christmas-title" aria-describedby="christmas-wish">
        <button ref={closeButtonRef} className={styles.close} type="button" onClick={closePopup} aria-label="Close Christmas greeting">×</button>
        <div className={styles.photoWrap}>
          <Image className={styles.photo} src="/christmas-tree.svg" alt="An illustrated evergreen tree with ornaments and warm lights" fill sizes="(max-width: 620px) 100vw, 380px" priority />
          <span className={styles.photoTag}>A SEASONAL GREETING</span>
        </div>
        <div className={styles.message}>
          <span className={styles.eyebrow}><span aria-hidden="true">✦</span> MERRY CHRISTMAS <span aria-hidden="true">✦</span></span>
          <h2 id="christmas-title">Wishing you a<br /><em>colorful season.</em></h2>
          <p id="christmas-wish">May your Christmas bring warmth, joy, and moments worth remembering.</p>
          <button className={styles.dismiss} type="button" onClick={closePopup}>Back to the palette</button>
          <span className={styles.signature}>With love, Pixel Palette</span>
        </div>
      </section>
    </div>
  );
};

export default ChristmasWishPopup;
