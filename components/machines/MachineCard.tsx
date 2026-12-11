import Image, { type StaticImageData } from "next/image";
import { useTranslations } from "next-intl";
import { ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export interface Machine {
  id: number;
  name: string;
  desc: string;
  model: string;
  imageAlt?: string;
  specs: Record<string, string>;
  type?: string;
}

interface MachineProps {
  machine: Machine;
  image: StaticImageData;
}

export function MachineCard({ machine, image }: MachineProps) {
  const t = useTranslations("machines");
  const specs = Object.entries(machine.specs);
  const detailsLabel = t("technicalDetails");

  return (
    <Card className="h-full gap-0 overflow-hidden py-0 shadow-none transition-colors hover:border-primary/40">
      <CardHeader className="relative h-40 shrink-0 overflow-hidden bg-muted/45 p-0 sm:h-48">
        <Image
          src={image}
          alt={machine.imageAlt ?? machine.name}
          fill
          className="object-contain p-2"
          sizes="(min-width: 1280px) 392px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        />
      </CardHeader>

      <CardContent className="px-4 py-3">
        <h2 className="text-base leading-tight font-semibold">{machine.name}</h2>
        <div className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
          <p>{machine.desc}</p>
          {machine.model && (
            <>
              <span aria-hidden="true">·</span>
              <p>{machine.model}</p>
            </>
          )}
        </div>

        <ul role="list" className="mt-3 grid gap-1 border-t border-border pt-3 text-sm leading-snug">
          {specs.slice(0, 2).map(([key, value]) => (
            <li key={key}>{value}</li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="mt-auto px-2 pb-1">
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              className="w-full justify-between px-2 text-primary"
              aria-label={`${detailsLabel} · ${machine.name}`}
            >
              {detailsLabel}
              <ChevronRight aria-hidden="true" data-icon="inline-end" />
            </Button>
          </SheetTrigger>
          <SheetContent className="w-full gap-0 overflow-y-auto sm:max-w-md" showCloseButton={false}>
            <SheetHeader className="border-b border-border p-5 pr-14">
              <SheetTitle className="text-xl tracking-tight">{machine.name}</SheetTitle>
              <SheetDescription>
                {[machine.desc, machine.model, machine.type].filter(Boolean).join(" · ")}
              </SheetDescription>
              <SheetClose asChild>
                <Button variant="ghost" size="icon" className="absolute top-3 right-3" aria-label={t("closeDetails")}>
                  <X aria-hidden="true" />
                </Button>
              </SheetClose>
            </SheetHeader>
            <div className="p-5">
              <h3 className="mb-1 text-sm font-semibold">{t("specs")}</h3>
              <ul role="list" className="divide-y divide-border text-sm leading-relaxed">
                {specs.map(([key, value]) => (
                  <li key={key} className="py-3">{value}</li>
                ))}
              </ul>
            </div>
          </SheetContent>
        </Sheet>
      </CardFooter>
    </Card>
  );
}
