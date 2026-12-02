import { Check } from 'lucide-react';

/**
 * "Six things we check" as a bento grid, adapted from the 21st.dev Bento Grid (karaui):
 * mixed tile sizes on hairline borders, an index, title, body and a small static visual per
 * tile. Deliberately quiet: no scroll-driven or looping motion, only a soft lift and an
 * emerald edge on hover. Visuals are plain SVG/CSS with language-neutral figures, so every
 * locale can use them.
 */
type Item = { title: string; body: string };

const SPANS = ['bwb--wide', '', '', '', '', 'bwb--full'];

export default function ChecksBento({ items }: { items: Item[] }) {
  return (
    <ol className="bwb-grid">
      {items.map((it, i) => (
        <li key={it.title} className={`bwb ${SPANS[i] ?? ''}`}>
          <span className="bwb-index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <div className="bwb-visual" aria-hidden="true">{VISUALS[i]?.()}</div>
          <div className="bwb-text">
            <h3>{it.title}</h3>
            <p>{it.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* 01 · Debt burden: 31% against the 50% cap, with the card-limit rule worked out. */
function Dbr() {
  const r = 52, c = Math.PI * r; // half circumference
  return (
    <div className="bwv-dbr">
      <svg viewBox="0 0 128 72">
        <path d="M12 66a52 52 0 0 1 104 0" fill="none" stroke="#e8ecef" strokeWidth="10" strokeLinecap="round" />
        <path d="M12 66a52 52 0 0 1 104 0" fill="none" stroke="url(#bwv-dbr-g)" strokeWidth="10" strokeLinecap="round" strokeDasharray={`${c * 0.31} ${c}`} />
        <line x1="64" y1="8" x2="64" y2="20" stroke="#d7b158" strokeWidth="2.5" strokeLinecap="round" />
        <defs>
          <linearGradient id="bwv-dbr-g" x1="0" x2="1">
            <stop offset="0" stopColor="#0e6954" />
            <stop offset="1" stopColor="#34dfac" />
          </linearGradient>
        </defs>
      </svg>
      <div className="bwv-dbr-read">
        <b>31%</b>
        <span>DBR · cap 50%</span>
      </div>
      <div className="bwv-dbr-rule">
        <span>AED 50,000</span>
        <i>× 5%</i>
        <b>AED 2,500 / mo</b>
      </div>
    </div>
  );
}

/* 02 · AECB score on its 300–900 scale. */
function Aecb() {
  return (
    <div className="bwv-aecb">
      <div className="bwv-aecb-pill"><b>742</b><span>AECB</span></div>
      <div className="bwv-aecb-scale"><i style={{ insetInlineStart: '74%' }} /></div>
      <div className="bwv-aecb-ends"><span>300</span><span>900</span></div>
    </div>
  );
}

/* 03 · Employer on the approved list. */
function Employer() {
  return (
    <div className="bwv-list">
      {[78, 62, 70].map((w, i) => (
        <span key={w} className={i === 1 ? 'is-on' : ''}>
          <em>{i === 1 ? <Check /> : null}</em>
          <i style={{ width: `${w}%` }} />
        </span>
      ))}
    </div>
  );
}

/* 04 · Price against bank valuation. */
function Valuation() {
  return (
    <div className="bwv-val">
      <span><i style={{ height: '100%' }} /><em>100%</em></span>
      <span className="is-val"><i style={{ height: '95%' }} /><em>95%</em></span>
    </div>
  );
}

/* 05 · Cash on transfer day, split. */
function Cash() {
  return (
    <div className="bwv-cash">
      <div className="bwv-cash-bar">
        <i style={{ flex: 20 }} />
        <i style={{ flex: 4 }} />
        <i style={{ flex: 3 }} />
      </div>
      <div className="bwv-cash-key">
        <span><em className="k1" />20%</span>
        <span><em className="k2" />4% DLD</span>
        <span><em className="k3" />fees</span>
      </div>
    </div>
  );
}

/* 06 · Payment after the fixed period: a step up at the revert. */
function Revert() {
  return (
    <svg className="bwv-revert" viewBox="0 0 600 90" preserveAspectRatio="none">
      <line x1="0" y1="80" x2="600" y2="80" stroke="#e8ecef" />
      <path d="M0 58H200" stroke="#0e6954" strokeWidth="3" fill="none" vectorEffect="non-scaling-stroke" />
      <path d="M200 58V30H600" stroke="#d7b158" strokeWidth="3" strokeDasharray="7 6" fill="none" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

const VISUALS = [Dbr, Aecb, Employer, Valuation, Cash, Revert];
