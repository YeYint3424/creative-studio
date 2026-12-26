/** Page heading whose lines rise out of a mask. Pure CSS, so it paints without JS. */
export function PageTitle({
  lines,
  className = "text-colossal",
}: {
  lines: React.ReactNode[];
  className?: string;
}) {
  return (
    <h1 className={className}>
      {lines.map((line, index) => (
        <span key={index} className="-mb-[0.16em] block overflow-hidden pb-[0.16em]">
          <span
            className="block animate-rise"
            style={{ animationDelay: `${0.12 + index * 0.09}s` }}
          >
            {line}{" "}
          </span>
        </span>
      ))}
    </h1>
  );
}
