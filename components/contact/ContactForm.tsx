"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { sendContactEmail } from "@/lib/actions/contact";
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { type FormEvent, useState } from "react";

const fieldClassName =
  "w-full rounded-md border border-input bg-background px-3 py-2.5 text-base font-normal text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 sm:text-sm";

export default function ContactForm() {
  const t = useTranslations("contact");
  const [isPending, setIsPending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPending) return;

    setIsPending(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    try {
      const result = await sendContactEmail(formData);

      if (result.success) {
        setIsSuccess(true);
      } else {
        setError(t("form.error"));
      }
    } catch {
      setError(t("form.error"));
    } finally {
      setIsPending(false);
    }
  }

  return (
    <Card
      role="region"
      aria-labelledby="contact-form-heading"
      className="gap-5 border-(--home-line) bg-(--home-panel) py-4 text-(--home-ink) shadow-none sm:py-6"
    >
      <CardHeader className="px-4 sm:px-6">
        <h2 id="contact-form-heading" className="text-xl font-semibold tracking-tight sm:text-2xl">
          {t("form.heading")}
        </h2>
        <CardDescription className="leading-relaxed">{t("form.intro")}</CardDescription>
      </CardHeader>
      <CardContent className="px-4 sm:px-6">
        {isSuccess ? (
          <div role="status" className="flex items-start gap-3 rounded-md border border-(--home-line) p-4 text-sm">
            <CheckCircle2 aria-hidden="true" className="size-5 shrink-0 text-(--home-action)" />
            <p>{t("sent")}</p>
          </div>
        ) : (
          <form method="post" onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div hidden>
              <label>
                Website
                <input name="website" autoComplete="off" tabIndex={-1} />
              </label>
            </div>
            {error && (
              <p role="alert" className="rounded-md border border-(--home-line) bg-muted px-3 py-2.5 text-sm font-medium">
                {error}
              </p>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex min-w-0 flex-col gap-1.5 text-sm font-medium">
                {t("form.name")}
                <input
                  required
                  id="name"
                  name="name"
                  autoComplete="name"
                  maxLength={120}
                  className={fieldClassName}
                  placeholder={t("form.placeholders.name")}
                />
              </label>
              <label className="flex min-w-0 flex-col gap-1.5 text-sm font-medium">
                {t("form.mail")}
                <input
                  required
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  className={fieldClassName}
                  placeholder={t("form.placeholders.email")}
                />
              </label>
            </div>
            <label className="flex flex-col gap-1.5 text-sm font-medium">
              <span>
                {t("form.phone")} <span className="font-normal text-muted-foreground">({t("form.optional")})</span>
              </span>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={50}
                className={fieldClassName}
                placeholder={t("form.placeholders.phone")}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium">
              {t("form.message")}
              <textarea
                required
                id="message"
                name="message"
                maxLength={5000}
                className={`${fieldClassName} min-h-28 resize-y`}
                placeholder={t("form.placeholders.message")}
              />
            </label>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <Button
                type="submit"
                disabled={isPending}
                className="h-11 bg-(--home-action) px-4 text-(--home-action-text) hover:bg-(--home-action)/90"
              >
                {isPending ? t("form.sending") : t("form.btn")}
                {isPending ? (
                  <LoaderCircle aria-hidden="true" data-icon="inline-end" className="animate-spin" />
                ) : (
                  <ArrowRight aria-hidden="true" data-icon="inline-end" />
                )}
              </Button>
              <a
                href={`mailto:${t("email")}`}
                className="inline-flex min-h-11 items-center rounded-sm text-sm font-medium text-(--home-action) underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {t("form.sendDrawing")}
              </a>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
