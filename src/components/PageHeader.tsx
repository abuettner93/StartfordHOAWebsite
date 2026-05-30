import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  number?: string;
};

export default function PageHeader({ eyebrow, title, intro, number }: Props) {
  return (
    <section className="max-w-[1400px] mx-auto px-6 lg:px-12 pt-16 lg:pt-24 pb-12 lg:pb-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-baseline gap-4 mb-8"
      >
        {number && <span className="font-mono text-xs tracking-widest opacity-50">{number}</span>}
        <span className="editorial-rule flex-1 max-w-[140px]" />
        <span className="eyebrow">{eyebrow}</span>
      </motion.div>

      <div className="grid grid-cols-12 gap-6 items-end">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-12 lg:col-span-8 font-display text-[clamp(3rem,9vw,7.5rem)] tracking-tightest leading-[0.9]"
        >
          {title}
        </motion.h1>
        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-12 lg:col-span-4 font-body text-base lg:text-lg leading-relaxed text-ink/75 dark:text-parchment/75 lg:pb-4"
          >
            {intro}
          </motion.p>
        )}
      </div>
    </section>
  );
}
