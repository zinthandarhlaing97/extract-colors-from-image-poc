import { PaletteRoles } from "@/utils/paletteRoles";
import { CopySimple } from "phosphor-react";
import { useEffect, useRef, useState } from "react";
import styles from "../../styles/PaletteExamples.module.css";

const ROLES = [
  { id: "primary", name: "Primary", getColor: (roles: PaletteRoles) => roles.primary },
  { id: "onPrimary", name: "On primary", getColor: (roles: PaletteRoles) => roles.onPrimary },
  { id: "secondary", name: "Secondary", getColor: (roles: PaletteRoles) => roles.accents[0] },
  { id: "tertiary", name: "Tertiary", getColor: (roles: PaletteRoles) => roles.accents[1] },
  { id: "accent", name: "Accent", getColor: (roles: PaletteRoles) => roles.accents[2] },
  { id: "background", name: "Background", getColor: (roles: PaletteRoles) => roles.background },
  { id: "surface", name: "Surface", getColor: (roles: PaletteRoles) => roles.surface },
  { id: "text", name: "Text", getColor: (roles: PaletteRoles) => roles.text },
  { id: "mutedText", name: "Muted text", getColor: (roles: PaletteRoles) => roles.mutedText },
] as const;

/** Where each role appears in an example. */
export type ThemeUsage = Record<(typeof ROLES)[number]["id"], string>;

interface Props {
  roles: PaletteRoles;
  usage: ThemeUsage;
}

const ThemeDetails = ({ roles, usage }: Props) => {
  const [copiedId, setCopiedId] = useState("");
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async (id: string, hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch (error) {
      console.error("Could not copy text: ", error);
      return;
    }
    setCopiedId(id);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopiedId(""), 1600);
  };

  return (
    <section className={styles.theme} aria-label="Theme colors">
      <h3>Theme</h3>
      <ul>
        {ROLES.map(({ id, name, getColor }) => {
          const hex = getColor(roles).toUpperCase();
          return (
            <li key={id}>
              <button type="button" className={styles.role} aria-label={`Copy ${name} ${hex}`} onClick={() => void copy(id, hex)}>
                <span className={styles.swatch} style={{ backgroundColor: hex }} />
                <span className={styles.roleName}><strong>{name}</strong><small>{usage[id]}</small></span>
                <code>{copiedId === id ? "Copied" : hex}</code>
                <CopySimple size={14} aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>
      <span className={styles.srOnly} role="status">{copiedId && "Copied to clipboard"}</span>
    </section>
  );
};

export default ThemeDetails;
