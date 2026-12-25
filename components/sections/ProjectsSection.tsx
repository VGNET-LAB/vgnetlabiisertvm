"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";
import SplitText from "@/components/ui/SplitText";
import { conferences, journals, patents, type Paper } from "@/lib/publications";

interface FeaturedProject {
  title: string;
  desc: string;
  funder: string;
  year: string;
  image: string;
  tags: string[];
}

const featuredProjects: FeaturedProject[] = [
  {
    title: "RURAL-AgriFed",
    desc: "Autonomous agricultural rovers for precision irrigation management in rural fields using decentralized federated learning.",
    funder: "DBT",
    year: "2025",
    image: "/images/lab/rural-agrifed-rover.webp",
    tags: ["Autonomous Rover", "Federated Learning", "Edge AI"],
  },
  {
    title: "Fog-Aided Federated Learning",
    desc: "Robust and collaborative fog-aided federated learning framework for enhanced resiliency of real-time edge applications.",
    funder: "IISER TVM",
    year: "2024",
    image: "/images/lab/lab-photo-1.webp",
    tags: ["Fog Computing", "Decentralized AI", "Resiliency"],
  },
  {
    title: "Edge Healthcare & TinyML",
    desc: "Wearable-sensor health monitoring and contagious disease detection using quantized lightweight models at the edge.",
    funder: "DBT",
    year: "2025",
    image: "/images/esp32.webp",
    tags: ["TinyML", "Wearable IoT", "Lightweight Models"],
  },
  {
    title: "6G-Assisted Edge Networks",
    desc: "AI for integrated sensing, secured communication, and decentralized federated learning in 6G-enabled edge networks.",
    funder: "DoT India",
    year: "2024",
    image: "/images/lab/lab-photo-3.webp",
    tags: ["6G Networks", "ISAC", "Security"],
  },
  {
    title: "Aerial Edge Surveillance",
    desc: "Real-time object detection and tracking for aerial surveillance drones using compact on-device vision models.",
    funder: "MeitY",
    year: "2024",
    image: "/images/drone.avif",
    tags: ["Aerial Vision", "Edge AI", "Object Detection"],
  },
  {
    title: "Martian Surface Segmentation",
    desc: "Few-shot learning and semantic segmentation of Martian surface satellite imagery for planetary terrain mapping.",
    funder: "ISRO",
    year: "2024",
    image: "/images/research/martian-segmentation.webp",
    tags: ["Segmentation", "Space Data", "Few-Shot Learning"],
  },
];

type TabKey = "projects" | "journals" | "conferences" | "patents";

function PublicationGrid({ papers }: { papers: Paper[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {papers.slice(0, 6).map((pub) => (
        <Card
          key={`${pub.title}-${pub.date}`}
          className="lumora-card pub-card flex flex-col justify-between border border-[var(--border)] bg-[var(--card-bg)] p-6 shadow-none"
        >
          <div className="flex items-start justify-between gap-4">
            <h4 className="font-cal-sans text-lg leading-snug text-[var(--foreground)]">
              {pub.title}
            </h4>
            <span className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-satoshi text-[11px] text-[var(--muted-strong)]">
              {pub.date}
            </span>
          </div>
          <p className="mt-4 font-matter text-xs text-[var(--muted-strong)]">{pub.authors}</p>
        </Card>
      ))}
    </div>
  );
}

export function ProjectsSection() {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>("projects");

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setFeaturedIndex((i) => (i + 1) % featuredProjects.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = featuredProjects[featuredIndex];
  const counterLabel = `/${String(featuredIndex + 1).padStart(2, "0")} - ${String(
    featuredProjects.length
  ).padStart(2, "0")}`;

  const prevFeatured = () =>
    setFeaturedIndex((i) => (i - 1 + featuredProjects.length) % featuredProjects.length);
  const nextFeatured = () =>
    setFeaturedIndex((i) => (i + 1) % featuredProjects.length);

  return (
    <section
      id="projects"
      data-section="projects"
      data-animate="projects"
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Heading */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow block mb-3">Projects &amp; Publications</span>
            <SplitText
              text="Applied Systems & Research Output"
              tag="h2"
              className="mt-3 font-cal-sans text-3xl sm:text-5xl text-[var(--foreground)]"
              effect="rise"
              splitType="chars"
              delay={35}
              duration={1.1}
              staggerFrom="start"
              trigger="view"
              hoverEffect="lift"
              threshold={0.1}
              rootMargin="-80px"
              textAlign="left"
            />
          </div>

          <Link
            href="/publications"
            className="inline-flex items-center gap-1.5 self-start rounded-full border border-[var(--border)] bg-[var(--card-bg)] px-5 py-2.5 font-satoshi text-xs font-medium text-[var(--foreground)] transition hover:bg-[var(--surface)]"
          >
            Full Archive <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Full-bleed Featured Project Showcase (Lumóra Veritas style) */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative min-h-[420px] sm:min-h-[500px] w-full overflow-hidden rounded-[28px] bg-[#242427] text-white"
        >
          <Image
            src={current.image}
            alt={current.title}
            fill
            className="object-cover opacity-65 transition-all duration-500"
            sizes="(max-width: 1400px) 100vw, 1400px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/30" />

          {/* Top Bar */}
          <div className="relative z-10 flex items-start justify-between p-6 sm:p-10">
            <span className="rounded-full border border-white/25 bg-black/30 px-3.5 py-1 font-satoshi text-[11px] uppercase tracking-[0.14em] text-white/90 backdrop-blur-md">
              Featured Project
            </span>
            <div className="flex items-center gap-3">
              <span className="font-satoshi text-xs text-white/80">{counterLabel}</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={prevFeatured}
                  aria-label="Previous featured project"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur-md transition hover:bg-white hover:text-[#242427]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextFeatured}
                  aria-label="Next featured project"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur-md transition hover:bg-white hover:text-[#242427]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-6 p-6 sm:p-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl space-y-4">
              <h3 className="font-cal-sans text-3xl sm:text-4xl text-white">
                {current.title}
              </h3>
              <p className="font-matter text-sm leading-relaxed text-white/80">
                {current.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {current.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/30 bg-black/25 px-3.5 py-1 font-satoshi text-[11px] text-white/90 backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 border-t border-white/15 pt-4 lg:border-t-0 lg:pt-0 text-xs font-satoshi">
              <div>
                <p className="text-white/50 uppercase tracking-wider text-[10px]">Funder</p>
                <p className="mt-1 text-white font-medium">{current.funder}</p>
              </div>
              <div>
                <p className="text-white/50 uppercase tracking-wider text-[10px]">Year</p>
                <p className="mt-1 text-white font-medium">{current.year}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["projects", "Funded Projects"],
                  ["journals", `Journals (${journals.length})`],
                  ["conferences", `Conferences (${conferences.length})`],
                  ["patents", `Patents (${patents.length})`],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveTab(key)}
                  className={`rounded-full px-4 py-2 font-satoshi text-xs font-medium transition ${
                    activeTab === key
                      ? "bg-[#242427] text-white dark:bg-white dark:text-[#111113]"
                      : "border border-[var(--border)] bg-[var(--card-bg)] text-[var(--muted-strong)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <Link
              href={activeTab === "projects" ? "/projects" : "/publications"}
              className="font-satoshi text-xs text-[var(--muted-strong)] hover:text-[var(--foreground)] inline-flex items-center gap-1"
            >
              See all <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {activeTab === "projects" && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <Card
                  key={project.title}
                  className="lumora-card relative overflow-hidden flex flex-col justify-between border border-[var(--border)] bg-[var(--card-bg)] p-6 shadow-none transition hover:-translate-y-0.5"
                >
                  <Spotlight className="-top-24 -right-12 opacity-40" fill="rgba(120,120,130,0.15)" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-satoshi text-[11px] text-[var(--foreground)]">
                        {project.funder}
                      </span>
                      <span className="font-satoshi text-xs text-[var(--muted-strong)]">
                        {project.year}
                      </span>
                    </div>
                    <h4 className="font-cal-sans text-xl text-[var(--foreground)]">
                      {project.title}
                    </h4>
                    <p className="mt-2.5 font-matter text-sm leading-relaxed text-[var(--muted-strong)]">
                      {project.desc}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--border)] px-2.5 py-0.5 font-satoshi text-[10px] text-[var(--muted-strong)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          )}

          {activeTab === "journals" && <PublicationGrid papers={journals} />}
          {activeTab === "conferences" && <PublicationGrid papers={conferences} />}
          {activeTab === "patents" && <PublicationGrid papers={patents} />}
        </div>
      </div>
    </section>
  );
}
