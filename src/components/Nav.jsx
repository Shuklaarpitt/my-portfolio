import React from 'react';

export default function Nav({ v }) {
  return (
    <nav className="nav">
      <div className="nav-in">
        <a href="/" data-nav="top" className="brand-mark" aria-label="Arpit Shukla — home" onClick={v.onNav}>Arpit<b>.</b></a>
        <div className="nav-links">
          <a href="#work" className={v.aWork} onClick={v.onNav}>Work</a>
          <a href="#experience" className={v.aExp} onClick={v.onNav}>Experience</a>
          <a href="#about" className={v.aAbout} onClick={v.onNav}>About</a>
          <a href="#contact" className={v.aContact} onClick={v.onNav}>Contact</a>
        </div>
        <button className="btn btn-gho" style={{ '--btnh': '40px', padding: '0 12px', gap: '8px' }} aria-label="Change theme" onClick={v.switchTheme}>
          <span className="theme-glyph" style={{ transform: v.glyphRot }}>◑</span>Change theme
        </button>
      </div>
    </nav>
  );
}
