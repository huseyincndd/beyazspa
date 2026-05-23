type SectionHeadingProps = {
  id?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
};

export function SectionHeading({
  id,
  title,
  subtitle,
  align = "center",
  light,
}: SectionHeadingProps) {
  return (
    <header
      className={`sh sh--${align}${light ? " sh--light" : ""}`}
    >
      <h2 id={id} className="sh__title">
        {title}
      </h2>
      {subtitle && <p className="sh__subtitle">{subtitle}</p>}
    </header>
  );
}
