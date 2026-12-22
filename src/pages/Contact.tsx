import { useState } from 'react';
import { motion } from 'framer-motion';
import PageHeader from '../components/PageHeader';

function encode(data: Record<string, string>) {
  return Object.keys(data)
    .map((key) => encodeURIComponent(key) + '=' + encodeURIComponent(data[key]))
    .join('&');
}

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  function update<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'contact', ...form }),
      });
      if (!res.ok) throw new Error('submit failed');
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }
  }

  return (
    <>
      <PageHeader
        number="07."
        eyebrow="Reach the Board"
        title={<>Get in <span className="italic text-terracotta">Touch</span>.</>}
        intro="Questions about the covenants, an ARC request, or something else? Send us a note — messages are reviewed regularly by the board."
      />

      <div className="editorial-rule max-w-[1400px] mx-auto" />

      <section className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-12 gap-10 lg:gap-16">
          <aside className="col-span-12 lg:col-span-4">
            <p className="eyebrow mb-4">Correspondence</p>
            <p className="font-display text-2xl lg:text-3xl leading-snug tracking-tight">
              A handwritten letter goes a long way — but this form is faster.
            </p>
            <div className="mt-10 space-y-6 font-body text-sm">
              <div>
                <p className="opacity-60">Community</p>
                <p className="font-display text-xl mt-1">Stratford Place HOA</p>
              </div>
              <div>
                <p className="opacity-60">Email</p>
                <p className="font-display text-xl mt-1 break-all">
                  <a href="mailto:board@stratfordplacepelham.org" className="link-underline">
                    board@stratfordplacepelham.org
                  </a>
                </p>
              </div>
              <div>
                <p className="opacity-60">Mailing address</p>
                <p className="font-display text-xl mt-1">
                  Stratford Place HOA
                  <br />
                  PO Box 474
                  <br />
                  Pelham, AL 35124
                </p>
              </div>
              <div>
                <p className="opacity-60">Response time</p>
                <p className="font-display text-xl mt-1">Typically within a week</p>
              </div>
            </div>
          </aside>

          <div className="col-span-12 lg:col-span-8">
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="border hairline p-10 lg:p-14"
              >
                <p className="eyebrow mb-4">Message received</p>
                <p className="font-display text-4xl lg:text-5xl tracking-tightest leading-[0.95]">
                  Thank you.
                </p>
                <p className="font-body text-base mt-6 max-w-md leading-relaxed text-ink/70 dark:text-parchment/70">
                  Your note has been delivered to the board. We'll be in touch as
                  soon as we can. In the meantime, feel free to browse the rest of
                  the site.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="btn-ghost mt-10"
                >
                  Send another
                </button>
              </motion.div>
            ) : (
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="space-y-8"
              >
                {/* Netlify Forms requirements */}
                <input type="hidden" name="form-name" value="contact" />
                <p className="hidden">
                  <label>
                    Don't fill this out: <input name="bot-field" />
                  </label>
                </p>

                <Field
                  label="Your name"
                  name="name"
                  value={form.name}
                  onChange={(v) => update('name', v)}
                  required
                />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(v) => update('email', v)}
                  required
                />
                <Field
                  label="Subject"
                  name="subject"
                  value={form.subject}
                  onChange={(v) => update('subject', v)}
                  required
                />
                <Field
                  label="Message"
                  name="message"
                  textarea
                  value={form.message}
                  onChange={(v) => update('message', v)}
                  required
                />

                {status === 'error' && (
                  <p className="font-body text-sm text-terracotta">
                    Something went wrong sending the message. Please try again in a
                    moment.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn-primary disabled:opacity-50"
                >
                  {status === 'submitting' ? 'Sending…' : 'Send Message'}
                  <span aria-hidden>&rarr;</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

type FieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  textarea?: boolean;
  required?: boolean;
};

function Field({ label, name, value, onChange, type = 'text', textarea, required }: FieldProps) {
  const id = `f-${name}`;
  const common =
    'w-full bg-transparent border-b hairline pb-3 pt-2 font-body text-lg focus:outline-none focus:border-terracotta transition-colors';
  return (
    <div>
      <label
        htmlFor={id}
        className="block font-mono text-[11px] tracking-widest uppercase opacity-60 mb-2"
      >
        {label}
        {required && <span className="text-terracotta ml-1">*</span>}
      </label>
      {textarea ? (
        <textarea
          id={id}
          name={name}
          rows={5}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          className={common}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          className={common}
        />
      )}
    </div>
  );
}
