'use client';

import { useEffect, useState, type ReactNode } from 'react';
import SectionHeading from './SectionHeading';
import Container from './Container';

const categoryIcons: Record<string, ReactNode> = {
  Languages: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
  Frontend: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  Backend: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" />
    </svg>
  ),
  Databases: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
    </svg>
  ),
  'Cloud / DevOps': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
    </svg>
  ),
  Testing: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  'AI / Backend Ecosystem': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
};

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('skills');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    { title: 'Languages', skills: ['JavaScript', 'TypeScript', 'Python'] },
    { title: 'Frontend', skills: ['React.js', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS'] },
    { title: 'Backend', skills: ['Node.js', 'Express.js', 'REST APIs', 'Socket.io'] },
    { title: 'Databases', skills: ['MongoDB', 'Supabase', 'SQL/NoSQL'] },
    { title: 'Cloud / DevOps', skills: ['Render', 'Docker', 'Vercel', 'CI/CD', 'GitHub Actions'] },
    { title: 'Testing', skills: ['Playwright', 'Cypress', 'Jest'] },
    {
      title: 'AI / Backend Ecosystem',
      skills: ['Gemini API', 'Generative AI', 'Resume Parsing', 'API Integration'],
    },
  ];

  return (
   <section id="skills" className="relative border-t border-forest-border/40 bg-forest-deep py-24 sm:py-28 lg:py-32">
      <Container>
        <div
          className={`transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <SectionHeading eyebrow="My Tech Stack" title="Technical Skills" />
        </div>

        <div className="mt-12 sm:mt-14 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 xl:gap-9">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className={`min-h-[120px] flex flex-col justify-center bg-forest-card border border-forest-border rounded-2xl p-6 sm:p-7 lg:p-8 transition-all duration-700 hover:border-accent-green/35 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              } ${
                category.title === 'AI / Backend Ecosystem'
                  ? 'sm:col-span-2 lg:col-span-3 lg:max-w-3xl lg:justify-self-center lg:w-full'
                  : ''
              }`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="flex items-center justify-center gap-2.5 mb-5">
                <span className="text-accent-gold">{categoryIcons[category.title]}</span>
                <h3 className="text-lg sm:text-xl font-semibold text-text-primary">
                  {category.title}
                </h3>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 text-sm text-text-secondary rounded-lg border border-accent-green/30 bg-forest-elevated/50"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
