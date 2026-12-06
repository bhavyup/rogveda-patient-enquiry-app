"use client";

import { useEffect, useState } from "react";
import { addEnquiry, type Enquiry } from "@/lib/store";

const TIME_SLOTS = [
  "Morning (9 AM - 12 PM)",
  "Afternoon (12 PM - 4 PM)",
  "Evening (4 PM - 7 PM)",
];

export default function PatientPage() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<Enquiry | null>(null);
  const [submitError, setSubmitError] = useState("");
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError("");
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Please enter your full name.";
    const digits = contact.replace(/\D/g, "");
    if (!contact.trim()) next.contact = "Please enter your phone or WhatsApp number.";
    else if (digits.length < 10) next.contact = "Please enter a valid 10-digit number.";
    if (!symptoms.trim()) next.symptoms = "Please describe your symptoms or enquiry.";
    if (!preferredDate) next.preferredDate = "Please pick a preferred date.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    try {
      const entry = await addEnquiry({
        name: name.trim(),
        contact: contact.trim(),
        symptoms: symptoms.trim(),
        preferredDate,
        preferredTime,
      });
      setSubmitted(entry);
    } catch {
      setSubmitError(
        "Could not save your enquiry. Please check your connection and try again."
      );
    }
  }

  function resetForm() {
    setName("");
    setContact("");
    setSymptoms("");
    setPreferredDate("");
    setPreferredTime(TIME_SLOTS[0]);
    setErrors({});
    setSubmitted(null);
  }

  if (submitted) {
    return (
      <section className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-700">
          ✓
        </div>
        <h1 className="mt-4 text-center text-xl font-bold text-slate-900">
          Enquiry received, {submitted.name.split(" ")[0]}.
        </h1>
        <p className="mt-2 text-center text-sm text-slate-600">
          Your reference ID is{" "}
          <span className="font-mono font-semibold text-slate-900">
            {submitted.id}
          </span>
          . The care team will contact you on {submitted.contact} to confirm
          your slot.
        </p>
        <dl className="mt-5 space-y-2 rounded-lg bg-slate-50 p-4 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-slate-500">Preferred date</dt>
            <dd className="font-medium text-slate-900">{submitted.preferredDate}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-slate-500">Preferred time</dt>
            <dd className="font-medium text-slate-900">{submitted.preferredTime}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-slate-500">Status</dt>
            <dd className="font-medium text-slate-900">New — awaiting review</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={resetForm}
          className="mt-6 w-full rounded-lg bg-teal-700 px-4 py-3 text-sm font-semibold text-white hover:bg-teal-800"
        >
          Submit another enquiry
        </button>
      </section>
    );
  }

  return (
    <section>
      <h1 className="text-2xl font-bold tracking-tight">Book a consultation</h1>
      <p className="mt-1 text-sm leading-relaxed text-slate-600">
        Tell us what you need help with and when suits you. The ROG Health
        care team reviews every enquiry and confirms your slot by phone or
        WhatsApp.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-6 space-y-5 rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-6"
        noValidate
      >
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-slate-900">
            Full name *
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Priya Nair"
            autoComplete="name"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 text-slate-900 placeholder:text-slate-400"
          />
          {errors.name && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact" className="block text-sm font-semibold text-slate-900">
            Phone / WhatsApp number *
          </label>
          <input
            id="contact"
            type="tel"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="e.g. +91 98765 43210"
            autoComplete="tel"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 text-slate-900 placeholder:text-slate-400"
          />
          {errors.contact && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.contact}</p>
          )}
        </div>

        <div>
          <label htmlFor="symptoms" className="block text-sm font-semibold text-slate-900">
            Symptoms or enquiry *
          </label>
          <textarea
            id="symptoms"
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            placeholder="Describe your symptoms, or what you would like to ask the doctor."
            rows={4}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 text-slate-900 placeholder:text-slate-400"
          />
          {errors.symptoms && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.symptoms}</p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="preferredDate" className="block text-sm font-semibold text-slate-900">
              Preferred date *
            </label>
            <input
              id="preferredDate"
              type="date"
              min={today}
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 text-slate-900 placeholder:text-slate-400"
            />
            {errors.preferredDate && (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.preferredDate}</p>
            )}
          </div>

          <div>
            <label htmlFor="preferredTime" className="block text-sm font-semibold text-slate-900">
              Preferred time *
            </label>
            <select
              id="preferredTime"
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 text-slate-900 placeholder:text-slate-400"
            >
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-teal-700 px-4 py-3 text-base font-semibold text-white hover:bg-teal-800"
        >
          Submit enquiry
        </button>
        {submitError && (
          <p className="text-center text-xs font-medium text-red-600">
            {submitError}
          </p>
        )}
        <p className="text-center text-xs text-slate-500">
          Your details are only used to arrange your consultation.
        </p>
      </form>
    </section>
  );
}
