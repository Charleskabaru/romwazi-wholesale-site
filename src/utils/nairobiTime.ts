/**
 * Formats the current Nairobi time (Africa/Nairobi, EAT, UTC+3)
 * and checks whether the shop is currently open during normal hours.
 * Normal hours: Mon–Sat 7:30 AM – 7:00 PM, Sunday closed.
 */
export function getNairobiNormalStatus(now: Date = new Date()): {
  isOpen: boolean;
  label: string;
} {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Africa/Nairobi',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourRaw = parseInt(parts.find((p) => p.type === 'hour')?.value ?? '0', 10);
  const hour = hourRaw === 24 ? 0 : hourRaw;
  const minute = parseInt(parts.find((p) => p.type === 'minute')?.value ?? '0', 10);

  const minutesNow = hour * 60 + minute;
  const openMinutes = 7 * 60 + 30;
  const closeMinutes = 19 * 60;

  if (weekday === 'Sun') {
    return { isOpen: false, label: 'Closed · opens Mon 7:30 AM' };
  }
  if (minutesNow >= openMinutes && minutesNow < closeMinutes) {
    return { isOpen: true, label: 'Open until 7:00 PM' };
  }
  if (minutesNow < openMinutes) {
    return { isOpen: false, label: 'Closed · opens today 7:30 AM' };
  }
  if (weekday === 'Sat') {
    return { isOpen: false, label: 'Closed · opens Mon 7:30 AM' };
  }
  return { isOpen: false, label: 'Closed · opens tomorrow 7:30 AM' };
}
