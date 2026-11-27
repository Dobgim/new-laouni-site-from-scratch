import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
  dark = false,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "center" | "left";
  dark?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className={`mb-12 max-w-3xl lg:mb-16 ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <Tag className={`text-[2.1rem] sm:text-5xl lg:text-[3.4rem] ${dark ? "text-white" : "text-ink"}`}>{title}</Tag>
      {text && <p className={`mt-5 text-lg ${dark ? "text-white/70" : "text-muted"}`}>{text}</p>}
    </Reveal>
  );
}
