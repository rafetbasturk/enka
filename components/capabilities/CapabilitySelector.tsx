"use client";

import Image from "next/image";
import { useId, useState } from "react";
import styles from "../marketing.module.css";
import { CapabilityDetails, type CapabilityDetailsContent } from "./CapabilityDetails";

interface Capability {
  key: string;
  label: string;
  description: string;
  image: string;
  position: string;
  exampleImage: string;
  details: CapabilityDetailsContent;
}

interface CapabilitySelectorProps {
  capabilities: Capability[];
  heading: string;
  processesLabel: string;
  examplesHeading: string;
}

export function CapabilitySelector({
  capabilities,
  heading,
  processesLabel,
  examplesHeading,
}: CapabilitySelectorProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = capabilities[selectedIndex];
  const groupName = useId();
  const summaryId = useId();
  const detailsId = useId();

  return (
    <>
      <section aria-labelledby="capability-heading" className={`${styles.hero} relative isolate flex overflow-hidden bg-[#101a25] text-white`}>
        <Image
          src={selected.image}
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1500px) 1500px, 100vw"
          className="-z-20 object-cover"
          style={{ objectPosition: selected.position }}
        />
        <div aria-hidden="true" className={`${styles.capabilityShade} pointer-events-none absolute inset-0 -z-10`} />

        <div className={`${styles.container} flex w-full flex-col justify-between gap-6 py-[clamp(1.75rem,5vw,4rem)] sm:gap-10 lg:gap-16`}>
          <h1 id="capability-heading" className="max-w-[18ch] text-[clamp(2.125rem,5.8vw,4.5rem)] leading-[1.04] font-semibold tracking-[-0.045em]">
            {heading}
          </h1>

          <div className="space-y-5">
            <div id={summaryId} aria-live="polite" aria-atomic="true" className="max-w-[48ch]">
              <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] leading-tight font-semibold tracking-tight">{selected.label}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#e1ebf4] sm:text-base">{selected.description}</p>
            </div>

            <fieldset className="min-w-0">
              <legend className="sr-only">{processesLabel}</legend>
              <div className="grid max-w-3xl grid-cols-2 gap-2 sm:grid-cols-5">
                {capabilities.map(({ key, label }, index) => (
                  <label key={key} className="min-w-0 cursor-pointer max-sm:last:odd:col-span-2">
                    <input
                      type="radio"
                      name={groupName}
                      value={key}
                      checked={selectedIndex === index}
                      aria-controls={`${summaryId} ${detailsId}`}
                      onChange={() => setSelectedIndex(index)}
                      className="peer sr-only"
                    />
                    <span className="flex h-full min-h-12 items-center justify-center rounded-md border border-white/40 bg-[#0b1520]/80 px-2.5 py-2 text-center text-sm font-semibold transition-colors hover:bg-[#243647] peer-checked:border-white peer-checked:bg-white peer-checked:text-[#172431] peer-checked:hover:bg-[#eaf4fb] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white">
                      {label}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        </div>
      </section>
      <CapabilityDetails
        id={detailsId}
        content={selected.details}
        examplesHeading={examplesHeading}
        exampleImage={selected.exampleImage}
      />
    </>
  );
}
