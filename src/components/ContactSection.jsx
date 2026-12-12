import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "../data/portfolioData.js";

const QUICK_SCOPES = [
  "New Website / Web App Build",
  "Website Redesign",
  "E-Commerce / Order System",
  "Speed & SEO Optimization",
];

export default function ContactSection({ formState, onFormChange }) {
  const [watTime, setWatTime] = useState("");
  const [copyStatus, setCopyStatus] = useState("idle"); // "idle" | "copied" | "error"
  const [errors, setErrors] = useState({});
  const [formNotice, setFormNotice] = useState("");
  const copyTimerRef = useRef(null);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const subjectRef = useRef(null);
  const messageRef = useRef(null);

  const name = formState?.name ?? "";
  const email = formState?.email ?? "";
  const subject = formState?.subject ?? "";
  const message = formState?.message ?? "";

  const updateField = (field, value) => {
    if (onFormChange) {
      onFormChange((prev) => ({ ...prev, [field]: value }));
    }
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (formNotice) {
      setFormNotice("");
    }
  };

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: PROFILE.timezone || "Africa/Lagos",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date());
        setWatTime(`${formatted} (WAT)`);
      } catch {
        setWatTime("WAT");
      }
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }

    try {
      if (!navigator?.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(PROFILE.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }

    copyTimerRef.current = setTimeout(() => {
      setCopyStatus("idle");
    }, 2200);
  };

  const validateFields = () => {
    const nextErrors = {};

    if (!name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!subject.trim()) {
      nextErrors.subject = "Please enter or select a project scope.";
    }
    if (!message.trim()) {
      nextErrors.message = "Please enter your project details.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setFormNotice("Please fill in all required fields before sending.");
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.subject) subjectRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return false;
    }

    setFormNotice("");
    return true;
  };

  const buildFormattedBody = () => {
    return [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Scope: ${subject.trim()}`,
      "",
      message.trim(),
    ].join("\n");
  };

  const handleSendWhatsApp = (e) => {
    e.preventDefault();
    if (!validateFields()) return;

    const text = encodeURIComponent(buildFormattedBody());
    window.open(
      `https://wa.me/2347065024196?text=${text}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const handleSendEmail = (e) => {
    e.preventDefault();
    if (!validateFields()) return;

    const mailSubject = encodeURIComponent(
      `[Portfolio Inquiry] ${subject.trim()}`,
    );
    const mailBody = encodeURIComponent(buildFormattedBody());
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const getInputClassName = (hasError) =>
    `mt-1 w-full rounded-xl border bg-charcoal px-3.5 py-2.5 text-xs text-ink-light placeholder:text-ink-light-muted/65 outline-none transition-colors sm:text-sm ${
      hasError
        ? "border-red-400 focus:border-red-400"
        : "border-glass-border focus:border-[var(--color-accent)]"
    }`;

  return (
    <section
      id="contact"
      className="relative w-full border-t border-ash-line bg-cream py-12 md:py-16"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 md:px-12">
        {/* Compact Top Availability Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 flex flex-col justify-between gap-2.5 rounded-2xl border border-glass-border bg-glass px-4 py-3 shadow-sm backdrop-blur-md sm:flex-row sm:items-center sm:px-6"
        >
          <div className="flex items-center gap-2 text-xs font-medium text-ink">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-status" />
            </span>
            <span>
              Available for Full-Stack, Frontend &amp; Design Projects
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] text-ink-muted">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3 text-ink" />
              <span>{PROFILE.location}</span>
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-ink">
              <Clock className="h-3 w-3 text-status" />
              <span>{watTime}</span>
            </span>
          </div>
        </motion.div>

        {/* Compact Two-Column Hub */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-glass-border bg-glass p-5 shadow-md backdrop-blur-md sm:rounded-3xl sm:p-6 lg:col-span-5"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                <MessageSquare className="h-3.5 w-3.5" />
                <span>DIRECT CHANNELS</span>
              </div>

              <h2 className="mt-2 font-serif text-2xl font-normal leading-tight text-ink sm:text-3xl">
                Let&apos;s build something memorable.
              </h2>

              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                Reach out directly on any channel below to discuss a new site,
                redesign, or custom web app.
              </p>

              <div className="mt-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-glass-border bg-cream-card/60 p-2.5 sm:p-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]" />
                    <span className="truncate text-xs font-medium text-ink">
                      {PROFILE.email}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1 rounded-lg border border-glass-border bg-glass px-2 py-1 text-[10px] font-medium text-ink transition-colors hover:bg-charcoal hover:text-ink-light"
                    >
                      {copyStatus === "copied" ? (
                        <>
                          <Check className="h-3 w-3 text-status" />
                          <span>COPIED</span>
                        </>
                      ) : copyStatus === "error" ? (
                        <>
                          <AlertCircle className="h-3 w-3 text-[var(--color-accent)]" />
                          <span>FAILED</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>COPY</span>
                        </>
                      )}
                    </button>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="rounded-lg bg-charcoal px-2.5 py-1 text-[10px] font-semibold tracking-wider text-ink-light transition-colors hover:bg-charcoal-soft"
                    >
                      MAIL
                    </a>
                  </div>
                </div>

                <span className="sr-only" aria-live="polite">
                  {copyStatus === "copied"
                    ? "Email address copied to clipboard."
                    : copyStatus === "error"
                      ? "Unable to copy email automatically."
                      : ""}
                </span>

                <div className="flex items-center justify-between gap-2 rounded-xl border border-glass-border bg-cream-card/60 p-2.5 sm:p-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]" />
                    <span className="truncate text-xs font-medium text-ink">
                      {PROFILE.phoneIntl}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <a
                      href={PROFILE.phoneHref}
                      className="rounded-lg border border-glass-border bg-glass px-2 py-1 text-[10px] font-medium tracking-wider text-ink transition-colors hover:bg-charcoal hover:text-ink-light"
                    >
                      CALL
                    </a>
                    <a
                      href={PROFILE.smsHref}
                      className="rounded-lg border border-glass-border bg-glass px-2 py-1 text-[10px] font-medium tracking-wider text-ink transition-colors hover:bg-charcoal hover:text-ink-light"
                    >
                      SMS
                    </a>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 rounded-xl border border-glass-border bg-cream-card/60 p-2.5 sm:p-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <MessageCircle className="h-3.5 w-3.5 shrink-0 text-status" />
                    <span className="truncate text-xs font-medium text-ink">
                      {PROFILE.phoneDisplay}
                    </span>
                  </div>
                  <a
                    href={PROFILE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-green-600 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[var(--color-badge-icon)] transition-colors hover:bg-charcoal-soft"
                  >
                    <span>WHATSAPP</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            <p className="mt-4 border-t border-ash-line/70 pt-3 text-[11px] text-ink-muted">
              Typical response time: under 2 hours during WAT daytime hours.
            </p>
          </motion.div>

          {/* Right Column: Compact Message Inquiry Composer */}
          <motion.form
            noValidate
            onSubmit={handleSendWhatsApp}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.6,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="rounded-2xl border border-glass-border bg-glass p-5 shadow-md backdrop-blur-md sm:rounded-3xl sm:p-6 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)] sm:text-[11px]">
                PROJECT INQUIRY COMPOSER
              </span>
              <span className="text-[10px] text-ink-muted sm:text-[11px]">
                Instant WhatsApp or Email Dispatch
              </span>
            </div>

            {formNotice && (
              <div
                role="alert"
                className="mt-3 flex items-center gap-2 rounded-xl border border-red-400/50 bg-charcoal px-3.5 py-2.5 text-xs font-medium text-red-300"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                <span>{formNotice}</span>
              </div>
            )}

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted"
                >
                  Your Name *
                </label>
                <input
                  ref={nameRef}
                  id="inquiry-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="Alex Smith"
                  style={{ colorScheme: "dark" }}
                  className={getInputClassName(Boolean(errors.name))}
                />
                {errors.name && (
                  <p className="mt-1 text-[11px] font-medium text-red-500">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="inquiry-email"
                  className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted"
                >
                  Your Email *
                </label>
                <input
                  ref={emailRef}
                  id="inquiry-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="alex@company.com"
                  style={{ colorScheme: "dark" }}
                  className={getInputClassName(Boolean(errors.email))}
                />
                {errors.email && (
                  <p className="mt-1 text-[11px] font-medium text-red-500">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-3.5">
              <label
                htmlFor="inquiry-subject"
                className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted"
              >
                Subject / Scope *
              </label>
              <input
                ref={subjectRef}
                id="inquiry-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => updateField("subject", e.target.value)}
                placeholder="Select a scope below or type your own..."
                style={{ colorScheme: "dark" }}
                className={getInputClassName(Boolean(errors.subject))}
              />
              {errors.subject && (
                <p className="mt-1 text-[11px] font-medium text-red-500">
                  {errors.subject}
                </p>
              )}
              <div className="mt-2 flex flex-wrap gap-1.5">
                {QUICK_SCOPES.map((scope) => (
                  <button
                    key={scope}
                    type="button"
                    onClick={() => updateField("subject", scope)}
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium transition-colors ${
                      subject === scope
                        ? "border-charcoal bg-charcoal text-[var(--color-badge-icon)]"
                        : "border-glass-border bg-cream-card/50 text-ink-muted hover:text-ink"
                    }`}
                  >
                    {scope}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3.5">
              <label
                htmlFor="inquiry-message"
                className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted"
              >
                Message *
              </label>
              <textarea
                ref={messageRef}
                id="inquiry-message"
                rows={3}
                required
                value={message}
                onChange={(e) => updateField("message", e.target.value)}
                placeholder="Tell me about your project timeline, features, or business goals..."
                style={{ colorScheme: "dark" }}
                className={`resize-none leading-relaxed ${getInputClassName(Boolean(errors.message))}`}
              />
              {errors.message && (
                <p className="mt-1 text-[11px] font-medium text-red-500">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-green-600 px-5 py-2.5 text-xs font-semibold tracking-wide text-[var(--color-badge-icon)] shadow-md transition-colors hover:bg-charcoal-soft"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send via WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleSendEmail}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-glass-border bg-cream-card/70 px-5 py-2.5 text-xs font-medium tracking-wide text-ink transition-colors hover:bg-charcoal hover:text-ink-light"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Send via Email</span>
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
