import { format, parseISO } from 'date-fns';

export function formatDate(date, formatPattern = 'dd MMM yyyy') {
  if (!date) return '—';
  try {
    const d = typeof date === 'string' ? parseISO(date) : new Date(date);
    return format(d, formatPattern);
  } catch {
    return '—';
  }
}

export function formatShortDate(date) {
  return formatDate(date, 'd MMM');
}
