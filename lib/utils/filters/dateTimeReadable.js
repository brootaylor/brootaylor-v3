import { DateTime } from 'luxon';

// `dateTimeReadable` filter: a date written out for people to read.
// - No format: the date and time, eg. "22 February 2020, 9:50 am". Posts, lists and bylines use this.
//   {{ date | dateTimeReadable }}
// - With a format: any Luxon `toFormat()` string, eg. the note and photo titles.
//   {{ date | dateTimeReadable('dd LLLL yyyy @ t') }}
// Dates are read as UTC, so the time shown is exactly the clock time written in the front matter.
// It takes a Date (how Eleventy passes front matter dates) or an ISO date string. Anything else gives ''.

export const dateTimeReadable = (value, format) => {
  let date;

  if (value instanceof Date) {
    date = DateTime.fromJSDate(value, { zone: 'UTC' });
  } else if (typeof value === 'string') {
    date = DateTime.fromISO(value, { zone: 'UTC' });
  }

  if (!date?.isValid) return '';

  if (format) return date.toFormat(format);

  // `t` is the short time in the build computer's language settings (eg. "9:50 AM"), lowercased to match the site
  return `${date.toFormat('d LLLL y')}, ${date.toFormat('t').toLowerCase()}`;
};
