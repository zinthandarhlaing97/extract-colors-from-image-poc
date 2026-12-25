"use client";

import ExtractedResultContent from "@/components/ExtractedResultContent";
import ImageUploadForm from "@/components/ImageUploadForm";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { uploadImage } from "@/store/application/application.slice";
import { extractColors } from "extract-colors";
import { FinalColor } from "extract-colors/lib/types/Color";
import { useEffect } from "react";
import styles from "../styles/page.module.css";

export default function Home() {
  const dispatch = useAppDispatch();
  const { imagePreviewUrl, colors } = useAppSelector((state) => state.application);

  const generateSampleColors = () => {
    const src = "sample.jpg";

    extractColors(src)
      .then((data: FinalColor[]) => {
        dispatch(uploadImage({ url: src, colors: data }));
      })
      .catch(console.error);
  };

  useEffect(() => {
    if (!imagePreviewUrl) generateSampleColors();
  }, [imagePreviewUrl]);

  return (
    <div className={styles.main}>
      <div className={styles.container}>
        <header className={styles.header}>
          <a className={styles.brand} href="#top"><span className={styles.brandMark}>p.</span><span>pixel<span className={styles.brandAccent}>palette</span></span></a>
          <span className={styles.headerNote}>Color inspiration, from your images.</span>
        </header>

        <section className={styles.hero} id="top">
          <div className={styles.eyebrow}><span /> COLOR EXPLORATION TOOL</div>
          <h1>Find the colors<br/><em>hiding</em> in your images.</h1>
          <p>Upload a photo and get a ready-to-use palette in seconds.</p>
        </section>

        <div className={styles.grid}>
          <div className={styles.griditem}>
            <div className={styles.card}>
              <div className={styles.cardLabel}><span>01</span> SOURCE IMAGE</div>
              <ImageUploadForm />
            </div>
          </div>
          <div className={styles.griditem}>
            <div className={styles.card}>
              <div className={styles.cardLabel}><span>02</span> YOUR PALETTE {colors.length > 0 && <b>{colors.length} COLORS</b>}</div>
              <ExtractedResultContent />
            </div>
          </div>
        </div>
        <footer className={styles.footer}>
          <span>Your image stays on your device.</span>
          <span>© {new Date().getFullYear()} Pixel Palette Picker</span>
        </footer>
      </div>
    </div>
  );
}
