import React from 'react';
import { AS_TRANSFORM, AS_S_TRANSFORM, AS_A, AS_S } from '../svgData';

const CAPS = [
  ['React.js', 'Advanced'], ['JavaScript (ES6+)', 'Advanced'], ['Tailwind CSS', 'Advanced'],
  ['HTML5 / CSS3', 'Expert'], ['REST APIs / Axios', 'Intermediate'], ['Git / GitHub', 'Advanced'],
];

export default function About() {
  return (
    <section className="sec" id="about">
      <div className="wrap">
        <div className="about-wrap">
          <div className="about-badge" aria-hidden="true">
            <svg viewBox="0 0 100 100" className="as-mark">
              <g transform={AS_TRANSFORM}>
                <path d={AS_A} />
                <g transform={AS_S_TRANSFORM}><path d={AS_S} /></g>
              </g>
            </svg>
          </div>
          <div className="about">
            <div>
              <span className="eyebrow">About</span>
              <h2 className="sec-title" style={{ marginTop: 8 }}>A frontend developer who sweats the details</h2>
              <p>I'm Arpit Shukla, a frontend developer from Chhindwara, India, with a B.Tech in Computer Science (2026). At AstraScribe I built responsive, mobile-first PWA screens across a clinical SaaS — consult workspaces, OPD queues, appointment calendars and role-based dashboards — and re-architected its multi-step booking and authentication flows for cleaner state and a stronger visual hierarchy.</p>
              <p>Along the way I've shipped alongside cross-functional teams — in college hackathons and inside the company — organised and competed at tech events, and founded <b style={{ color: 'var(--accent)', fontWeight: 600 }}>Coding Era!</b>, a developer community on my campus. I work mainly in React, JavaScript and Tailwind, and I'm at my best collaborating with people whose skills complement mine to ship work that feels effortless.</p>
            </div>
            <div id="skills">
              <span className="eyebrow">What I work with</span>
              <div className="caps" style={{ marginTop: 14 }}>
                {CAPS.map(([n, l]) => (<div className="cap" key={n}><b>{n}</b><small>{l}</small></div>))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
