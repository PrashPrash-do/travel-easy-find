import { lazy, Suspense, useEffect, useRef, useState, type FormEvent, type PointerEvent, type CSSProperties } from 'react';
import { useReveal } from './useReveal';

const World = lazy(() => import('./World'));

const places = [
  { id: 'centre', name: 'City centre', x: 90, y: 230 },
  { id: 'airport', name: 'Airport', x: 520, y: 70 },
  { id: 'summit', name: 'Mountain Summit', x: 300, y: 50 },
  { id: 'river', name: 'Riverside Trek', x: 200, y: 140 },
  { id: 'mosque', name: 'Ancient Mosque', x: 420, y: 230 },
  { id: 'observatory', name: 'Star Observatory', x: 540, y: 190 },
];
// Free photos under the Unsplash License, loaded from Unsplash's image host.
const photos: Record<string, [string, string]> = {
  centre: ['photo-1589165742003-a9444b983b84', 'Raghavendra Prasad'],
  airport: ['photo-1783114910394-84dc874a373e', 'Aaron Mrvelj'],
  summit: ['photo-1782831716671-e03b43aa0d27', 'Nitish Narayan'],
  river: ['photo-1625863045728-dd8877644fd8', 'Karsten Winegeart'],
  mosque: ['photo-1763390932982-dd8fcc3aa936', 'Zoshua Colah'],
  observatory: ['photo-1750622003734-22f4be859201', 'Haotian Zheng'],
};
const src = (id: string, w: number) => `https://images.unsplash.com/${photos[id][0]}?auto=format&fit=crop&w=${w}&q=70`;
const glow = (e: PointerEvent<HTMLElement>) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', `${e.clientX - r.x}px`); e.currentTarget.style.setProperty('--my', `${e.clientY - r.y}px`); };
const rides = { car: { name: 'Car', base: 50, km: 12, kmph: 36 }, suv: { name: 'SUV', base: 80, km: 16, kmph: 34 }, van: { name: 'Van', base: 100, km: 19, kmph: 30 } };
type Ride = keyof typeof rides;
const spots = [
  { id: 'summit', sky: ['#ffb38a', '#ffe3b3'], text: 'Sunrise viewpoint above the valley.', art: <><circle cx="210" cy="70" r="28" fill="#fff4cf" /><path className="far" d="M0 180 80 70l60 70 50-55 110 95z" fill="#7b5ea7" /><path className="near" d="M0 180 60 120l60 45 80-70 100 85z" fill="#2d2350" /></> },
  { id: 'river', sky: ['#bfe8ff', '#e9fbe7'], text: 'A quiet trail beside the water.', art: <><path className="far" d="M0 100q75-45 150 0t150 0v80H0z" fill="#6bbf8a" /><path className="near" d="M0 135q75-30 150 0t150 0v45H0z" fill="#2e7d5b" /><path d="M140 110c40 20-40 40 20 70h-50c-30-30 40-45 10-70z" fill="#7fd0ff" /></> },
  { id: 'mosque', sky: ['#ffd9a0', '#fff1d6'], text: 'Old stonework and detailed arches.', art: <><g className="far" fill="#b0653c"><rect x="55" y="70" width="14" height="110" /><rect x="231" y="70" width="14" height="110" /></g><g className="near" fill="#7a3f25"><path d="M100 180v-60c0-30 25-35 50-58 25 23 50 28 50 58v60z" /><path d="M135 180v-30a15 15 0 0 1 30 0v30z" fill="#ffd9a0" /></g></> },
  { id: 'observatory', sky: ['#101c4a', '#3b3f8f'], text: 'Clear night skies away from city lights.', art: <><g className="stars" fill="#fff">{[[30, 30], [80, 60], [130, 25], [190, 50], [250, 35], [270, 90], [50, 95]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.2" style={{ animationDelay: `${i * .3}s` }} />)}</g><path className="near" d="M95 180v-55a55 55 0 0 1 110 0v55z" fill="#dfe6ff" /><path d="M148 72h14v55h-14z" fill="#101c4a" /></> },
];
interface Booking { id: number; title: string; price: number }
const KEY = 'travelnest.bookings';
const read = (): Booking[] => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } };

export default function App() {
  const [from, setFrom] = useState('centre');
  const [to, setTo] = useState('airport');
  const [ride, setRide] = useState<Ride>('car');
  const [list, setList] = useState<Booking[]>(read);
  const [note, setNote] = useState('');
  const [broken, setBroken] = useState<string[]>([]);
  const timer = useRef<number>();
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* storage unavailable */ } }, [list]);
  useReveal();

  const a = places.find((p) => p.id === from)!, b = places.find((p) => p.id === to)!;
  const km = Math.round(Math.hypot(a.x - b.x, a.y - b.y) / 12);
  const same = from === to;
  const fare = rides[ride].base + rides[ride].km * km;
  const mins = Math.round(km / rides[ride].kmph * 60);
  const path = `M${a.x} ${a.y} C ${(a.x + b.x) / 2} ${a.y}, ${(a.x + b.x) / 2} ${b.y}, ${b.x} ${b.y}`;

  const book = (e: FormEvent) => {
    e.preventDefault();
    if (same) return;
    setList((l) => [{ id: Date.now(), title: `${a.name} to ${b.name}, ${rides[ride].name}`, price: fare }, ...l]);
    setNote('Ride saved under My bookings.');
    clearTimeout(timer.current); timer.current = window.setTimeout(() => setNote(''), 3000);
  };
  const goTo = (id: string) => { setTo(id); if (from === id) setFrom('centre'); document.getElementById('plan')!.scrollIntoView({ behavior: 'smooth' }); };

  return (
    <>
      <header><a href="#plan" className="logo">TravelNest</a><nav><a href="city/index.html">City</a><a href="#world">3D map</a><a href="#places">Places</a><a href="#bookings">My bookings ({list.length})</a></nav></header>
      <main>
        <section id="plan" className="plan" style={{ '--hero': `url("${src('summit', 1800)}")` } as CSSProperties}>
          <h1 aria-label="Where to next?">Next stop: <span className="roll" aria-hidden="true"><span>{[...places.slice(1), places[1]].map((p, i) => <b key={i}>{p.name.split(' ').pop()}?</b>)}</span></span></h1>
          <p>Pick two points and watch your route. Fares are sample figures for a demo.</p>
          <div className="board">
            <div className={`view${broken.includes(to) ? ' nophoto' : ''}`}>
              {!broken.includes(to) && <img className="big" key={to} src={src(to, 1200)} alt={b.name} onError={() => setBroken((x) => [...x, to])} />}
              <strong className="where">{b.name}</strong>
              <svg viewBox="0 0 620 290" role="img" aria-label={`Route from ${a.name} to ${b.name}`}>
              <path d="M0 190C160 120 240 290 620 130" fill="none" stroke="#7fc4ee" strokeWidth="22" opacity=".55" />
              {!same && <g key={path}><path d={path} className="road" /><path d={path} className="dash" /><g className="car"><animateMotion dur="3.2s" repeatCount="indefinite" path={path} rotate="auto" /><rect x="-16" y="-9" width="32" height="18" rx="6" fill="#ff6b57" /><rect x="0" y="-6" width="8" height="12" rx="2" fill="#fff" /></g></g>}
              {places.map((p) => (
                <g key={p.id} className={`pin ${p.id === from ? 'from' : p.id === to ? 'to' : ''}`} onClick={() => p.id !== from && setTo(p.id)}>
                  <circle cx={p.x} cy={p.y} r="9" /><text x={p.x} y={p.y + (p.y > 250 ? -18 : 26)} textAnchor="middle">{p.name}</text>
                </g>
              ))}
            </svg>
            </div>
            <form onSubmit={book}>
              <label>From<select value={from} onChange={(e) => setFrom(e.target.value)}>{places.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
              <button type="button" className="swap" onClick={() => { setFrom(to); setTo(from); }}>Swap</button>
              <label>To<select value={to} onChange={(e) => setTo(e.target.value)}>{places.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
              <fieldset><legend>Ride</legend>{(Object.keys(rides) as Ride[]).map((k) => <label key={k}><input type="radio" name="ride" checked={ride === k} onChange={() => setRide(k)} /><span>{rides[k].name}<small>₹{rides[k].km}/km</small></span></label>)}</fieldset>
              {same ? <p className="ticket">Choose two different places.</p> : <div className="ticket" key={fare + path}><span><small>Distance</small>{km} km</span><span><small>Time</small>{mins} min</span><span><small>Fare</small>₹{fare}</span></div>}
              <button className="btn" disabled={same}>Book this ride</button>
              <p role="status" className="note">{note}</p>
            </form>
          </div>
        </section>

        <section id="world" className="island">
          <h2>Explore before you go</h2>
          <p>Drag to spin, tap a place to zoom in, and slide through the day.</p>
          <Suspense fallback={<div className="world" />}><World places={places} from={from} to={to} onRide={goTo} /></Suspense>
        </section>

        <section id="places" className="places">
          <h2 data-reveal>Places worth the drive</h2>
          <div className="grid">{spots.map((s, i) => { const p = places.find((x) => x.id === s.id)!; return (
            <article key={s.id} data-reveal onPointerMove={glow} style={{ transitionDelay: `${i * 90}ms` }}>
              <svg viewBox="0 0 300 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ background: `linear-gradient(${s.sky[0]},${s.sky[1]})` }}>{s.art}</svg>
              <img src={src(s.id, 600)} alt={p.name} loading="lazy" onError={(e) => e.currentTarget.remove()} />
              <h3>{p.name}</h3><p>{s.text}</p><button onClick={() => goTo(s.id)}>Plan a ride here</button>
            </article>); })}</div>
        </section>

        <section id="bookings" className="bookings">
          <h2>My bookings</h2>
          <p>Saved only in this browser. Nothing is really booked.</p>
          {!list.length && <p className="stub">No rides yet. Plan one above.</p>}
          {list.map((x) => <div className="stub" key={x.id}><span>{x.title}</span><strong>₹{x.price}</strong><button onClick={() => setList((l) => l.filter((y) => y.id !== x.id))}>Cancel</button></div>)}
        </section>
      </main>
      <footer>TravelNest is a portfolio demo built by Prashanth Gowda S.<small>Photos from Unsplash by {Object.values(photos).map((p) => p[1]).join(', ')}. The places are samples; the photos show the kind of place.</small></footer>
    </>
  );
}
