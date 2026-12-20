import React from 'react';

export default function Experience({ v }) {
  return (
    <section className={'sec ' + v.expClass} id="experience">
      <div className="wrap">
        <div className="sec-head"><div><span className="eyebrow">Experience</span><h2 className="sec-title">Where I've worked</h2></div></div>
        <div className="exp">
          <div className="exp-head">
            <div><h3 className="exp-role">UI/UX &amp; Frontend Developer</h3><div className="exp-co">AstraScribe <span>· AI-powered EHR &amp; clinic-management SaaS</span></div></div>
            <div className="exp-when">Sep – Nov 2026</div>
          </div>
          <ul className="exp-list">
            <li><b>Redesigned 10+ core modules</b> from a dense internal build into clean, responsive interfaces for doctors, receptionists, lab technicians and admins (V2/V3).</li>
            <li><b>Architected a reusable, centralized codebase</b> — a pnpm workspace layered from core buttons and elements up to full page sections, unified by one central theme so any component drops in anywhere.</li>
            <li><b>Rebuilt the role-based home dashboard</b> to surface overdue clinical tasks first and split clinical actions from admin and setup checklists.</li>
            <li><b>Shipped the OPD queue &amp; Kanban flow board</b> — real-time patient movement (Expected → Waiting → With Doctor → Billing → Checked Out) with token tracking and wait-time visibility.</li>
            <li><b>Refined the consult workspace &amp; patient history</b> — searchable records and chronological visit timelines tying together notes, prescriptions, lab orders and AI voice-scribe output.</li>
            <li><b>Built the appointments calendar, tasks, lab worklist &amp; KPI analytics</b> — monthly views, overdue follow-ups, abnormal-result tables and overview dashboards (visits, walk-ins, no-shows).</li>
            <li><b>Redesigned the patient self-booking portal &amp; auth flows</b> as a mobile-first PWA, streamlining the multi-step stepper and cutting input friction — plus Figma demo collateral for live doctor pitches.</li>
          </ul>
          <div className="exp-stack">React.js · JavaScript (ES6+) · Tailwind CSS · REST APIs · Figma · Mobile-first PWA · Git / GitHub</div>
          <p className="exp-sum"><b>Impact:</b> turned an early, cluttered build into a cohesive, demo-ready V2/V3 product used in live outpatient-clinic pitches across multiple specialties — unifying front desk, consultation, lab, billing and analytics under one consistent UI system so small clinics run end-to-end patient visits without switching tools.</p>
        </div>
      </div>
    </section>
  );
}
