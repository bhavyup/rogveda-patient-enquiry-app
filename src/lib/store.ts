export type EnquiryStatus = "New" | "Contacted" | "Resolved";

export interface Enquiry {
  id: string;
  name: string;
  contact: string;
  symptoms: string;
  preferredDate: string;
  preferredTime: string;
  status: EnquiryStatus;
  createdAt: string;
}

const STORAGE_KEY = "rog-enquiries-v1";

const SEEDS: Enquiry[] = [
  {
    id: "ROG-1001",
    name: "Meera Sharma",
    contact: "+91 98765 43210",
    symptoms: "Follow-up for type 2 diabetes. Fasting sugar has been high for two weeks and the current dose does not seem to be working.",
    preferredDate: "2026-12-07",
    preferredTime: "Morning (9 AM - 12 PM)",
    status: "New",
    createdAt: "2026-12-06T08:15:00",
  },
  {
    id: "ROG-1002",
    name: "Arjun Mehta",
    contact: "+91 98110 22334",
    symptoms: "Persistent knee pain after a fall last week. Walking is difficult and the swelling has not gone down.",
    preferredDate: "2026-12-06",
    preferredTime: "Afternoon (12 PM - 4 PM)",
    status: "Contacted",
    createdAt: "2026-12-05T17:40:00",
  },
  {
    id: "ROG-1003",
    name: "Sunita Verma",
    contact: "+91 99580 11223",
    symptoms: "Post-discharge check after gallbladder surgery. Wants to confirm the diet plan and the date for the next review.",
    preferredDate: "2026-12-08",
    preferredTime: "Morning (9 AM - 12 PM)",
    status: "Resolved",
    createdAt: "2026-12-04T11:05:00",
  },
  {
    id: "ROG-1004",
    name: "Rohit Gupta",
    contact: "+91 98990 44556",
    symptoms: "Skin rash on the forearm that has spread over three days. No fever, but itching is severe at night.",
    preferredDate: "2026-12-07",
    preferredTime: "Evening (4 PM - 7 PM)",
    status: "New",
    createdAt: "2026-12-06T09:50:00",
  },
];

function nextId(list: Enquiry[]): string {
  const max = list.reduce((m, e) => {
    const n = parseInt(e.id.replace("ROG-", ""), 10);
    return Number.isNaN(n) ? m : Math.max(m, n);
  }, 1000);
  return `ROG-${max + 1}`;
}

export function loadEnquiries(): Enquiry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(SEEDS));
      return SEEDS;
    }
    const parsed = JSON.parse(raw) as Enquiry[];
    return Array.isArray(parsed) ? parsed : SEEDS;
  } catch {
    return SEEDS;
  }
}

export function saveEnquiries(list: Enquiry[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function addEnquiry(
  input: Omit<Enquiry, "id" | "status" | "createdAt">
): Enquiry {
  const list = loadEnquiries();
  const entry: Enquiry = {
    ...input,
    id: nextId(list),
    status: "New",
    createdAt: new Date().toISOString(),
  };
  saveEnquiries([entry, ...list]);
  return entry;
}

export function setEnquiryStatus(id: string, status: EnquiryStatus) {
  const list = loadEnquiries().map((e) =>
    e.id === id ? { ...e, status } : e
  );
  saveEnquiries(list);
  return list;
}

export const STATUS_STYLES: Record<EnquiryStatus, string> = {
  New: "bg-amber-100 text-amber-800",
  Contacted: "bg-sky-100 text-sky-800",
  Resolved: "bg-emerald-100 text-emerald-800",
};

export function formatDate(iso: string): string {
  const d = new Date(iso.length === 10 ? iso + "T00:00:00" : iso);
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatSubmitted(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}
