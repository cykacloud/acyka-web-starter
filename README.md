<div align="center">

<img src="assets/banner.svg" width="100%" alt="Acyka web-starter: somebody’s list, on a page of yours" />

**Somebody signs in with Acyka and sees their list on your page.**

No server, no framework and no secret: a folder of files you can put on any hosting.

[**acyka.dev**](https://acyka.dev) · [signing in](https://acyka.dev/en/sign-in/client) · [the API](https://acyka.dev/en/api)

</div>

<p align="center"><img src="assets/list.webp" width="900" alt="Signed in: what somebody is watching, with a button for one more episode" /></p>
<p align="center"><img src="assets/week.webp" width="900" alt="Signed out: what airs this week" /></p>

## Start it

```bash
bun install
bun dev          # http://localhost:5173
```

What airs this week is there at once, because the catalogue needs no keys. For the
button “Sign in with Acyka”:

1. Make an application in the [console](https://console.acyka.dev/new) as “An app without
   a server”.
2. Give it the redirect address `http://localhost:5173/`.
3. Put its id in `.env.local` as `VITE_ACYKA_ID`. An id is not a secret.

When the page is out, add its address to the application as well. `bun run build` puts
the page in `dist`.

## Three things worth knowing

- **There is no secret on purpose.** Whatever is inside a page can be read by whoever
  opens it. Each sign-in makes up a random string instead, and only the tab that made it
  can take the token. It is [PKCE](https://acyka.dev/en/sign-in/client), and the library
  does it.
- **The token lives in memory.** Reload the page and you sign in again, usually without
  typing anything. In `localStorage` any script that got onto the page could take it.
- **Names are put in as text.** [`src/dom.ts`](src/dom.ts) never makes markup out of what
  the API said.

## Where things are

| File | |
|---|---|
| [`src/sign-in.ts`](src/sign-in.ts) | going to Acyka and coming back |
| [`src/main.ts`](src/main.ts) | the two screens |
| [`src/week.ts`](src/week.ts) | the schedule by days |
| [`src/style.css`](src/style.css) | light and dark, by the system |

## Others like it

| | |
|---|---|
| [acyka-card](https://github.com/cykacloud/acyka-card) | What you are watching, on your README |
| [acyka-telegram-starter](https://github.com/cykacloud/acyka-telegram-starter) | A Telegram bot, TypeScript |
| [acyka-discord-starter](https://github.com/cykacloud/acyka-discord-starter) | A Discord bot, TypeScript |
| [acyka-terminal](https://github.com/cykacloud/acyka-terminal) | A command line, Python |
| [acyka-apple-login](https://github.com/cykacloud/acyka-apple-login) | Signing in on iPhone, iPad and Mac, Swift |
| [acyka-android-login](https://github.com/cykacloud/acyka-android-login) | Signing in on Android, Kotlin |
| [acyka-sdk](https://github.com/cykacloud/acyka-sdk) | The API itself in six languages |

MIT. Take it, rename it, and make it yours.
