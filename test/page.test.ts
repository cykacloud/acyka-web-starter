import type { Airing } from '@acyka/api';
import { expect, test } from 'bun:test';
import { cameBack } from '../src/sign-in';
import { byDay, dayName } from '../src/week';

test('takes only the code of a sign-in this tab started', () => {
	const kept = JSON.stringify({ verifier: 'v', state: 's' });
	expect(cameBack('?code=c&state=s', kept)).toEqual({ code: 'c', verifier: 'v' });
	expect(cameBack('?code=c&state=other', kept)).toBe('refused');
	expect(cameBack('?code=c&state=s', null)).toBe('refused');
	expect(cameBack('?error=access_denied&state=s', kept)).toBe('refused');
	expect(cameBack('', null)).toBeNull();
	expect(cameBack('?utm_source=x', kept)).toBeNull();
});

test('the week begins today and keeps its order', () => {
	const on = (date: string, episode: number, anime: object | null = {}) => ({ date, episode, anime }) as Airing;
	const days = byDay([on('2026-12-27', 3), on('2026-12-25', 1), on('2026-12-24', 9), on('2026-12-25', 2), on('2026-12-26', 1, null)], '2026-12-25');
	expect(days.map(({ day, episodes }) => [day, episodes.map((one) => one.episode)])).toEqual([
		['2026-12-25', [1, 2]],
		['2026-12-27', [3]]
	]);
	expect(dayName('2026-12-25', '2026-12-25')).toBe('Today');
	expect(dayName('2026-12-27', '2026-12-25', 'en')).toBe('Sunday');
});
