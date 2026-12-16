(() => {
  "use strict";
  if (!window.TEACH_TRIAL_SCOPED) return;
  // Device-local beta trial. A server-backed account is required for tamper-proof enforcement.
  const KEY = "teach403-beta-trial-v1";
  const DAY = 86400000, TERM = 60 * DAY, TOLERANCE = 5 * 60000;
  let stopped = false;
  function block(reason) {
    if (stopped) return;
    stopped = true;
    document.documentElement.style.visibility = "hidden";
    const pages = { expired: "trial-expired.html", clock: "trial-expired.html?reason=clock", storage: "trial-expired.html?reason=storage" };
    location.replace(pages[reason]);
  }
  function check() {
    if (stopped) return;
    const now = Date.now();
    let record;
    try {
      const raw = localStorage.getItem(KEY);
      if (raw === null) {
        record = { startedAt: now, lastSeenAt: now };
      } else {
        record = JSON.parse(raw);
        if (!record || !Number.isSafeInteger(record.startedAt) || !Number.isSafeInteger(record.lastSeenAt) ||
            record.startedAt <= 0 || record.lastSeenAt < record.startedAt) {
          block("storage"); return;
        }
      }
      if (now < record.lastSeenAt - TOLERANCE) { block("clock"); return; }
      const effectiveNow = Math.max(now, record.lastSeenAt);
      if (effectiveNow >= record.startedAt + TERM) { block("expired"); return; }
      if (raw === null || effectiveNow - record.lastSeenAt >= 60000) {
        record.lastSeenAt = effectiveNow;
        localStorage.setItem(KEY, JSON.stringify(record));
      }
      const remaining = Math.ceil((record.startedAt + TERM - effectiveNow) / DAY);
      const label = document.querySelector("[data-trial-status]");
      if (label) label.textContent = "60-day beta trial · " + remaining + (remaining === 1 ? " day left" : " days left");
    } catch (_) {
      block("storage");
    }
  }
  check();
  document.addEventListener("DOMContentLoaded", check);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) check(); });
  window.addEventListener("pageshow", check);
  window.addEventListener("focus", check);
  window.addEventListener("storage", (event) => { if (event.key === 'teach403-teacher-beta:' + KEY || event.key === null) check(); });
  window.setInterval(check, 1000);
})(); 

