import { createClient, type SupabaseClient } from "@supabase/supabase-js";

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

const TABLE = "enquiries";

// The reference ID patients see (ROG-1001, ROG-1002, ...) is the database
// row id offset by 1000, so it stays short and readable while the database
// owns uniqueness. No demo or seed data lives here: the list starts empty
// and only shows enquiries actually submitted through the patient page.
function toEnquiry(row: Row): Enquiry {
  return {
    id: `ROG-${1000 + row.id}`,
    name: row.name,
    contact: row.contact,
    symptoms: row.symptoms,
    preferredDate: row.preferred_date,
    preferredTime: row.preferred_time,
    status: row.status,
    createdAt: row.created_at,
  };
}

function dbId(displayId: string): number {
  return parseInt(displayId.replace("ROG-", ""), 10) - 1000;
}

interface Row {
  id: number;
  name: string;
  contact: string;
  symptoms: string;
  preferred_date: string;
  preferred_time: string;
  status: EnquiryStatus;
  created_at: string;
}

let client: SupabaseClient | null = null;

function getClient(): SupabaseClient {
  if (client) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error(
      "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
    );
  }
  client = createClient(url, key);
  return client;
}

export async function loadEnquiries(): Promise<Enquiry[]> {
  const { data, error } = await getClient()
    .from(TABLE)
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data as Row[]).map(toEnquiry);
}

export async function addEnquiry(
  input: Omit<Enquiry, "id" | "status" | "createdAt">
): Promise<Enquiry> {
  const { data, error } = await getClient()
    .from(TABLE)
    .insert({
      name: input.name,
      contact: input.contact,
      symptoms: input.symptoms,
      preferred_date: input.preferredDate,
      preferred_time: input.preferredTime,
      status: "New",
    })
    .select()
    .single();
  if (error) throw error;
  return toEnquiry(data as Row);
}

export async function setEnquiryStatus(
  id: string,
  status: EnquiryStatus
): Promise<Enquiry[]> {
  const { error } = await getClient()
    .from(TABLE)
    .update({ status })
    .eq("id", dbId(id));
  if (error) throw error;
  return loadEnquiries();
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
