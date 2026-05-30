import { motion } from 'framer-motion';
import events from '../content/events.json';
import type { Event } from '../content/types';
import PageHeader from '../components/PageHeader';
import { formatDateParts } from '../lib/format';

export default function Calendar() {
  const now = new Date();
  const items = (events as Event[])
    .map((e) => ({ ...e, _d: new Date(e.date) }))
    .filter((e) => e._d >= new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1))
    .sort((a, b) => a._d.getTime() - b._d.getTime());

  return (
    <>
      <PageHeader
        number="04."
        eyebrow="Gatherings & Meetings"
        title={<>The <span className="italic text-terracotta">Calendar</span>.</>}
        intro="Upcoming community events and meetings. A Google Calendar integration will replace this view once our community workspace is finalized."
      />

      <div className="editorial-rule max-w-[1400px] mx-auto" />

      <section className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20 lg:py-28">
        {items.length === 0 ? (
          <div className="border hairline p-12 text-center">
            <p className="font-display text-3xl">Nothing on the calendar just yet.</p>
            <p className="font-body text-sm mt-4 opacity-70">
              Check back soon — new events are posted as they're scheduled.
            </p>
          </div>
        ) : (
          <ul className="space-y-6 lg:space-y-10">
            {items.map((e, i) => {
              const parts = formatDateParts(e.date);
              return (
                <motion.li
                  key={`${e.date}-${e.title}`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-12 gap-6 lg:gap-10 border-t hairline pt-8 lg:pt-10"
                >
                  <div className="col-span-12 sm:col-span-3 lg:col-span-2">
                    <div className="inline-flex flex-col items-start border hairline p-4 lg:p-5 leading-none">
                      <span className="font-mono text-[10px] tracking-widest uppercase opacity-60">
                        {parts.month}
                      </span>
                      <span className="font-display text-5xl lg:text-6xl mt-2 text-terracotta tabular-nums">
                        {parts.day}
                      </span>
                      <span className="font-mono text-[10px] tracking-widest uppercase opacity-60 mt-2">
                        {parts.year}
                      </span>
                    </div>
                  </div>

                  <div className="col-span-12 sm:col-span-9 lg:col-span-10">
                    <div className="flex items-baseline gap-4 flex-wrap">
                      <p className="eyebrow">{e.time}</p>
                      <p className="font-mono text-[11px] tracking-widest uppercase opacity-50">
                        {e.location}
                      </p>
                    </div>
                    <h2 className="font-display text-3xl lg:text-5xl tracking-tight leading-tight mt-3">
                      {e.title}
                    </h2>
                    <p className="font-body text-sm lg:text-base mt-4 leading-relaxed text-ink/70 dark:text-parchment/70 max-w-2xl">
                      {e.description}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        )}

        <div className="mt-20 p-8 lg:p-10 border hairline bg-parchment/40 dark:bg-moss-deep/20">
          <p className="eyebrow mb-3">Coming Soon</p>
          <p className="font-display text-2xl lg:text-3xl tracking-tight leading-snug max-w-2xl">
            A live Google Calendar feed will appear here once our community workspace is set up — keeping this page in sync automatically.
          </p>
        </div>
      </section>
    </>
  );
}
