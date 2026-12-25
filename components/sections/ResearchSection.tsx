"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import SplitText from "@/components/ui/SplitText";

interface ResearchArea {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
  images: { src: string; label: string }[];
}

const researchAreas: ResearchArea[] = [
  {
    id: "decentralized-ai",
    number: "[01]",
    title: "Decentralized AI",
    description:
      "Designing privacy-preserving federated, gossip-assisted, and split learning frameworks that train reliably across non-IID data and heterogeneous edge devices without centralizing raw data.",
    tags: ["Federated Learning", "Non-IID Optimization", "Gossip Protocols"],
    images: [
      { src: "/images/lab/lab-photo-1.webp", label: "Distributed nodes" },
      { src: "/images/lab/lab-photo-2.webp", label: "Collaborative setup" },
    ],
  },
  {
    id: "edge-ai",
    number: "[02]",
    title: "Edge AI",
    description:
      "Building low-latency inference pipelines across Cloud, Fog, and Edge tiers — deploying real-time intelligence on Raspberry Pi, ESP32, and field-ready embedded hardware.",
    tags: ["Edge-Cloud Continuum", "TinyML", "On-Device Inference"],
    images: [
      { src: "/images/raspberry-pi.webp", label: "Raspberry Pi edge node" },
      { src: "/images/esp32.webp", label: "ESP32 sensor node" },
    ],
  },
  {
    id: "networks",
    number: "[03]",
    title: "Networks",
    description:
      "Architecting 6G-assisted edge networks, integrated sensing and communication (ISAC), and resilient IoT orchestration for latency-critical and rural deployments.",
    tags: ["6G Edge", "ISAC", "IoT Orchestration"],
    images: [
      { src: "/images/research/communication-network.webp", label: "6G communication network" },
      { src: "/images/lab/lab-photo-3.webp", label: "Network testbed" },
    ],
  },
  {
    id: "security",
    number: "[04]",
    title: "Security",
    description:
      "Securing distributed learning and IoMT ecosystems through cryptographic aggregation, intrusion detection, and Byzantine-resilient model updates.",
    tags: ["Secure Aggregation", "Cryptography", "Intrusion Detection"],
    images: [
      { src: "/images/lab/lab-photo-4.webp", label: "Security audit" },
      { src: "/images/lab/lab-photo-5.webp", label: "Edge verification" },
    ],
  },
  {
    id: "lightweight-models",
    number: "[05]",
    title: "Lightweight Models",
    description:
      "Compressing deep architectures via quantization, pruning, and self-knowledge distillation so high-accuracy vision and sensor models run on milliwatt-class hardware.",
    tags: ["Quantization", "Knowledge Distillation", "Model Compression"],
    images: [
      { src: "/images/esp32.webp", label: "MCU deployment" },
      { src: "/images/raspberry-pi.webp", label: "Edge inference" },
    ],
  },
  {
    id: "autonomous-systems",
    number: "[06]",
    title: "Autonomous Systems & Robotics",
    description:
      "Developing self-adaptive federated algorithms and autonomous robotic agents that continuously adapt to shifting environments in agriculture and field robotics.",
    tags: ["Autonomous Rovers", "Self-Adaptive FL", "Field Robotics"],
    images: [
      { src: "/images/lab/6-wheel-rover.webp", label: "6-wheel rover" },
      { src: "/images/drone.avif", label: "Aerial autonomy" },
    ],
  },
  {
    id: "computer-vision",
    number: "[07]",
    title: "Computer Vision",
    description:
      "Applying few-shot learning, terrain mapping, and semantic segmentation to Martian terrain satellite imagery, aerial surveillance, and clinical diagnostics.",
    tags: ["Terrain Mapping", "Martian Terrain", "Semantic Segmentation"],
    images: [
      { src: "/images/research/martian-segmentation.webp", label: "Martian terrain segmentation" },
      { src: "/images/mars_rover.webp", label: "Terrain mapping" },
    ],
  },
];

export function ResearchSection() {
  const [openId, setOpenId] = useState<string>("decentralized-ai");
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setOpenId((prev) => {
        const idx = researchAreas.findIndex((a) => a.id === prev);
        const nextIdx = (idx + 1) % researchAreas.length;
        return researchAreas[nextIdx].id;
      });
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section
      id="research"
      data-section="research"
      data-animate="research"
      className="py-8 sm:py-12"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-[28px] bg-[#242427] px-6 py-12 text-[#f7f7f5] sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          {/* Header Row */}
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between pb-12 border-b border-white/10">
            <div className="max-w-xl">
              <p className="font-satoshi text-[11px] uppercase tracking-[0.16em] text-white/50 mb-4">
                &bull; Our Research
              </p>
              <SplitText
                text="Research Areas That Leave A Lasting Mark"
                tag="h2"
                className="font-cal-sans text-3xl sm:text-5xl leading-[1.06] tracking-[-0.03em] text-white"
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

            <div className="max-w-sm space-y-4">
              <p className="font-matter text-sm leading-relaxed text-[#a1a1a8]">
                Seven interconnected research pillars bridging theoretical guarantees with real-world edge deployments.
              </p>
              <div className="flex flex-wrap gap-2">
                {["DECENTRALIZED", "EDGE-NATIVE", "RESILIENT"].map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-white/20 px-3.5 py-1 font-satoshi text-[10px] tracking-[0.12em] text-white/85"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Numbered Accordion */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="divide-y divide-white/10"
          >
            {researchAreas.map((area) => {
              const isOpen = openId === area.id;
              return (
                <div key={area.id} className="py-6 sm:py-8">
                  <div
                    role="button"
                    tabIndex={0}
                    aria-expanded={isOpen}
                    onClick={() => toggle(area.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggle(area.id);
                      }
                    }}
                    className="grid cursor-pointer grid-cols-12 items-start gap-4 group"
                  >
                    <div className="col-span-2 sm:col-span-2 pt-1">
                      <span className="font-satoshi text-xs text-white/45 group-hover:text-white/80 transition-colors">
                        {area.number}
                      </span>
                    </div>

                    <div className="col-span-8 sm:col-span-8">
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                        <div className="max-w-lg">
                          <h3 className="font-cal-sans text-xl sm:text-2xl text-white">
                            {area.title}
                          </h3>
                          {isOpen ? (
                            <div className="mt-4 space-y-5">
                              <p className="font-matter text-sm leading-relaxed text-[#a1a1a8]">
                                {area.description}
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {area.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="rounded-full border border-white/20 px-3 py-1 font-satoshi text-[11px] text-white/85"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ) : (
                            <p className="mt-2 line-clamp-1 font-matter text-sm text-[#a1a1a8]">
                              {area.description}
                            </p>
                          )}
                        </div>

                        {isOpen && (
                          <div className="flex items-center gap-3 pt-2 lg:pt-0">
                            {area.images.map((img, i) => (
                              <div
                                key={img.label}
                                className={`relative h-28 w-28 sm:h-32 sm:w-32 overflow-hidden bg-white/5 border border-white/10 ${
                                  i === 0 ? "rounded-full" : "rounded-[20px]"
                                }`}
                              >
                                <Image
                                  src={img.src}
                                  alt={img.label}
                                  fill
                                  className="object-cover"
                                  sizes="128px"
                                />
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="col-span-2 flex justify-end">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition group-hover:border-white group-hover:bg-white group-hover:text-[#242427]"
                      >
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="pt-8">
            <Link
              href="/publications"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-satoshi text-xs font-medium text-[#242427] transition hover:bg-white/90"
            >
              Explore Publications <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
