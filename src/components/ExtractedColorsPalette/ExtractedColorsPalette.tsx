import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { selectColor } from "@/store/application/application.slice";
import { getTextColor } from "@/utils/app.utils";
import { FinalColor } from "extract-colors/lib/types/Color";
import { CopySimple, DownloadSimple, Check } from "phosphor-react";
import { Dispatch, SetStateAction, useState } from "react";
import styles from "../../styles/ExtractedColorsPalette.module.css";
import Snackbar from "../Snackbar";

const ExtractedColorsPalette = () => {
  const [showSnackbar, setShowSnackbar] = useState<boolean>(false);

  const dispatch = useAppDispatch();

  const { colors, selectedColor } = useAppSelector(
    (state) => state.application
  );
  const [copied, setCopied] = useState(false);

  const copyAll = async () => {
    await navigator.clipboard.writeText(colors.map((color) => color.hex.toUpperCase()).join("\n"));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const downloadCss = () => {
    const css = `:root {\n${colors.map((color, index) => `  --palette-${index + 1}: ${color.hex.toUpperCase()};`).join("\n")}\n}\n`;
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([css], { type: "text/css" }));
    link.download = "pixel-palette.css";
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const copyToClipboard = (
    color: FinalColor,
    setShowSnackbar: Dispatch<SetStateAction<boolean>>
  ) => {
    navigator.clipboard
      .writeText(color.hex)
      .then(() => {
        setShowSnackbar(true);
        dispatch(selectColor({ color: color }));
      })
      .catch((err) => {
        console.error("Could not copy text: ", err);
      });
  };

  return (
    <>
      <div className={styles.card}>
        {colors.length > 0 && <div className={styles.toolbar}><span>Dominant tones</span><div><button type="button" onClick={copyAll}><Check size={15} /> {copied ? "Copied" : "Copy all"}</button><button type="button" onClick={downloadCss}><DownloadSimple size={15} /> Export CSS</button></div></div>}
        <div className={styles.buttonList}>
          {colors.map((color, index) => (
            <button
              key={color.hex}
              type="button"
              aria-label={`Copy ${color.hex.toUpperCase()}`}
              className={styles.button}
              style={{
                backgroundColor: color.hex,
                color: getTextColor(color.hex),
              }}
              onClick={() => copyToClipboard(color, setShowSnackbar)}
            >
              {color.hex.toUpperCase()}
              <CopySimple size={24} weight="regular" />
            </button>
          ))}
        </div>
        {/* <div className={styles.row}>
          <button
            className={styles.actionbtn}
            style={{
              backgroundColor: "var(--primary-color)",
              color: "var(--background-color)",
              boxShadow: "4px 4px 10px rgba(0, 0, 0, 0.35)",
            }}
          >
            Save
            <DownloadSimple size={18} weight="regular" />
          </button>
          <button
            className={styles.actionbtn}
            style={{
              color: "var(--primary-color)",
              backgroundColor: "white",
            }}
          >
            Share
            <Share size={18} weight="regular" />
          </button>
        </div> */}
      </div>
      <Snackbar
        message={`Copied: ${selectedColor?.hex.toUpperCase()}`}
        show={showSnackbar}
        style={{
          backgroundColor: selectedColor?.hex,
          color: selectedColor ? getTextColor(selectedColor.hex) : "#000",
        }}
        onClose={() => setShowSnackbar(false)}
      />
    </>
  );
};

export default ExtractedColorsPalette;
