"use client";

import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { uploadImage } from "@/store/application/application.slice";
import { extractColors } from "extract-colors";
import { FinalColor } from "extract-colors/lib/types/Color";
import { Image as ImageIcon, ArrowsClockwise } from "phosphor-react";
import { ChangeEvent, DragEvent, useRef, useState } from "react";
import styles from "../../styles/ImageUploadForm.module.css";

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;

const ImageUploadForm = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const dispatch = useAppDispatch();
  const { imagePreviewUrl } = useAppSelector((state) => state.application);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  const processFile = async (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) { setError("Choose an image file to continue."); return; }
    if (file.size > MAX_FILE_SIZE_BYTES) { setError("That image is over 10 MB. Choose a smaller file."); return; }
    setError(""); setBusy(true);
    const url = URL.createObjectURL(file);
    try {
      const colors = await extractColors(url) as FinalColor[];
      dispatch(uploadImage({ url, colors }));
    } catch {
      URL.revokeObjectURL(url);
      setError("We couldn’t read that image. Try another file.");
    } finally { setBusy(false); }
  };

  const onChange = (event: ChangeEvent<HTMLInputElement>) => { void processFile(event.target.files?.[0]); event.target.value = ""; };
  const onDrop = (event: DragEvent<HTMLDivElement>) => { event.preventDefault(); setDragging(false); void processFile(event.dataTransfer.files[0]); };

  return <div className={`${styles.form} ${dragging ? styles.dragging : ""}`} onDragOver={(e) => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={onDrop}>
    <input type="file" ref={inputRef} className={styles.inputFile} onChange={onChange} accept="image/*" />
    {imagePreviewUrl ? <ImageIcon className={styles.icon} size={48} weight="light" aria-hidden="true" /> : <ImageIcon className={styles.icon} size={64} weight="light" aria-hidden="true" />}
    <div className={styles.copy}><h3>{imagePreviewUrl ? "Try another image" : "Drop an image here"}</h3><p>PNG, JPG, WebP or SVG · up to 10 MB</p></div>
    <button type="button" className={styles.button} onClick={() => inputRef.current?.click()} disabled={busy}>{busy ? <><span className={styles.spinner} /> Reading image…</> : imagePreviewUrl ? <><ArrowsClockwise size={18} /> Choose image</> : "Browse files"}</button>
    {error && <p className={styles.error} role="alert">{error}</p>}
    {!error && <span className={styles.hint}>Your image stays in this browser</span>}
  </div>;
};

export default ImageUploadForm;
