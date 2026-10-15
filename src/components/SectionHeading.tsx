type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: Props) {
  const alignClass = align === "center" ? "items-center text-center" : "items-start";
  return (
    <div className={`flex flex-col gap-5 ${alignClass}`}>
      <p className="text-mute flex items-center gap-3 text-xs tracking-[0.3em] uppercase">
        <span className="bg-lime inline-block h-px w-8" />
        {eyebrow}
      </p>
      <h2 className="h-display text-off max-w-3xl text-5xl md:text-6xl lg:text-7xl">
        {title}
      </h2>
      {description && (
        <p className="text-off-dim max-w-2xl text-base md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
