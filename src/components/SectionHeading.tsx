interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="text-center mx-auto w-full max-w-4xl px-2 sm:px-4">
      <p className="text-accent-green text-sm sm:text-[0.95rem] font-semibold tracking-[0.22em] uppercase mb-4">
        {eyebrow}
      </p>
      <h2 className="text-[2.2rem] sm:text-[2.7rem] md:text-[3rem] lg:text-[3.25rem] font-semibold text-text-primary tracking-tight leading-[1.05]">
        {title}
      </h2>
      {description && (
        <p className="mt-6 text-base sm:text-lg text-text-secondary leading-[1.75] max-w-3xl mx-auto">
        </p>
      )}
    </div>
  );
}
