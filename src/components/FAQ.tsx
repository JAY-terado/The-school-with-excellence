import React from 'react';
import { Accordion } from './ui/Accordion';

export const FAQ: React.FC = () => {
  const faqItems = [
    {
      id: 'ratio',
      title: 'What is the student-to-teacher ratio at the campus?',
      content: (
        <p>
          We maintain a strict ratio of <strong>15:1</strong> (15 students to 1 certified educator) across all levels. In addition, an experienced assistant teacher and nanny are present in early-years classes to ensure absolute care, personal grooming, and support.
        </p>
      )
    },
    {
      id: 'safety',
      title: 'What safety precautions and monitoring protocols are in place?',
      content: (
        <p>
          Our campus is a gated, 100% CCTV-supervised zone. All entries and exits require biometric verification or smart card checks. Our staff undergoes rigorous background checks and certifications. Real-time updates regarding student attendance are synced instantly to the parents portal app.
        </p>
      )
    },
    {
      id: 'transport',
      title: 'Do you provide safe transport/bus facilities?',
      content: (
        <p>
          Yes, we operate a GPS-equipped, air-conditioned fleet of school vans covering major local residential zones. Every van includes an experienced driver, speed governors, and a female teacher-escort who ensures secure handovers.
        </p>
      )
    },
    {
      id: 'age',
      title: 'What is the age eligibility criteria for Play Group and Nursery?',
      content: (
        <p>
          For <strong>Play Group</strong>, the child must be between 1.5 to 2.5 years of age on June 1st of the academic term. For <strong>Nursery</strong>, the eligibility window is 2.5 to 3.5 years of age. Feel free to contact our counseling team for age relaxation evaluations.
        </p>
      )
    },
    {
      id: 'track',
      title: 'How do parents receive updates on daily learning and milestones?',
      content: (
        <p>
          Our in-house <strong>Parent Portal</strong> app provides real-time access to daily checklists, teacher notes, milestone charts, snack logs, and photo journals. Additionally, parents can book direct slots for monthly counseling meetings.
        </p>
      )
    }
  ];

  return (
    <section className="py-24 bg-slate-50/50 dark:bg-school-navy-950/40 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-sm font-mono font-semibold uppercase tracking-wider text-school-gold-600 dark:text-school-gold-400">
            Common Inquiries
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="h-1.5 w-16 bg-school-gold-500 rounded-full mx-auto" />
        </div>

        {/* Accordion Component */}
        <Accordion items={faqItems} />

      </div>
    </section>
  );
};
