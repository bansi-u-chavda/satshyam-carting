export interface YardStatus {
  istHour: number;
  isOpen: boolean;
}

/**
 * Computes current yard open/closed status in Asia/Kolkata (IST).
 * Yard opens daily at 8:00 AM IST and dispatches until 8:00 PM IST.
 */
export function getYardStatusIST(now: Date = new Date()): YardStatus {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    hour12: false,
  });
  const parts = formatter.formatToParts(now);
  const hourPart = parts.find((p) => p.type === 'hour')?.value ?? '0';
  const parsed = Number.parseInt(hourPart, 10);
  const istHour = Number.isNaN(parsed) ? 0 : parsed % 24;

  return {
    istHour,
    isOpen: istHour >= 8 && istHour < 20,
  };
}
