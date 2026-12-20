import React from 'react';
import cutout from '../assets/arpit-cutout-v9.png';

export default function Hero({ v }) {
  return (
    <header className="hero" id="top" ref={v.setHero}>
      <div className="smoke" aria-hidden="true"></div>
      <div className="smoke smoke2" aria-hidden="true"></div>
      <div className="hero-in">
        <h1 className="name-head">
          <span className={'name-inner ' + v.animClass} style={{ fontFamily: v.nameFont }}>
            {v.letters.map((l) => (
              <span className="ltr" key={l.i} style={{ '--i': l.i }}>{l.ch}</span>
            ))}
          </span>
        </h1>
      </div>
      <div className="annot" aria-hidden="true">
        <svg className="annot-line" viewBox="0 0 100 96" preserveAspectRatio="none"><path className="dash" d="M100,30 C80,8 70,68 46,58 C34,53 20,57 2,56" /></svg>
        <svg className="annot-head" viewBox="0 0 22 18"><path d="M18,2 L4,9 L18,16" /></svg>
        <span className="annot-updot"></span>
        <span className="annot-dot"></span>
      </div>
      <div className="hero-copy">
        <div className="hola">Frontend Developer</div>
        <blockquote className="quote">&ldquo;Good design is <em>as little design</em> as possible.&rdquo;</blockquote>
        <div className="quote-by">— Dieter Rams</div>
        <p className="role">Builds clean, fast web experiences</p>
        <div className="cta">
          <a href="#work" className="btn btn-pri btn-arrow" onClick={v.onNav}>View selected work<span className="btn-chip"><i className={'chip-arrow ' + v.arrowClass} ref={v.setChipArrow}>→</i></span></a>
          <a href="#contact" className="btn btn-gho btn-aqua" onClick={v.onNav}>Get in touch<span className="aqua" aria-hidden="true"><i></i><i></i><i></i><i></i></span></a>
        </div>
      </div>
      <div className="hero-fig" aria-hidden="true">
        <div className="fig-disc"></div>
        <img className="fig-img" src={cutout} alt="Arpit Shukla" />
      </div>
      <div className="meta-row">
        <div><b>3+</b>Projects shipped</div>
        <div><b>React</b>Primary stack</div>
        <div><b>2026</b>Open to work</div>
      </div>
    </header>
  );
}
