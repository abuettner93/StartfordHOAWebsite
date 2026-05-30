import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

const LINK_RE = /\[([^\]]+)\]\(([^)]+)\)/g;

export function renderRichText(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(LINK_RE)) {
    const start = m.index ?? 0;
    if (start > last) nodes.push(text.slice(last, start));
    const [, label, href] = m;
    const external = /^https?:\/\//i.test(href);
    nodes.push(
      external ? (
        <a
          key={i++}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline text-terracotta"
        >
          {label}
        </a>
      ) : (
        <Link key={i++} to={href} className="link-underline text-terracotta">
          {label}
        </Link>
      ),
    );
    last = start + m[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}
