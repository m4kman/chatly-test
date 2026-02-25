import dayjs from 'dayjs';

export const TODAY = dayjs().startOf('day');

export const YESTERDAY = TODAY.subtract(1, 'day');

export const WEEK = YESTERDAY.subtract(7, 'days');

export const THIRTY_DAYS_AGO = WEEK.subtract(30, 'days');
