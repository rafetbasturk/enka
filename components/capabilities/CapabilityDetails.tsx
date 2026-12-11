import Image from "next/image";
import styles from "../marketing.module.css";

export interface CapabilityDetailsContent {
  heading: string;
  description: string;
  imageAlt: string;
  examples: { title: string; description: string }[];
}

export function CapabilityDetails({
  id,
  content,
  examplesHeading,
  exampleImage,
}: {
  id: string;
  content: CapabilityDetailsContent;
  examplesHeading: string;
  exampleImage: string;
}) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId}>
      <div className={`${styles.container} py-8 sm:py-10`}>
        <h2 id={headingId} className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
          {content.heading}
        </h2>
        <p className="mt-3 max-w-[70ch] leading-relaxed text-muted-foreground">{content.description}</p>

        <h3 className="mt-7 mb-3 text-lg font-semibold">{examplesHeading}</h3>
        <div className="grid gap-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-6 lg:gap-8">
          <figure>
            <Image
              src={exampleImage}
              alt={content.imageAlt}
              width={1200}
              height={800}
              sizes="(min-width: 1280px) 470px, (min-width: 768px) 38vw, 92vw"
              className="h-auto w-full rounded-lg border border-(--home-line) bg-(--home-panel)"
            />
          </figure>

          <ul className="divide-y divide-(--home-line) rounded-lg border border-(--home-line) bg-(--home-panel) md:grid md:auto-rows-fr">
            {content.examples.map(({ title, description }) => (
              <li key={title} className="grid content-center gap-1 px-4 py-3 text-sm leading-relaxed lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-4">
                <h4 className="font-semibold">{title}</h4>
                <p className="text-muted-foreground">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
