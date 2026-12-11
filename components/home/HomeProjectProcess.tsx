import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";
import styles from "../marketing.module.css";

const steps = ["drawing", "requirements", "production"] as const;

export default function HomeProjectProcess() {
  const t = useTranslations("home.projectProcess");
  const contact = useTranslations("contact");

  return (
    <section
      aria-labelledby="project-process-heading"
      className={`${styles.container} py-8 sm:py-10`}
    >
      <div className="rounded-xl border border-(--home-line) bg-(--home-panel)">
        <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-(--home-line) p-4 sm:px-6 sm:py-5">
          <div className="min-w-0 flex-1 basis-80">
            <h2 id="project-process-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {t("heading")}
            </h2>
            <p className="mt-1 max-w-prose text-sm leading-relaxed text-muted-foreground">
              {t("description")}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <Button asChild className="h-10.5 bg-(--home-action) px-4 text-(--home-action-text) hover:bg-(--home-action)/90">
              <Link href="/contact">
                {t("quote")}
                <ArrowUpRight aria-hidden="true" data-icon="inline-end" />
              </Link>
            </Button>
            <a
              href={contact("href")}
              className="inline-flex min-h-11 items-center rounded-sm px-1 text-sm font-medium text-(--home-action) underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {t("call")}
            </a>
          </div>
        </header>

        <ol role="list" className="grid divide-y divide-(--home-line) md:grid-cols-3 md:divide-x md:divide-y-0">
          {steps.map((step, index) => (
            <li
              key={step}
              className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 p-4 sm:p-6"
            >
              <span
                aria-hidden="true"
                className="grid size-7 place-items-center rounded-md bg-(--home-action)/10 text-sm font-semibold text-(--home-action)"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-sm leading-snug font-semibold sm:text-base">
                  {t(`${step}.title`)}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {t(`${step}.description`)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
