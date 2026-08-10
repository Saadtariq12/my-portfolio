'use client';

import { useState, useEffect } from 'react';

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  role?: string;
  featured?: boolean;
  link?: string;
  codeLink?: string;
  delay?: number;
}

export default function ProjectCard({
  title,
  description,
  technologies,
  role,
  featured = false,
  link,
  codeLink,
  delay = 0,
}: ProjectCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const projectId = `project-${title.replace(/\s+/g, '-')}`;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById(projectId);
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [delay, projectId]);

  return (
    <div
      id={projectId}
      className={`h-full transition-all duration-700 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      }`}
    >
      <div
         className={`relative h-full flex flex-col rounded-2xl p-7 sm:p-8 lg:p-9 bg-forest-card border transition-all duration-300 hover:-translate-y-1 ${
          featured
            ? 'border-accent-gold/50 glow-gold'
            : 'border-forest-border hover:border-accent-green/35'
        }`}
      >
        {featured && (
          <span className="absolute top-6 right-6 px-3 py-1.5 text-xs font-semibold tracking-wide uppercase rounded-md bg-accent-gold/15 text-accent-gold border border-accent-gold/30">
            Featured
          </span>
        )}

        <div className="flex items-start gap-4 mb-6 pr-16">
          <div className="w-11 h-11 shrink-0 rounded-xl bg-accent-green-muted border border-accent-green/25 flex items-center justify-center text-accent-gold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
            </svg>
          </div>
          <div className="min-w-0 pt-0.5">
            <h3 className="text-[1.35rem] sm:text-[1.45rem] md:text-[1.55rem] font-semibold text-text-primary leading-snug">
              {title}
            </h3>
            {role && (
              <p className="text-sm sm:text-[0.95rem] text-accent-gold/90 mt-2">{role}</p>
            )}
          </div>
        </div>

        <p className="text-[0.95rem] sm:text-base md:text-[1.05rem] text-text-secondary leading-[1.8] mb-8 flex-1">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {technologies.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="px-3.5 py-1.5 text-sm text-text-secondary rounded-md border border-accent-green/30 bg-forest-elevated/40"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 pt-4 border-t border-forest-border/80">
          {link ? (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[0.95rem] font-medium text-accent-gold hover:text-accent-gold-light transition-colors"
            >
              View Details
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[0.95rem] font-medium text-text-muted">
              View Details
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          )}
          {codeLink && (
            <a
              href={codeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[0.95rem] font-medium text-text-secondary hover:text-accent-green transition-colors ml-auto"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              View Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
