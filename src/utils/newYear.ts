export const COUNTDOWN_SECONDS = 5;

const GREETING_DAYS = 7;
const RECHECK_MS = 60 * 60 * 1000;

/** The first week of January, when late visitors still get the greeting. */
export const isNewYearWeek = (date: Date) => date.getMonth() === 0 && date.getDate() <= GREETING_DAYS;

/** Local development only: open the page with ?preview=new-year to see the popup on any day. */
export const isNewYearPreview = () =>
  process.env.NODE_ENV === "development" &&
  new URLSearchParams(window.location.search).get("preview") === "new-year";

/**
 * Calls back when the last seconds of the year begin, passing the moment of midnight.
 * Waits in short steps, because browsers cannot hold a timer longer than about 24 days
 * and timers drift while a computer sleeps.
 */
export const onNewYearCountdown = (callback: (midnight: number) => void) => {
  const midnight = new Date(new Date().getFullYear() + 1, 0, 1).getTime();
  const start = midnight - COUNTDOWN_SECONDS * 1000;
  let timer: number;

  const check = () => {
    const wait = start - Date.now();
    if (wait <= 0) callback(midnight);
    else timer = window.setTimeout(check, Math.min(wait, RECHECK_MS));
  };

  check();
  return () => window.clearTimeout(timer);
};
