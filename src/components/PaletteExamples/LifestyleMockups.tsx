import styles from "../../styles/PaletteExamples.module.css";

const PRIMARY = "var(--ex-primary)";
const SECONDARY = "var(--ex-accent-1)";
const TERTIARY = "var(--ex-accent-2)";
const ACCENT = "var(--ex-accent-3)";
const BACKGROUND = "var(--ex-background)";
const SURFACE = "var(--ex-surface)";
const HIGHLIGHT = "var(--ex-highlight)";
const TEXT = "var(--ex-text)";

const SHADE = "#000";
const LIGHT = "#fff";

const Leaf = ({ x, y, angle, length }: { x: number; y: number; angle: number; length: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${length / 100})`}>
    <path d="M0 0C-30-26-30-72 0-100C30-72 30-26 0 0z" fill={ACCENT} />
    <path d="M0 0C30-26 30-72 0-100z" fill={SHADE} opacity=".13" />
    <path d="M0 0V-88M0-24l-15-14M0-24l15-14M0-48l-16-14M0-48l16-14" fill="none" stroke={LIGHT} strokeOpacity=".4" strokeWidth="2" strokeLinecap="round" />
  </g>
);

const Curtain = ({ flip }: { flip?: boolean }) => (
  <g transform={flip ? "translate(292 0) scale(-1 1)" : undefined}>
    <path d="M52 48h50c2 78-8 142-24 196q-7 6-13 0t-13 0z" fill={TERTIARY} />
    <path d="M64 48h9c1 80-1 140-8 198q-4 1-6-1c5-60 6-120 5-197zM86 48h16c2 78-8 142-24 196l-5 3c10-62 14-122 13-199z" fill={SHADE} opacity=".16" />
  </g>
);

export const RoomExample = () => (
  <svg className={styles.room} viewBox="0 0 800 470" preserveAspectRatio="xMidYMid slice">
    <defs>
      <clipPath id="room-view"><rect x="84" y="62" width="124" height="152" /></clipPath>
      <clipPath id="room-cushion"><rect x="-29" y="-29" width="58" height="58" rx="11" /></clipPath>
      <radialGradient id="room-glow"><stop offset="0" stopColor={LIGHT} stopOpacity=".5" /><stop offset="1" stopColor={LIGHT} stopOpacity="0" /></radialGradient>
    </defs>

    {/* Wall with panelling */}
    <rect width="800" height="352" fill={SECONDARY} />
    <rect y="262" width="800" height="90" fill={SHADE} opacity=".09" />
    <path d="M0 262h800" stroke={LIGHT} strokeOpacity=".45" strokeWidth="4" />
    <path d="M14 276h142v54H14zM172 276h142v54H172zM330 276h142v54H330zM488 276h142v54H488zM646 276h140v54H646z" fill="none" stroke={LIGHT} strokeOpacity=".22" strokeWidth="2" />

    {/* Wood floor */}
    <rect y="350" width="800" height="120" fill={BACKGROUND} />
    <path d="M0 372h800M0 400h800M0 434h800M120 350l-12 22M330 350l-3 22M560 350l6 22M720 350l14 22M50 372l-24 28M236 372l-12 28M640 372l14 28M150 400l-22 34M700 400l24 34M60 434l-34 36M330 434l-6 36M560 434l12 36" fill="none" stroke={TEXT} strokeOpacity=".16" strokeWidth="1.5" />
    <rect y="340" width="800" height="12" fill={SURFACE} />
    <rect y="352" width="800" height="5" fill={SHADE} opacity=".1" />

    {/* Window with a view */}
    <rect x="74" y="52" width="144" height="172" rx="3" fill={SURFACE} />
    <g clipPath="url(#room-view)">
      <rect x="84" y="62" width="124" height="152" fill={ACCENT} />
      <rect x="84" y="62" width="124" height="152" fill={LIGHT} opacity=".68" />
      <circle cx="168" cy="102" r="15" fill={PRIMARY} />
      <path d="M76 176c30-34 62-30 92-6s40 10 50 4v50H76z" fill={ACCENT} opacity=".6" />
      <path d="M76 200c40-24 90-20 140-2v26H76z" fill={ACCENT} />
    </g>
    <path d="M146 62v152M84 138h124" stroke={SURFACE} strokeWidth="6" />
    <rect x="66" y="221" width="160" height="9" rx="2" fill={SURFACE} />
    <rect x="70" y="230" width="152" height="4" fill={SHADE} opacity=".14" />
    <Curtain /><Curtain flip />
    <path d="M42 44h208" stroke={TEXT} strokeWidth="6" strokeLinecap="round" />
    <circle cx="40" cy="44" r="6" fill={TEXT} /><circle cx="252" cy="44" r="6" fill={TEXT} />

    {/* Sideboard */}
    <ellipse cx="146" cy="386" rx="104" ry="7" fill={SHADE} opacity=".16" />
    <path d="M66 366h8l-3 20h-5zM226 366h-8l3 20h5z" fill={TEXT} />
    <rect x="54" y="300" width="184" height="70" rx="5" fill={SURFACE} />
    <rect x="54" y="300" width="184" height="8" rx="3" fill={TEXT} />
    <path d="M115 314v50M177 314v50" stroke={TEXT} strokeOpacity=".28" strokeWidth="2" />
    <circle cx="105" cy="338" r="3" fill={PRIMARY} /><circle cx="125" cy="338" r="3" fill={PRIMARY} /><circle cx="187" cy="338" r="3" fill={PRIMARY} />
    <path d="M72 272h9v28h-9zM94 270h10v30H94z" fill={PRIMARY} /><path d="M81 266h13v34H81z" fill={TERTIARY} /><path d="M104 276h8v24h-8z" fill={SURFACE} />
    <path d="M194 300c-12-8-10-22-3-27v-7h14v7c7 5 9 19-3 27z" fill={PRIMARY} />
    <path d="M198 266c0-10-6-18-12-24M198 266c0-12 2-20 6-30M198 266c2-8 8-14 14-16" fill="none" stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="186" cy="241" r="6" fill={HIGHLIGHT} /><circle cx="204" cy="235" r="7" fill={HIGHLIGHT} /><circle cx="213" cy="249" r="5" fill={HIGHLIGHT} />

    {/* Pictures */}
    <path d="M320 62h84v112h-84zM420 50h64v64h-64zM420 126h64v64h-64z" fill={SHADE} opacity=".14" />
    <path d="M316 56h84v112h-84zM416 44h64v64h-64zM416 120h64v64h-64z" fill={TEXT} />
    <path d="M321 61h74v102h-74zM421 49h54v54h-54zM421 125h54v54h-54z" fill={SURFACE} />
    <path d="M329 69h58v86h-58z" fill={BACKGROUND} />
    <circle cx="358" cy="98" r="15" fill={PRIMARY} />
    <path d="M329 134c16-16 34-12 58 2v19h-58z" fill={TERTIARY} /><path d="M329 146c22-10 40-8 58-1v10h-58z" fill={ACCENT} />
    <path d="M430 94a18 18 0 0 1 36 0z" fill={PRIMARY} /><circle cx="448" cy="66" r="7" fill={ACCENT} />
    <path d="M448 171c0-14-1-22 0-34M448 160c-10 0-13-6-13-13 9 0 13 5 13 13zM448 152c9 0 13-5 13-12-9 0-13 4-13 12z" fill={ACCENT} stroke={ACCENT} strokeWidth="2" />

    {/* Rug */}
    <ellipse cx="410" cy="423" rx="236" ry="37" fill={TERTIARY} />
    <ellipse cx="410" cy="423" rx="214" ry="31" fill="none" stroke={SURFACE} strokeWidth="3" />
    <ellipse cx="410" cy="423" rx="198" ry="27" fill="none" stroke={SURFACE} strokeWidth="2" strokeDasharray="9 8" opacity=".75" />

    {/* Floor lamp, behind the sofa */}
    <circle cx="592" cy="152" r="118" fill="url(#room-glow)" />
    <ellipse cx="592" cy="380" rx="30" ry="6" fill={TEXT} />
    <path d="M592 172v206" stroke={TEXT} strokeWidth="5" />
    <path d="M568 108h48l22 66h-92z" fill={HIGHLIGHT} />
    <path d="M600 108h16l22 66h-28z" fill={SHADE} opacity=".08" />
    <path d="M566 108h52M546 174h92" stroke={PRIMARY} strokeWidth="4" strokeLinecap="round" />

    {/* Sofa */}
    <ellipse cx="410" cy="393" rx="158" ry="9" fill={SHADE} opacity=".22" />
    <path d="M278 372h13l-4 22h-6zM542 372h-13l4 22h6z" fill={TEXT} />
    <rect x="272" y="222" width="276" height="130" rx="26" fill={PRIMARY} />
    <rect x="272" y="222" width="276" height="130" rx="26" fill={SHADE} opacity=".12" />
    <rect x="284" y="232" width="124" height="96" rx="18" fill={PRIMARY} /><rect x="412" y="232" width="124" height="96" rx="18" fill={PRIMARY} />
    <path d="M302 240h88M430 240h88" stroke={LIGHT} strokeOpacity=".35" strokeWidth="4" strokeLinecap="round" />
    <rect x="276" y="340" width="268" height="38" rx="8" fill={PRIMARY} /><rect x="276" y="340" width="268" height="38" rx="8" fill={SHADE} opacity=".2" />
    <rect x="282" y="314" width="127" height="38" rx="12" fill={PRIMARY} /><rect x="411" y="314" width="127" height="38" rx="12" fill={PRIMARY} />
    <path d="M296 319h98M425 319h98" stroke={LIGHT} strokeOpacity=".35" strokeWidth="4" strokeLinecap="round" />
    <path d="M288 312h244" stroke={SHADE} strokeOpacity=".2" strokeWidth="4" strokeLinecap="round" />
    <g transform="translate(326 288) rotate(-9)"><rect x="-29" y="-29" width="58" height="58" rx="11" fill={ACCENT} /><path d="M-18-18L18 18M18-18L-18 18" stroke={LIGHT} strokeOpacity=".35" strokeWidth="2" /><circle r="4" fill={HIGHLIGHT} /></g>
    <g transform="translate(374 292) rotate(7) scale(.84)"><rect x="-29" y="-29" width="58" height="58" rx="11" fill={SECONDARY} /><circle cx="-12" cy="-12" r="4" fill={HIGHLIGHT} /><circle cx="12" cy="-12" r="4" fill={HIGHLIGHT} /><circle cx="-12" cy="12" r="4" fill={HIGHLIGHT} /><circle cx="12" cy="12" r="4" fill={HIGHLIGHT} /><circle r="4" fill={HIGHLIGHT} /></g>
    <g transform="translate(488 288) rotate(8)"><g clipPath="url(#room-cushion)"><path d="M-29-29h58v58h-58z" fill={SURFACE} /><path d="M-29-12h58M-29 4h58M-29 20h58" stroke={TERTIARY} strokeWidth="7" /></g></g>
    <rect x="248" y="272" width="44" height="108" rx="20" fill={PRIMARY} /><rect x="528" y="272" width="44" height="108" rx="20" fill={PRIMARY} />
    <path d="M284 292c4 24 4 48 0 74M536 292c-4 24-4 48 0 74" fill="none" stroke={SHADE} strokeOpacity=".2" strokeWidth="4" strokeLinecap="round" />
    <path d="M262 280h14M544 280h14" stroke={LIGHT} strokeOpacity=".4" strokeWidth="4" strokeLinecap="round" />
    {/* Throw blanket */}
    <path d="M526 290c0-14 8-20 24-20s25 6 25 20v52h-49z" fill={TERTIARY} />
    <path d="M526 318h49M526 328h49" stroke={SURFACE} strokeWidth="3" />
    <path d="M529 342v9M537 342v9M545 342v9M553 342v9M561 342v9M569 342v9" stroke={TERTIARY} strokeWidth="3" />

    {/* Coffee table */}
    <ellipse cx="410" cy="438" rx="66" ry="7" fill={SHADE} opacity=".25" />
    <path d="M362 402l-10 36M458 402l10 36M410 406v34" stroke={TEXT} strokeWidth="5" strokeLinecap="round" />
    <ellipse cx="410" cy="402" rx="74" ry="12" fill={TEXT} /><ellipse cx="410" cy="398" rx="74" ry="12" fill={SURFACE} />
    <path d="M362 389h46v7h-46z" fill={PRIMARY} /><path d="M367 382h38v7h-38z" fill={ACCENT} />
    <path d="M432 380h20v9c0 6-4 9-10 9s-10-3-10-9z" fill={SECONDARY} /><path d="M452 383c8-1 8 8 0 8" fill="none" stroke={SECONDARY} strokeWidth="3" />

    {/* Plant */}
    <ellipse cx="694" cy="401" rx="42" ry="7" fill={SHADE} opacity=".18" />
    <Leaf x={694} y={334} angle={-58} length={92} /><Leaf x={694} y={334} angle={56} length={90} />
    <Leaf x={694} y={334} angle={-30} length={124} /><Leaf x={694} y={334} angle={30} length={118} /><Leaf x={694} y={336} angle={1} length={142} />
    <path d="M660 340h68l-9 60h-50z" fill={PRIMARY} /><path d="M704 340h24l-9 60h-20z" fill={SHADE} opacity=".14" />
    <rect x="655" y="330" width="78" height="14" rx="4" fill={PRIMARY} /><path d="M659 344h70v4h-69z" fill={SHADE} opacity=".18" />
  </svg>
);

const FigMark = ({ fruit, leaf }: { fruit: string; leaf: string }) => (
  <svg viewBox="0 0 60 60" className={styles.figMark}>
    <path d="M30 14c4 10 18 15 18 28 0 9-8 15-18 15s-18-6-18-15c0-13 14-18 18-28z" fill={fruit} />
    <path d="M31 16C32 7 40 3 50 4c-1 9-9 14-19 12z" fill={leaf} />
  </svg>
);

export const BrandExample = () => (
  <div className={styles.brandKit}>
    <div className={styles.logoTile}>
      <FigMark fruit={PRIMARY} leaf={ACCENT} />
      <strong>Little Fig</strong>
      <span className={styles.mutedText}>Bakery and coffee</span>
    </div>
    <div className={styles.cards}>
      <div className={styles.cardFront}><FigMark fruit="var(--ex-on-primary)" leaf="var(--ex-on-primary)" /><strong>Little Fig</strong></div>
      <div className={styles.cardBack}><strong>Ana Bell</strong><span>Head baker</span><small>hello@littlefig.example</small></div>
    </div>
    <div className={styles.bagTile}>
      <svg viewBox="0 0 200 250" className={styles.bag}>
        <path d="M66 78V52a34 34 0 0 1 68 0v26" fill="none" stroke={TEXT} strokeWidth="6" strokeLinecap="round" />
        <path d="M24 66h152l10 176H14z" fill={SECONDARY} />
        <path d="M17 190h166l3 52H14z" fill={TERTIARY} />
        <circle cx="100" cy="132" r="38" fill={SURFACE} />
        <g transform="translate(76 106) scale(.8)"><path d="M30 14c4 10 18 15 18 28 0 9-8 15-18 15s-18-6-18-15c0-13 14-18 18-28z" fill={PRIMARY} /><path d="M31 16C32 7 40 3 50 4c-1 9-9 14-19 12z" fill={ACCENT} /></g>
      </svg>
    </div>
  </div>
);

const PETALS = [0, 72, 144, 216, 288];

const Flower = ({ x, y, size, petal, center }: { x: number; y: number; size: number; petal: string; center: string }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    {PETALS.map((angle) => <ellipse key={angle} cy="-13" rx="9" ry="13" fill={petal} transform={`rotate(${angle})`} />)}
    <circle r="7" fill={center} />
  </g>
);

const Bouquet = ({ className }: { className: string }) => (
  <svg viewBox="0 0 150 130" className={className}>
    <path d="M10 8c40 8 70 30 84 66M8 14c10 40 24 66 40 96M60 26c26-14 50-14 76-6" fill="none" stroke={ACCENT} strokeWidth="4" strokeLinecap="round" />
    <path d="M94 74c16 0 26 12 26 28-16 0-27-12-26-28zM48 110c-10-8-12-22-4-34 11 9 12 22 4 34zM100 16c8-12 22-14 36-6-9 13-22 15-36 6z" fill={ACCENT} />
    <Flower x={34} y={34} size={1.3} petal={PRIMARY} center={TERTIARY} />
    <Flower x={84} y={34} size={0.9} petal={SECONDARY} center={PRIMARY} />
    <Flower x={36} y={84} size={0.8} petal={TERTIARY} center={SECONDARY} />
  </svg>
);

export const InvitationExample = () => (
  <div className={styles.invitation}>
    <div className={styles.invite}>
      <Bouquet className={styles.bouquetTop} />
      <Bouquet className={styles.bouquetBottom} />
      <span>You are invited to a</span>
      <p>Garden Party</p>
      <i />
      <strong>Saturday, 12 June</strong>
      <span>4 pm at Rose Cottage</span>
    </div>
    <svg viewBox="0 0 300 300" className={styles.envelope}>
      <path d="M10 130L150 20l140 110z" fill={SECONDARY} />
      <rect x="40" y="62" width="220" height="150" rx="4" fill={SURFACE} />
      <Flower x={150} y={106} size={1.2} petal={TERTIARY} center={SECONDARY} />
      <path d="M10 130l140 92 140-92v150H10z" fill={PRIMARY} />
      <path d="M10 280l112-76M290 280l-112-76" stroke="var(--ex-on-primary)" strokeOpacity=".35" strokeWidth="3" />
      <circle cx="150" cy="222" r="21" fill={ACCENT} />
      <path d="M150 233c-16-10-12-20-6-20 4 0 6 4 6 4s2-4 6-4c6 0 10 10-6 20z" fill="var(--ex-on-accent-3)" />
    </svg>
  </div>
);
