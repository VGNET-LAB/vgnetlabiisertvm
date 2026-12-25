"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";
import SplitText from "@/components/ui/SplitText";

const tracks = [
  {
    title: "PhD Positions",
    badge: "Full-Time · IISER TVM",
    desc: "Openings for motivated PhD candidates in Federated Learning, Edge AI, 6G Networks, Cryptography, and Autonomous Robotics.",
    cta: "Apply via Email",
    href: "mailto:mainak@iisertvm.ac.in?subject=PhD%20Application%20-%20VGNet%20Lab",
  },
  {
    title: "BS-MS & Project Staff",
    badge: "Thesis & JRF",
    desc: "Major project and JRF opportunities working on funded DoT, ISRO, DBT, and MeitY research testbeds.",
    cta: "Inquire",
    href: "mailto:mainak@iisertvm.ac.in?subject=Project%20/Thesis%20Inquiry%20-%20VGNet%20Lab",
  },
  {
    title: "Research Internships",
    badge: "Summer & Semester",
    desc: "Hands-on internships for undergraduate and master's students passionate about TinyML, IoT, and distributed systems.",
    cta: "View Openings",
    href: "/opportunities",
  },
];

export function JoinUsSection() {
  return (
    <section
      id="join-us"
      data-section="join-us"
      data-animate="join-us"
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="eyebrow block mb-3">Join Us</span>
          <SplitText
            text="Build the Next Generation of Edge Intelligence"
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

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Featured Dark Callout Card (Lumóra 4.9/5 dark card style) */}
          <Card className="lumora-card relative overflow-hidden lg:col-span-4 flex flex-col justify-between border-0 bg-[#242427] p-7 text-white shadow-none min-h-[320px]">
            <Spotlight className="-top-24 left-0" fill="rgba(255,255,255,0.18)" />
            <div className="relative z-10 space-y-4">
              <span className="inline-block rounded-full border border-white/20 px-3 py-1 font-satoshi text-[10px] uppercase tracking-[0.14em] text-white/75">
                Open Call &middot; 2025/26
              </span>
              <h3 className="font-cal-sans text-3xl leading-tight text-white">
                Prospective Students &amp; Interns
              </h3>
              <p className="font-matter text-sm leading-relaxed text-[#a1a1a8]">
                We welcome curious minds across Computer Science, Data Science, Electronics, and Applied Mathematics.
              </p>
            </div>

            <div className="relative z-10 pt-8 space-y-5">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[
                    "/images/team/dr-mainak-photo.webp",
                    "/images/team/rohan-kumar-jena.webp",
                    "/images/team/Anoushka%20Chatterjee%20-%20Project%20Student.webp",
                  ].map((src, i) => (
                    <div
                      key={i}
                      className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-[#242427]"
                    >
                      <Image src={src} alt="Lab member" fill className="object-cover" sizes="32px" />
                    </div>
                  ))}
                </div>
                <span className="font-satoshi text-xs text-white/75">
                  School of Data Science, IISER TVM
                </span>
              </div>

              <a
                href="mailto:mainak@iisertvm.ac.in?subject=Joining%20VGNet%20Lab"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-satoshi text-xs font-medium text-[#242427] transition hover:bg-white/90"
              >
                Send Your CV &amp; Statement <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </Card>

          {/* 3 Opportunity Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {tracks.map((track) => (
              <Card
                key={track.title}
                className="lumora-card flex flex-col justify-between border border-[var(--border)] bg-[var(--card-bg)] p-6 shadow-none"
              >
                <div>
                  <span className="inline-block rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-satoshi text-[10px] text-[var(--muted-strong)]">
                    {track.badge}
                  </span>
                  <h4 className="mt-5 font-cal-sans text-2xl text-[var(--foreground)]">
                    {track.title}
                  </h4>
                  <p className="mt-3 font-matter text-sm leading-relaxed text-[var(--muted-strong)]">
                    {track.desc}
                  </p>
                </div>

                <div className="pt-8">
                  {track.href.startsWith("/") ? (
                    <Link
                      href={track.href}
                      className="inline-flex items-center gap-1.5 font-satoshi text-xs font-medium text-[var(--foreground)] hover:underline"
                    >
                      {track.cta} <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  ) : (
                    <a
                      href={track.href}
                      className="inline-flex items-center gap-1.5 font-satoshi text-xs font-medium text-[var(--foreground)] hover:underline"
                    >
                      {track.cta} <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
