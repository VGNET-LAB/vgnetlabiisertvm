"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Volume2, VolumeX, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import SplitText from "@/components/ui/SplitText";
import ReflectiveCard from "@/components/ui/ReflectiveCard";
import {
  alumni,
  currentBsms,
  phdStudents,
  principalInvestigator,
  type Member,
} from "@/lib/team";

type PeopleTab = "pi" | "phd" | "bsms" | "interns" | "alumni";

const interns: Member[] = [
  {
    name: "Srijita Bhattacharya",
    role: "Research Intern",
    topic: "Decentralized AI, Edge Intelligence, and Distributed Systems",
  },
  {
    name: "Roshini Ridhupama",
    role: "Research Intern",
    topic: "Federated Learning, TinyML, and Edge Vision",
  },
];

const labPhotos = [
  { id: "1", img: "/images/lab/0.webp", url: "#people", height: 420 },
  { id: "2", img: "/images/lab/6-wheel-rover.webp", url: "#projects", height: 520 },
  { id: "3", img: "/images/lab/lab-photo-1.webp", url: "#people", height: 600 },
  { id: "4", img: "/images/lab/lab-photo-2.webp", url: "#people", height: 450 },
  { id: "5", img: "/images/lab/lab-photo-3.webp", url: "#people", height: 540 },
  { id: "6", img: "/images/lab/lab-photo-4.webp", url: "#people", height: 400 },
  { id: "7", img: "/images/lab/lab-photo-5.webp", url: "#people", height: 500 },
  { id: "8", img: "/images/lab/6-wheel-rover-2.webp", url: "#projects", height: 480 },
  { id: "9", img: "/images/lab/aqi.webp", url: "#projects", height: 460 },
  { id: "10", img: "/images/lab/autonomous-car.webp", url: "#projects", height: 500 },
];

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function MemberCard({
  member,
  onClick,
}: {
  member: Member;
  onClick?: () => void;
}) {
  return (
    <Card
      onClick={onClick}
      className={`lumora-card team-card flex flex-col justify-between border border-[var(--border)] bg-[var(--card-bg)] p-5 shadow-none ${
        onClick ? "cursor-pointer hover:border-[var(--foreground)]/35" : ""
      }`}
    >
      <div className="flex items-start gap-4">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[18px] bg-[var(--surface)] border border-[var(--border)]">
          {member.photo ? (
            <Image
              src={member.photo}
              alt={`${member.name} photo`}
              fill
              className="object-cover"
              sizes="64px"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center text-center">
              <span className="font-cal-sans text-sm text-[var(--foreground)]">
                {initials(member.name)}
              </span>
              <span className="font-satoshi text-[9px] text-[var(--muted-strong)]">
                Photo
              </span>
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <span className="inline-block rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-satoshi text-[10px] text-[var(--muted-strong)]">
            {member.role}
          </span>
          <h4 className="mt-2 truncate font-cal-sans text-lg text-[var(--foreground)]">
            {member.name}
          </h4>
        </div>
      </div>

      {member.topic ? (
        <p className="mt-4 font-matter text-xs leading-relaxed text-[var(--muted-strong)]">
          {member.topic}
        </p>
      ) : (
        <p className="mt-4 font-matter text-xs leading-relaxed text-[var(--muted-strong)]">
          Research in Decentralized AI, Edge Computing, and Next-Gen Networks.
        </p>
      )}
    </Card>
  );
}

export function PeopleSection() {
  const [tab, setTab] = useState<PeopleTab>("phd");
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    if (videoRef.current) {
      videoRef.current.muted = next;
    }
  };

  return (
    <section
      id="people"
      data-section="people"
      data-animate="people"
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header & Filter */}
        <div className="space-y-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow block mb-3">People</span>
              <SplitText
                text="Researchers & Scholars"
                tag="h2"
                className="mt-3 font-cal-sans text-3xl sm:text-5xl text-[var(--foreground)]"
                effect="rise"
                splitType="chars"
                delay={40}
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
              href="/team"
              className="inline-flex items-center gap-1.5 self-start rounded-full border border-[var(--border)] bg-[var(--card-bg)] px-5 py-2.5 font-satoshi text-xs font-medium text-[var(--foreground)] transition hover:bg-[var(--surface)]"
            >
              Full Directory <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2 border-b border-[var(--border)] pb-4">
            {(
              [
                ["pi", "Principal Investigator"],
                ["phd", `PhD Students (${phdStudents.length})`],
                ["bsms", `BSMS Students (${currentBsms.length})`],
                ["interns", "Interns"],
                ["alumni", `Alumni (${alumni.length})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`rounded-full px-4 py-2 font-satoshi text-xs font-medium transition ${
                  tab === key
                    ? "bg-[#242427] text-white dark:bg-white dark:text-[#111113]"
                    : "border border-[var(--border)] bg-[var(--card-bg)] text-[var(--muted-strong)] hover:text-[var(--foreground)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === "pi" && (
            <Card
              onClick={() => setSelectedMember(principalInvestigator)}
              className="lumora-card cursor-pointer border border-[var(--border)] bg-[var(--card-bg)] p-6 sm:p-10 shadow-none transition hover:border-[var(--foreground)]/35"
            >
              <div className="flex flex-col gap-8 md:flex-row md:items-center">
                <div className="relative h-56 w-56 shrink-0 overflow-hidden rounded-[22px] bg-[var(--surface)]">
                  {principalInvestigator.photo && (
                    <Image
                      src={principalInvestigator.photo}
                      alt={principalInvestigator.name}
                      fill
                      className="object-cover"
                      sizes="224px"
                    />
                  )}
                </div>
                <div className="space-y-4">
                  <span className="inline-block rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-satoshi text-[11px] text-[var(--muted-strong)]">
                    Principal Investigator &middot; Assistant Professor, Grade I
                  </span>
                  <h3 className="font-cal-sans text-3xl text-[var(--foreground)]">
                    {principalInvestigator.name}
                  </h3>
                  <p className="max-w-2xl font-matter text-sm leading-relaxed text-[var(--muted-strong)]">
                    Ph.D. from IIT Dhanbad; Postdoctoral Fellow at University of Tartu &amp; Imperial College London. Senior Member of IEEE &amp; INAE. Research spans Internet of Things, Distributed &amp; Fog Computing, Federated Learning, and Edge AI.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href="https://scholar.google.com/citations?user=-OhGCOoAAAAJ&hl=en"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#242427] px-4 py-2 font-satoshi text-xs text-white dark:bg-white dark:text-[#111113]"
                    >
                      Google Scholar <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href="https://www.iisertvm.ac.in/faculty/mainak/research-group"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-2 font-satoshi text-xs text-[var(--foreground)]"
                    >
                      IISER TVM Profile <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {tab === "phd" && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {phdStudents.map((m) => (
                <MemberCard
                  key={m.name}
                  member={m}
                  onClick={() => setSelectedMember(m)}
                />
              ))}
            </div>
          )}

          {tab === "bsms" && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {currentBsms.map((m) => (
                <MemberCard key={m.name} member={m} />
              ))}
            </div>
          )}

          {tab === "interns" && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {interns.map((m) => (
                <MemberCard key={m.name} member={m} />
              ))}
            </div>
          )}

          {tab === "alumni" && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {alumni.slice(0, 8).map((m) => (
                <MemberCard key={m.name} member={m} />
              ))}
            </div>
          )}
        </div>

        {/* Lab Gallery with Masonry UI Component */}
        <div className="space-y-6 pt-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow block mb-2">Inside the Lab</span>
              <h3 className="mt-2 font-cal-sans text-2xl sm:text-3xl text-[var(--foreground)]">
                Hardware, Rovers &amp; Workspace
              </h3>
            </div>
            <p className="font-matter text-xs sm:text-sm text-[var(--muted-strong)]">
              From autonomous 6-wheel rovers to edge sensor testbeds at IISER TVM.
            </p>
          </div>

          <div className="relative w-full overflow-hidden rounded-[22px] sm:rounded-[28px]">
            <video
              ref={videoRef}
              src="/videos/intro-video.mp4"
              autoPlay
              muted={isMuted}
              loop
              playsInline
              className="w-full h-[240px] sm:h-[440px] lg:h-[620px] object-cover"
            />
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute video" : "Mute video"}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-xs font-satoshi text-white backdrop-blur-md transition hover:bg-black/75"
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              <span className="hidden sm:inline">{isMuted ? "Sound Off" : "Sound On"}</span>
            </button>
          </div>
        </div>
      </div>

      {selectedMember && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedMember(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div onClick={(e) => e.stopPropagation()} className="relative">
            <button
              type="button"
              onClick={() => setSelectedMember(null)}
              aria-label="Close card"
              className="absolute -right-3 -top-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1c1c1e] shadow-lg transition hover:scale-105"
            >
              <X className="h-4 w-4" />
            </button>
            <ReflectiveCard
              webcam={false}
              tint="#ffffff"
              metalness={1}
              roughness={0.3}
              blurStrength={6}
              shine={1}
              glare={0.5}
              grayscale={1}
              warp={0.6}
              warpScale={1}
              bevel={3}
              tiltStrength={12}
              radius={24}
              enableTilt
              intro
            >
              <div className="flex items-center justify-between text-[13px] leading-5">
                <span className="inline-flex items-center gap-1.5 font-medium text-white">
                  VGNet Lab
                </span>
                <span className="inline-flex items-center gap-2 text-white/75">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  IISER TVM
                </span>
              </div>

              <div className="my-auto flex flex-col items-center justify-center py-4">
                <div className="relative h-40 w-40 overflow-hidden rounded-[22px] border border-white/25 bg-black/25 shadow-xl">
                  {selectedMember.photo ? (
                    <Image
                      src={selectedMember.photo}
                      alt={selectedMember.name}
                      fill
                      className="object-cover"
                      sizes="160px"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-cal-sans text-3xl text-white">
                      {initials(selectedMember.name)}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h3 className="m-0 font-cal-sans text-[24px] leading-[1.15] tracking-[-0.02em] text-white">
                  {selectedMember.name}
                </h3>
                <p className="mt-1 text-[14px] text-white/75">{selectedMember.role}</p>
                <div className="mt-4 border-t border-white/15 pt-3">
                  <p className="text-[11px] uppercase tracking-wider text-white/55">
                    Research Focus
                  </p>
                  <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-white/90">
                    {selectedMember.topic || "Decentralized AI & Edge Systems"}
                  </p>
                </div>
              </div>
            </ReflectiveCard>
          </div>
        </div>
      )}
    </section>
  );
}
