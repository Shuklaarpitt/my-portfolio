import React, { useEffect, useRef } from 'react';
import { useForm } from '@formspree/react';

/*
 * "Leave a message" genie modal. The artifact SIMULATED success; here the form POSTs to the
 * real Formspree endpoint and the Send line→check morph (v.onSendSuccess) runs ONLY once
 * Formspree reports a successful (2xx) submission (`state.succeeded`).
 */
export default function ContactModal({ v }) {
  const [state, handleSubmit, reset] = useForm('xreeedgk');
  const formRef = useRef(null);
  const prevMsg = useRef('');
  const onSuccess = useRef(v.onSendSuccess);
  onSuccess.current = v.onSendSuccess;

  // fire the success morph exactly once per successful submission
  useEffect(() => {
    if (state.succeeded) onSuccess.current();
  }, [state.succeeded]);

  // each time the modal is (re)opened, start with a clean form
  useEffect(() => {
    if (v.msgClass === 'open' && prevMsg.current !== 'open') {
      if (formRef.current) formRef.current.reset();
      if (state.succeeded || state.errors?.length) reset();
    }
    prevMsg.current = v.msgClass;
  }, [v.msgClass]); // eslint-disable-line react-hooks/exhaustive-deps

  const busy = state.submitting;
  const err = state.errors && state.errors.length ? (state.errors[0].message || 'Something went wrong — please try again.') : '';

  return (
    <div className={'modal ' + v.msgClass} role="dialog" aria-modal="true" aria-label="Leave a message">
      <div className="modal-backdrop" aria-label="Close" onClick={v.closeMsg}></div>
      <div className="modal-card" ref={v.setMsgCard} style={{ transformOrigin: v.msgOrigin }}>
        <div className="modal-head"><h3>Leave a message</h3><button className="modal-x" type="button" aria-label="Close" onClick={v.closeMsg}>×</button></div>
        <p className="modal-sub">Tell me about your project or role — I usually reply within a day.</p>
        <form className="cform" ref={formRef} onSubmit={handleSubmit}>
          <input className="field" type="text" name="name" placeholder="Your name" aria-label="Your name" required />
          <input className="field" type="email" name="email" placeholder="Your email" aria-label="Your email" required />
          <textarea className="field" name="message" rows="5" placeholder="Your message" aria-label="Your message" required></textarea>
          {err && <p className="cform-err" role="alert">{err}</p>}
          <button className={'btn btn-pri send-btn ' + v.sentClass} type="submit" disabled={busy || !!v.sentClass} style={{ width: '100%', justifyContent: 'center', fontSize: 16, padding: '0 22px' }}>
            <span className="send-label">{busy ? 'Sending…' : 'Send message'}</span>
            <span className="send-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12.5 L12 12.5 L22 12.5" /></svg></span>
          </button>
        </form>
      </div>
    </div>
  );
}
