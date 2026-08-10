'use client';

import { useEffect, useState } from 'react';
import SectionHeading from './SectionHeading';
import Container from './Container';

export default function Experience() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('experience');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="relative border-t border-forest-border/40 bg-forest-deep py-24 sm:py-28 lg:py-32">
      <Container>
        <div
          className={`transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <SectionHeading eyebrow="Where I've worked" title="Experience" />

          <div className="max-w-5xl mx-auto mt-12 sm:mt-14 lg:mt-16 bg-forest-card border border-forest-border rounded-2xl p-7 sm:p-9 lg:p-10">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-7 text-center sm:text-left">
              <div>
                <h3 className="text-2xl sm:text-[1.65rem] font-semibold text-accent-gold mb-1.5">
                  Software Engineer
                </h3>
                <p className="text-lg text-text-primary font-medium">Logistix</p>
              </div>
              <span className="inline-flex self-center sm:self-start px-4 py-1.5 bg-accent-green-muted text-accent-green rounded-full text-sm font-medium border border-accent-green/25">
                Current
              </span>
            </div>

            <div className="space-y-6 text-text-secondary text-[0.95rem] sm:text-base lg:text-[1.02rem] leading-[1.8] text-center sm:text-left">
              <p>
                I develop and maintain full-stack applications using Next.js with Supabase for
                backend and database functionality—building features across the stack from
                frontend components to server-side logic and database interactions.
              </p>
              <p>
                I contribute to CI/CD pipelines and ensure quality with automated end-to-end
                testing using Playwright, writing reliable, maintainable code in a
                production-oriented environment.
              </p>
              <p>
                This role has given me practical exposure to modern full-stack practices,
                including collaboration workflows, version control, and cloud deployment with
                TypeScript, React patterns, and database design.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap justify-center sm:justify-start gap-2.5">
              {['Next.js', 'Supabase', 'TypeScript', 'React', 'CI/CD', 'Playwright', 'Git'].map(
                (tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 text-sm text-text-secondary rounded-lg border border-accent-green/30 bg-forest-elevated/50"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
