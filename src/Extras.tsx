import { useEffect, useMemo, useRef, useState } from 'react';
import { links } from './content';

export function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLElement>(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const watch = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      watch.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / 1100, 1);
        setN(Math.round(to * (1 - (1 - p) ** 3)));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    watch.observe(ref.current!);
    return () => { watch.disconnect(); cancelAnimationFrame(frame); };
  }, [to]);
  return <strong ref={ref}><span aria-hidden="true">{n}{suffix}</span><span className="sr">{to}{suffix}</span></strong>;
}

export function Clock() {
  const format = () => new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' }).format(new Date());
  const [time, setTime] = useState(format);
  useEffect(() => { const t = setInterval(() => setTime(format()), 10000); return () => clearInterval(t); }, []);
  return <>{time}</>;
}

export function CopyEmail() {
  const [text, setText] = useState('Copy email');
  const copy = async () => {
    try { await navigator.clipboard.writeText(links.email); setText('Email copied'); } catch { setText(links.email); }
    setTimeout(() => setText('Copy email'), 2500);
  };
  return <button className="button quiet" onClick={copy}><span aria-live="polite">{text}</span></button>;
}

export function ThemeButton() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'dark');
  const flip = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next; setTheme(next);
    try { localStorage.setItem('theme', next); } catch { /* storage can be blocked */ }
  };
  return (
    <button className="icon" onClick={flip} aria-label={`Use ${theme === 'dark' ? 'light' : 'dark'} colours`}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" /></svg>
    </button>
  );
}

const commands: [string, string][] = [
  ['Try the demos', '#demos'], ['See projects', '#projects'], ['See skills', '#skills'], ['See experience', '#experience'], ['See achievements', '#wins'],
  ['Open resume', links.resume], ['Send an email', `mailto:${links.email}`], ['Open GitHub', links.github], ['Open LinkedIn', links.linkedin],
  ['Open ATLAS code', 'https://github.com/sadhuram09/atlas'], ['Open Twiggy Genie code', 'https://github.com/sadhuram09/twiggy-genie'],
];

export function QuickMenu() {
  const box = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const [at, setAt] = useState(0);
  const found = useMemo(() => commands.filter(([name]) => name.toLowerCase().includes(query.trim().toLowerCase())), [query]);
  const open = () => { setQuery(''); setAt(0); box.current?.showModal(); };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (box.current?.open) box.current.close(); else open(); }
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, []);
  const go = (href: string) => {
    box.current?.close();
    if (href.startsWith('#')) document.querySelector(href)?.scrollIntoView();
    else if (href.startsWith('mailto')) location.href = href;
    else window.open(href, '_blank', 'noopener');
  };
  return (
    <>
      <button className="search" onClick={open} aria-label="Open quick menu">Quick menu <kbd>Ctrl K</kbd></button>
      <dialog ref={box} className="menu" aria-label="Quick menu" onClick={(e) => { if (e.target === box.current) box.current?.close(); }}>
        <div>
          <input autoFocus value={query} aria-label="Search this site" placeholder="Where do you want to go?" role="combobox" aria-expanded="true" aria-controls="menu-list" aria-activedescendant={found[at] ? `cmd-${at}` : undefined}
            onChange={(e) => { setQuery(e.target.value); setAt(0); }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setAt((at + 1) % Math.max(found.length, 1)); }
              if (e.key === 'ArrowUp') { e.preventDefault(); setAt((at - 1 + found.length) % Math.max(found.length, 1)); }
              if (e.key === 'Enter' && found[at]) go(found[at][1]);
            }} />
          <ul id="menu-list" role="listbox" aria-label="Results">
            {found.map(([name, href], i) => <li key={name} id={`cmd-${i}`} role="option" aria-selected={i === at} onPointerMove={() => setAt(i)} onClick={() => go(href)}>{name}</li>)}
          </ul>
          {!found.length && <p>No match. Try “resume” or “projects”.</p>}
        </div>
      </dialog>
    </>
  );
}

export function Summary() {
  const box = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button className="button quiet" onClick={() => box.current?.showModal()}>30-second summary</button>
      <dialog ref={box} className="menu summary" aria-labelledby="sum-title" onClick={(e) => { if (e.target === box.current) box.current?.close(); }}>
        <div>
          <h2 id="sum-title">Sadhuram in 30 seconds</h2>
          <dl>
            <div><dt>Now</dt><dd>AI Software Engineer Intern at Autobrew, since July 2026</dd></div>
            <div><dt>Looking for</dt><dd>SDE, backend, AI and cloud roles</dd></div>
            <div><dt>Strongest in</dt><dd>Python, TypeScript, FastAPI, PostgreSQL, AI agents, Docker</dd></div>
            <div><dt>Best result</dt><dd>Found an AI context method that cut cost per task by 81%</dd></div>
            <div><dt>Education</dt><dd>B.E. Information Science, CMRIT Bengaluru, 2027. CGPA 8.82</dd></div>
          </dl>
          <div className="actions">
            <a className="button" href={links.resume} target="_blank" rel="noreferrer">View resume</a>
            <button className="button quiet" onClick={() => box.current?.close()}>Close</button>
          </div>
        </div>
      </dialog>
    </>
  );
}

export function Marquee({ items }: { items: string[] }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="marquee" data-paused={paused}>
      <div className="belt">
        <ul aria-label="Tools I use">{items.map((t) => <li key={t}>{t}</li>)}</ul>
        <ul aria-hidden="true">{items.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
      <button className="icon" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play moving list' : 'Pause moving list'}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">{paused ? <path d="M7 4l13 8-13 8z" /> : <path d="M6 4h4v16H6zM14 4h4v16h-4z" />}</svg>
      </button>
    </div>
  );
}
