import { useTranslations } from "next-intl";
import { MachineCard, type Machine } from "../machines/MachineCard";

import machine0 from "@/public/images/machines/hyundai-f4600.webp";
import machine1 from "@/public/images/machines/akira-seiki-v2.5.webp";
import machine2 from "@/public/images/machines/hyundai-f500.webp";
import machine3 from "@/public/images/machines/akira-seiki-v4.5.webp";
import machine4 from "@/public/images/machines/powermax.webp";
import machine5 from "@/public/images/machines/soraluce.webp";
import machine6 from "@/public/images/machines/quaser.png";
import machine7 from "@/public/images/machines/goodway.webp";
import machine8 from "@/public/images/machines/yunnan.webp";
import machine9 from "@/public/images/machines/toss.webp";
import machine10 from "@/public/images/machines/jetko.webp";
import machine11 from "@/public/images/machines/dis-cekme.webp";
import machine12 from "@/public/images/machines/laser1.webp";
import priminerV11L from "@/public/images/machines/priminer-v11l.webp";
import kafoCv8 from "@/public/images/machines/kafo-cv-8-catalog.webp";

const machineImages = [
  machine0,
  machine1,
  machine2,
  machine3,
  machine4,
  machine5,
  machine6,
  machine7,
  machine8,
  machine9,
  machine10,
  machine11,
  machine12,
  priminerV11L,
  kafoCv8,
];

export default function MachinesPage() {
  const t = useTranslations("machines");
  const machines = t.raw("list") as Machine[];

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 sm:py-10 lg:px-8">
      <header className="mb-5 border-b border-border pb-4 sm:mb-6">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {t("heading")}
        </h1>
      </header>

      <ul role="list" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {machines.map((machine) => (
          <li key={machine.id} className="min-w-0">
            <MachineCard machine={machine} image={machineImages[machine.id]} />
          </li>
        ))}
      </ul>
    </div>
  );
}
