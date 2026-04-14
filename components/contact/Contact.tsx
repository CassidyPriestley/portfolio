"use client";

import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { useState } from "react";
import { Header } from "../layout/Header";
import { FaArrowLeftLong } from "react-icons/fa6";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type DirectChannel = {
  label: string;
  value: string;
  href: string;
};

const directChannels: DirectChannel[] = [
  {
    label: "Email",
    value: "cmpriestley23@gmail.com",
    href: "mailto:cmpriestley23@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/CassidyPriestley",
    href: "https://github.com/CassidyPriestley",
  },
  // {
  //   label: "LinkedIn",
  //   value: "linkedin.com/in/yourhandle",
  //   href: "https://linkedin.com/in/yourhandle",
  // },
  {
    label: "Resume",
    value: "View Resume",
    href: "/CassidyPriestley-Resume.pdf",
  },
];

type ContactApiSuccess = {
  success: true;
};

type ContactApiError = {
  error: string;
};

export const Contact = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    e.preventDefault();

    setLoading(true);
    setSuccess(false);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload: ContactPayload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      subject: String(formData.get("subject") || ""),
      message: String(formData.get("message") || ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result: ContactApiSuccess | ContactApiError = await res.json();

      if (!res.ok) {
        setError(
          "error" in result
            ? result.error
            : "Transmission failed. Please try again later.",
        );
        return;
      }

      setSuccess(true);
      form.reset();
    } catch (err) {
      console.error("Contact submission error:", err);
      setError("Signal lost. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-[100dvh] px-4 pb-24 pt-10 md:px-10">
      <Header
        eyebrow="Mission Control Relay"
        title="Open Transmission"
        description="For collaborations, opportunities, or technical conversations, send a signal through the channel below."
      />

      <section className="relative mx-auto mt-10 max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={0.15}
            className="space-y-8"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-200/70">
                Communication Protocol
              </p>

              <p className="mt-4 max-w-md text-base leading-8 text-white/70">
                Available for software roles, freelance opportunities, and
                thoughtful technical collaboration. Clear signals usually get
                the fastest replies.
              </p>
            </div>

            <div className="space-y-5">
              <div className="border-b border-white/10 pb-4">
                <p className="text-xs uppercase tracking-[0.22em] text-white/40">
                  Best For
                </p>
                <p className="mt-2 text-white/80">
                  Frontend, full-stack, interactive UI, and creative technical
                  projects
                </p>
              </div>

              <div className="border-b border-white/10 pb-4">
                <p className="text-xs uppercase tracking-[0.22em] text-white/40">
                  Response Window
                </p>
                <p className="mt-2 text-white/80">
                  Typically within a few days
                </p>
              </div>

              <div className="pb-2">
                <p className="text-xs uppercase tracking-[0.22em] text-white/40">
                  Status
                </p>
                <p className="mt-2 text-white/80">
                  Open to opportunities and collaboration
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={0.25}
            className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-md md:p-8"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-200/70">
                  Transmission Console
                </p>
                <p className="mt-2 text-sm text-white/55">
                  Fill out the form below to make contact.
                </p>
              </div>

              <div className="hidden items-center gap-2 sm:flex">
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-300/80 shadow-[0_0_14px_rgba(103,232,249,0.7)]" />
                <span className="text-xs uppercase tracking-[0.2em] text-white/45">
                  Signal Active
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="text-xs uppercase tracking-[0.22em] text-white/45"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-cyan-300/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="text-xs uppercase tracking-[0.22em] text-white/45"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-cyan-300/40"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="text-xs uppercase tracking-[0.22em] text-white/45"
                >
                  Mission Type
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Opportunity, collaboration, project inquiry..."
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-cyan-300/40"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="text-xs uppercase tracking-[0.22em] text-white/45"
                >
                  Transmission
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={7}
                  required
                  placeholder="Tell me a bit about your project, role, or idea..."
                  className="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-cyan-300/40"
                />
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-end sm:justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-white/45">
                    Best for thoughtful inquiries and technical collaboration.
                  </p>

                  {success && (
                    <p className="text-sm text-cyan-300">
                      Signal received. I&apos;ll get back to you soon.
                    </p>
                  )}

                  {error && <p className="text-sm text-red-300">{error}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-full cursor-crosshair border border-white/20 bg-white/10 px-6 py-3 text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Transmitting..." : "Send Signal"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
        {/* FOOTER */}
        <div className="mt-10 flex justify-end">
          <Link
            href="/"
            className="px-5 flex items-center gap-2 mb-3 text-xs uppercase tracking-[0.35em] text-cyan-200/80 sm:text-sm cursor-crosshair"
          >
            <FaArrowLeftLong /> Back Home
          </Link>
        </div>
      </section>

      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
        custom={0.35}
        className="relative z-10 mx-auto mt-20 max-w-7xl"
      >
        <p className="text-[11px] uppercase tracking-[0.28em] text-cyan-200/70">
          Direct Channels
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {directChannels.map((channel) =>
            channel.label === "Resume" ? (
              <a
                key={channel.label}
                href={channel.href}
                download="CassidyPriestley-Resume.pdf"
                className="group border-b border-white/10 pb-4 transition cursor-crosshair"
              >
                <p className="text-xs uppercase tracking-[0.22em] text-white/40">
                  {channel.label}
                </p>
                <p className="mt-3 text-white/80 transition group-hover:text-white">
                  {channel.value}
                </p>
              </a>
            ) : (
              <Link
                key={channel.label}
                href={channel.href}
                target={channel.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  channel.href.startsWith("http")
                    ? "noreferrer noopener"
                    : undefined
                }
                className="group border-b border-white/10 pb-4 transition cursor-crosshair"
              >
                <p className="text-xs uppercase tracking-[0.22em] text-white/40">
                  {channel.label}
                </p>
                <p className="mt-3 text-white/80 transition group-hover:text-white cursor-crosshair">
                  {channel.value}
                </p>
              </Link>
            ),
          )}
        </div>
      </motion.section>
    </main>
  );
};
