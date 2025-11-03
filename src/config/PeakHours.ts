export const peakHours = {
  monFri: [
    { start: "07:00", end: "10:30" },
    { start: "17:00", end: "20:00" },
  ],
  satSun: [
    { start: "09:00", end: "11:00" },
    { start: "18:00", end: "22:00" },
  ],
};

export function isPeakTime(date: Date): boolean {
  const day = date.getDay();

  const toMinutes = (t: string) => {
    const parts = t.split(":").map(Number);
    const hh = parts[0];
    const mm = parts[1];
    return hh * 60 + mm;
  };

  const periods = day >= 1 && day <= 5 ? peakHours.monFri : peakHours.satSun;

  const mins = date.getHours() * 60 + date.getMinutes();

  return periods.some((period) => {
    const startMins = toMinutes(period.start);
    const endMins = toMinutes(period.end);
    return mins >= startMins && mins <= endMins;
  });
}
