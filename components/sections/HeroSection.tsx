"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Spotlight } from "@/components/ui/spotlight";
import DriftWall from "@/components/DriftWall";

const Particles = dynamic(() => import("@/components/ui/particles"), { ssr: false });

const heroImages = [
  "IMG_20260910_164415.jpg.webp",
  "IMG_20260910_164430.jpg.webp",
  "IMG_20260910_164443.jpg.webp",
  "IMG_20260910_164505.jpg.webp",
  "IMG_20260910_164517.jpg.webp",
  "mars_rover.webp",
  "raspberry.webp",
  "WhatsApp Image 2026-12-13 at 17.33.51 (1).webp",
  "WhatsApp Image 2026-12-13 at 17.33.51 (2).webp",
  "WhatsApp Image 2026-12-13 at 17.33.51 (3).webp",
  "WhatsApp Image 2026-12-13 at 17.33.51.webp",
  "WhatsApp Image 2026-12-13 at 17.33.52 (1).webp",
  "WhatsApp Image 2026-12-13 at 17.33.52.webp",
  "WhatsApp Image 2026-12-13 at 17.33.53 (1).webp",
  "WhatsApp Image 2026-12-13 at 17.33.53.webp",
  "WhatsApp Image 2026-12-13 at 17.33.54.webp",
  "WhatsApp Image 2026-12-13 at 17.33.55.webp",
  "WhatsApp Image 2026-12-13 at 17.33.56 (1).webp",
  "WhatsApp Image 2026-12-13 at 17.33.56.webp",
  "WhatsApp Image 2026-12-13 at 17.33.57 (1).webp",
  "WhatsApp Image 2026-12-13 at 17.33.57.webp",
  "WhatsApp Image 2026-12-13 at 17.33.58.webp",
].map((file, idx) => ({
  image: `/images/hero/${encodeURIComponent(file)}`,
  title: `VGNet Lab Showcase ${idx + 1}`,
}));

export function HeroSection() {
  return (
    <section
      id="hero"
      data-section="hero"
      data-animate="hero"
      className="relative pb-12 pt-4 sm:pt-8"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Top Wordmark + Intro Row */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between pb-8">
          <div className="flex items-start">
            <h1 className="font-cal-sans text-[2.75rem] sm:text-[5rem] lg:text-[7.5rem] xl:text-[8.5rem] leading-[0.92] tracking-[-0.045em] text-[var(--foreground)]">
              VGNet Lab
            </h1>
            <span className="ml-1.5 mt-2 text-xl sm:text-3xl font-medium text-[var(--foreground)]/80">
              &reg;
            </span>
          </div>

          <div className="max-w-sm space-y-3">
            <span className="inline-block font-satoshi text-[10px] uppercase tracking-[0.16em] text-[var(--muted-strong)]">
              [ Built at IISER TVM ]
            </span>

            <p className="font-matter text-sm leading-relaxed text-[var(--muted-strong)]">
              School of Data Science, IISER Thiruvananthapuram — pioneering{" "}
              <span className="text-[var(--foreground)] font-medium">
                Decentralized AI, Edge Intelligence, 6G Networks
              </span>
              , and autonomous systems that learn where data is born.
            </p>
          </div>
        </div>

        {/* Wide Rounded Hero DriftWall Showcase */}
        <div className="relative h-[340px] sm:h-[480px] lg:h-[600px] w-full overflow-hidden rounded-[22px] sm:rounded-[28px] bg-[#16151a] text-white shadow-sm">
          {/* Interactive Particles Layer */}
          <div className="absolute inset-0 z-0 opacity-45 pointer-events-none">
            <Particles
              particleColors={["#ffffff", "#d4d4d8"]}
              particleCount={100}
              particleSpread={10}
              speed={0.05}
              particleBaseSize={75}
              moveParticlesOnHover={false}
              alphaParticles
              disableRotation={false}
              pixelRatio={1}
            />
          </div>

          <Spotlight className="-top-32 left-10 md:left-48" fill="rgba(255,255,255,0.18)" />

          {/* DriftWall 3D Tile Showcase */}
          <div className="absolute inset-0 z-10">
            <DriftWall
              items={heroImages}
              columns={5}
              tileWidth={200}
              tileHeight={132}
              gap={18}
              tilt={16}
              turn={-14}
              perspective={1200}
              depth={120}
              speed={42}
              direction="up"
              variance={0.45}
              parallax={0.6}
              lift={64}
              fade={0.6}
              dim={0.55}
              overlayColor="#060010"
              radius={14}
              roll={0}
              pauseOnHover={false}
              grayscale={false}
            />
          </div>

          {/* Top Bar */}
          <div className="relative z-20 flex items-center justify-between p-6 sm:p-8 pointer-events-none">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3.5 py-1.5 font-satoshi text-[11px] uppercase tracking-[0.14em] text-white/90 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              VGNet Lab &middot; IISER TVM
            </span>

            <Link
              href="/#research"
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-4 py-1.5 font-satoshi text-xs text-white backdrop-blur-md transition hover:bg-white hover:text-[#242427]"
            >
              Explore Research <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
