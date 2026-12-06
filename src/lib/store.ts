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

const STORAGE_KEY = "rog-enquiries-v2";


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
      return [];
    }
    const parsed = JSON.parse(raw) as Enquiry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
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
