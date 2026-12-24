import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-bold tracking-widest text-primary">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-extrabold leading-snug text-foreground sm:text-4xl sm:leading-snug">
        {title}
      </h2>
      <div className="gold-hairline mx-auto mt-6 w-40" />
      {description && (
        <p className="mt-6 text-base leading-loose text-muted-foreground sm:text-lg sm:leading-loose">
          {description}
        </p>
      )}
    </Reveal>
  );
}
