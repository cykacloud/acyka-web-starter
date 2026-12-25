import { Acyka, AcykaError, type Airing, type Entry } from '@acyka/api';
import { el } from './dom';
import { clientId, signIn, whoCameBack } from './sign-in';
import { byDay, dayName } from './week';

const page = document.querySelector<HTMLElement>('#page')!;
const who = document.querySelector<HTMLElement>('#who')!;
const poster = (src: string | null) => el('img', { src: src ?? '/none.svg', alt: '', loading: 'lazy', width: 120, height: 170 });

/** What airs this week. It needs no key and nobody to sign in. */
async function week() {
	const today = new Date().toISOString().slice(0, 10);
	const days = byDay(await new Acyka().schedule(), today);
	const tile = ({ anime, episode, available }: Airing) =>
		el('a', { className: 'tile', href: anime!.url }, poster(anime!.poster), el('b', {}, anime!.name), el('small', {}, `Episode ${episode}`, available && ', out'));
	return days.map(({ day, episodes }) => el('section', {}, el('h2', {}, dayName(day, today)), el('div', { className: 'tiles' }, ...episodes.map(tile))));
}

/** What somebody is in the middle of, with a button for the episode they have just finished. */
async function watching(me: Acyka) {
	const { nodes } = await me.viewerAnime({ status: 'WATCHING', first: 50 });
	if (!nodes.length) return [el('p', { className: 'empty' }, 'You are not watching anything yet. ', el('a', { href: 'https://acyka.cc' }, 'Find something on Acyka'))];

	const row = (entry: Entry) => {
		const { anime } = entry;
		const total = anime.episodes;
		const said = el('small');
		const track = el('progress', { max: total ?? 1 });
		const plus = el('button', { type: 'button' }, '+1');
		const show = () => {
			said.textContent = `${entry.episode} of ${total ?? '?'}`;
			track.value = total ? entry.episode : 0;
			plus.disabled = total !== null && entry.episode >= total;
			plus.ariaLabel = `I have watched episode ${entry.episode + 1} of ${anime.name}`;
		};
		plus.onclick = async () => {
			plus.disabled = true;
			try {
				const now = await me.setProgress({ animeId: anime.id, episode: entry.episode + 1 });
				entry.episode = now.episode;
			} catch (error) {
				alertAbout(error);
			}
			show();
		};
		show();
		return el('li', {}, poster(anime.poster), el('div', {}, el('a', { href: anime.url }, anime.name), said, track), plus);
	};
	return [el('ul', { className: 'rows' }, ...nodes.map(row))];
}

const words = (error: unknown) => (error instanceof AcykaError ? error.message : 'Acyka did not answer. Try again in a minute.');
function alertAbout(error: unknown) {
	console.error(error);
	document.querySelector('.said')?.remove();
	page.prepend(el('p', { className: 'said', role: 'alert' }, words(error)));
}

async function start() {
	try {
		const me = await whoCameBack();
		if (me) {
			const [viewer, list] = await Promise.all([me.viewer(), watching(me)]);
			who.replaceChildren(el('a', { href: viewer.url }, viewer.avatar && el('img', { src: viewer.avatar, alt: '', width: 36, height: 36 }), viewer.nickname));
			page.replaceChildren(...list);
			return;
		}
		if (clientId) who.replaceChildren(el('button', { type: 'button', onclick: signIn }, 'Sign in with Acyka'));
		page.replaceChildren(...(await week()));
	} catch (error) {
		page.replaceChildren();
		alertAbout(error);
	}
}
void start();
