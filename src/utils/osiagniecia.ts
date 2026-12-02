export const etykiety = {
    zloto: 'Złoto',
    srebro: 'Srebro',
    braz: 'Brąz',
    zwyciestwo: 'Zwycięstwo',
    top5: 'Top 5',
    top10: 'Top 10',
    inne: 'Wynik',
} as const;

export type Wynik = keyof typeof etykiety;

export function formatData(d: { rok: number; dataZawodow?: Date | undefined}): string {
  return d.dataZawodow
  ? d.dataZawodow.toLocaleString('pl-PL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
  : String(d.rok);  
}

export function czas(d: { rok: number; dataZawodow?: Date | undefined}): number {
    return d.dataZawodow ? d.dataZawodow.getTime() : new Date(d.rok, 0, 1).getTime();    
}