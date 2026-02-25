import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

export const formatRelativeDate = (dateString: string): string => {
  return dayjs(dateString).fromNow();
};
