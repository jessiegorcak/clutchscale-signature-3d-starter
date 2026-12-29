"use client";

import { useState } from "react";
import { Calendar, CheckCircle2, ArrowRight } from "lucide-react";
import type { BrandTheme } from "@/config/themes";

interface ContactBookingCTAProps {
  theme: BrandTheme;
}

const SLOTS = ["Tomorrow · 10:00 AM", "Tomorrow · 2:00 PM", "Thu · 11:30 AM", "Fri · 3:00 PM"];

export function ContactBookingCTA({ theme }: ContactBookingCTAProps) {
  const { contact, colors } = theme;
  const [selectedSlot, setSelectedSlot] = useState(SLOTS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
      <div
        className="grid gap-10 rounded-3xl border p-6 backdrop-blur-xl sm:p-10 lg:grid-cols-2"
        style={{
          backgroundColor: colors.surface,
          borderColor: colors.border,
          boxShadow: "0 28px 80px -28px " + colors.glow,
        }}
      >
        <div className="flex flex-col justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: colors.accent }}>
              {contact.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: colors.text }}>
              {contact.title}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed" style={{ color: colors.textMuted }}>
              {contact.subtitle}
            </p>
          </div>

          <div className="mt-8 space-y-2 border-t pt-6 font-mono text-xs" style={{ borderColor: colors.border }}>
            <div style={{ color: colors.text }}>Direct: {contact.email}</div>
            <div style={{ color: colors.accent }}>{contact.responseTime}</div>
          </div>
        </div>

        <div>
          {submitted ? (
            <div
              className="flex h-full flex-col items-center justify-center rounded-2xl border p-8 text-center"
              style={{ borderColor: colors.accent, backgroundColor: "rgba(0,0,0,0.35)" }}
            >
              <CheckCircle2 className="h-10 w-10" style={{ color: colors.accent }} />
              <h3 className="mt-4 font-display text-xl font-semibold" style={{ color: colors.text }}>
                Slot Reserved: {selectedSlot}
              </h3>
              <p className="mt-2 max-w-sm text-sm" style={{ color: colors.textMuted }}>
                Thanks, {name}. A confirmation and brief prep link have been queued for {email}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setEmail("");
                  setNotes("");
                }}
                className="mt-6 rounded-full border px-4 py-2 text-xs font-medium"
                style={{ borderColor: colors.border, color: colors.text }}
              >
                Book another slot
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider" style={{ color: colors.textMuted }}>
                  <Calendar className="h-3.5 w-3.5" style={{ color: colors.accent }} />
                  Quick Slot Picker
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className="rounded-xl border px-3 py-2 text-left font-mono text-xs transition"
                      style={{
                        borderColor: selectedSlot === slot ? colors.accent : colors.border,
                        backgroundColor: selectedSlot === slot ? colors.accent + "1f" : "rgba(0,0,0,0.28)",
                        color: selectedSlot === slot ? colors.accent : colors.textMuted,
                      }}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium" style={{ color: colors.textMuted }}>
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Mercer"
                    className="mt-1 w-full rounded-xl border bg-black/30 px-3.5 py-2.5 text-sm outline-none focus:ring-1"
                    style={{ borderColor: colors.border, color: colors.text }}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium" style={{ color: colors.textMuted }}>
                    Work Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="mt-1 w-full rounded-xl border bg-black/30 px-3.5 py-2.5 text-sm outline-none focus:ring-1"
                    style={{ borderColor: colors.border, color: colors.text }}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-notes" className="block text-xs font-medium" style={{ color: colors.textMuted }}>
                  Project Goal / Timeline
                </label>
                <textarea
                  id="contact-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us what you're launching and your target launch date..."
                  className="mt-1 w-full rounded-xl border bg-black/30 px-3.5 py-2.5 text-sm outline-none focus:ring-1"
                  style={{ borderColor: colors.border, color: colors.text }}
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:brightness-110"
                style={{ backgroundColor: colors.accent, color: colors.accentText }}
              >
                Confirm Consultation
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
