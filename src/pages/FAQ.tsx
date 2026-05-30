import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import faq from '../content/faq.json';
import type { FAQCategory } from '../content/types';
import PageHeader from '../components/PageHeader';
import { renderRichText } from '../lib/richText';

export default function FAQ() {
  const categories = faq as FAQCategory[];
  const [open, setOpen] = useState<string | null>(`0-0`);

  return (
    <>
      <PageHeader
        number="05."
        eyebrow="Questions, Answered"
        title={<>The <span className="italic text-terracotta">FAQ</span>.</>}
        intro="A growing collection of answers to the questions we hear most often from residents and new neighbors."
      />

      <div className="editorial-rule max-w-[1400px] mx-auto" />

      <section className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-12 gap-10 lg:gap-16">
          {categories.map((cat, ci) => (
            <div key={cat.category} className="col-span-12">
              <div className="grid grid-cols-12 gap-6 lg:gap-12">
                <div className="col-span-12 lg:col-span-4">
                  <p className="font-mono text-xs tracking-widest opacity-50">
                    {String(ci + 1).padStart(2, '0')} / {String(categories.length).padStart(2, '0')}
                  </p>
                  <h2 className="font-display text-4xl lg:text-5xl tracking-tightest leading-[0.95] mt-4">
                    {cat.category}
                  </h2>
                </div>

                <ul className="col-span-12 lg:col-span-8 border-t hairline">
                  {cat.items.map((item, ii) => {
                    const id = `${ci}-${ii}`;
                    const isOpen = open === id;
                    return (
                      <li key={id} className="border-b hairline">
                        <button
                          onClick={() => setOpen(isOpen ? null : id)}
                          className="w-full flex items-start gap-6 py-6 text-left group"
                          aria-expanded={isOpen}
                        >
                          <span
                            className={`font-display text-2xl text-terracotta transition-transform duration-300 ${
                              isOpen ? 'rotate-45' : ''
                            }`}
                            aria-hidden
                          >
                            +
                          </span>
                          <span className="flex-1 font-display text-xl lg:text-2xl tracking-tight leading-snug">
                            {item.q}
                          </span>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <p className="pl-12 pr-2 pb-8 font-body text-base leading-relaxed text-ink/75 dark:text-parchment/75 max-w-2xl">
                                {renderRichText(item.a)}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  })}
                </ul>
              </div>
              {ci < categories.length - 1 && (
                <div className="editorial-rule mt-16" />
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
