"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
  Users,
} from "lucide-react";
import { ENQUIRY_TYPES, type EnquiryType } from "@/lib/validation/contact";
import { RESTAURANT_INFO } from "@/data/restaurant";

interface SuccessReceipt {
  id: string;
  referenceCode: string;
  createdAt: string;
  enquiryType: string;
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [enquiryType, setEnquiryType] = useState<EnquiryType>("General Question");
  const [partySize, setPartySize] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<SuccessReceipt | null>(null);

  const showBookingFields =
    enquiryType === "Group Booking" || enquiryType === "Catering & Events";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    setFieldErrors({});

    try {
      const payload = {
        name,
        email,
        phone,
        enquiryType,
        partySize: showBookingFields && partySize ? Number(partySize) : undefined,
        preferredDate: showBookingFields ? preferredDate : "",
        message,
        website,
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.fieldErrors && typeof data.fieldErrors === "object") {
          setFieldErrors(data.fieldErrors);
        }
        setErrorMessage(
          data.error || "Something went wrong. Please check your details and try again."
        );
        return;
      }

      setReceipt({
        id: data.id,
        referenceCode: data.referenceCode,
        createdAt: data.createdAt,
        enquiryType: data.enquiryType ?? enquiryType,
      });

      setName("");
      setEmail("");
      setPhone("");
      setPartySize("");
      setPreferredDate("");
      setMessage("");
      setWebsite("");
    } catch {
      setErrorMessage(
        "Unable to reach the server right now. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="relative bg-cream py-20 sm:py-28 scroll-mt-16">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left info column */}
        <div className="lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-herb">
            Get in Touch
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Ask a question or plan your visit
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Enquiring about allergens, dietary options, a group table, or a
            general question for Chris and Brandon? Send us a message and it
            will be saved straight to our enquiries inbox.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-start gap-3.5 rounded-2xl border border-border-warm bg-white p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-plaster text-navy">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-navy">Restaurant</p>
                <p className="text-xs text-muted sm:text-sm">
                  {RESTAURANT_INFO.address.full}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-2xl border border-border-warm bg-white p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-herb-soft text-herb">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-navy">
                  Group Bookings & Allergens
                </p>
                <p className="text-xs text-muted sm:text-sm">
                  Select an enquiry type on the form so we can respond with the
                  right details for your visit.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-2xl border border-border-warm bg-white p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy/8 text-navy">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-navy">
                  Stored Securely in MongoDB
                </p>
                <p className="text-xs text-muted sm:text-sm">
                  Every message receives a unique reference code. Staff can
                  review enquiries in the{" "}
                  <Link
                    href="/admin"
                    className="font-semibold text-navy underline decoration-navy/30 underline-offset-2 hover:decoration-navy"
                  >
                    protected admin inbox
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right form card */}
        <div className="lg:col-span-7">
          <div className="rounded-[2rem] border border-border-warm bg-white p-6 shadow-[0_20px_50px_-24px_rgba(22,41,61,0.18)] sm:p-9">
            {receipt ? (
              <div className="py-6 text-center sm:py-10">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-herb-soft text-herb">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-navy sm:text-3xl">
                  Message received!
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-muted sm:text-base">
                  Thanks for contacting The Big Bowl. Your{" "}
                  <strong className="font-semibold text-ink">
                    {receipt.enquiryType}
                  </strong>{" "}
                  has been saved securely to our database.
                </p>

                <div className="mx-auto mt-6 max-w-sm rounded-2xl border border-border-warm bg-plaster-light/70 p-4 text-left text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-muted">Reference</span>
                    <span className="font-mono font-bold text-navy">
                      {receipt.referenceCode}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-3">
                    <span className="text-muted">Submitted</span>
                    <span className="font-medium text-ink">
                      {new Date(receipt.createdAt).toLocaleString("en-GB", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </span>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-navy-soft"
                  >
                    Send Another Message
                  </button>
                  <Link
                    href="/admin"
                    className="rounded-full border border-navy/20 px-6 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-plaster-light"
                  >
                    View in Staff Inbox
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-navy/80">
                    Enquiry Type
                  </label>
                  <div
                    className="mt-2.5 grid grid-cols-2 gap-2.5"
                    role="group"
                    aria-label="Select enquiry type"
                  >
                    {ENQUIRY_TYPES.map((type) => {
                      const active = enquiryType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setEnquiryType(type)}
                          className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all sm:text-sm ${
                            active
                              ? "border-navy bg-navy text-cream shadow-xs"
                              : "border-border-warm bg-cream/60 text-navy hover:border-navy/40 hover:bg-plaster-light"
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold uppercase tracking-wider text-navy/80"
                    >
                      Your Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Hannah Patel"
                      className={`mt-1.5 w-full rounded-xl border bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-navy/20 ${
                        fieldErrors.name
                          ? "border-red-500"
                          : "border-border-warm focus:border-navy"
                      }`}
                    />
                    {fieldErrors.name && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold uppercase tracking-wider text-navy/80"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={`mt-1.5 w-full rounded-xl border bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-navy/20 ${
                        fieldErrors.email
                          ? "border-red-500"
                          : "border-border-warm focus:border-navy"
                      }`}
                    />
                    {fieldErrors.email && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-navy/80"
                    >
                      Phone <span className="font-normal text-muted">(optional)</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="07700 900000"
                      className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20"
                    />
                  </div>

                  {showBookingFields && (
                    <div>
                      <label
                        htmlFor="contact-party"
                        className="block text-xs font-bold uppercase tracking-wider text-navy/80"
                      >
                        Party Size <span className="font-normal text-muted">(approx.)</span>
                      </label>
                      <input
                        id="contact-party"
                        name="partySize"
                        type="number"
                        min={1}
                        max={60}
                        value={partySize}
                        onChange={(e) => setPartySize(e.target.value)}
                        placeholder="e.g. 6"
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20"
                      />
                    </div>
                  )}
                </div>

                {showBookingFields && (
                  <div>
                    <label
                      htmlFor="contact-date"
                      className="block text-xs font-bold uppercase tracking-wider text-navy/80"
                    >
                      Preferred Date{" "}
                      <span className="font-normal text-muted">(optional)</span>
                    </label>
                    <input
                      id="contact-date"
                      name="preferredDate"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream/40 px-4 py-3 text-sm text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold uppercase tracking-wider text-navy/80"
                  >
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how we can help — dietary needs, preferred time, or any questions about the menu..."
                    className={`mt-1.5 w-full resize-y rounded-xl border bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-navy/20 ${
                      fieldErrors.message
                        ? "border-red-500"
                        : "border-border-warm focus:border-navy"
                    }`}
                  />
                  {fieldErrors.message && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-cream shadow-sm transition-all hover:bg-navy-soft disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending enquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
