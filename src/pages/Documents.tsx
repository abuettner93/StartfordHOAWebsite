import { motion } from 'framer-motion';
import docs from '../content/documents.json';
import type { Document } from '../content/types';
import PageHeader from '../components/PageHeader';

export default function Documents() {
  const documents = (docs as Document[]).filter((d) => !d.hidden);

  return (
    <>
      <PageHeader
        number="02."
        eyebrow="Governing & Reference Materials"
        title={<>The <span className="italic text-terracotta">Record</span>.</>}
        intro="Covenants, bylaws, forms, and meeting minutes — the documents that govern and inform life in Stratford Place."
      />

      <div className="editorial-rule max-w-[1400px] mx-auto" />

      <section className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20 lg:py-28">
        <ul className="divide-y hairline border-y hairline">
          {documents.map((doc, i) => (
            <motion.li
              key={doc.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <a
                href={doc.file}
                target="_blank"
                rel="noopener noreferrer"
                className="grid grid-cols-12 gap-4 lg:gap-8 items-center py-8 lg:py-10 px-2 lg:px-4 transition-colors hover:bg-parchment/60 dark:hover:bg-moss-deep/20"
              >
                <span className="col-span-2 lg:col-span-1 font-mono text-xs tracking-widest opacity-50">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="col-span-10 lg:col-span-7">
                  <h2 className="font-display text-2xl lg:text-4xl tracking-tight leading-tight">
                    {doc.title}
                  </h2>
                  <p className="font-body text-sm lg:text-base mt-2 text-ink/65 dark:text-parchment/65 max-w-xl leading-relaxed">
                    {doc.description}
                  </p>
                  {doc.note && (
                    <p className="font-body text-xs lg:text-sm mt-3 text-ink/55 dark:text-parchment/55 max-w-xl leading-relaxed italic">
                      {doc.note}
                    </p>
                  )}
                </div>
                <div className="col-span-6 lg:col-span-2 font-mono text-[11px] tracking-widest uppercase opacity-60">
                  <p>Updated</p>
                  <p className="mt-1 text-ink dark:text-parchment opacity-100">{doc.updated}</p>
                </div>
                <div className="col-span-6 lg:col-span-2 flex justify-end">
                  <span className="inline-flex items-center gap-2 font-body text-xs uppercase tracking-widest text-terracotta border border-terracotta/40 px-4 py-2 transition-all group-hover:bg-terracotta group-hover:text-cream">
                    Open PDF <span aria-hidden>&rarr;</span>
                  </span>
                </div>
              </a>
            </motion.li>
          ))}
        </ul>

        <p className="mt-10 font-body text-sm text-ink/60 dark:text-parchment/60 max-w-2xl">
          Looking for a document not listed here? Reach out via the contact page
          and we'll do our best to help.
        </p>
      </section>
    </>
  );
}
