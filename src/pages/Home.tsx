import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import announcements from '../content/announcements.json';
import type { Announcement } from '../content/types';
import { formatDate } from '../lib/format';
import SectionLabel from '../components/SectionLabel';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Home() {
  const recent = (announcements as Announcement[]).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-12 pt-12 lg:pt-24 pb-24 lg:pb-32 relative">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0}
          className="flex items-baseline gap-4 mb-10"
        >
          <span className="font-mono text-xs tracking-widest opacity-50">EST. PELHAM, AL</span>
          <span className="editorial-rule flex-1 max-w-[140px]" />
          <span className="eyebrow">Vol. I &middot; A Community Record</span>
        </motion.div>

        <div className="grid grid-cols-12 gap-6 items-end">
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={1}
            className="col-span-12 lg:col-span-9 font-display tracking-tightest leading-[0.88] text-[clamp(3.5rem,11vw,10.5rem)]"
          >
            Stratford
            <br />
            <span className="italic text-terracotta">Place.</span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={2}
            className="col-span-12 lg:col-span-3 font-body text-base lg:text-lg leading-relaxed text-ink/75 dark:text-parchment/75 max-w-xs lg:pb-6"
          >
            A homeowners association serving the residents of Stratford Place — a
            quiet neighborhood in Pelham, Alabama. Documents, board, calendar, all
            in one place.
          </motion.p>
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={3}
          className="flex flex-wrap gap-4 mt-16"
        >
          <Link to="/documents" className="btn-primary">
            Browse Documents
            <span aria-hidden>&rarr;</span>
          </Link>
          <Link to="/calendar" className="btn-ghost">
            Upcoming Events
          </Link>
          <Link to="/contact" className="btn-ghost">
            Contact the Board
          </Link>
        </motion.div>
      </section>

      <div className="editorial-rule max-w-[1400px] mx-auto" />

      {/* Welcome / about */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-12 py-24 lg:py-32">
        <SectionLabel number="I." title="From the Board" className="mb-12" />
        <div className="grid grid-cols-12 gap-6 lg:gap-12">
          <div className="col-span-12 lg:col-span-2 hidden lg:block">
            <p className="font-display text-7xl text-terracotta leading-none">W</p>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <p className="font-display text-3xl lg:text-4xl leading-snug tracking-tight">
              <span className="lg:hidden font-display text-7xl text-terracotta leading-none float-left mr-3 -mt-2">W</span>
              elcome to the digital home of the Stratford Place Homeowners
              Association — a small record of our community, kept current for the
              residents who call this neighborhood home.
            </p>
            <p className="font-body text-base lg:text-lg mt-8 leading-relaxed text-ink/75 dark:text-parchment/75 max-w-2xl">
              Here you'll find the governing covenants, our current board, a
              calendar of community events, and answers to questions we hear most
              often. If something is missing, the contact page is the best way to
              reach us.
            </p>
          </div>
          <aside className="col-span-12 lg:col-span-3 border-t lg:border-t-0 lg:border-l hairline pt-8 lg:pt-0 lg:pl-8">
            <p className="eyebrow mb-3">At a Glance</p>
            <dl className="space-y-4 font-body text-sm">
              <div>
                <dt className="opacity-60">Location</dt>
                <dd className="mt-1 font-display text-xl">Pelham, Alabama</dd>
              </div>
              <div>
                <dt className="opacity-60">County</dt>
                <dd className="mt-1 font-display text-xl">Shelby</dd>
              </div>
              <div>
                <dt className="opacity-60">Governance</dt>
                <dd className="mt-1 font-display text-xl">Resident-Elected Board</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <div className="editorial-rule max-w-[1400px] mx-auto" />

      {/* Announcements */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-12 py-24 lg:py-32">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div>
            <SectionLabel number="II." title="Latest" className="mb-6" />
            <h2 className="font-display text-5xl lg:text-7xl tracking-tightest leading-[0.95]">
              Announcements
            </h2>
          </div>
          <Link to="/calendar" className="link-underline font-body text-sm tracking-wide">
            See upcoming events &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
          {recent.map((a, i) => (
            <motion.article
              key={a.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: 0.08 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group border-t hairline pt-6"
            >
              <p className="font-mono text-[11px] tracking-widest uppercase opacity-60">
                {formatDate(a.date, { month: 'short', day: '2-digit', year: 'numeric' })}
              </p>
              <h3 className="font-display text-2xl lg:text-3xl mt-4 leading-tight tracking-tight">
                {a.title}
              </h3>
              <p className="font-body text-sm mt-4 leading-relaxed text-ink/70 dark:text-parchment/70">
                {a.body}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      <div className="editorial-rule max-w-[1400px] mx-auto" />

      {/* Quick links / pillars */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-12 py-24 lg:py-32">
        <SectionLabel number="III." title="Resident Resources" className="mb-12" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-ink/10 dark:bg-parchment/10 border hairline">
          {[
            {
              to: '/documents',
              n: 'i',
              title: 'Documents',
              body: 'Covenants, bylaws, ARC forms, meeting minutes.',
            },
            {
              to: '/board',
              n: 'ii',
              title: 'The Board',
              body: 'Meet the residents serving the community this term.',
            },
            {
              to: '/faq',
              n: 'iii',
              title: 'FAQ',
              body: 'Common questions about life in Stratford Place.',
            },
          ].map((c) => (
            <Link
              key={c.to}
              to={c.to}
              className="group bg-cream dark:bg-moss-dark p-8 lg:p-10 hover:bg-parchment dark:hover:bg-moss-deep/30 transition-colors"
            >
              <p className="font-mono text-xs opacity-50 mb-6">{c.n}.</p>
              <h3 className="font-display text-3xl lg:text-4xl tracking-tight">
                {c.title}
              </h3>
              <p className="font-body text-sm mt-4 text-ink/70 dark:text-parchment/70 leading-relaxed">
                {c.body}
              </p>
              <p className="mt-8 font-body text-xs uppercase tracking-widest text-terracotta inline-flex items-center gap-2 transition-transform group-hover:translate-x-1">
                Visit <span aria-hidden>&rarr;</span>
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
