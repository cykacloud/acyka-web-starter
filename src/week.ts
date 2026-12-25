import type { Airing } from '@acyka/api';

/** The week's episodes by day, today first. Days are counted in UTC, as the api counts them. */
export function byDay(schedule: Airing[], today: string): { day: string; episodes: Airing[] }[] {
	const days = new Map<string, Airing[]>();
	for (const one of schedule) {
		if (!one.anime || one.date < today) continue;
		const had = days.get(one.date);
		if (had) had.push(one);
		else days.set(one.date, [one]);
	}
	return [...days].sort(([a], [b]) => a.localeCompare(b)).map(([day, episodes]) => ({ day, episodes }));
}

export const dayName = (day: string, today: string, lang?: string) =>
	day === today ? 'Today' : new Intl.DateTimeFormat(lang, { weekday: 'long', timeZone: 'UTC' }).format(new Date(`${day}T00:00:00Z`));
