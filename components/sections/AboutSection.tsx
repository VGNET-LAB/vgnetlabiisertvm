"use client";

import Image from "next/image";
import { Award } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";

const teamAvatars = [
  "/images/team/dr-mainak-photo.webp",
  "/images/team/mandipa.webp",
  "/images/team/nikhil.webp",
  "/images/team/sk%20md%20hasnat.webp",
  "/images/team/ancy.webp",
  "/images/team/karimulla.webp",
  "/images/team/Anoushka%20Chatterjee%20-%20Project%20Student.webp",
  "/images/team/rohan-kumar-jena.webp",
];

export function AboutSection() {
  return (
    <section
      id="about"
      data-section="about"
      data-animate="about"
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Statement Row */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start pb-14 sm:pb-20">
          <div className="lg:col-span-3">
            <span className="eyebrow">About the Lab</span>
          </div>
          <div className="lg:col-span-9">
            <h2
              data-animate="statement"
              className="font-cal-sans text-2xl sm:text-4xl lg:text-[2.85rem] leading-[1.15] tracking-[-0.03em] text-[var(--foreground)]"
            >
              We believe the most impactful intelligence is not built in distant clouds, but at the edge{" "}
              <span className="text-[var(--muted-strong)]/55">
                — quietly sensing, learning across decentralized nodes, and acting reliably in consequential environments.
              </span>
            </h2>
          </div>
        </div>

        {/* 4 Bento Stat Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: PhD & BS-MS Students */}
          <Card className="lumora-card flex flex-col justify-between border border-[var(--border)] bg-[var(--card-bg)] p-6 shadow-none min-h-[240px]">
            <div className="flex flex-wrap gap-1.5">
              {teamAvatars.map((src, idx) => (
                <div
                  key={idx}
                  className="relative h-9 w-9 overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface)]"
                >
                  <Image src={src} alt="Lab researcher" fill className="object-cover" sizes="36px" />
                </div>
              ))}
            </div>
            <div className="pt-8">
              <p className="font-satoshi text-xs text-[var(--muted-strong)] mb-1">
                PhD &amp; BS-MS Researchers
              </p>
              <p className="font-cal-sans text-4xl sm:text-5xl text-[var(--foreground)]">
                16<span className="text-2xl align-top">+</span>
              </p>
            </div>
          </Card>

          {/* Card 2: Dark Charcoal Publications & Patents */}
          <Card className="lumora-card relative overflow-hidden flex flex-col justify-between border-0 bg-[#242427] p-6 text-white shadow-none min-h-[240px]">
            <Spotlight className="-top-20 -right-10" fill="rgba(255,255,255,0.18)" />
            <div className="relative z-10 flex items-start justify-between">
              <div>
                <p className="font-satoshi text-xs text-white/65">Publications &amp; Patents</p>
                <p className="mt-1 font-cal-sans text-4xl sm:text-5xl text-white">
                  75<span className="text-2xl align-top">+</span>
                </p>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-dashed border-white/25 bg-white/5">
                <Award className="h-6 w-6 text-white/90" />
              </div>
            </div>
            <p className="relative z-10 pt-8 font-matter text-xs leading-relaxed text-[#a1a1a8]">
              Peer-reviewed IEEE/ACM journals, flagship conferences, and filed autonomous systems patents.
            </p>
          </Card>

          {/* Card 3: Active Funded Projects */}
          <Card className="lumora-card flex flex-col justify-between border border-[var(--border)] bg-[var(--card-bg)] p-6 shadow-none min-h-[240px]">
            <p className="font-matter text-xs leading-relaxed text-[var(--muted-strong)]">
              Funded grants across autonomous rovers, 6G edge orchestration, and healthcare TinyML.
            </p>
            <div className="flex items-end gap-4 pt-6">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[var(--surface)]">
                <Image
                  src="/images/lab/6-wheel-rover.webp"
                  alt="Lab rover hardware"
                  fill
                  loading="lazy"
                  className="object-cover"
                  sizes="80px"
                />
              </div>
              <div>
                <p className="font-satoshi text-xs text-[var(--muted-strong)] mb-1">
                  Funded Projects
                </p>
                <p className="font-cal-sans text-4xl sm:text-5xl text-[var(--foreground)]">
                  06<span className="text-2xl align-top">+</span>
                </p>
              </div>
            </div>
          </Card>

          {/* Card 4: Atmospheric Collaborators Card */}
          <Card className="lumora-card relative overflow-hidden flex flex-col justify-between border-0 bg-[#242427] p-6 text-white shadow-none min-h-[240px]">
            <Image
              src="/images/lab/partners-drone.webp"
              alt="VGNet Lab drone and partner hardware"
              fill
              loading="lazy"
              className="object-cover opacity-60"
              sizes="(max-width: 1024px) 100vw, 350px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/25" />
            <div className="relative z-10">
              <p className="font-satoshi text-xs text-white/80">Partners &amp; Agencies</p>
              <p className="mt-1 font-cal-sans text-4xl sm:text-5xl text-white">
                09<span className="text-2xl align-top">+</span>
              </p>
            </div>
            <p className="relative z-10 pt-8 font-matter text-xs leading-relaxed text-white/85">
              Collaborating with national agencies (ISRO, DoT, DBT, MeitY, NRF) and industry labs.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
