/**
 * Calculates daily points based on the current day of the season
 * 
 * Rules:
 * - Day 1 of season: 2 points
 * - Day 2 of season: 3 points
 * - Day 3+: 100% of day before previous + 60% of previous day
 * - Round the total
 * - If > 1000, display in "K" format
 */

interface SeasonInfo {
  name: string;
  startMonth: number;
  startDay: number;
}

const SEASONS: SeasonInfo[] = [
  { name: 'spring', startMonth: 3, startDay: 1 },   // March 1
  { name: 'summer', startMonth: 6, startDay: 1 },   // June 1
  { name: 'autumn', startMonth: 9, startDay: 1 },   // September 1
  { name: 'winter', startMonth: 12, startDay: 1 },  // December 1
];

function getCurrentSeason(date: Date): { season: SeasonInfo; dayOfSeason: number } {
  const month = date.getMonth() + 1; // getMonth() returns 0-11
  const day = date.getDate();
  
  // Find the current season
  let currentSeason = SEASONS[SEASONS.length - 1]; // Default to winter
  let seasonStartDate = new Date(date.getFullYear(), currentSeason.startMonth - 1, currentSeason.startDay);
  
  for (let i = 0; i < SEASONS.length; i++) {
    const season = SEASONS[i];
    const seasonStart = new Date(date.getFullYear(), season.startMonth - 1, season.startDay);
    
    if (date >= seasonStart) {
      currentSeason = season;
      seasonStartDate = seasonStart;
    }
  }
  
  // If we're before the first season of the year, use the previous year's winter
  if (date < new Date(date.getFullYear(), SEASONS[0].startMonth - 1, SEASONS[0].startDay)) {
    currentSeason = SEASONS[SEASONS.length - 1];
    seasonStartDate = new Date(date.getFullYear() - 1, currentSeason.startMonth - 1, currentSeason.startDay);
  }
  
  // Calculate day of season
  const diffTime = date.getTime() - seasonStartDate.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
  
  return { season: currentSeason, dayOfSeason: diffDays };
}

function calculatePointsForDay(dayOfSeason: number): number {
  if (dayOfSeason === 1) {
    return 2;
  }
  
  if (dayOfSeason === 2) {
    return 3;
  }
  
  // Day 3+: 100% of day before previous + 60% of previous day
  const pointsDayBeforePrevious = calculatePointsForDay(dayOfSeason - 2);
  const pointsPrevious = calculatePointsForDay(dayOfSeason - 1);
  
  return Math.round(pointsDayBeforePrevious + (pointsPrevious * 0.6));
}

export function getDailyPoints(date: Date = new Date()): string {
  const { dayOfSeason } = getCurrentSeason(date);
  const points = calculatePointsForDay(dayOfSeason);
  
  if (points >= 1000) {
    const kPoints = Math.round(points / 1000);
    return `${kPoints}K`;
  }
  
  return points.toString();
}

