import { useState } from 'react';
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Twitter,
  Phone,
  Mail,
  Send,
  Calendar,
  Quote,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { trackVisitorAction } from '@/lib/visitorTracker';

const ContactSection = () => {
  const [contactOpen, setContactOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus('idle');

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch('https://formspree.io/f/xgolewjz', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatus('success');
        trackVisitorAction('Sent Contact Message');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 lg:py-20 bg-[#070913]">
      <div className="container mx-auto">
        {/* 3-Column Closing Band Matching Reference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Column 1: Let's Work Together */}
          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#818CF8] mb-3">
              LET&apos;S WORK TOGETHER
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
              Have a project in mind?
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Available for remote internships, freelance contracts, and junior
              full-stack developer roles. Let&apos;s create something meaningful
              together.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setStatus('idle');
                  trackVisitorAction('Opened Contact Form');
                  setContactOpen(true);
                }}
                className="btn-indigo"
              >
                Get in Touch
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href="https://calendly.com/enochbobo28/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-dark"
              >
                <Calendar className="w-4 h-4 text-[#818CF8]" />
                Book a Call
              </a>
            </div>
          </div>

          {/* Column 2: Engineering Spotlight Card (Honest verified milestone — zero fake testimonials) */}
          <div className="lg:col-span-5">
            <div className="surface-card p-6 relative">
              <Quote className="w-7 h-7 text-[#6366F1]/55 mb-3" />
              <p className="text-sm text-slate-300 leading-relaxed mb-5">
                &ldquo;From leading the backend of Redeemer&apos;s University&apos;s
                2026 digital voting platform with SHA-256 hash-chain audit logs
                to shipping AI-integrated SaaS apps solo, I focus on clean
                engineering, security, and polished user experience.&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-white/[0.07]">
                <img
                  src="/profile.png"
                  alt="Agboola Enoch"
                  className="w-10 h-10 rounded-full object-cover object-top border border-primary/40"
                />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Agboola Enoch Aduragbemi
                  </p>
                  <p className="text-xs text-slate-400">
                    Full-Stack &amp; AI Developer · Nigeria (WAT, UTC+1)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Follow Me & Direct Contact */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#818CF8] mb-4">
              FOLLOW ME
            </p>

            <div className="flex items-center gap-3 mb-6">
              {[
                {
                  icon: Github,
                  href: 'https://github.com/ITZBOBO',
                  label: 'GitHub',
                },
                {
                  icon: Linkedin,
                  href: 'https://www.linkedin.com/in/enoch-agboola-239aa1293',
                  label: 'LinkedIn',
                },
                {
                  icon: Twitter,
                  href: 'https://x.com/b0b02824',
                  label: 'X / Twitter',
                },
                {
                  icon: Phone,
                  href: 'https://wa.me/2349052548681',
                  label: 'WhatsApp',
                },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/[0.09] flex items-center justify-center text-slate-300 hover:text-white hover:border-primary/50 hover:bg-primary/15 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            <div className="space-y-3 text-sm">
              <a
                href="mailto:enochbobo28@gmail.com"
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#818CF8] shrink-0" />
                <span>enochbobo28@gmail.com</span>
              </a>

              <a
                href="tel:+2349052548681"
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#818CF8] shrink-0" />
                <span>+234 905 254 8681</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Contact Form Modal */}
      <Dialog open={contactOpen} onOpenChange={setContactOpen}>
        <DialogContent className="max-w-lg bg-[#0D1224] border border-white/[0.12] text-white">
          <DialogHeader>
            <DialogTitle className="font-display text-xl font-bold text-white">
              Send me a message
            </DialogTitle>
            <DialogDescription className="text-slate-400 text-sm">
              Share details about your role, project, or collaboration. I
              typically reply within 24 hours.
            </DialogDescription>
          </DialogHeader>

          {status === 'success' ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6 text-emerald-400" />
              </div>
              <h4 className="font-display text-lg font-semibold text-white">
                Message Sent!
              </h4>
              <p className="text-sm text-slate-400 max-w-sm mx-auto">
                Thanks for reaching out—I&apos;ve received your note and will get
                back to you shortly.
              </p>
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                className="btn-indigo mt-2"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 mt-2">
              <input
                type="hidden"
                name="_subject"
                value="New message from ITZBOBO portfolio"
              />

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Jane Doe"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#080B16] border border-white/[0.1] text-sm text-white placeholder:text-slate-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Email <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="jane@company.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#080B16] border border-white/[0.1] text-sm text-white placeholder:text-slate-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-slate-300 mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Internship, freelance project, or full-stack role"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#080B16] border border-white/[0.1] text-sm text-white placeholder:text-slate-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300 mb-1.5"
                >
                  Message <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell me about what you're building or the role you're hiring for..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#080B16] border border-white/[0.1] text-sm text-white placeholder:text-slate-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors resize-none"
                />
              </div>

              {status === 'error' && (
                <div className="flex items-center gap-2 text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 px-3 py-2 rounded-lg">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>
                    Could not send right now. Please email{' '}
                    <a
                      href="mailto:enochbobo28@gmail.com"
                      className="underline font-medium"
                    >
                      enochbobo28@gmail.com
                    </a>{' '}
                    directly.
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-indigo w-full py-3 disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ContactSection;
