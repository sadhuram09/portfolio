import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

/* Three small simulations of how the real systems behave. Nothing here calls a server. */

const later = (ms: number) => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 60 : ms);

const releaseSteps = ['Request received', 'Services planned', 'Approval', 'Services created', 'Released'];

function ReleaseDemo() {
  const [state, setState] = useState<'waiting' | 'approved' | 'rejected'>('waiting');
  const [done, setDone] = useState(2);
  useEffect(() => {
    if (state !== 'approved' || done >= 5) return;
    const t = setTimeout(() => setDone(done + 1), later(600));
    return () => clearTimeout(t);
  }, [state, done]);
  const decide = (next: typeof state) => { setState(next); setDone(next === 'approved' ? 3 : 2); };
  const text = state === 'waiting' ? 'The plan is ready. Nothing has been created yet. Your call.'
    : state === 'rejected' ? 'Rejected. The run stopped and nothing was created.'
    : done === 5 ? 'Released, and only because you approved it.' : 'Approved. Finishing the remaining steps.';
  return (
    <>
      <ol className="track">
        {releaseSteps.map((step, i) => (
          <li key={step} data-state={i < done ? 'done' : i === 2 ? (state === 'rejected' ? 'stop' : 'hold') : 'idle'}>{step}</li>
        ))}
      </ol>
      <div className="demo-bar">
        <p role="status">{text}</p>
        <div className="actions">
          <button className="button warm" onClick={() => decide('approved')} disabled={state !== 'waiting'}>Approve</button>
          <button className="button quiet" onClick={() => decide(state === 'waiting' ? 'rejected' : 'waiting')}>{state === 'waiting' ? 'Reject' : 'Start again'}</button>
        </div>
      </div>
    </>
  );
}

const tasks = ['Build an LRU cache', 'Write a binary search tree', 'Create a rate limiter'];
const run: [string, string, number, string?][] = [
  ['Architect', 'Splits the request into 2 subtasks', 12],
  ['Coder', 'Writes the code and its tests', 38],
  ['Verifier', 'Runs the tests in the sandbox: 2 of 5 fail', 52, 'bad'],
  ['Memory', 'Finds a similar error that was fixed before', 58],
  ['Governor', 'Budget passes 70%, so it picks a cheaper model', 72, 'warn'],
  ['Coder', 'Tries again, using the past fix', 81],
  ['Verifier', 'Runs the tests again: 5 of 5 pass', 86, 'good'],
];

function AtlasDemo() {
  const [task, setTask] = useState(0);
  const [step, setStep] = useState(0);
  const running = step > 0 && step < run.length;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setStep(step + 1), later(850));
    return () => clearTimeout(t);
  }, [step, running]);
  const used = step ? run[step - 1][2] : 0;
  return (
    <>
      <div className="demo-bar">
        <label>Task
          <select value={task} onChange={(e) => { setTask(+e.target.value); setStep(0); }} disabled={running}>
            {tasks.map((name, i) => <option key={name} value={i}>{name}</option>)}
          </select>
        </label>
        <div className="budget">
          <span>Budget used: {used}%</span>
          <div><i style={{ width: `${used}%` }} data-high={used >= 70} /></div>
        </div>
        <button className="button warm" onClick={() => setStep(1)} disabled={running}>{running ? 'Running' : step ? 'Run again' : 'Run ATLAS'}</button>
      </div>
      <ol className="log" aria-live="polite">
        {run.map(([who, what, , tone], i) => (
          <li key={i} data-tone={tone} data-shown={i < step}>{i < step && <><strong>{who}</strong><span>{what}</span></>}</li>
        ))}
      </ol>
    </>
  );
}

const dishes = [
  { name: 'Paneer tikka', price: 280, kind: 0, has: 'Dairy' },
  { name: 'Peanut chaat', price: 120, kind: 0, has: 'Peanut' },
  { name: 'Egg biryani', price: 240, kind: 1, has: 'Egg' },
  { name: 'Chicken wrap', price: 210, kind: 2, has: 'Gluten' },
];
const diets = ['Vegetarian', 'Eggetarian', 'Non-vegetarian'];
const allergies = ['None', 'Dairy', 'Peanut', 'Egg', 'Gluten'];

function TwiggyDemo() {
  const [dish, setDish] = useState(0);
  const [diet, setDiet] = useState(0);
  const [allergy, setAllergy] = useState('None');
  const [budget, setBudget] = useState(250);
  const [ordered, setOrdered] = useState(false);
  const pick = dishes[dish];
  const change = (fn: () => void) => { fn(); setOrdered(false); };
  const checks = [
    { ok: pick.kind <= diet, text: pick.kind <= diet ? `Fits a ${diets[diet].toLowerCase()} diet` : `Not suitable for a ${diets[diet].toLowerCase()} diet` },
    { ok: pick.has !== allergy, text: pick.has !== allergy ? 'No listed allergy found' : `Contains ${allergy.toLowerCase()}` },
  ];
  const blocked = checks.some((c) => !c.ok);
  const over = pick.price > budget;
  return (
    <div className="order">
      <div className="fields">
        <label>Dish<select value={dish} onChange={(e) => change(() => setDish(+e.target.value))}>{dishes.map((d, i) => <option key={d.name} value={i}>{d.name}, ₹{d.price}</option>)}</select></label>
        <label>Diet<select value={diet} onChange={(e) => change(() => setDiet(+e.target.value))}>{diets.map((d, i) => <option key={d} value={i}>{d}</option>)}</select></label>
        <label>Allergy<select value={allergy} onChange={(e) => change(() => setAllergy(e.target.value))}>{allergies.map((a) => <option key={a}>{a}</option>)}</select></label>
        <label>Budget: ₹{budget}<input type="range" min="100" max="400" step="10" value={budget} onChange={(e) => change(() => setBudget(+e.target.value))} /></label>
      </div>
      <div className="verdict" role="status">
        <p className="verdict-title">{ordered ? 'Order placed (pretend)' : blocked ? 'Blocked by the server' : over ? 'Needs extra approval' : 'Ready for your approval'}</p>
        <ul>
          {checks.map((c) => <li key={c.text} data-tone={c.ok ? 'good' : 'bad'}>{c.text}</li>)}
          <li data-tone={over ? 'warn' : 'good'}>{over ? `₹${pick.price - budget} over budget` : 'Within budget'}</li>
        </ul>
        <button className="button warm" disabled={blocked || ordered} onClick={() => setOrdered(true)}>{over && !blocked ? 'Approve anyway' : 'Confirm order'}</button>
      </div>
    </div>
  );
}

const demos = [
  { name: 'Approve a release', from: 'Autobrew', about: 'The deployment engine stops and asks a person before it creates anything.', Demo: ReleaseDemo },
  { name: 'Watch agents fix code', from: 'ATLAS', about: 'When tests fail, ATLAS looks up a similar past fix and tries again.', Demo: AtlasDemo },
  { name: 'Try to break the rules', from: 'Twiggy Genie', about: 'The server checks every order, so the AI can’t skip a rule.', Demo: TwiggyDemo },
];

export default function Demos() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const keys = (e: KeyboardEvent) => {
    const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const next = (active + move + demos.length) % demos.length;
    setActive(next); tabs.current[next]?.focus();
  };
  const { about, Demo } = demos[active];
  return (
    <div className="lab">
      <div role="tablist" aria-label="Demos" className="tabs" onKeyDown={keys}>
        {demos.map((d, i) => (
          <button key={d.name} ref={(el) => { tabs.current[i] = el; }} role="tab" id={`tab-${i}`} aria-controls="demo" aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>
            <strong>{d.name}</strong><span>{d.from}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id="demo" aria-labelledby={`tab-${active}`} className="panel">
        <p className="panel-about">{about}</p>
        <Demo key={active} />
      </div>
    </div>
  );
}
