'use client';

import { useEffect, useState } from 'react';
import Container from './Container';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="min-h-[calc(100vh-4.5rem)] flex items-center relative overflow-hidden bg-forest-deep py-20 sm:py-24 lg:py-20"
    >
      <div
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(62, 207, 106, 0.18), transparent 55%), radial-gradient(circle at 85% 40%, rgba(232, 197, 71, 0.06), transparent 40%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(62, 207, 106, 0.9) 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.9fr] gap-12 lg:gap-16 xl:gap-20 items-center">
          <div
            className={`text-center lg:text-left transition-all duration-1000 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <p className="text-accent-green text-base sm:text-lg font-medium mb-4 tracking-wide">
              Hello, I&apos;m
            </p>
            <h1 className="text-[2.5rem] sm:text-5xl md:text-6xl font-semibold text-text-primary tracking-tight leading-[1.1] mb-4">
              Saad Tariq
            </h1>
            <h2 className="text-xl sm:text-2xl md:text-[1.75rem] font-semibold text-accent-gold mb-6 leading-snug">
              Full Stack Software Engineer
            </h2>
            <p className="text-base sm:text-lg text-text-secondary leading-[1.8] max-w-2xl mx-auto lg:mx-0 mb-8">
              Building reliable, scalable web applications and backend systems with modern
              JavaScript/TypeScript stacks, cloud technologies, databases, CI/CD, and automated
              testing.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 mb-8">
              <button
                onClick={scrollToProjects}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 text-[0.95rem] bg-accent-gold text-forest-deep font-semibold rounded-xl hover:bg-accent-gold-light transition-all duration-300 hover:scale-[1.02]"
              >
                View My Work
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button
                onClick={scrollToContact}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 text-[0.95rem] border border-accent-green/60 text-text-primary font-semibold rounded-xl hover:bg-accent-green-muted transition-all duration-300"
              >
                <svg className="w-4 h-4 text-accent-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
                Contact Me
              </button>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-3">
              <a
                href="https://github.com/Saadtariq12"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-forest-border bg-forest-card flex items-center justify-center text-text-secondary hover:text-accent-gold hover:border-accent-gold/40 transition-all"
                aria-label="GitHub"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/saad-tariq-355bb1272/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full border border-forest-border bg-forest-card flex items-center justify-center text-text-secondary hover:text-accent-gold hover:border-accent-gold/40 transition-all"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="mailto:saadtariq631@gmail.com"
                className="w-11 h-11 rounded-full border border-forest-border bg-forest-card flex items-center justify-center text-text-secondary hover:text-accent-gold hover:border-accent-gold/40 transition-all"
                aria-label="Email"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </div>

          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <div className="bg-forest-card/90 border border-accent-green/25 rounded-2xl p-6 sm:p-8 lg:p-9 glow-green">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-green-muted border border-accent-green/30 mb-7">
                <span className="status-dot w-2 h-2 rounded-full bg-accent-green" />
                <span className="text-sm sm:text-[0.95rem] text-accent-green font-medium">
                  Available for opportunities
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 lg:gap-5 mb-7">
                {[
                  { label: 'Projects Completed', value: '4+', icon: 'folder' },
                  { label: 'Year Experience', value: '1+', icon: 'clock' },
                  { label: 'Tech Stack Focus', value: 'Full Stack', icon: 'code' },
                  { label: 'Open To', value: 'Junior Roles', icon: 'briefcase' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-forest-border bg-forest-elevated/60 p-4 text-center"
                  >
                    <div className="flex justify-center mb-2 text-accent-gold">
                      {stat.icon === 'folder' && (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
                        </svg>
                      )}
                      {stat.icon === 'clock' && (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z" />
                        </svg>
                      )}
                      {stat.icon === 'code' && (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                        </svg>
                      )}
                      {stat.icon === 'briefcase' && (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      )}
                    </div>
                    <p className="text-lg font-semibold text-text-primary">{stat.value}</p>
                    <p className="text-xs sm:text-sm text-text-muted mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-forest-deep/80 border border-forest-border p-4 sm:p-5 font-mono text-[12px] sm:text-[13px] leading-relaxed overflow-x-auto">
                <pre className="text-left whitespace-pre">
                  <code>
                    <span className="text-accent-green">const</span>
                    <span className="text-text-primary"> developer </span>
                    <span className="text-accent-green">=</span>
                    <span className="text-text-primary"> {'{'}</span>
                    {'\n'}
                    <span className="text-text-muted">  </span>
                    <span className="text-accent-gold">name</span>
                    <span className="text-text-primary">: </span>
                    <span className="text-accent-green">&apos;Saad Tariq&apos;</span>
                    <span className="text-text-primary">,</span>
                    {'\n'}
                    <span className="text-text-muted">  </span>
                    <span className="text-accent-gold">role</span>
                    <span className="text-text-primary">: </span>
                    <span className="text-accent-green">&apos;Full Stack Engineer&apos;</span>
                    <span className="text-text-primary">,</span>
                    {'\n'}
                    <span className="text-text-muted">  </span>
                    <span className="text-accent-gold">focus</span>
                    <span className="text-text-primary">: [</span>
                    <span className="text-accent-green">&apos;Backend&apos;</span>
                    <span className="text-text-primary">, </span>
                    <span className="text-accent-green">&apos;APIs&apos;</span>
                    <span className="text-text-primary">],</span>
                    {'\n'}
                    <span className="text-text-muted">  </span>
                    <span className="text-accent-gold">available</span>
                    <span className="text-text-primary">: </span>
                    <span className="text-accent-green">true</span>
                    {'\n'}
                    <span className="text-text-primary">{'}'}</span>
                    <span className="text-text-primary">;</span>
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
