import React from 'react';
import { flushSync } from 'react-dom';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Work from './components/Work';
import Experience from './components/Experience';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

/*
 * Owner component — a 1:1 port of the artifact's `class Component extends DCLogic`
 * (DarkCy.dc.html). All scroll / carousel / morph / modal state lives here because it is
 * one interdependent machine (synchronous `_*` flags + window listeners). The seven
 * section components are presentational and receive the `v` bag (the old renderVals()).
 *
 * Differences from the artifact (intentional):
 *  - Formspree: the modal form POSTs for real (ContactModal → useForm('xreeedgk')); the
 *    send line→check morph runs ONLY on a 2xx via `onSendSuccess` below.
 *  - Contact pills carry real mailto:/tel: targets.
 *  - StrictMode-safe unmount (timer / measurer references are nulled).
 */
export default class Portfolio extends React.Component {
  constructor(p) {
    super(p);
    this.state = {
      n: 0, theme: 0, revEmail: false, revPhone: false, emW: '', phW: '', pillsReady: false,
      layout: 'fan', card: 0, nc: '', hint: false, active: 'top', morph: '', expOut: false,
      arrow: '', msg: '', sent: '', greetStep: 0, greetSnap: false,
    };
    this.fonts = ["'Cormorant',Georgia,serif", "'DM Serif Display',Georgia,serif", "'Fraunces',Georgia,serif", "'Playfair Display',Georgia,serif"];
    this.anims = ['anim-deblur', 'anim-rotate', 'anim-rise', 'anim-split'];
    this.letters = 'Arpit Shukla'.split('').map((c, idx) => ({ ch: c, i: idx }));
    this.ring = ['t-ocean', 't-navy', 't-carbon', 't-cyprus'];
    this.rot = 0;
    this.projects = [
      { name: 'Portfolio Website', tech: 'React · CSS3 · HTML5', desc: 'A high-performance personal portfolio with interactive particle physics, a responsive glass UI, and custom motion throughout.', count: '01', cta: 'Live ↗', href: 'https://my-portfolio-wheat-mu.vercel.app/', grad: 'linear-gradient(135deg,var(--brand),var(--teal))' },
      { name: 'Artist Home', tech: 'React · Tailwind · PHP', desc: 'A platform where artists showcase their work across three genres — Music, Art & Craft, and Writing.', count: '02', cta: 'Live ↗', href: 'https://artist-home.vercel.app/', grad: 'linear-gradient(135deg,#15A393,#4FB3D4)' },
      { name: 'Sowakaah Designs', tech: 'React · Tailwind', desc: 'A showcase-and-enquiry site for an interior design studio — luxury, bespoke interiors presented through a refined gallery.', count: '03', cta: 'Live ↗', href: 'https://sowakaahdesigns.com/', grad: 'linear-gradient(135deg,#6B4E8E,#B58AC9)' },
      { name: 'Employee Management System', tech: 'React · Tailwind', desc: 'A web app to manage employee records — add, update and delete — with a clean interface and efficient data handling.', count: '04', cta: 'Code ↗', href: 'https://github.com/Shuklaarpitt/Employe-Management-System', grad: 'linear-gradient(135deg,#0A221B,#1B6E5C)' },
    ];
    this.locked = false; this._anim = false; this._lastAdv = 0; this._ty = 0; this._relAt = 0; this._canStep = false;
    this._lockY = null; this._idleT = null; this._spd = 0; this._spdT = 0; this._card = 0; this._animScroll = false;
    this._rafS = 0; this._lastY = 0; this._isMouse = false; this._glidingWork = false; this._glideTarget = 0;
    this._glideT = null; this._glidePoll = 0; this._themeChanging = false; this._navScrolling = false; this._navRAF = 0;
    this._active = 'top'; this._arrowStop = false; this._genieOrigin = null; this.timer = null;
    this.NAVOFF = 96;
    this.greets = ['Leave a message', 'Thank you!', "I'll reply shortly", 'Leave a message'];

    // ---------- scrollspy ----------
    this.spy = () => {
      const ids = ['top', 'work', 'experience', 'about', 'contact'];
      const vh = window.innerHeight || 800, y = window.pageYOffset || window.scrollY || 0;
      const doc = document.documentElement;
      const sh = Math.max(doc ? doc.scrollHeight : 0, document.body ? document.body.scrollHeight : 0);
      let best;
      if (sh && (y + vh) >= (sh - 2)) {
        best = ids[ids.length - 1]; // page bottom: the short last section wins
      } else {
        const probe = vh * 0.3; best = 'top';
        for (let i = 0; i < ids.length; i++) {
          const el = document.getElementById(ids[i]);
          if (el && el.getBoundingClientRect && el.getBoundingClientRect().top <= probe) best = ids[i];
        }
      }
      if (this._active !== best) { this._active = best; this.setState({ active: best }); }
    };

    // ---------- nav jump (offset 96, glides past the locked carousel) ----------
    this.navJump = (id) => {
      const el = document.getElementById(id); if (!el || !el.getBoundingClientRect) return;
      this.locked = false; this._canStep = false; this._animScroll = false; this._glidingWork = false;
      if (this._rafS) { cancelAnimationFrame(this._rafS); this._rafS = 0; }
      if (this._glidePoll) { cancelAnimationFrame(this._glidePoll); this._glidePoll = 0; }
      if (this._glideT) { clearTimeout(this._glideT); this._glideT = null; }
      if (this.state.hint) this.setState({ hint: false });
      let y = el.getBoundingClientRect().top + (window.pageYOffset || window.scrollY || 0) - this.NAVOFF;
      if (y < 0) y = 0;
      const self = this;
      if (this.reduced()) { this._navScrolling = false; try { window.scrollTo(0, y); } catch (x) {} return; }
      this._navScrolling = true;
      try { window.scrollTo({ top: y, behavior: 'smooth' }); }
      catch (x) { try { window.scrollTo(0, y); } catch (e) {} this._navScrolling = false; return; }
      if (this._navRAF) cancelAnimationFrame(this._navRAF);
      const t0 = Date.now();
      const poll = () => {
        const cy = window.pageYOffset || window.scrollY || 0;
        if (Math.abs(cy - y) < 3 || Date.now() - t0 > 1800) { self._navScrolling = false; self._navRAF = 0; return; }
        self._navRAF = requestAnimationFrame(poll);
      };
      self._navRAF = requestAnimationFrame(poll);
    };
    this.onNav = (e) => {
      const a = (e && (e.currentTarget || (e.target && e.target.closest && e.target.closest('a')))) || null;
      const href = a && a.getAttribute ? a.getAttribute('href') : '';
      const dn = a && a.getAttribute ? a.getAttribute('data-nav') : '';
      if (!dn && (!href || href.charAt(0) !== '#')) return;
      const id = dn || href.slice(1); if (!document.getElementById(id)) return;
      if (e.preventDefault) e.preventDefault();
      if (e.stopPropagation) e.stopPropagation();
      this.navJump(id);
    };
    this.setHero = (el) => { this._hero = el; };

    // ---------- primary-button arrow: flow on hover, complete the cycle on leave ----------
    this.setChipArrow = (el) => {
      this._chipArrow = el;
      if (!el || el._dcBound) return; el._dcBound = true; const self = this;
      const btn = el.closest ? el.closest('.btn-arrow') : null;
      if (btn) {
        btn.addEventListener('mouseenter', () => { if (self.reduced()) return; self._arrowStop = false; if (self.state.arrow !== 'flow') self.setState({ arrow: 'flow' }); });
        btn.addEventListener('mouseleave', () => { if (self.reduced()) { if (self.state.arrow) self.setState({ arrow: '' }); return; } self._arrowStop = true; });
      }
      el.addEventListener('animationiteration', () => { if (self._arrowStop) { self._arrowStop = false; if (self.state.arrow) self.setState({ arrow: '' }); } });
    };
    this.setWork = (el) => { this._work = el; };
    this.setNcard = (el) => { this._ncard = el; };

    // Map the notepad's layout box onto the first fan card's straightened box so ncGrow starts
    // as a pixel-exact overlay of the first card (opposite aspect ratios → runtime measure).
    this.measureMorph = () => {
      try {
        const nc = this._ncard, work = this._work; if (!nc || !work) return;
        const pc = work.querySelector('.work-fan .pcard'); if (!pc) return;
        const pt = pc.style.transform, pa = pc.style.animation, na = nc.style.animation, nt = nc.style.transform;
        pc.style.transform = 'none'; pc.style.animation = 'none'; nc.style.animation = 'none'; nc.style.transform = 'none';
        const pr = pc.getBoundingClientRect(), nr = nc.getBoundingClientRect();
        pc.style.transform = pt; pc.style.animation = pa; nc.style.animation = na; nc.style.transform = nt;
        if (nr.width < 2 || nr.height < 2) return;
        nc.style.setProperty('--ncsx', (pr.width / nr.width).toFixed(4));
        nc.style.setProperty('--ncsy', (pr.height / nr.height).toFixed(4));
        nc.style.setProperty('--nctx', (pr.left - nr.left).toFixed(1) + 'px');
        nc.style.setProperty('--ncty', (pr.top - nr.top).toFixed(1) + 'px');
      } catch (e) {}
    };
    this.reduced = () => !!(this.mq && this.mq.matches);

    // ---------- theme switch: scroll to hero THEN View-Transitions wipe ----------
    this.applyTheme = (next) => { this.rot += 180; this._card = 0; this.setState({ theme: next, card: 0, nc: '' }); };
    this.switchTheme = () => {
      this.locked = false; this._anim = false; this._lockY = null; this._canStep = false; this._spd = 0; this._animScroll = false;
      this._glidingWork = false; this._navScrolling = false;
      if (this._rafS) cancelAnimationFrame(this._rafS);
      if (this._glidePoll) cancelAnimationFrame(this._glidePoll);
      if (this._navRAF) cancelAnimationFrame(this._navRAF);
      if (this._glideT) { clearTimeout(this._glideT); this._glideT = null; }
      if (this.state.hint) this.setState({ hint: false });
      this._themeChanging = true;
      const next = (this.state.theme + 1) % 4;
      const self = this;
      const hero = this._hero || document.querySelector('.hero');
      if (hero && hero.scrollIntoView) hero.scrollIntoView({ behavior: this.reduced() ? 'auto' : 'smooth', block: 'start' });
      const canVT = typeof document !== 'undefined' && document.startViewTransition && !this.reduced();
      if (!canVT) { this.applyTheme(next); this._themeChanging = false; return; }
      const run = () => {
        self._themeChanging = false;
        try {
          const d = document.querySelector('.fig-disc'), de = document.documentElement;
          if (d) {
            const b = d.getBoundingClientRect();
            if (b.width) {
              const x = b.left + b.width / 2, y = b.top + b.height / 2, vw = window.innerWidth, vh = window.innerHeight;
              const rad = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y));
              de.style.setProperty('--vtx', x + 'px'); de.style.setProperty('--vty', y + 'px'); de.style.setProperty('--vtr', rad + 'px');
            }
          }
        } catch (e) {}
        // flush the new theme synchronously so the VT "new" snapshot is the new palette
        document.startViewTransition(() => { flushSync(() => { self.applyTheme(next); }); });
      };
      const t0 = Date.now();
      const waitTop = () => {
        const top = hero ? hero.getBoundingClientRect().top : 0;
        if (Math.abs(top) <= 2 || Date.now() - t0 > 1600) run();
        else requestAnimationFrame(waitTop);
      };
      requestAnimationFrame(waitTop);
    };

    // ---------- Work: fan ⇄ notepad staged morph ----------
    this.switchStruct = () => {
      if (this._anim) return;
      this.locked = false; this._lockY = null; this._canStep = false; this._spd = 0; this._animScroll = false;
      this._glidingWork = false; this._navScrolling = false;
      if (this._rafS) cancelAnimationFrame(this._rafS);
      if (this._glidePoll) cancelAnimationFrame(this._glidePoll);
      if (this._navRAF) cancelAnimationFrame(this._navRAF);
      if (this._glideT) { clearTimeout(this._glideT); this._glideT = null; }
      if (this.state.hint) this.setState({ hint: false });
      const self = this;
      if (this.state.layout === 'fan') {
        this._card = 0;
        if (this.reduced()) { this.setState({ layout: 'note', card: 0, nc: '', morph: '', expOut: true }); return; }
        this._anim = true;
        this.setState({ expOut: true }); // mask Experience DOWN while still visible
        this._swT1 = setTimeout(() => {
          self.setState({ layout: 'note', card: 0, nc: '', morph: 'in' });
          requestAnimationFrame(() => { requestAnimationFrame(() => { self.measureMorph(); }); });
          self._swT2 = setTimeout(() => { self.setState({ morph: '', expOut: false }); self._anim = false; }, 2300);
        }, 330);
      } else {
        const act = this._card || 0; this._flyAct = act;
        if (this.reduced()) { this._card = 0; this.setState({ layout: 'fan', card: 0, nc: '', morph: '', expOut: false }); return; }
        this._anim = true;
        this.setState({ morph: 'out', expOut: true });
        this._swT1 = setTimeout(() => {
          self._card = 0;
          self.setState({ layout: 'fan', card: 0, nc: '', morph: 'fly', expOut: false });
          self._swT2 = setTimeout(() => { self.setState({ morph: '' }); self._anim = false; }, 860);
        }, 720);
      }
    };
    this.advance = (dir) => {
      if (this._anim) return;
      const next = this._card + dir;
      if (next < 0 || next > this.projects.length - 1) return;
      this._card = next;
      if (this.reduced()) { this.setState({ card: next }); return; }
      this._anim = true; const self = this;
      this.setState({ nc: dir > 0 ? 'leaving-up' : 'leaving-down' });
      this._advT1 = setTimeout(() => {
        self.setState({ card: next, nc: dir > 0 ? 'entering-up' : 'entering-down' });
        self._advT2 = setTimeout(() => { self.setState({ nc: '' }); self._anim = false; }, 440);
      }, 300);
    };
    this.setSec = (el) => { this._sec = el; };

    // ---------- scroll-locked carousel ----------
    this.bumpIdle = () => { const self = this; if (this._idleT) clearTimeout(this._idleT); this._idleT = setTimeout(() => { self._canStep = true; }, 140); };
    this.fastScroll = (mag) => {
      const now = Date.now(), dt = now - (this._spdT || now); this._spdT = now;
      const m = Math.min(Math.abs(mag || 0), 58);
      this._spd = (this._spd || 0) * Math.max(0, 1 - dt / 110) + m;
      return this._spd > 300;
    };
    this.showHint = () => {
      if (!this.state.hint) this.setState({ hint: true });
      const self = this; if (this._hintT) clearTimeout(this._hintT);
      this._hintT = setTimeout(() => { self.setState({ hint: false }); }, 1200);
    };
    this.tween = (toY, dur, done) => {
      if (toY < 0) toY = 0;
      if (this._rafS) cancelAnimationFrame(this._rafS);
      const fromY = window.pageYOffset || window.scrollY || 0, d = toY - fromY, self = this;
      if (Math.abs(d) < 2 || this.reduced()) { try { window.scrollTo(0, toY); } catch (x) {} this._animScroll = false; if (done) done(); return; }
      this._animScroll = true; let t0 = null;
      const ease = (p) => 1 - Math.pow(1 - p, 3);
      const step = (ts) => {
        if (t0 === null) t0 = ts;
        const p = Math.min(1, (ts - t0) / dur);
        try { window.scrollTo(0, fromY + d * ease(p)); } catch (x) {}
        if (p < 1) { self._rafS = requestAnimationFrame(step); }
        else { self._animScroll = false; self._rafS = 0; if (done) done(); }
      };
      self._rafS = requestAnimationFrame(step);
    };
    this.secTop = () => { const s = this._sec; if (!s || !s.getBoundingClientRect) return 0; return s.getBoundingClientRect().top + (window.pageYOffset || window.scrollY || 0); };
    this.glideWork = (card) => {
      this._card = card; if (this.state.card !== card) this.setState({ card });
      let y = this.secTop(); if (y < 0) y = 0; const self = this;
      this._animScroll = true;
      if (!this._isMouse || this.reduced()) { // trackpad / touch / reduced: custom tween
        this.tween(y, 480, () => { self.locked = true; self._lockY = y; self._canStep = false; self._relAt = Date.now(); self.bumpIdle(); });
        return;
      }
      // mouse: hand the glide to the browser's native smooth scroll, poll for arrival
      this._glideTarget = y; this._glidingWork = true;
      if (this._rafS) { cancelAnimationFrame(this._rafS); this._rafS = 0; }
      try { window.scrollTo({ top: y, behavior: 'smooth' }); }
      catch (x) { try { window.scrollTo(0, y); } catch (e) {} this.finishWorkGlide(); return; }
      if (this._glidePoll) cancelAnimationFrame(this._glidePoll);
      const t0 = Date.now();
      const poll = () => {
        const cy = window.pageYOffset || window.scrollY || 0;
        if (Math.abs(cy - self._glideTarget) < 3 || Date.now() - t0 > 1000) { self.finishWorkGlide(); return; }
        self._glidePoll = requestAnimationFrame(poll);
      };
      self._glidePoll = requestAnimationFrame(poll);
    };
    this.finishWorkGlide = () => {
      if (this._glidePoll) { cancelAnimationFrame(this._glidePoll); this._glidePoll = 0; }
      if (this._glideT) { clearTimeout(this._glideT); this._glideT = null; }
      this._glidingWork = false; this._animScroll = false;
      this.locked = true; this._lockY = this._glideTarget; this._canStep = false; this._relAt = Date.now(); this.bumpIdle();
    };
    this.glideExperience = () => {
      this.locked = false; this._canStep = false;
      const exp = document.querySelector('#experience');
      if (!exp) { this._relAt = Date.now(); return; }
      let y = exp.getBoundingClientRect().top + (window.pageYOffset || window.scrollY || 0) - 84; if (y < 0) y = 0;
      const self = this;
      if (!this.reduced()) {
        exp.classList.remove('exp-rise'); void exp.offsetWidth; exp.classList.add('exp-rise');
        if (this._expT) clearTimeout(this._expT);
        this._expT = setTimeout(() => { exp.classList.remove('exp-rise'); }, 1500);
      }
      this.tween(y, 520, () => { self._relAt = Date.now(); });
    };
    this.glideHero = () => {
      this.locked = false; this._canStep = false;
      const hero = this._hero || document.querySelector('.hero');
      let y = hero ? (hero.getBoundingClientRect().top + (window.pageYOffset || window.scrollY || 0)) : 0; if (y < 0) y = 0;
      const self = this;
      this.tween(y, 520, () => { self._relAt = Date.now(); });
    };
    this.engageWheel = (e, dir, mag) => {
      if (this.state.layout !== 'note') return false;
      if (this._themeChanging) return false;
      if (this._navScrolling) return false;
      const sec = this._sec; if (!sec || !sec.getBoundingClientRect) return false;
      if (this._animScroll) return true;
      const vh = window.innerHeight || 800, r = sec.getBoundingClientRect(), last = this.projects.length - 1;
      const fast = this.fastScroll(mag);
      if (!this.locked) {
        const cover = (Math.min(r.bottom, vh) - Math.max(r.top, 0)) / vh;
        if (cover > 0.62) {
          if (Math.abs(r.top) <= 3) { this.locked = true; this._lockY = this.secTop(); this._canStep = false; this.bumpIdle(); }
          else { this.glideWork(dir < 0 ? last : 0); }
          return true;
        }
        return false;
      }
      if (Math.abs(r.top) > vh * 0.6) { this.locked = false; this._relAt = Date.now(); return false; }
      this.bumpIdle();
      if (this._lockY != null) { try { window.scrollTo(0, this._lockY); } catch (x) {} }
      if (fast) { this.showHint(); return true; }
      const c = this._card;
      if (this._canStep && dir > 0 && c >= last) { this.glideExperience(); return true; }
      if (this._canStep && dir < 0 && c <= 0) { this.glideHero(); return true; }
      if (this._canStep && !this._anim) { this._canStep = false; this.advance(dir); }
      return true;
    };
    this.onWheel = (e) => {
      const dir = e.deltaY > 0 ? 1 : (e.deltaY < 0 ? -1 : 0); if (!dir) return;
      this._isMouse = Math.abs(e.deltaY) >= 100;
      if (this.engageWheel(e, dir, e.deltaY)) { e.preventDefault(); }
    };
    this.onScroll = () => {
      this.spy();
      if (this.state.layout !== 'note') return;
      const y = window.pageYOffset || window.scrollY || 0;
      if (this._themeChanging) { this._lastY = y; return; }
      if (this._navScrolling) { this._lastY = y; return; }
      if (this._glidingWork) { if (Math.abs(y - this._glideTarget) < 3) this.finishWorkGlide(); this._lastY = y; return; }
      if (this.locked || this._animScroll) { this._lastY = y; return; }
      const sec = this._sec; if (!sec || !sec.getBoundingClientRect) { this._lastY = y; return; }
      const vh = window.innerHeight || 800, r = sec.getBoundingClientRect();
      const cover = (Math.min(r.bottom, vh) - Math.max(r.top, 0)) / vh;
      const dir = y >= (this._lastY || 0) ? 1 : -1; this._lastY = y;
      if (cover > 0.62 && Math.abs(r.top) > 4) { this.glideWork(dir < 0 ? this.projects.length - 1 : 0); }
    };
    this.onTouchStart = (e) => { this._isMouse = false; this._ty = (e.touches && e.touches[0]) ? e.touches[0].clientY : 0; };
    this.onTouchMove = (e) => {
      const y = (e.touches && e.touches[0]) ? e.touches[0].clientY : this._ty, dy = this._ty - y;
      if (Math.abs(dy) < 5) return;
      const dir = dy > 0 ? 1 : -1;
      if (this.engageWheel(e, dir, dy)) { this._ty = y; e.preventDefault(); }
      else { this._ty = y; }
    };

    // ---------- contact pills: grow → reveal, hide → shrink; real mailto:/tel: ----------
    this.setEmailPill = (el) => { this._emailPill = el; };
    this.setPhonePill = (el) => { this._phonePill = el; };
    this.measurePills = () => {
      try {
        const e = this._emailPill, p = this._phonePill; if (!e || !p) return;
        const q = (el, c) => { const n = el.querySelector(c); return n ? n.getBoundingClientRect().width : 0; };
        const eph = q(e, '.pill-ph'), ev = q(e, '.pill-val'), pph = q(p, '.pill-ph'), pv = q(p, '.pill-val');
        if (!eph && !pph) return;
        const mask = Math.ceil(Math.max(eph, pph)) + 2;
        this._pillW = { mask, emVal: Math.ceil(ev) + 2, phVal: Math.ceil(pv) + 2 };
        this.setState({ emW: (this.state.revEmail ? this._pillW.emVal : mask) + 'px', phW: (this.state.revPhone ? this._pillW.phVal : mask) + 'px' });
        const self = this; requestAnimationFrame(() => { self.setState({ pillsReady: true }); });
      } catch (x) {}
    };
    // clicking the REVEALED value opens the mail / dialer; any other click toggles as designed
    this.openLink = (href) => { try { window.location.href = href; } catch (x) {} };
    this.toggleEmail = (e) => {
      if (this.state.revEmail && e && e.target && e.target.closest && e.target.closest('.pill-val')) { this.openLink('mailto:shuklaarpit383@zohomail.in'); return; }
      const self = this, w = this._pillW; clearTimeout(this._emT);
      if (!this.state.revEmail) {
        if (w) this.setState({ emW: w.emVal + 'px' });
        if (this.reduced()) { this.setState({ revEmail: true }); return; }
        this._emT = setTimeout(() => { self.setState({ revEmail: true }); }, 330);
      } else {
        this.setState({ revEmail: false });
        if (this.reduced()) { if (w) this.setState({ emW: w.mask + 'px' }); return; }
        this._emT = setTimeout(() => { if (w) self.setState({ emW: w.mask + 'px' }); }, 480);
      }
    };
    this.togglePhone = (e) => {
      if (this.state.revPhone && e && e.target && e.target.closest && e.target.closest('.pill-val')) { this.openLink('tel:+919755489508'); return; }
      const self = this, w = this._pillW; clearTimeout(this._phT);
      if (!this.state.revPhone) {
        if (w) this.setState({ phW: w.phVal + 'px' });
        if (this.reduced()) { this.setState({ revPhone: true }); return; }
        this._phT = setTimeout(() => { self.setState({ revPhone: true }); }, 330);
      } else {
        this.setState({ revPhone: false });
        if (this.reduced()) { if (w) this.setState({ phW: w.mask + 'px' }); return; }
        this._phT = setTimeout(() => { if (w) self.setState({ phW: w.mask + 'px' }); }, 480);
      }
    };

    // ---------- "Leave a message" genie modal ----------
    this.setMsgCard = (el) => { this._msgCard = el; };
    this.setMsgBtn = (el) => { this._msgBtn = el; };
    this.measureBtn = (fallbackEl) => {
      const b = this._msgBtn || fallbackEl;
      if (b && b.getBoundingClientRect) { const r = b.getBoundingClientRect(); if (r.width) this._btnCenter = { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
    };
    this.computeGenieOrigin = () => {
      const bc = this._btnCenter; if (!bc) return 'center';
      const card = this._msgCard, cr = card && card.getBoundingClientRect ? card.getBoundingClientRect() : null;
      let left, top;
      if (cr && cr.width) { left = cr.left; top = cr.top; }
      else { const vw = window.innerWidth || 1200, vh = window.innerHeight || 800, cardW = Math.min(480, vw - 40); left = (vw - cardW) / 2; top = 0.08 * vh; }
      return (bc.x - left).toFixed(1) + 'px ' + (bc.y - top).toFixed(1) + 'px';
    };
    this.openMsg = (e) => {
      this.measureBtn(e && (e.currentTarget || e.target));
      this._genieOrigin = this.computeGenieOrigin();
      if (this._msgCloseT) { clearTimeout(this._msgCloseT); this._msgCloseT = null; }
      if (this._sendT) { clearTimeout(this._sendT); this._sendT = null; }
      if (this._sendT2) { clearTimeout(this._sendT2); this._sendT2 = null; }
      if (this._sendResetT) { clearTimeout(this._sendResetT); this._sendResetT = null; }
      if (this.clearGreet) this.clearGreet();
      this.setState({ msg: 'open', sent: '', greetStep: 0, greetSnap: false });
    };
    // Success path — called by ContactModal ONLY after Formspree returned a 2xx.
    this.onSendSuccess = () => {
      const self = this;
      if (this.state.msg !== 'open') { this.startGreet(); return; } // user closed it mid-flight: still thank them
      if (this._sendT) clearTimeout(this._sendT); if (this._sendT2) clearTimeout(this._sendT2); if (this._sendResetT) clearTimeout(this._sendResetT);
      if (this.reduced()) {
        this.setState({ sent: 'check' });
        this._sendT = setTimeout(() => { self._sendT = null; self.closeMsg(); }, 650);
        this._sendResetT = setTimeout(() => { self._sendResetT = null; self.setState({ sent: '' }); }, 650 + 640);
        return;
      }
      this.setState({ sent: 'line' });
      this._sendT = setTimeout(() => {
        self._sendT = null;
        self.setState({ sent: 'check' });
        self._sendT2 = setTimeout(() => { self._sendT2 = null; self.closeMsg(); }, 760);
      }, 360);
      this._sendResetT = setTimeout(() => { self._sendResetT = null; self.setState({ sent: '' }); }, 360 + 760 + 640);
      this._gStart = setTimeout(() => { self._gStart = null; self.startGreet(); }, 360 + 760 + 620);
    };
    this.measureText = (txt) => {
      let m = this._measurer;
      if (!m) {
        m = document.createElement('span');
        m.style.cssText = "position:absolute;left:-9999px;top:-9999px;visibility:hidden;white-space:nowrap;font-family:'Instrument Sans',sans-serif;font-weight:600;font-size:16px";
        if (document.body) document.body.appendChild(m); this._measurer = m;
      }
      m.textContent = txt; return m.getBoundingClientRect().width;
    };
    this.measureGreets = () => { try { const self = this; this._greetW = this.greets.map((g) => Math.ceil(self.measureText(g)) + 48); this.setState({ greetStep: this.state.greetStep }); } catch (e) {} };
    this.clearGreet = () => { [this._gT1, this._gT2, this._gT3, this._gT4, this._gT5, this._gStart].forEach((t) => { if (t) clearTimeout(t); }); this._gT1 = this._gT2 = this._gT3 = this._gT4 = this._gT5 = this._gStart = null; };
    this.startGreet = () => {
      if (this.reduced()) return;
      this.clearGreet(); const self = this;
      this.setState({ greetStep: 0, greetSnap: false });
      this._gT1 = setTimeout(() => { self.setState({ greetStep: 1 }); }, 60);
      this._gT2 = setTimeout(() => { self.setState({ greetStep: 2 }); }, 60 + 1400);
      this._gT3 = setTimeout(() => { self.setState({ greetStep: 3 }); }, 60 + 2800);
      this._gT4 = setTimeout(() => { self.setState({ greetStep: 0, greetSnap: true }); }, 60 + 2800 + 1050);
      this._gT5 = setTimeout(() => { self.setState({ greetSnap: false }); }, 60 + 2800 + 1130);
    };
    this.closeMsg = () => {
      if (this.state.msg !== 'open') return;
      this.measureBtn(); this._genieOrigin = this.computeGenieOrigin();
      if (this.reduced()) { this.setState({ msg: '' }); return; }
      const self = this;
      this.setState({ msg: 'closing' });
      if (this._msgCloseT) clearTimeout(this._msgCloseT);
      this._msgCloseT = setTimeout(() => { self._msgCloseT = null; self.setState({ msg: '' }); }, 560);
    };
  }

  componentDidMount() {
    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.sync = () => {
      if (this.mq.matches) { if (this.timer) { clearInterval(this.timer); this.timer = null; } }
      else if (!this.timer) { this.timer = setInterval(() => this.setState((s) => ({ n: s.n + 1 })), 2200); }
    };
    this.sync(); this.mq.addEventListener('change', this.sync);
    try {
      window.addEventListener('wheel', this.onWheel, { passive: false });
      window.addEventListener('touchstart', this.onTouchStart, { passive: true });
      window.addEventListener('touchmove', this.onTouchMove, { passive: false });
      window.addEventListener('scroll', this.onScroll, { passive: true });
      this._raf1 = requestAnimationFrame(() => { try { this.spy(); } catch (e) {} });
      this._raf2 = requestAnimationFrame(() => { try { this.measureGreets(); } catch (e) {} });
      this._raf3 = requestAnimationFrame(() => { try { this.measurePills(); } catch (e) {} });
      if (document.fonts && document.fonts.ready) { document.fonts.ready.then(() => { try { this.measureGreets(); this.measurePills(); } catch (e) {} }); }
    } catch (e) {}
  }

  componentWillUnmount() {
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    if (this.mq) this.mq.removeEventListener('change', this.sync);
    [this._raf1, this._raf2, this._raf3, this._rafS, this._glidePoll, this._navRAF].forEach((r) => { if (r) cancelAnimationFrame(r); });
    [this._glideT, this._msgCloseT, this._sendT, this._sendT2, this._sendResetT, this._swT1, this._swT2, this._advT1, this._advT2, this._idleT, this._hintT, this._expT, this._emT, this._phT].forEach((t) => { if (t) clearTimeout(t); });
    if (this.clearGreet) this.clearGreet();
    if (this._measurer && this._measurer.parentNode) this._measurer.parentNode.removeChild(this._measurer);
    this._measurer = null; // StrictMode remount must re-create it
    try {
      window.removeEventListener('wheel', this.onWheel);
      window.removeEventListener('touchstart', this.onTouchStart);
      window.removeEventListener('touchmove', this.onTouchMove);
      window.removeEventListener('scroll', this.onScroll);
    } catch (e) {}
  }

  // the artifact's renderVals(), as a props bag for the section views
  vals() {
    const i = this.state.n % 4;
    const c = this.state.card, cur = this.projects[c] || this.projects[0];
    const m = this.state.morph;
    let wc = this.state.layout === 'note' ? 'work is-note' : 'work is-fan';
    if (m === 'in') wc = 'work is-note morph morph-in';
    else if (m === 'out') wc = 'work is-note morph morph-out';
    else if (m === 'fly') wc = 'work is-fan morph morph-fly';
    const fa = this._flyAct || 0;
    const fdir = (idx) => (idx < fa ? -1 : (idx > fa ? 1 : 0));
    const fdel = (idx) => Math.abs(idx - fa) * 90;
    return {
      nameFont: this.fonts[i], animClass: this.anims[i], letters: this.letters, themeClass: this.ring[this.state.theme],
      fd: [0, 1, 2, 3].map(fdir), fdl: [0, 1, 2, 3].map(fdel),
      emailReveal: this.state.revEmail ? 'revealed' : '', phoneReveal: this.state.revPhone ? 'revealed' : '', glyphRot: 'rotate(' + this.rot + 'deg)',
      emailMaskW: this.state.emW || 'auto', phoneMaskW: this.state.phW || 'auto', pillsReadyCls: this.state.pillsReady ? 'ready' : '',
      setEmailPill: this.setEmailPill, setPhonePill: this.setPhonePill,
      switchTheme: this.switchTheme, toggleEmail: this.toggleEmail, togglePhone: this.togglePhone, setHero: this.setHero,
      workClass: wc, cardAttr: String(c), ncClass: this.state.nc || '', cueClass: (this.state.nc || this.state.morph) ? 'swapping' : '', hintClass: this.state.hint ? 'show' : '',
      curName: cur.name, curTech: cur.tech, curDesc: cur.desc, curCount: cur.count, curCta: cur.cta, curHref: cur.href, curGrad: cur.grad,
      switchStruct: this.switchStruct, setWork: this.setWork, setNcard: this.setNcard, setSec: this.setSec, setChipArrow: this.setChipArrow, arrowClass: this.state.arrow || '',
      openMsg: this.openMsg, closeMsg: this.closeMsg, setMsgCard: this.setMsgCard, setMsgBtn: this.setMsgBtn, msgClass: this.state.msg || '', msgOrigin: this._genieOrigin || 'center',
      sentClass: this.state.sent || '', btnWidth: this._greetW ? (this._greetW[this.state.greetStep] + 'px') : 'auto', greetShift: this.state.greetStep * 22, greetSnap: this.state.greetSnap ? 'snap' : '',
      aWork: this.state.active === 'work' ? 'active' : '', aExp: this.state.active === 'experience' ? 'active' : '', aAbout: this.state.active === 'about' ? 'active' : '', aContact: this.state.active === 'contact' ? 'active' : '',
      onNav: this.onNav, expClass: this.state.expOut ? 'exp-out' : '', onSendSuccess: this.onSendSuccess,
    };
  }

  render() {
    const v = this.vals();
    return (
      <div className={'dg ' + v.themeClass}>
        <Nav v={v} />
        <Hero v={v} />
        <main>
          <Work v={v} />
          <Experience v={v} />
          <About />
          <div className="contact-zone">
            <Contact v={v} />
            <Footer />
          </div>
        </main>
        <ContactModal v={v} />
      </div>
    );
  }
}
