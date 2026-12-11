import { useTranslations } from "next-intl";
import { CapabilitySelector } from "./CapabilitySelector";
import type { CapabilityDetailsContent } from "./CapabilityDetails";

const processes = [
  {
    key: "cncMilling",
    image: "/images/home/cnc-machining-metal-zheng.avif",
    position: "50% 46%",
    exampleImage: "/images/capabilities/cnc-milling.webp",
  },
  {
    key: "cncTurning",
    image: "/images/home/cnc-lathe-unsplash-sven.avif",
    position: "52% 50%",
    exampleImage: "/images/capabilities/cnc-turning.webp",
  },
  {
    key: "wireEdm",
    image: "/images/home/wire-edm.webp",
    position: "68% 55%",
    exampleImage: "/images/capabilities/wire-edm.webp",
  },
  {
    key: "surfaceGrinding",
    image: "/images/home/surface-grinding.webp",
    position: "68% 50%",
    exampleImage: "/images/capabilities/surface-grinding.webp",
  },
  {
    key: "moldParts",
    image: "/images/home/carousel-3.png",
    position: "50% 66%",
    exampleImage: "/images/capabilities/mold-parts.webp",
  },
] as const;

export default function CapabilitiesContent() {
  const t = useTranslations("capabilities");
  const services = useTranslations("services");
  const capabilities = processes.map((process) => ({
    ...process,
    label: services(`${process.key}.title`),
    description: services(`${process.key}.description`),
    details: t.raw(`details.${process.key}`) as CapabilityDetailsContent,
  }));

  return (
    <CapabilitySelector
      capabilities={capabilities}
      heading={services("title")}
      processesLabel={t("processes")}
      examplesHeading={t("examples")}
    />
  );
}
