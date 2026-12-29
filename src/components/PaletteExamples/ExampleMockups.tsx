import styles from "../../styles/PaletteExamples.module.css";

export const WebsiteExample = () => (
  <div className={styles.website}>
    <div className={styles.siteNav}>
      <strong>Wander</strong>
      <span className={styles.siteLinks}><span>Places</span><span>Stories</span><span>About</span></span>
      <span className={styles.pill}>Sign up</span>
    </div>
    <div className={styles.siteHero}>
      <div className={styles.siteCopy}>
        <span className={styles.tag}>New season</span>
        <p className={styles.siteTitle}>Go somewhere worth remembering.</p>
        <p className={styles.mutedText}>Small trips and quiet places, picked by people who have been there.</p>
        <div className={styles.siteActions}><span className={styles.primaryButton}>Plan a trip</span><span className={styles.outlineButton}>See places</span></div>
      </div>
      <div className={styles.siteArt}><i /><i /><i /><i /></div>
    </div>
  </div>
);

const HABITS = [
  { name: "Morning walk", detail: "25 minutes", mark: "W" },
  { name: "Read a chapter", detail: "Before bed", mark: "R" },
  { name: "Drink water", detail: "6 of 8 glasses", mark: "D" },
];

const WEEK = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((day, index) => ({ day, done: index < 4 }));

export const MobileExample = () => (
  <div className={styles.mobile}>
    <div className={styles.phone}>
      <div className={styles.statusBar}><span>9:41</span><i className={styles.island} /><i className={styles.battery} /></div>
      <div className={styles.phoneHeader}><span>Good morning</span><strong>3 habits today</strong><div className={styles.progress}><i /></div></div>
      <div className={styles.chips}><span>Today</span><span>Week</span><span>Month</span></div>
      <div className={styles.habits}>
        {HABITS.map(({ name, detail, mark }) => (
          <div key={name} className={styles.habit}><b>{mark}</b><span><strong>{name}</strong><small>{detail}</small></span></div>
        ))}
      </div>
      <div className={styles.week}>
        <strong>This week</strong>
        <div>{WEEK.map(({ day, done }) => <span key={day} data-done={done}><i /><small>{day}</small></span>)}</div>
      </div>
      <span className={styles.primaryButton}>Add a habit</span>
      <i className={styles.homeIndicator} />
    </div>
  </div>
);

const VISITS = [
  { day: "Mon", value: 42 },
  { day: "Tue", value: 58 },
  { day: "Wed", value: 51 },
  { day: "Thu", value: 74 },
  { day: "Fri", value: 88 },
  { day: "Sat", value: 96 },
  { day: "Sun", value: 69 },
];
const SOURCES = [
  { name: "Search", share: 40, color: "var(--ex-primary)" },
  { name: "Social", share: 27, color: "var(--ex-accent-1)" },
  { name: "Email", share: 20, color: "var(--ex-accent-2)" },
  { name: "Direct", share: 13, color: "var(--ex-accent-3)" },
];

export const DashboardExample = () => {
  let offset = 0;
  return (
    <div className={styles.dashboard}>
      <div className={styles.panel}>
        <span className={styles.mutedText}>Visits this week</span>
        <strong className={styles.figure}>478</strong>
        <div className={styles.bars}>
          {VISITS.map(({ day, value }) => (
            <div key={day}><i style={{ height: `${value}%` }} /><small>{day}</small></div>
          ))}
        </div>
      </div>
      <div className={styles.panel}>
        <span className={styles.mutedText}>Where visitors come from</span>
        <div className={styles.donutRow}>
          <svg viewBox="0 0 120 120" className={styles.donut}>
            {SOURCES.map(({ name, share, color }) => {
              const start = offset;
              offset += share;
              return <circle key={name} cx="60" cy="60" r="46" pathLength={100} fill="none" style={{ stroke: color }} strokeWidth="20" strokeDasharray={`${share - 1} ${101 - share}`} strokeDashoffset={-start} transform="rotate(-90 60 60)" />;
            })}
          </svg>
          <ul>{SOURCES.map(({ name, share, color }) => <li key={name}><i style={{ background: color }} />{name}<b>{share}%</b></li>)}</ul>
        </div>
      </div>
    </div>
  );
};

export const PosterExample = () => (
  <div className={styles.posters}>
    <div className={styles.poster}>
      <i className={styles.posterSun} /><i className={styles.posterHill} /><i className={styles.posterWave} />
      <p>Color<br />Field</p>
      <span>Open-air art festival</span>
    </div>
    <div className={styles.social}>
      <p>Make something bright today.</p>
      <div><i /><i /><i /></div>
    </div>
  </div>
);
