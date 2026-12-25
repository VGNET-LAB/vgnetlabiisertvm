"use client";

import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { TeamCardSkeleton } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { principalInvestigator, type Member } from "@/lib/team";
import type { MemberRecord } from "@/lib/db";

const fadeUpVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function MemberCard({ member }: { member: Member }) {
  return (
    <div className="team-card bg-white dark:bg-zinc-950 rounded-xl p-6 shadow-sm border border-neutral-200 dark:border-zinc-800 text-center space-y-4 min-h-[256px] flex flex-col justify-between">
      <div className="w-28 h-28 mx-auto rounded-full overflow-hidden bg-neutral-100 dark:bg-zinc-800 relative shrink-0">
        {member.photo ? (
          <Image
            src={member.photo}
            alt={member.name}
            fill
            loading="lazy"
            className="object-cover"
            sizes="112px"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sm font-semibold text-neutral-500">
            {initials(member.name)}
          </div>
        )}
      </div>
      <div>
        <h4 className="font-semibold font-satoshi text-black dark:text-white">{member.name}</h4>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">{member.role}</p>
        {member.topic && (
          <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
            {member.topic}
          </p>
        )}
      </div>
    </div>
  );
}

export default function Team() {
  const [searchInput, setSearchInput] = useState("");
  const debouncedQuery = useDebounce(searchInput, 300);
  const [members, setMembers] = useState<MemberRecord[]>([]);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const requestKey = debouncedQuery.trim();
  const loading = loadedKey !== requestKey;

  useEffect(() => {
    let active = true;

    const params = new URLSearchParams({ limit: "50" });
    if (requestKey) {
      params.set("q", requestKey);
    }

    fetch(`/api/team?${params.toString()}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed");
        return res.json();
      })
      .then((json) => {
        if (active) {
          setError(null);
          setMembers(json.data ?? []);
        }
      })
      .catch(() => {
        if (active) setError("Unable to load team directory right now.");
      })
      .finally(() => {
        if (active) setLoadedKey(requestKey);
      });

    return () => {
      active = false;
    };
  }, [requestKey]);

  const phdMembers = members.filter((m) => m.group === "phd");
  const bsmsMembers = members.filter((m) => m.group === "bsms");
  const alumniMembers = members.filter((m) => m.group === "alumni");
  const groups = [
    { title: "Pursuing PhD Students", members: phdMembers },
    { title: "Current BS-MS / Project Students", members: bsmsMembers },
    { title: "Alumni (PhD / JRF / BS-MS Students)", members: alumniMembers },
  ].filter((g) => g.members.length > 0);

  return (
    <div className="flex flex-col min-h-screen pb-24 bg-white dark:bg-zinc-950">
      <section className="relative min-h-[28vh] sm:h-[36vh] flex items-center justify-center overflow-hidden bg-neutral-50 dark:bg-zinc-900 px-4">
        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold font-display text-black dark:text-white"
          >
            Meet Our Team
          </motion.h1>
        </div>
      </section>

      <section className="py-12 sm:py-24 bg-white dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUpVariant}
            className="flex flex-col md:flex-row gap-8 md:gap-12 items-center md:items-start"
          >
            <div className="w-48 h-48 sm:w-64 sm:h-64 shrink-0 bg-neutral-100 dark:bg-zinc-800 rounded-2xl overflow-hidden relative">
              {principalInvestigator.photo ? (
                <Image
                  src={principalInvestigator.photo}
                  alt={principalInvestigator.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 192px, 256px"
                  priority
                />
              ) : null}
            </div>

            <div className="flex-1 space-y-5 text-center md:text-left">
              <div>
                <h3 className="text-neutral-500 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-2">
                  Principal Investigator
                </h3>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-black dark:text-white">
                  {principalInvestigator.name}
                </h2>
              </div>
              <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 font-satoshi leading-relaxed">
                Mainak Adhikari has completed Bachelor of Technology (B. Tech) and Master of Technology (M. Tech.) in Computer Science and Engineering from West Bengal University and Technology and the University of Kalyani, West Bengal, respectively. He has completed a Doctor of Philosophy (Ph.D.) from the Indian Institute of Technology Dhanbad, India. He has completed a Postdoctoral Research Fellowship from Mobile &amp; Cloud Lab, Institute of Computer Science, University of Tartu, Tartu, Estonia in collaboration with Imperial College London from June 2019 to June 2021.
              </p>
              <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 font-satoshi leading-relaxed">
                Previously, he worked as Assistant Professor in the Department of Computer Science at Indian Institute of Information Technology Lucknow from July 2021 to 2nd February 2024. Currently, he is working as an Assistant Professor in Grade I in the School of Data Science, Indian Institute of Science Education and Research Thiruvananthapuram. He is a Senior Member of the IEEE and INAE and a member of ACM and the International Society for Research and Development. His area of research includes Internet-of-Things, Distributed Computing (Serverless Computing, Fog Computing, Cloud Computing), and Data Analysis with AI approaches.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-24 bg-neutral-50 dark:bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          {/* Debounced Directory Search */}
          <div className="max-w-md">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search members by name, role, or topic..."
                aria-label="Search team members"
                className="w-full rounded-xl border border-neutral-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 pl-10 pr-10 py-2.5 text-sm font-satoshi text-black dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => setSearchInput("")}
                  aria-label="Clear team search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black dark:hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, idx) => (
                <TeamCardSkeleton key={idx} />
              ))}
            </div>
          ) : error ? (
            <EmptyState
              title="Unable to load directory"
              description={error}
              actionLabel="Clear Search"
              onAction={() => setSearchInput("")}
            />
          ) : groups.length === 0 ? (
            <EmptyState
              title="No matching researchers"
              description={`No team members matched "${debouncedQuery}".`}
              actionLabel="Reset Search"
              onAction={() => setSearchInput("")}
            />
          ) : (
            <div className="space-y-16 sm:space-y-24">
              {groups.map((group) => (
                <div key={group.title}>
                  <h2 className="text-2xl md:text-3xl font-display font-bold text-black dark:text-white mb-8 border-b border-neutral-200 dark:border-zinc-800 pb-4">
                    {group.title}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {group.members.map((member) => (
                      <MemberCard key={member.id} member={member} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
