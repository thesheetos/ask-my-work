# Ask My Work

A portfolio you can question. The page holds four case studies, and the assistant answers questions about them —
in the visitor's own words, with the reasons behind a screen, not just the pictures.

It is built with [AI Connect](https://github.com/tensorpass/aiconnect), TensorPass's open source SDK.

**Live:** _the deployment link goes here_

## Why this exists

A portfolio is a scroll: the visitor sees what I chose to show and nothing else. A hiring manager usually has one
question the page does not answer — "why is this screen like this?", "what did you do on the Arabic side?", "what
would you do on our product?".

So the work is the content and the assistant is the index. It reads the case studies through three tools and
answers from what it finds. It never answers from memory of the conversation, and it says what it does not know.

## Why AI Connect

The point of the page is the visitor's question, so the page should not pay per answer, hold a provider key or
rate-limit anyone. AI Connect runs each answer on the AI account the visitor already pays for, through AI Wallet.
This site holds no key, no server and no database: the case studies are a file in the bundle, and the tools run in
the page.

## Run it

```bash
npm install
npm run dev
```

Build the static site with `npm run build`; `dist/` is the whole deployment.

To turn on the free answers, the TensorPass sign in and the listing in Explore, create a site key for the domain
and pass it at build time:

```bash
npx @tensorpass/aiconnect site-key your-domain.example
echo "VITE_TENSORPASS_SITE_KEY=tpk_..." > .env.local
```

Without a key the page works for a visitor who has AI Wallet connected, and writes one warning to the console.

## How the assistant answers

| Tool | What it reads |
| --- | --- |
| `search_projects` | Ranks the case studies against the visitor's words. |
| `read_project` | Returns one case study whole: the problem, the decisions and the stack. |
| `about_mustafa` | Returns the background, the way I work and what I am looking for. |

The system prompt (`src/tools.ts`) makes the rules explicit: call a tool before answering, use only what the tools
return, never invent a client or a metric, and keep it short. A visitor can read every word the assistant is given,
because it ships in the bundle.

## Stack

React 19, Vite, TypeScript, `@tensorpass/aiconnect-react`. No CSS framework: the tokens are a page of custom
properties in `src/styles.css`.

## Licence

The code is MIT. The case studies and the writing are mine.
