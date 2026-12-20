import React from 'react';

const orgSvg = (
  <svg viewBox="0 0 160 150">
    <path className="lnk" d="M80,38 V58 M28,58 H132 M28,58 V80 M80,58 V80 M132,58 V80" />
    <circle className="pulse" cx="80" cy="24" r="13" />
    <circle className="nd top" cx="80" cy="24" r="13" />
    <circle className="nd n1" cx="28" cy="92" r="12" />
    <circle className="nd n2" cx="80" cy="92" r="12" />
    <circle className="nd n3" cx="132" cy="92" r="12" />
  </svg>
);
const orbit = (<div className="mo mo-orbit"><span className="core"></span><span className="ring"><i></i><i></i><i></i></span></div>);
const gallery = (<div className="mo mo-gallery"><div className="frames"><span className="fr"></span><span className="fr"></span><span className="fr"></span><span className="fr"></span><span className="fr"></span><span className="fr"></span></div></div>);
const swatch = (<div className="mo mo-swatch"><div className="grid"><span className="sw"></span><span className="sw"></span><span className="sw"></span><span className="sw"></span></div></div>);
const org = (<div className="mo mo-org">{orgSvg}</div>);

const FAN = [
  { href: 'https://my-portfolio-wheat-mu.vercel.app/', bg: null, mo: orbit, title: 'Portfolio Website', live: 'Live ↗', desc: 'A high-performance personal portfolio with interactive particle physics, a responsive glass UI, and custom motion throughout.', stack: 'React · CSS3 · HTML5' },
  { href: 'https://artist-home.vercel.app/', bg: 'linear-gradient(135deg,#15A393,#4FB3D4)', mo: gallery, title: 'Artist Home', live: 'Live ↗', desc: 'A platform where artists showcase their work across three genres — Music, Art & Craft, and Writing.', stack: 'React · Tailwind · PHP' },
  { href: 'https://sowakaahdesigns.com/', bg: 'linear-gradient(135deg,#6B4E8E,#B58AC9)', mo: swatch, title: 'Sowakaah Designs', live: 'Live ↗', desc: 'A showcase-and-enquiry site for an interior design studio — luxury, bespoke interiors presented through a refined gallery.', stack: 'React · Tailwind' },
  { href: 'https://github.com/Shuklaarpitt/Employe-Management-System', bg: 'linear-gradient(135deg,#0A221B,#1B6E5C)', mo: org, title: 'Employee Management System', live: 'Code ↗', desc: 'A web app to manage employee records — add, update and delete — with a clean interface and efficient data handling.', stack: 'React · Tailwind' },
];

export default function Work({ v }) {
  return (
    <section className="sec" id="work" ref={v.setSec}>
      <div className="work-pin">
        <div className="wrap">
          <div className="sec-head">
            <div><span className="eyebrow">Selected work</span><h2 className="sec-title">Things I've built</h2></div>
            <button className="btn btn-gho struct-btn" aria-label="Change card structure" onClick={v.switchStruct}><span className="struct-ico">▦</span>Change structure</button>
            <a href="https://github.com/Shuklaarpitt" className="btn btn-gho">All projects on GitHub</a>
          </div>
          <div className={v.workClass} data-card={v.cardAttr} ref={v.setWork}>
            <div className="work-fan">
              {FAN.map((c, i) => (
                <a className="pcard" key={c.title} style={{ '--fd': v.fd[i], '--fdl': v.fdl[i] + 'ms' }} href={c.href} target="_blank" rel="noopener noreferrer">
                  <div className="pcard-media" style={c.bg ? { background: c.bg } : undefined}>
                    <div className="pcard-shot" aria-hidden="true">{c.mo}</div>
                  </div>
                  <div className="pcard-info">
                    <div className="pcard-top"><h3>{c.title}</h3><span className="pcard-live">{c.live}</span></div>
                    <p>{c.desc}</p>
                    <div className="pcard-stack">{c.stack}</div>
                  </div>
                </a>
              ))}
            </div>
            <a className={'ncard ' + v.ncClass} href={v.curHref} target="_blank" rel="noopener noreferrer" data-card={v.cardAttr} ref={v.setNcard} aria-label={v.curName}>
              <div className="ncard-left">
                <h3 className="ncard-name">{v.curName}</h3>
                <div className="ncard-tech">{v.curTech}</div>
                <p className="ncard-desc">{v.curDesc}</p>
                <div className="ncard-win" style={{ background: v.curGrad }}>
                  <div className="nshot" aria-hidden="true">
                    <div className="nmo">{orbit}</div>
                    <div className="nmo">{gallery}</div>
                    <div className="nmo">{swatch}</div>
                    <div className="nmo">{org}</div>
                  </div>
                </div>
              </div>
              <div className="ncard-right">
                <div><span className="ncard-num">{v.curCount}</span><div className="ncard-count">/ 04</div></div>
                <span className="ncard-cta">{v.curCta}</span>
              </div>
            </a>
            <div className={'work-cue ' + v.cueClass} aria-hidden="true"><span className="cue-ico">↕</span> Scroll to reveal the other projects</div>
          </div>
          <div className={'scroll-hint ' + v.hintClass} aria-hidden="true"><span className="sh-ico">⇕</span> One card at a time — scroll gently</div>
        </div>
      </div>
    </section>
  );
}
