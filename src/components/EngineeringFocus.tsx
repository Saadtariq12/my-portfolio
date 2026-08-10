'use client';

import { useEffect, useState } from 'react';
import SectionHeading from './SectionHeading';
import Container from './Container';

const icons = [
  // Backend
  <svg key="be" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" />
  </svg>,
  // Full stack
  <svg key="fs" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm4 10V8m4 8V8m4 8V8" />
  </svg>,
  // API
  <svg key="api" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>,
  // Database
  <svg key="db" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
  </svg>,
  // Cloud
  <svg key="cloud" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
  </svg>,
  // CI/CD
  <svg key="cicd" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>,
  // Testing
  <svg key="test" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>,
  // AI
  <svg key="ai" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>,
];

export default function EngineeringFocus() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('what-i-bring');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const focusAreas = [
    {
      title: 'Backend Engineering',
      description: 'Robust server-side apps, APIs, and microservices that scale',
    },
    {
      title: 'Full Stack Development',
      description: 'End-to-end delivery from UI to backend systems',
    },
    {
      title: 'API Design',
      description: 'RESTful APIs with auth, validation, and clear contracts',
    },
    {
      title: 'Database Architecture',
      description: 'Efficient schemas and optimized query performance',
    },
    {
      title: 'Cloud & Deployment',
      description: 'Cloud platforms and production-ready infrastructure',
    },
    {
      title: 'CI/CD & Automation',
      description: 'Reliable continuous integration and deployment pipelines',
    },
    {
      title: 'Automated Testing',
      description: 'Unit, integration, and end-to-end quality coverage',
    },
    {
      title: 'AI-powered Applications',
      description: 'Practical AI and generative model integrations',
    },
  ];

  return (
    <section id="what-i-bring" className="relative border-t border-forest-border/40 bg-forest-dark py-24 sm:py-28 lg:py-32">
      <Container>
        <div
          className={`transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <SectionHeading
            eyebrow="What I Bring to the Table"
            title="What I Bring"
            description="Core engineering capabilities I bring to any development team."
          />
        </div>

        <div className="mt-12 sm:mt-14 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 xl:gap-8">
          {focusAreas.map((area, index) => (
            <div
              key={area.title}
              className={`min-h-[170px] flex flex-col justify-center text-center bg-forest-card border border-forest-border rounded-2xl p-7 sm:p-8 transition-all duration-700 hover:border-accent-gold/35 hover:-translate-y-0.5 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <div className="w-12 h-12 mx-auto mb-5 rounded-xl bg-accent-gold/10 border border-accent-gold/25 flex items-center justify-center text-accent-gold">
                {icons[index]}
              </div>
              <h3 className="text-[1.05rem] sm:text-lg font-semibold text-text-primary mb-2.5">
                {area.title}
              </h3>
              <p className="text-sm sm:text-[0.95rem] text-text-secondary leading-[1.7]">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
