// Which mysteries belong to a day, by the phone's own date. Follows the US bishops' schedule
// (usccb.org/how-to-pray-the-rosary): weekdays are fixed, Sundays change with the season.
const WEEKDAYS = [null, 'joyful', 'sorrowful', 'glorious', 'luminous', 'sorrowful', 'joyful'];

// Days are counted as whole numbers, so clock changes cannot shift them.
const dayNumber = (y, m, d) => Math.round(Date.UTC(y, m - 1, d) / 86400000);

// Easter Sunday in the Gregorian calendar (the "anonymous" algorithm, good for every year).
export function easterDay(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return dayNumber(y, Math.floor(n / 31), (n % 31) + 1);
}

export function todaysSet(date = new Date()) {
  const weekday = date.getDay();
  if (weekday !== 0) return WEEKDAYS[weekday];
  const y = date.getFullYear();
  const today = dayNumber(y, date.getMonth() + 1, date.getDate());
  const toEaster = easterDay(y) - today;
  if (toEaster >= 7 && toEaster <= 42) return 'sorrowful'; // First Sunday of Lent to Palm Sunday
  const toChristmas = dayNumber(y, 12, 25) - today;
  if (toChristmas >= 1 && toChristmas <= 28) return 'joyful'; // the four Sundays before Christmas
  return 'glorious';
}
