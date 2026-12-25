import { conferences, journals, patents, type Paper } from "@/lib/publications";
import {
  alumni,
  currentBsms,
  phdStudents,
  principalInvestigator,
  type Member,
} from "@/lib/team";

export type PublicationType = "journals" | "conferences" | "patents";
export type TeamGroup = "pi" | "phd" | "bsms" | "alumni";

export interface PublicationRecord extends Paper {
  id: string;
  type: PublicationType;
  year: number;
  authorList: string[];
  linkedMembers: { id: string; name: string; role: string }[];
}

export interface MemberRecord extends Member {
  id: string;
  group: TeamGroup;
  publicationCount: number;
}

export interface ProjectRecord {
  id: string;
  title: string;
  desc: string;
  funder: string;
  year: string;
  image: string;
  tags: string[];
  status: "Active" | "Completed";
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface PaginatedResult<T> {
  data: T[];
  pagination: PaginationMeta;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 72);
}

function extractYear(dateStr: string): number {
  const match = dateStr.match(/\b(19|20)\d{2}\b/);
  return match ? Number(match[0]) : 2024;
}

function normalizeName(name: string): string {
  return name
    .toLowerCase()
    .replace(/\bdr\.\s*/g, "")
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

// ---------------------------------------------------------------------------
// Pre-indexed repository (eliminates N+1 lookups across relations)
// ---------------------------------------------------------------------------

const rawMembers: Array<{ member: Member; group: TeamGroup }> = [
  { member: principalInvestigator, group: "pi" },
  ...phdStudents.map((member) => ({ member, group: "phd" as const })),
  ...currentBsms.map((member) => ({ member, group: "bsms" as const })),
  ...alumni.map((member) => ({ member, group: "alumni" as const })),
];

const memberById = new Map<string, MemberRecord>();
const memberByNormName = new Map<string, MemberRecord>();

for (let i = 0; i < rawMembers.length; i++) {
  const { member, group } = rawMembers[i];
  const id = `${group}-${slugify(member.name)}-${i}`;
  const record: MemberRecord = {
    ...member,
    id,
    group,
    publicationCount: 0,
  };
  memberById.set(id, record);
  memberByNormName.set(normalizeName(member.name), record);
}

const rawPublications: Array<{ paper: Paper; type: PublicationType }> = [
  ...journals.map((paper) => ({ paper, type: "journals" as const })),
  ...conferences.map((paper) => ({ paper, type: "conferences" as const })),
  ...patents.map((paper) => ({ paper, type: "patents" as const })),
];

const allPublications: PublicationRecord[] = rawPublications.map(({ paper, type }, idx) => {
  const authorList = paper.authors
    .split(";")
    .map((a) => a.trim())
    .filter(Boolean);

  // O(1) author-to-member resolution via pre-indexed Map (zero N+1 queries)
  const linkedMembers: { id: string; name: string; role: string }[] = [];
  const seenMemberIds = new Set<string>();

  for (const author of authorList) {
    const norm = normalizeName(author);
    const matched = memberByNormName.get(norm);
    if (matched && !seenMemberIds.has(matched.id)) {
      seenMemberIds.add(matched.id);
      matched.publicationCount += 1;
      linkedMembers.push({ id: matched.id, name: matched.name, role: matched.role });
    }
  }

  return {
    ...paper,
    id: `${type}-${slugify(paper.title)}-${idx}`,
    type,
    year: extractYear(paper.date),
    authorList,
    linkedMembers,
  };
});

const allMembers: MemberRecord[] = Array.from(memberById.values());

export const allProjects: ProjectRecord[] = [
  {
    id: "rural-agrifed",
    title: "RURAL-AgriFed",
    desc: "Autonomous agricultural rovers for precision irrigation management of agricultural fields in rural areas using decentralized federated learning.",
    funder: "DBT",
    year: "2025",
    image: "/images/lab/rural-agrifed-rover.webp",
    tags: ["Autonomous Rover", "Federated Learning", "Edge AI"],
    status: "Active",
  },
  {
    id: "fog-aided-fl",
    title: "Fog-aided Federated Learning",
    desc: "Robust and collaborative fog-aided federated learning framework for enhanced resiliency of real-time applications.",
    funder: "IISER TVM",
    year: "2024",
    image: "/images/lab/lab-photo-1.webp",
    tags: ["Fog Computing", "Decentralized AI", "Resiliency"],
    status: "Completed",
  },
  {
    id: "edge-healthcare",
    title: "Edge Healthcare",
    desc: "Wearable-sensor health monitoring and contagious disease detection with lightweight quantized models at the edge.",
    funder: "DBT",
    year: "2025",
    image: "/images/esp32.webp",
    tags: ["TinyML", "Wearable IoT", "Lightweight Models"],
    status: "Active",
  },
  {
    id: "6g-edge-networks",
    title: "6G-assisted Edge Networks",
    desc: "AI for integrated sensing, secured communication, and decentralized federated learning in 6G edge networks.",
    funder: "DoT India",
    year: "2024",
    image: "/images/lab/lab-photo-3.webp",
    tags: ["6G Networks", "ISAC", "Security"],
    status: "Active",
  },
  {
    id: "aerial-surveillance",
    title: "Aerial Surveillance",
    desc: "Real-time object detection and tracking for aerial surveillance drones using lightweight edge vision models.",
    funder: "MeitY",
    year: "2024",
    image: "/images/drone.avif",
    tags: ["Aerial Vision", "Edge AI", "Object Detection"],
    status: "Active",
  },
  {
    id: "martian-surface-analysis",
    title: "Martian Surface Analysis",
    desc: "Few-shot learning and semantic segmentation of Martian surface satellite images for planetary terrain mapping.",
    funder: "ISRO",
    year: "2024",
    image: "/images/research/martian-segmentation.webp",
    tags: ["Segmentation", "Space Data", "Few-Shot Learning"],
    status: "Active",
  },
];

function paginate<T>(items: T[], page: number, limit: number): PaginatedResult<T> {
  const safeLimit = Math.max(1, Math.min(50, limit));
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / safeLimit));
  const safePage = Math.max(1, Math.min(totalPages, page));
  const start = (safePage - 1) * safeLimit;

  return {
    data: items.slice(start, start + safeLimit),
    pagination: {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages,
      hasNext: safePage < totalPages,
      hasPrev: safePage > 1,
    },
  };
}

export function queryPublications(params: {
  type?: PublicationType | "all";
  q?: string;
  page?: number;
  limit?: number;
  bookmarkedOnly?: boolean;
  bookmarkedIds?: Set<string>;
}): PaginatedResult<PublicationRecord> & { counts: Record<PublicationType | "all", number> } {
  const q = (params.q ?? "").trim().toLowerCase();
  const type = params.type ?? "journals";

  const matchesQuery = (pub: PublicationRecord) => {
    if (params.bookmarkedOnly && params.bookmarkedIds && !params.bookmarkedIds.has(pub.id)) {
      return false;
    }
    if (!q) return true;
    return (
      pub.title.toLowerCase().includes(q) ||
      pub.authors.toLowerCase().includes(q) ||
      pub.date.toLowerCase().includes(q)
    );
  };

  const counts: Record<PublicationType | "all", number> = {
    all: 0,
    journals: 0,
    conferences: 0,
    patents: 0,
  };

  const filtered: PublicationRecord[] = [];
  for (const pub of allPublications) {
    if (!matchesQuery(pub)) continue;
    counts.all += 1;
    counts[pub.type] += 1;
    if (type === "all" || pub.type === type) {
      filtered.push(pub);
    }
  }

  const paged = paginate(filtered, params.page ?? 1, params.limit ?? 10);
  return { ...paged, counts };
}

export function queryTeamMembers(params: {
  group?: TeamGroup | "all";
  q?: string;
  page?: number;
  limit?: number;
}): PaginatedResult<MemberRecord> {
  const q = (params.q ?? "").trim().toLowerCase();
  const group = params.group ?? "all";

  const filtered = allMembers.filter((m) => {
    if (group !== "all" && m.group !== group) return false;
    if (!q) return true;
    return (
      m.name.toLowerCase().includes(q) ||
      m.role.toLowerCase().includes(q) ||
      (m.topic?.toLowerCase().includes(q) ?? false)
    );
  });

  return paginate(filtered, params.page ?? 1, params.limit ?? 24);
}

export function queryProjects(params: {
  q?: string;
  funder?: string;
  page?: number;
  limit?: number;
}): PaginatedResult<ProjectRecord> {
  const q = (params.q ?? "").trim().toLowerCase();
  const funder = (params.funder ?? "all").trim().toLowerCase();

  const filtered = allProjects.filter((p) => {
    if (funder !== "all" && p.funder.toLowerCase() !== funder) return false;
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.funder.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  return paginate(filtered, params.page ?? 1, params.limit ?? 12);
}
