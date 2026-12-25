import { Acyka, authorizeUrl, exchangeCode, pkce, type Scope, type Tokens } from '@acyka/api';

/**
 * Signing in from a page that has no server. There is no secret, because anybody can read
 * the code of a page: instead every sign-in makes a random string up (`verifier`), sends
 * only its hash, and shows the string itself when it takes the token.
 */
export const clientId: string | undefined = import.meta.env?.VITE_ACYKA_ID || undefined;
const SCOPES: Scope[] = ['profile', 'lists:read', 'lists:write'];
const KEY = 'signing-in';

export const here = (at: Location = location) => at.origin + at.pathname;

export async function signIn() {
	const { verifier, challenge } = await pkce();
	const state = crypto.randomUUID();
	sessionStorage.setItem(KEY, JSON.stringify({ verifier, state }));
	location.assign(authorizeUrl({ clientId: clientId!, redirectUri: here(), challenge, state, scopes: SCOPES }));
}

/** What the address says when Acyka sends somebody back, or nothing on an ordinary visit. */
export function cameBack(search: string, kept: string | null): { code: string; verifier: string } | 'refused' | null {
	const given = new URLSearchParams(search);
	const state = given.get('state');
	if (!state) return null;
	const { verifier, state: ours } = JSON.parse(kept ?? '{}') as { verifier?: string; state?: string };
	// a code from a sign-in this tab did not start is somebody else's, and is not taken
	if (!verifier || state !== ours) return 'refused';
	const code = given.get('code');
	return code ? { code, verifier } : 'refused';
}

/**
 * The person who signed in, or `null`. The token lives in memory and goes with the tab: a
 * page that keeps it in `localStorage` gives it to any script that gets onto the page.
 */
export async function whoCameBack(): Promise<Acyka | null> {
	const came = cameBack(location.search, sessionStorage.getItem(KEY));
	if (!came || !clientId) return null;
	sessionStorage.removeItem(KEY);
	history.replaceState(null, '', here());
	if (came === 'refused') return null;
	const tokens: Tokens = await exchangeCode({ clientId, redirectUri: here(), ...came });
	return new Acyka({ clientId, tokens });
}
