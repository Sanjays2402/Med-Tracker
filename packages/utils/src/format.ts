export const fmtDateLong = (d: Date | string, locale = 'en-US') =>
  new Date(d).toLocaleDateString(locale, { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });

export const fmtTime = (d: Date | string, locale = 'en-US') =>
  new Date(d).toLocaleTimeString(locale, { hour: 'numeric', minute: '2-digit' });

export const fmtRelative = (d: Date | string) => {
  const ms = new Date(d).getTime() - Date.now();
  const abs = Math.abs(ms);
  const mins = Math.round(abs / 60_000);
  if (mins < 60) return ms > 0 ? `in ${mins} min` : `${mins} min ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return ms > 0 ? `in ${hrs} h` : `${hrs} h ago`;
  const days = Math.round(hrs / 24);
  return ms > 0 ? `in ${days} d` : `${days} d ago`;
};

export const fmtPercent = (n: number) => `${Math.round(n)}%`;

/**
 * Human-readable time range, e.g. "8:00 AM – 9:30 AM". Used across
 * caregiver digests, dose windows, and quiet-hours labels. When the range
 * crosses midnight the start day is prefixed, e.g. "Tue, Sep 15, 10:00 PM –
 * 7:00 AM".
 */
export const fmtTimeRange = (start: Date | string, end: Date | string, locale = 'en-US') => {
  const s = new Date(start);
  const e = new Date(end);
  const range = `${fmtTime(s, locale)} – ${fmtTime(e, locale)}`;
  if (s.toDateString() === e.toDateString()) return range;
  const day = s.toLocaleDateString(locale, { weekday: 'short', month: 'short', day: 'numeric' });
  return `${day}, ${range}`;
};

export const titleCase = (s: string) =>
  s.replace(/\w\S*/g, (t) => t[0]!.toUpperCase() + t.slice(1).toLowerCase());
