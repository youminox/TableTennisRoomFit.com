export default function SplitHeading({
  text,
  accent,
  as: Tag = "h2",
  className = "",
}: {
  text: string;
  accent?: { text: string; className?: string };
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const words = text.split(/\s+/).filter(Boolean);
  const accentWords = accent ? accent.text.split(/\s+/).filter(Boolean) : [];

  return (
    <Tag className={`split ${className}`}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="word mr-[0.26em]">
          <span style={{ ["--d" as string]: `${i * 35}ms` }}>{w}</span>
        </span>
      ))}
      {accentWords.map((w, i) => (
        <span key={`a-${w}-${i}`} className={`word mr-[0.26em] ${accent?.className || ""}`}>
          <span style={{ ["--d" as string]: `${(words.length + i) * 35}ms` }}>{w}</span>
        </span>
      ))}
    </Tag>
  );
}
