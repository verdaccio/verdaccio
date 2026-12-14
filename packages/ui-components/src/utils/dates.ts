import i18next from 'i18next';

function makeFormatters(language: string) {
  return {
    language,
    date: new Intl.DateTimeFormat(language, { year: 'numeric', month: '2-digit', day: '2-digit' }),
    time: new Intl.DateTimeFormat(language, { timeStyle: 'medium' }),
    relative: new Intl.RelativeTimeFormat(language),
  };
}

// A package list can format hundreds of dates in a single render.
let current: ReturnType<typeof makeFormatters> | undefined;
function getFormatters() {
  const language = i18next.language || 'en-US';
  if (current?.language !== language) {
    try {
      current = makeFormatters(language);
    } catch (error) {
      if (!(error instanceof RangeError)) {
        throw error;
      }
      // A custom theme may pass a non-BCP 47 language identifier to i18next.
      current = { ...makeFormatters('en-US'), language };
    }
  }
  return current;
}

export function formatDate(lastUpdate: string | number): string {
  const value = new Date(lastUpdate);
  if (!Number.isFinite(value.getTime())) {
    return '';
  }
  const { date, time } = getFormatters();
  return date.format(value) + ' ' + time.format(value);
}

const minute = 60;
const hour = 60 * minute;
const day = 24 * hour;
const year = 365.25 * day;

// Keep the familiar cutoffs for switching units while Intl handles plurals and word order.
const intervals = [
  [45, 1, 'second'],
  [45 * minute, minute, 'minute'],
  [22 * hour, hour, 'hour'],
  [26 * day, day, 'day'],
  [320 * day, year / 12, 'month'],
  [Infinity, year, 'year'],
] as const;

export function formatDateDistance(lastUpdate: Date | string | number): string {
  const seconds = (new Date(lastUpdate).getTime() - Date.now()) / 1000;
  if (!Number.isFinite(seconds)) {
    return '';
  }
  const distance = Math.abs(seconds);
  const [, size, unit] = intervals.find(([limit]) => distance < limit)!;
  const amount = Math.round(distance / size);
  return getFormatters().relative.format(seconds > 0 ? amount : -amount, unit);
}
