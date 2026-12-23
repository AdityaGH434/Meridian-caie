export interface ExamSeriesCountdown {
  seriesName: string;
  daysUntilPaper1: number;
  targetDateIso: string;
}

const UPCOMING_SERIES: Array<{ name: string; startIso: string }> = [
  { name: 'May/June Series', startIso: '2027-05-04T09:00:00Z' },
  { name: 'Oct/Nov Series', startIso: '2027-10-04T09:00:00Z' },
  { name: 'May/June Series', startIso: '2028-05-03T09:00:00Z' },
  { name: 'Oct/Nov Series', startIso: '2028-10-02T09:00:00Z' },
];

export function getNextExamCountdown(now: Date = new Date()): ExamSeriesCountdown {
  const nowMs = now.getTime();
  for (const s of UPCOMING_SERIES) {
    const targetMs = new Date(s.startIso).getTime();
    if (targetMs > nowMs) {
      const days = Math.max(1, Math.ceil((targetMs - nowMs) / (1000 * 60 * 60 * 24)));
      return {
        seriesName: s.name,
        daysUntilPaper1: days,
        targetDateIso: s.startIso,
      };
    }
  }
  return {
    seriesName: 'May/June Series',
    daysUntilPaper1: 120,
    targetDateIso: '2029-05-02T09:00:00Z',
  };
}

export function getSimulatedLiveStudentCount(now: Date = new Date()): number {
  const base = 128;
  const hourWave = Math.round(Math.sin(((now.getHours() - 10) / 24) * Math.PI * 2) * 14);
  const minuteBump = (now.getMinutes() % 7) - 3;
  return Math.max(96, base + hourWave + minuteBump);
}
