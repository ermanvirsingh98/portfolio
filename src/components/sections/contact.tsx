"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "motion/react";
import {
  AlertCircle,
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  Download,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { ParticleField } from "@/components/effects/particle-field";
import { ScrollReveal } from "@/components/effects/scroll-reveal";
import { ResumeDownloadLink } from "@/components/shared/resume-download-link";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { getSiteConfig } from "@/lib/content";
import { submitContactForm } from "@/lib/contact-form";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { cn } from "@/lib/utils";

const fieldClass =
  "h-11 rounded-xl border-white/[0.1] bg-white/[0.04] px-4 text-white placeholder:text-white/30 focus-visible:border-blue-400/40 focus-visible:ring-blue-400/20";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email."),
  message: z.string().trim().min(10, "Message must be at least 10 characters."),
  website: z.string().max(0, "Bot detected."),
});

type ContactFormFields = z.infer<typeof contactSchema>;

export function ContactSection() {
  const site = getSiteConfig();
  const [submitState, setSubmitState] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const { copied, copy } = useCopyToClipboard();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormFields>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "", website: "" },
  });

  const onSubmit = async (values: ContactFormFields) => {
    setSubmitState("idle");
    setErrorMessage("");

    const result = await submitContactForm(site.email, {
      name: values.name,
      email: values.email,
      message: values.message,
    });

    if (result.ok) {
      setSubmitState("success");
      reset();
      setTimeout(() => setSubmitState("idle"), 5000);
      return;
    }

    setSubmitState("error");
    setErrorMessage(result.message);
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden bg-[#07070f] py-20 text-white md:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_20%_-10%,rgba(100,130,255,0.14),transparent)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_90%_100%,rgba(99,102,241,0.1),transparent)]" />
      <ParticleField contained className="opacity-25" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:items-start">
          <div>
            <ScrollReveal>
              <p className="ag-eyebrow">Contact</p>
              <h2 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
                Let&apos;s build{" "}
                <span className="ag-gradient-text">something great</span>
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-white/45">
                Have a project in mind, a role to discuss, or just want to say hello? Drop
                me a message — I typically respond within 24 hours.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="mt-8 space-y-3">
              <div className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-indigo-400/10 text-indigo-300">
                  <MapPin className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium tracking-wide text-white/35 uppercase">
                    Location
                  </p>
                  <p className="text-sm font-medium text-white">{site.location}</p>
                </div>
              </div>

              <div className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 transition-all duration-300 hover:border-white/[0.14] hover:bg-white/[0.06]">
                <a
                  href={`mailto:${site.email}`}
                  className="flex min-w-0 flex-1 items-center gap-4"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300">
                    <Mail className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium tracking-wide text-white/35 uppercase">
                      Email
                    </p>
                    <p className="truncate text-sm font-medium text-white group-hover:text-blue-200">
                      {site.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copy(site.email)}
                  className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-white/45 transition-colors hover:text-white"
                  aria-label={copied ? "Email copied" : "Copy email address"}
                >
                  {copied ? <Check className="size-4 text-emerald-400" /> : <Copy className="size-4" />}
                </button>
              </div>

              {site.calendlyUrl && (
                <a
                  href={site.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 transition-all duration-300 hover:border-white/[0.14] hover:bg-white/[0.06]"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                    <Calendar className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-medium tracking-wide text-white/35 uppercase">
                      Schedule
                    </p>
                    <p className="text-sm font-medium text-white group-hover:text-emerald-200">
                      Book a call
                    </p>
                  </div>
                  <ArrowUpRight className="size-4 shrink-0 text-white/25 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white/60" />
                </a>
              )}

              <ResumeDownloadLink
                className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 transition-all duration-300 hover:border-white/[0.14] hover:bg-white/[0.06]"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300">
                  <Download className="size-4" />
                </span>
                <div>
                  <p className="text-[11px] font-medium tracking-wide text-white/35 uppercase">
                    Résumé
                  </p>
                  <p className="text-sm font-medium text-white group-hover:text-violet-200">
                    Download PDF
                  </p>
                </div>
                <ArrowUpRight className="ml-auto size-4 shrink-0 text-white/25 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white/60" />
              </ResumeDownloadLink>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.08}>
            <div className="ag-glass relative overflow-hidden rounded-[1.75rem] border border-white/[0.08] p-6 sm:p-8">
              <div
                className="pointer-events-none absolute inset-0 opacity-50"
                aria-hidden
                style={{
                  background:
                    "radial-gradient(circle at 100% 0%, rgba(96,165,250,0.1), transparent 50%)",
                }}
              />

              <form
                className="relative space-y-5"
                onSubmit={handleSubmit(onSubmit)}
                noValidate
              >
                <div>
                  <p className="text-lg font-semibold tracking-[-0.02em] text-white">
                    Send a message
                  </p>
                  <p className="mt-1 text-sm text-white/40">
                    All fields are required. Messages go straight to my inbox.
                  </p>
                </div>

                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden
                  {...register("website")}
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-[11px] tracking-wide text-white/45 uppercase">
                      Name
                    </Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      aria-invalid={!!errors.name}
                      className={cn(fieldClass, errors.name && "border-red-400/50")}
                      {...register("name")}
                    />
                    {errors.name && (
                      <p className="text-xs text-red-300/90">{errors.name.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-[11px] tracking-wide text-white/45 uppercase">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@company.com"
                      aria-invalid={!!errors.email}
                      className={cn(fieldClass, errors.email && "border-red-400/50")}
                      {...register("email")}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-300/90">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-[11px] tracking-wide text-white/45 uppercase">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    rows={5}
                    placeholder="Tell me about your project, timeline, and goals…"
                    aria-invalid={!!errors.message}
                    className={cn(
                      fieldClass,
                      "h-auto min-h-[140px] resize-none py-3",
                      errors.message && "border-red-400/50"
                    )}
                    {...register("message")}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-300/90">{errors.message.message}</p>
                  )}
                </div>

                <AnimatePresence>
                  {submitState === "error" && errorMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      role="alert"
                      className="flex items-start gap-2 rounded-xl border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm text-red-100"
                    >
                      <AlertCircle className="mt-0.5 size-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  disabled={isSubmitting || submitState === "success"}
                  className={cn(
                    "ag-btn-glow relative w-full overflow-hidden sm:w-auto",
                    (isSubmitting || submitState === "success") && "pointer-events-none opacity-90"
                  )}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {isSubmitting ? (
                      <motion.span
                        key="sending"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Loader2 className="size-4 animate-spin" />
                        Sending…
                      </motion.span>
                    ) : submitState === "success" ? (
                      <motion.span
                        key="sent"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Check className="size-4" />
                        Message sent — thank you!
                      </motion.span>
                    ) : (
                      <motion.span
                        key="send"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Send className="size-4" />
                        Send message
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
