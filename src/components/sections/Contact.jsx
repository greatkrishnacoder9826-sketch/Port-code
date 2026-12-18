import { useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2, Mail, Send } from 'lucide-react';
import {
  CONTACT_SECTION_CONTENT,
  SOCIAL_LINKS,
  WEB3FORMS_ACCESS_KEY,
  WEB3FORMS_ENDPOINT,
} from '../../data/contact';
import { gsap } from '../../lib/gsap';
import BentoCard from '../ui/BentoCard';
import GitHubIcon from '../ui/GitHubIcon';
import LinkedInIcon from '../ui/LinkedInIcon';

const SOCIAL_ICON_MAP = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  email: Mail,
};

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
  botcheck: '',
};

/**
 * Contact section with Web3Forms email delivery, glowing focus states,
 * social links card, and GSAP ScrollTrigger entrance.
 */
export default function Contact() {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-contact-header]', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('[data-contact-card]', {
        y: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.16,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-contact-grid]',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (errorMessage) setErrorMessage('');
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage || isSubmitting) {
      return;
    }

    // Honeypot spam guard
    if (formData.botcheck) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Portfolio Message from ${trimmedName}`,
          from_name: 'Krishna Portfolio',
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to send message right now. Please try again.');
      }

      setSubmittedName(trimmedName);
      setFormData(INITIAL_FORM);
    } catch (error) {
      setErrorMessage(
        error instanceof Error && error.message
          ? error.message
          : 'Network error while sending message. Please try again or email directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    'w-full rounded-xl border border-white/10 bg-[#09090b]/85 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 transition-all duration-300 focus:border-emerald-400/60 focus:bg-[#09090b] focus:outline-none focus:ring-2 focus:ring-emerald-400/20 focus:shadow-[0_0_24px_-6px_rgba(16,185,129,0.45)] disabled:cursor-not-allowed disabled:opacity-60';

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full px-4 py-24 sm:px-6 sm:py-28 lg:px-8"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/[0.045] blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-12 max-w-2xl">
          <p
            data-contact-header
            className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.9)]" />
            {CONTACT_SECTION_CONTENT.eyebrow}
          </p>
          <h2
            data-contact-header
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
          >
            {CONTACT_SECTION_CONTENT.heading}
          </h2>
          <p
            data-contact-header
            className="mt-3.5 text-sm leading-relaxed text-zinc-400 sm:text-base"
          >
            {CONTACT_SECTION_CONTENT.subtitle}
          </p>
        </div>

        {/* Contact Grid */}
        <div data-contact-grid className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Contact Form Card */}
          <BentoCard data-contact-card className="lg:col-span-7">
            {submittedName ? (
              <div className="flex min-h-[20rem] flex-col items-center justify-center text-center">
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-500/12 text-emerald-300 shadow-[0_0_28px_-6px_rgba(16,185,129,0.5)]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Message Sent, {submittedName}!
                </h3>
                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-zinc-400">
                  Your message has been delivered to my inbox. I&apos;ll get back to you as soon as
                  possible.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedName('')}
                  className="mt-6 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-zinc-100 transition-all duration-300 hover:border-emerald-400/45 hover:bg-emerald-500/12 hover:text-emerald-200"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Hidden Honeypot against automated bots */}
                <input
                  type="text"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.botcheck}
                  onChange={handleChange}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      disabled={isSubmitting}
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={inputBaseClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      disabled={isSubmitting}
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={inputBaseClass}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    disabled={isSubmitting}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, AI workflow, or idea..."
                    className={`${inputBaseClass} resize-none`}
                  />
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs leading-relaxed text-rose-200 sm:text-sm"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_0_28px_-4px_rgba(16,185,129,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_38px_0px_rgba(6,182,212,0.65)] focus:outline-none focus:ring-2 focus:ring-emerald-400/60 focus:ring-offset-2 focus:ring-offset-[#121215] disabled:pointer-events-none disabled:opacity-70 sm:w-auto sm:text-base"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </BentoCard>

          {/* Direct Social / Contact Links Card */}
          <BentoCard data-contact-card className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-6">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  <span>Open to AI &amp; Web Collaborations</span>
                </div>

                <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                  Direct Channels
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Prefer reaching out directly? Connect with me on GitHub, LinkedIn, or send an
                  email anytime.
                </p>
              </div>

              <div className="space-y-3">
                {SOCIAL_LINKS.map((item) => {
                  const Icon = SOCIAL_ICON_MAP[item.id] ?? Mail;

                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      target={item.isExternal ? '_blank' : undefined}
                      rel={item.isExternal ? 'noopener noreferrer' : undefined}
                      className="group/link flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-zinc-950/60 px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/40 hover:bg-emerald-500/[0.07] hover:shadow-[0_0_24px_-8px_rgba(16,185,129,0.45)]"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors duration-300 group-hover/link:border-emerald-400/35 group-hover/link:text-emerald-300">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="font-display text-sm font-semibold text-white">
                              {item.label}
                            </p>
                            {item.isPlaceholder && (
                              <span className="rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-400">
                                Placeholder
                              </span>
                            )}
                          </div>
                          <p className="truncate text-xs text-zinc-400">{item.handle}</p>
                        </div>
                      </div>

                      <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-all duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-emerald-300" />
                    </a>
                  );
                })}
              </div>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
