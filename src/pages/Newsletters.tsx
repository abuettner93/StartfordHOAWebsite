import { motion } from 'framer-motion';
import newsletters from '../content/newsletters.json';
import type { Newsletter } from '../content/types';
import PageHeader from '../components/PageHeader';
import { formatDate } from '../lib/format';

export default function Newsletters() {
  const items = [...(newsletters as Newsletter[])].sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  return (
    <>
      <PageHeader
        number="03."
        eyebrow="Community Updates"
        title={<>The <span className="italic text-terracotta">Newsletter</span>.</>}
        intro="Periodic updates from the board — recapping recent events, sharing what's ahead, and keeping residents in the loop."
      />

      <div className="editorial-rule max-w-[1400px] mx-auto" />

      <section className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20 lg:py-28">
        {items.length === 0 ? (
          <p className="font-body text-base text-ink/70 dark:text-parchment/70 max-w-2xl">
            No newsletters published yet. Check back soon.
          </p>
        ) : (
          <ul className="divide-y hairline border-y hairline">
            {items.map((n, i) => (
              <motion.li
                key={n.file}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="group py-10 lg:py-14"
              >
                <div className="grid grid-cols-12 gap-4 lg:gap-8 items-start">
                  <div className="col-span-12 lg:col-span-2">
                    <p className="font-mono text-[11px] tracking-widest uppercase opacity-60">
                      {formatDate(n.date, { month: 'short', day: '2-digit', year: 'numeric' })}
                    </p>
                    <p className="font-mono text-xs tracking-widest opacity-40 mt-2">
                      {String(items.length - i).padStart(2, '0')}
                    </p>
                  </div>

                  <div className="col-span-12 lg:col-span-7">
                    <h2 className="font-display text-3xl lg:text-5xl tracking-tight leading-tight">
                      {n.title}
                    </h2>
                    <p className="font-body text-base lg:text-lg mt-4 leading-relaxed text-ink/75 dark:text-parchment/75 max-w-2xl">
                      {n.summary}
                    </p>
                    {n.highlights && n.highlights.length > 0 && (
                      <ul className="mt-6 space-y-2">
                        {n.highlights.map((h) => (
                          <li
                            key={h}
                            className="font-body text-sm text-ink/70 dark:text-parchment/70 flex gap-3"
                          >
                            <span className="font-mono text-terracotta">&mdash;</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="col-span-12 lg:col-span-3 flex lg:justify-end">
                    <a
                      href={n.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-body text-xs uppercase tracking-widest text-terracotta border border-terracotta/40 px-5 py-3 transition-all hover:bg-terracotta hover:text-cream"
                    >
                      Read PDF <span aria-hidden>&rarr;</span>
                    </a>
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
        )}

        <p className="mt-10 font-body text-sm text-ink/60 dark:text-parchment/60 max-w-2xl">
          Want to suggest something for the next newsletter? Reach out via the
          contact page.
        </p>
      </section>
    </>
  );
}
