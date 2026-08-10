'use client';

import { useEffect, useState } from 'react';
import SectionHeading from './SectionHeading';
import Container from './Container';

export default function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('about');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="relative border-t border-forest-border/40 bg-forest-dark py-24 sm:py-28 lg:py-32">
      <Container>
        <div
          className={`transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <SectionHeading
            eyebrow="Get to know me"
            title="About Me"
            description="A Full Stack Software Engineer with a strong foundation in backend development and API architecture."
          />

          <div className="max-w-4xl mx-auto text-center mt-12 sm:mt-14 lg:mt-16 space-y-8">
            <p className="text-base sm:text-lg text-text-secondary leading-[1.8]">
              I focus on building scalable and maintainable web applications across the full
              development lifecycle—from designing REST APIs and database schemas to implementing
              frontend interfaces and managing deployment pipelines.
            </p>
            <p className="text-base sm:text-lg text-text-secondary leading-[1.8]">
              I work with modern JavaScript/TypeScript ecosystems including React.js, Next.js,
              Node.js, and Express.js. I&apos;m comfortable designing authentication systems, handling
              data validation, and building applications that scale—with SQL and NoSQL databases,
              CI/CD workflows, and automated testing with Playwright.
            </p>
            <p className="text-base sm:text-lg text-text-secondary leading-[1.8]">
              I enjoy solving complex engineering problems—optimizing queries, implementing
              real-time features with Socket.io, or integrating AI into applications—while writing
              clean, production-oriented code.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
