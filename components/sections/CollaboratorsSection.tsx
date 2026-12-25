"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SplitText from "@/components/ui/SplitText";
import LogoLoop, { type LogoItem } from "@/components/LogoLoop";

const governmentFunders: LogoItem[] = [
  { src: "/images/collaborators/dot.webp", alt: "Department of Telecommunications", title: "DoT" },
  { src: "/images/iiser-logo.webp", alt: "IISER Thiruvananthapuram", title: "IISER TVM" },
  { src: "/images/collaborators/isro.webp", alt: "Indian Space Research Organisation", title: "ISRO" },
  { src: "/images/collaborators/dbt.webp", alt: "Department of Biotechnology", title: "DBT" },
  { src: "/images/collaborators/meity.webp", alt: "Ministry of Electronics & IT", title: "MeitY" },
  { src: "/images/collaborators/nrf.webp", alt: "National Research Foundation", title: "NRF" },
];

const industrialCollaborators: LogoItem[] = [
  { src: "/images/collaborators/webyfy.webp", alt: "Webyfy", title: "Webyfy" },
  { src: "/images/collaborators/sapidblue.webp", alt: "SapidBlue", title: "SapidBlue" },
  { src: "/images/collaborators/phenix%20labs.webp", alt: "Phenix Labs", title: "Phenix Labs" },
];

export function CollaboratorsSection() {
  return (
    <section
      id="collaborators"
      data-section="collaborators"
      data-animate="collaborators"
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow block mb-3">Funding &amp; Collaborators</span>
            <SplitText
              text="Supported by National Agencies & Industry"
              tag="h2"
              className="mt-3 font-cal-sans text-3xl sm:text-5xl text-[var(--foreground)]"
              effect="rise"
              splitType="words"
              delay={50}
              duration={1.15}
              staggerFrom="start"
              trigger="view"
              hoverEffect="lift"
              threshold={0.1}
              rootMargin="-80px"
              textAlign="left"
            />
          </div>

          <Link
            href="/collaborators"
            className="inline-flex items-center gap-1.5 self-start rounded-full border border-[var(--border)] bg-[var(--card-bg)] px-5 py-2.5 font-satoshi text-xs font-medium text-[var(--foreground)] transition hover:bg-[var(--surface)]"
          >
            Partner Network <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Group 1: Government Funding Sources */}
        <div className="space-y-4">
          <p className="font-satoshi text-xs uppercase tracking-[0.14em] text-[var(--muted-strong)]">
            Government Funding Sources
          </p>
          <div className="py-2">
            <LogoLoop
              logos={governmentFunders}
              speed={75}
              direction="left"
              logoHeight={52}
              gap={64}
              hoverSpeed={0}
              scaleOnHover
              fadeOut
              fadeOutWidth={0.1}
              labels="below"
              muted={0}
              draggable
              intro
              ariaLabel="Government Funding Sources"
            />
          </div>
        </div>

        {/* Group 2: Industrial Collaborators */}
        <div className="space-y-4">
          <p className="font-satoshi text-xs uppercase tracking-[0.14em] text-[var(--muted-strong)]">
            Industrial Collaborators
          </p>
          <div className="py-2">
            <LogoLoop
              logos={industrialCollaborators}
              speed={65}
              direction="right"
              logoHeight={52}
              gap={72}
              hoverSpeed={0}
              scaleOnHover
              fadeOut
              fadeOutWidth={0.1}
              labels="below"
              muted={0}
              draggable
              intro
              ariaLabel="Industrial Collaborators"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
