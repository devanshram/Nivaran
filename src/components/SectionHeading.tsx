interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  accent?: 'blue' | 'olive';
  align?: 'center' | 'left';
}

export default function SectionHeading({
  title,
  subtitle,
  accent = 'blue',
  align = 'center',
}: SectionHeadingProps) {
  const accentColor = accent === 'blue' ? 'bg-blue-primary' : 'bg-olive';
  const alignClass = align === 'center' ? 'text-center' : 'text-left';

  return (
    <div className={`mb-12 md:mb-16 ${alignClass}`}>
      <h2 className="font-heading text-3xl md:text-4xl lg:text-[2.75rem] font-semibold text-text-primary leading-tight">
        {title}
      </h2>
      <div
        className={`mt-4 h-1 w-16 rounded-full ${accentColor} ${
          align === 'center' ? 'mx-auto' : ''
        }`}
        aria-hidden="true"
      />
      {subtitle && (
        <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
