import Image from "next/image";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import type { Reference } from "@/types/reference";

export default function References({
  references,
}: {
  references: readonly Reference[];
}) {
  const t = useTranslations("references");

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 sm:py-10 lg:px-8 lg:pt-14">
      <header className="mb-5 border-b border-border pb-5 sm:mb-6 sm:pb-6">
        <h1 className="text-3xl leading-tight font-semibold tracking-tight sm:text-[2.5rem]">
          {t("title")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t("subtitle")}
        </p>
      </header>

      <ul role="list" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 xl:gap-4">
        {references.map(({ slug, name, image, darkLogoBackground }) => (
          <li key={slug} className="min-w-0">
            <figure className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card">
              <div className="grid h-24 place-items-center overflow-hidden bg-white px-3 sm:h-30 sm:px-4">
                <div
                  className={cn(
                    "relative h-full w-full max-w-44",
                    darkLogoBackground && "h-[72%] rounded-sm bg-slate-800",
                  )}
                >
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 220px, 46vw"
                    className={cn(
                      "object-contain p-1",
                      !darkLogoBackground && "scale-110 sm:scale-125",
                    )}
                  />
                </div>
              </div>
              <figcaption className="flex grow items-center border-t border-border bg-muted/25 px-3 py-2 text-xs font-medium sm:text-sm">
                {name}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
