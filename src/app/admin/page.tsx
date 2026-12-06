"use client";

import { useEffect, useMemo, useState } from "react";
import {
  formatDate,
  formatSubmitted,
  loadEnquiries,
  setEnquiryStatus,
  STATUS_STYLES,
  type Enquiry,
  type EnquiryStatus,
} from "@/lib/store";

const FILTERS: ("All" | EnquiryStatus)[] = ["All", "New", "Contacted", "Resolved"];

export default function AdminPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    setEnquiries(loadEnquiries());
    setLoaded(true);
  }, []);

  const counts = useMemo(() => {
    const c: Record<EnquiryStatus, number> = { New: 0, Contacted: 0, Resolved: 0 };
    for (const e of enquiries) c[e.status] += 1;
    return c;
  }, [enquiries]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enquiries
      .filter((e) => (filter === "All" ? true : e.status === filter))
      .filter((e) =>
        q === ""
          ? true
          : [e.name, e.contact, e.symptoms, e.id]
              .join(" ")
              .toLowerCase()
              .includes(q)
      )
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [enquiries, query, filter]);

  function changeStatus(id: string, status: EnquiryStatus) {
    setEnquiries(setEnquiryStatus(id, status));
  }

  if (!loaded) {
    return <p className="text-sm text-slate-500">Loading enquiries…</p>;
  }

  return (
    <section>
      <h1 className="text-2xl font-bold tracking-tight">Enquiries</h1>
      <p className="mt-1 text-sm text-slate-600">
        Review patient enquiries, update their status, and follow up by phone
        or WhatsApp.
      </p>

      <div className="mt-5 grid grid-cols-4 gap-2 text-center">
        {(
          [
            ["Total", enquiries.length],
            ["New", counts.New],
            ["Contacted", counts.Contacted],
            ["Resolved", counts.Resolved],
          ] as const
        ).map(([label, n]) => (
          <div
            key={label}
            className="rounded-lg bg-white px-2 py-3 shadow-sm ring-1 ring-slate-200"
          >
            <p className="text-xl font-bold">{n}</p>
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
              {label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, phone, symptoms or ID…"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
        />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-full px-3.5 py-1.5 text-sm font-semibold ${
              filter === f
                ? "bg-teal-700 text-white"
                : "bg-white text-slate-700 ring-1 ring-slate-300 hover:bg-slate-100"
            }`}
          >
            {f}
            {f !== "All" ? ` (${counts[f]})` : ` (${enquiries.length})`}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-6 rounded-xl bg-white p-6 text-center text-sm text-slate-500 shadow-sm ring-1 ring-slate-200">
          No enquiries match. Try a different search or filter.
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {visible.map((e) => (
            <li
              key={e.id}
              className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-bold">{e.name}</p>
                  <p className="text-xs text-slate-500">
                    {e.id} · {formatSubmitted(e.createdAt)}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[e.status]}`}
                >
                  {e.status}
                </span>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {e.symptoms}
              </p>
              <p className="mt-2 text-sm text-slate-600">
                {e.contact} · Preferred: {formatDate(e.preferredDate)},{" "}
                {e.preferredTime}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <label
                  htmlFor={`status-${e.id}`}
                  className="text-xs font-semibold text-slate-500"
                >
                  Update status:
                </label>
                <select
                  id={`status-${e.id}`}
                  value={e.status}
                  onChange={(ev) =>
                    changeStatus(e.id, ev.target.value as EnquiryStatus)
                  }
                  className="rounded-md border border-slate-300 bg-white px-2 py-1.5 text-sm outline-none focus:border-teal-600"
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Resolved">Resolved</option>
                </select>
                <button
                  type="button"
                  onClick={() => setOpenId(openId === e.id ? null : e.id)}
                  className="ml-auto text-xs font-semibold text-teal-700 hover:underline"
                >
                  {openId === e.id ? "Hide details" : "View details"}
                </button>
              </div>

              {openId === e.id && (
                <dl className="mt-3 space-y-1.5 rounded-lg bg-slate-50 p-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">Reference</dt>
                    <dd className="font-mono font-medium">{e.id}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">Submitted</dt>
                    <dd className="font-medium">{formatSubmitted(e.createdAt)}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">Preferred slot</dt>
                    <dd className="font-medium">
                      {formatDate(e.preferredDate)} · {e.preferredTime}
                    </dd>
                  </div>
                </dl>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
