import { useMemo, useRef } from 'react';
import { AiConnect } from '@tensorpass/aiconnect';
import { AiChatInline, AiConnectProvider } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';
import { BIO, PROJECTS } from './data.ts';
import { SYSTEM, tools } from './tools.ts';

const SUGGESTIONS = [
  'Which project would you show a healthcare client?',
  'How does Mustafa work on Arabic interfaces?',
  'What did he build for a member of parliament?',
  'Is he available, and where?',
];

function client(): AiConnect {
  const siteKey = import.meta.env.VITE_TENSORPASS_SITE_KEY as string | undefined;
  return siteKey ? new AiConnect({ siteKey }) : new AiConnect();
}

function Header({ onAsk }: { onAsk: () => void }) {
  return (
    <header className="site-header">
      <a className="mark" href="#top">
        <span className="mark-name">{BIO.name}</span>
        <span className="mark-role">{BIO.role}</span>
      </a>
      <nav>
        <a href="#work">Work</a>
        <button type="button" className="nav-ask" onClick={onAsk}>Ask the page</button>
      </nav>
    </header>
  );
}

function Hero({ onAsk }: { onAsk: () => void }) {
  return (
    <section className="hero" id="top">
      <p className="eyebrow">Alexandria, Egypt · Working remote and in the Gulf</p>
      <h1>
        I design products people actually finish using.
      </h1>
      <p className="lede">
        Ten products since 2020: a clinic system a receptionist runs all day, a citizen app for a member of
        parliament, a neighbourhood app, brand sites. I design the interface and the system behind it, then build
        the front end, so nothing is lost in the handover.
      </p>
      <div className="hero-actions">
        <button type="button" className="button primary" onClick={onAsk}>Ask about the work</button>
        <a className="button ghost" href="#work">See the case studies</a>
      </div>
      <p className="hero-note">
        The assistant below answers from the case studies on this page, running on your own AI account.
      </p>
    </section>
  );
}

function Work() {
  return (
    <section className="work" id="work">
      <div className="section-head">
        <h2>Selected work</h2>
        <p>Four of the products I designed and shipped. Ask the assistant about any of them.</p>
      </div>
      <div className="cards">
        {PROJECTS.map((project, index) => (
          <article className="card" key={project.slug}>
            <div className="card-top">
              <span className="card-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="card-year">{project.year}</span>
            </div>
            <h3>{project.name}</h3>
            <p className="card-summary">{project.summary}</p>
            <p className="card-role">{project.role}</p>
            <ul className="tags">
              {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="how" id="built">
      <div className="section-head">
        <h2>How this page works</h2>
        <p>
          The assistant is built with <a href="https://github.com/tensorpass/aiconnect" rel="noreferrer">AI Connect</a>,
          TensorPass&apos;s open source SDK. It is a small bet that a portfolio should answer questions, not just scroll.
        </p>
      </div>
      <ol className="how-list">
        <li>
          <h3>Your account answers</h3>
          <p>
            The questions run on the AI account you already pay for, through AI Wallet. This page holds no provider
            key and pays for no answer.
          </p>
        </li>
        <li>
          <h3>The tools read the work</h3>
          <p>
            Three tools search the case studies, open one whole, and read the background. The model calls them from
            this page and answers from what they return.
          </p>
        </li>
        <li>
          <h3>Nothing leaves the page</h3>
          <p>
            The case studies are a file in the bundle. There is no server, no database and no analytics.
          </p>
        </li>
      </ol>
    </section>
  );
}

export default function App() {
  const connect = useMemo(client, []);
  const chatRef = useRef<HTMLDivElement>(null);
  const ask = () => {
    chatRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    chatRef.current?.querySelector<HTMLTextAreaElement>('textarea')?.focus();
  };
  return (
    <AiConnectProvider client={connect}>
      <div className="page">
        <Header onAsk={ask} />
        <main>
          <Hero onAsk={ask} />
          <section className="ask" id="ask" ref={chatRef}>
            <div className="ask-copy">
              <h2>Ask my work</h2>
              <p>
                A question, in your words. The assistant reads the case studies and answers with what it found,
                including the parts a page usually leaves out: why a screen looks the way it does.
              </p>
            </div>
            <AiChatInline
              className="ask-chat"
              system={SYSTEM}
              tools={tools}
              title="Ask about the work"
              intro="Ask about a project, a decision, or the way Mustafa works."
              placeholder="Ask about a project"
              suggestions={SUGGESTIONS}
              toolLabels={{
                search_projects: 'Searched the case studies',
                read_project: 'Read a case study',
                about_mustafa: 'Read the background',
              }}
              credit
            />
          </section>
          <Work />
          <HowItWorks />
        </main>
        <footer className="site-footer">
          <p>{BIO.name} · {BIO.role} · {BIO.place}</p>
          <p className="footer-note">
            Built with <a href="https://github.com/tensorpass/aiconnect" rel="noreferrer">AI Connect</a>.
            {' '}
            <a href="https://github.com/thesheetos" rel="noreferrer">Source on GitHub</a>.
          </p>
        </footer>
      </div>
    </AiConnectProvider>
  );
}
