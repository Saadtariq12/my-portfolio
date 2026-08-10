import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/** Shared centered page width for navbar + all sections */
export default function Container({ children, className = '' }: ContainerProps) {
  return (
    <div
      className={`w-full max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-10 ${className}`.trim()}
    >
      {children}
    </div>
  );
}
