import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import board from '../content/board.json';
import type { BoardMember } from '../content/types';
import PageHeader from '../components/PageHeader';

export default function Board() {
  const members = board as BoardMember[];

  return (
    <>
      <PageHeader
        number="06."
        eyebrow="Stewards of the Community"
        title={<>The <span className="italic text-terracotta">Board</span>.</>}
        intro="Residents elected by their neighbors to keep the community's covenants, finances, and shared spaces in good order."
      />

      <div className="editorial-rule max-w-[1400px] mx-auto" />

      <section className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-ink/10 dark:bg-parchment/10 border hairline">
          {members.map((m, i) => (
            <motion.article
              key={`${m.role}-${i}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-cream dark:bg-moss-dark p-8 lg:p-10 flex flex-col gap-8 min-h-[280px] transition-colors hover:bg-parchment dark:hover:bg-moss-deep/30"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs tracking-widest opacity-50">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="w-10 h-10 rounded-full border hairline flex items-center justify-center font-display text-terracotta text-xl">
                  {m.name.charAt(0)}
                </span>
              </div>
              <div className="mt-auto">
                <p className="eyebrow mb-3">{m.role}</p>
                <h2 className="font-display text-3xl lg:text-4xl tracking-tight leading-tight">
                  {m.name}
                </h2>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-10 font-body text-sm text-ink/60 dark:text-parchment/60 max-w-2xl">
          Board terms and roles are set by our bylaws. To reach the board on a
          specific matter, please use the{' '}
          <Link to="/contact" className="link-underline text-terracotta">contact page</Link>{' '}
          or email{' '}
          <a href="mailto:board@stratfordplacepelham.org" className="link-underline text-terracotta break-all">
            board@stratfordplacepelham.org
          </a>
          . Mail can be sent to Stratford Place HOA, PO Box 474, Pelham, AL 35124.
        </p>
      </section>
    </>
  );
}
