import React from 'react';
import { KELP } from '../svgData';

const Kelp = ({ side }) => (
  <div className={'sea ' + side} aria-hidden="true">
    <svg viewBox="0 0 120 300" preserveAspectRatio="xMinYMax meet">
      <g className="frond">{KELP.map((d, i) => (<path key={i} d={d}></path>))}</g>
    </svg>
  </div>
);

export default function Contact({ v }) {
  return (
    <>
      <Kelp side="sea-l" />
      <Kelp side="sea-r" />
      <section className="contact" id="contact">
        <div className="glow" aria-hidden="true"></div>
        <div className="wrap"><div className="contact-in">
          <span className="eyebrow">Contact</span>
          <h2 className="h2">Let's make <em>something</em>.</h2>
          <p>I'm open to new opportunities and collaborations. The fastest way to reach me is to send a message — I usually reply within a day.</p>
          <span className="greet-wrap">
            <span className="greet-peek" aria-hidden="true"><span className="peek-badge">
              <svg width="34" height="34" viewBox="0 0 24 24">
                <rect className="pp-body" x="5" y="0.8" width="14" height="22.4" rx="3.4"></rect>
                <rect className="pp-screen" x="6.4" y="2.6" width="11.2" height="15.4" rx="1.6"></rect>
                <rect className="pp-notch" x="9.3" y="2.4" width="5.4" height="1.8" rx="0.9"></rect>
                <line className="pp-line" x1="8.4" y1="5.6" x2="15.6" y2="5.6"></line>
                <line className="pp-line" x1="8.4" y1="7.8" x2="12.8" y2="7.8"></line>
                <circle className="pp-home" cx="12" cy="20.5" r="1.7"></circle>
              </svg>
            </span></span>
            <button className="btn btn-pri greet-btn" style={{ fontSize: 16, padding: '0 22px', cursor: 'pointer', width: v.btnWidth, transition: 'width .52s cubic-bezier(.2,.85,.25,1)' }} onClick={v.openMsg} ref={v.setMsgBtn}>
              <span className="greet-mask"><span className={'greet-track ' + v.greetSnap} style={{ transform: 'translateY(-' + v.greetShift + 'px)' }}>
                <span>Leave a message</span><span>Thank you!</span><span>I'll reply shortly</span><span>Leave a message</span>
              </span></span>
            </button>
          </span>
          <div className={'reveal-row ' + v.pillsReadyCls}>
            <button className={'glass rev-pill ' + v.emailReveal} aria-label="Show my email" onClick={v.toggleEmail} ref={v.setEmailPill}>
              <span className="pill-ico" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m2 7 10 6 10-6"></path></svg></span>
              <span className="pill-mask" style={{ width: v.emailMaskW }}><span className="pill-track"><span className="pill-ph">My Email</span><span className="pill-val">shuklaarpit383@zohomail.in</span></span></span>
            </button>
            <button className={'glass rev-pill ' + v.phoneReveal} aria-label="Show my number" onClick={v.togglePhone} ref={v.setPhonePill}>
              <span className="pill-ico" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.4-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"></path></svg></span>
              <span className="pill-mask" style={{ width: v.phoneMaskW }}><span className="pill-track"><span className="pill-ph">My Number</span><span className="pill-val">+91 9755489508</span></span></span>
            </button>
          </div>
        </div></div>
      </section>
    </>
  );
}
