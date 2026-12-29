import { useAppSelector } from "@/hooks/redux";
import { getPaletteRoles } from "@/utils/paletteRoles";
import { Shuffle } from "phosphor-react";
import { ComponentType, CSSProperties, KeyboardEvent, useEffect, useRef, useState } from "react";
import styles from "../../styles/PaletteExamples.module.css";
import { DashboardExample, MobileExample, PosterExample, WebsiteExample } from "./ExampleMockups";
import { BrandExample, InvitationExample, RoomExample } from "./LifestyleMockups";
import ThemeDetails, { ThemeUsage } from "./ThemeDetails";

const WEBSITE_USAGE: ThemeUsage = {
  primary: "Main button, front hill",
  onPrimary: "Text on the main button",
  secondary: "Tag, artwork backdrop",
  tertiary: "Left hill in the artwork",
  accent: "Right hill in the artwork",
  background: "Page background",
  surface: "Second button",
  text: "Headings, sign-up button",
  mutedText: "Description, menu links",
};

const MOBILE_USAGE: ThemeUsage = {
  primary: "Header, main button, progress",
  onPrimary: "Text on header and button",
  secondary: "Morning walk icon",
  tertiary: "Read a chapter icon",
  accent: "Drink water icon",
  background: "Habit and week cards",
  surface: "App screen",
  text: "Titles, selected filter",
  mutedText: "Details, other filters",
};

const TABS: { id: string; label: string; summary: string; description: string; Example: ComponentType; usage?: ThemeUsage }[] = [
  { id: "invitation", label: "Invitation", summary: "See how your colors look on a party invitation.", description: "Example garden party invitation and envelope using your palette", Example: InvitationExample },
  { id: "brand", label: "Brand kit", summary: "See how your colors look on a logo, business card and shopping bag.", description: "Example bakery logo, business cards and shopping bag using your palette", Example: BrandExample },
  { id: "poster", label: "Poster & social post", summary: "See how your colors look big and bold, side by side.", description: "Example poster and social post using your palette", Example: PosterExample },
  { id: "room", label: "Room interior", summary: "See how your colors look on walls and furniture.", description: "Example living room using your palette", Example: RoomExample },
  { id: "website", label: "Website", summary: "See how your colors look on a web page.", description: "Example website using your palette", Example: WebsiteExample, usage: WEBSITE_USAGE },
  { id: "mobile", label: "Mobile app", summary: "See how your colors look in a phone app.", description: "Example habit tracking app using your palette", Example: MobileExample, usage: MOBILE_USAGE },
  { id: "dashboard", label: "Charts", summary: "See how your colors look in charts and numbers.", description: "Example charts with sample data using your palette", Example: DashboardExample },
];

const PaletteExamples = () => {
  const { colors } = useAppSelector((state) => state.application);
  const [activeIndex, setActiveIndex] = useState(0);
  const [variant, setVariant] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => setVariant(0), [colors]);

  const roles = getPaletteRoles(colors.map((color) => color.hex), variant);
  if (!roles) return null;

  const selectTab = (index: number) => {
    setActiveIndex(index);
    // Small screens show only some tabs, so bring the chosen one into view.
    tabRefs.current[index]?.scrollIntoView({ block: "nearest", inline: "center" });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = TABS.length - 1;
    let next: number;
    if (event.key === "ArrowRight") next = activeIndex === last ? 0 : activeIndex + 1;
    else if (event.key === "ArrowLeft") next = activeIndex === 0 ? last : activeIndex - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;
    event.preventDefault();
    selectTab(next);
    tabRefs.current[next]?.focus({ preventScroll: true });
  };

  const { id, summary, description, Example, usage } = TABS[activeIndex];
  const theme = {
    "--ex-background": roles.background,
    "--ex-surface": roles.surface,
    "--ex-highlight": roles.highlight,
    "--ex-text": roles.text,
    "--ex-muted": roles.mutedText,
    "--ex-primary": roles.primary,
    "--ex-on-primary": roles.onPrimary,
    ...Object.fromEntries(
      roles.accents.flatMap((accent, index) => [
        [`--ex-accent-${index + 1}`, accent],
        [`--ex-on-accent-${index + 1}`, roles.onAccents[index]],
      ])
    ),
  } as CSSProperties;

  return (
    <>
      <div className={styles.toolbar}>
        <div className={styles.tabs} role="tablist" aria-label="Palette examples" onKeyDown={onKeyDown}>
          {TABS.map((tab, index) => (
            <button
              key={tab.id}
              ref={(element) => { tabRefs.current[index] = element; }}
              type="button"
              role="tab"
              id={`example-tab-${tab.id}`}
              aria-selected={index === activeIndex}
              aria-controls="example-panel"
              tabIndex={index === activeIndex ? 0 : -1}
              className={styles.tab}
              onClick={() => selectTab(index)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <button type="button" className={styles.shuffle} onClick={() => setVariant((current) => current + 1)}>
          <Shuffle size={15} aria-hidden="true" /> Shuffle colors
        </button>
      </div>
      <div className={`${styles.example} ${usage ? styles.withTheme : ""}`} role="tabpanel" id="example-panel" aria-labelledby={`example-tab-${id}`} aria-describedby="example-summary" tabIndex={0}>
        <p className={styles.summary} id="example-summary">{summary}</p>
        <div className={styles.preview} style={theme}>
          <div className={styles.stage} role="img" aria-label={description}><Example /></div>
        </div>
        {usage && <ThemeDetails roles={roles} usage={usage} />}
      </div>
    </>
  );
};

export default PaletteExamples;
