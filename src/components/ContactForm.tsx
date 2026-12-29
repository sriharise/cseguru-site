'use client';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import { BookOpenText, GraduationCap, LoaderCircle, MessageCircle, Send } from 'lucide-react';
import ContactBanner from '@/components/ContactBanner';
import SocialIcons from '@/components/SocialIcons';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [token, setToken] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!token) return alert('Please complete the CAPTCHA');
    setLoading(true);

    try {
      const res = await fetch('/.netlify/functions/sendEmail', {
        method: 'POST',
        body: JSON.stringify({ ...form, token }),
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await res.json();
      if (data.success) setSubmitted(true);
        else alert(data.error || 'Something went wrong');
      } catch {
        alert('Something went wrong while sending the message.');
      } finally {
        setLoading(false);
      }
  };

  const contactOptions = [
    {
      icon: GraduationCap,
      title: 'Learning questions',
      description: 'Ask about topics, playlists, or finding a good place to start.',
    },
    {
      icon: BookOpenText,
      title: 'Topic suggestions',
      description: 'Let us know which computer science concepts you want to explore.',
    },
    {
      icon: MessageCircle,
      title: 'Teaching & collaboration',
      description: 'Teachers and fellow creators are welcome to get in touch.',
    },
  ];

  return (
    <section className="text-slate-200">
      <ContactBanner />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 py-8 sm:py-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        <aside className="flex flex-col justify-center px-1 sm:px-3">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-300">
            Get in touch
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Your next great question starts here.
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
            We love hearing from the people learning with us. Send a message and tell us what
            you&apos;re working on.
          </p>

          <ul className="mt-7 space-y-5">
            {contactOptions.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-700 bg-slate-900 text-amber-300">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-sm leading-5 text-slate-400">{description}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 border-t border-slate-800 pt-6">
            <p className="mb-3 text-sm font-medium text-slate-300">Find us on social media</p>
            <SocialIcons />
          </div>
        </aside>

        <div className="rounded-2xl border border-slate-700/80 bg-gradient-to-br from-slate-800/95 to-slate-900/95 p-1 shadow-xl shadow-black/20 sm:p-5">
          {submitted ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-5 py-10 text-center">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-emerald-400/10 text-emerald-300">
                <Send aria-hidden="true" className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-2xl font-bold text-white">Message sent!</h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-300">
                Thanks for reaching out. We appreciate you taking the time to write to us.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              aria-label="Contact CSE Guru"
              className="space-y-5 rounded-xl border border-slate-700/70 bg-slate-950/60 p-3 sm:p-6"
            >
              <div>
                <h2 className="text-xl font-bold text-white sm:text-2xl">Send us a message</h2>
                <p className="mt-1 text-sm leading-6 text-slate-400">
                  Fill in the form and we&apos;ll get back to you.
                </p>
              </div>

              {loading && (
                <p role="status" className="flex items-center gap-2 text-sm font-medium text-cyan-200">
                  <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" />
                  Sending your message...
                </p>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium text-slate-200">
                  Name
                  <input
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                    placeholder="Your name"
                    required
                  />
                </label>
                <label className="block text-sm font-medium text-slate-200">
                  Email
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                    placeholder="you@example.com"
                    required
                  />
                </label>
              </div>

              <label className="block text-sm font-medium text-slate-200">
                Message
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  className="mt-2 min-h-36 w-full resize-y rounded-lg border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                  placeholder="What would you like to talk about?"
                  required
                />
              </label>

              <div className="max-w-full overflow-x-auto">
                <ReCAPTCHA
                  sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ''}
                  onChange={setToken}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 font-semibold text-slate-950 transition hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 disabled:cursor-not-allowed disabled:bg-slate-600 disabled:text-slate-300 sm:w-auto"
              >
                {loading ? 'Sending...' : 'Send message'}
                {!loading && <Send aria-hidden="true" className="h-4 w-4" />}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
