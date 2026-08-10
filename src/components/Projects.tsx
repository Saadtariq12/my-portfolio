'use client';

import { useEffect, useState } from 'react';
import ProjectCard from './ProjectCard';
import SectionHeading from './SectionHeading';
import Container from './Container';

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.05 }
    );

    const element = document.getElementById('projects');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: 'CareerFit — AI Hiring Platform',
      description:
        'An AI-powered, skills-based hiring platform that matches candidates with job requirements using resume parsing, skill extraction, and compatibility scoring for recruiters and candidates.',
      technologies: ['AI/ML', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'React.js'],
      role: 'Final Year Project (FYP)',
      featured: true,
      delay: 0,
    },
    {
      title: 'Fraud Detection API',
      description:
        'A SaaS-style fraud detection microservice that analyzes payment transactions with rule-based checks, anomaly detection, Redis/BullMQ queues, and scalable API design.',
      technologies: ['Node.js', 'Express.js', 'MongoDB', 'Redis', 'BullMQ', 'Docker'],
      featured: true,
      delay: 100,
    },
    {
      title: 'Call A Taxi',
      description:
        'A ride-booking application focused on backend ride requests, driver-passenger matching, and location-based services with robust APIs and real-time communication.',
      technologies: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'Socket.io'],
      role: 'Full Stack Developer',
      delay: 200,
    },
    {
      title: 'Expense Tracker',
      description:
        'A backend-focused expense tracking system for personal financial records—API development, database interaction, categorization, and reporting logic.',
      technologies: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB'],
      role: 'Backend Developer',
      delay: 300,
    },
  ];

  return (
    <section id="projects" className="relative border-t border-forest-border/40 bg-forest-dark py-24 sm:py-28 lg:py-32">
      <Container>
        <div
          className={`transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <SectionHeading
            eyebrow="Featured Work"
            title="Projects"
            description="A selection of projects spanning full-stack development, backend engineering, and scalable application design."
          />
        </div>

        <div className="mt-12 sm:mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 xl:gap-12 items-stretch">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
              role={project.role}
              featured={project.featured}
              delay={project.delay}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
