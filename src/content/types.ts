export type BoardMember = { name: string; role: string };

export type Announcement = { date: string; title: string; body: string };

export type FAQItem = { q: string; a: string };
export type FAQCategory = { category: string; items: FAQItem[] };

export type Document = {
  title: string;
  description: string;
  file: string;
  size: string;
  updated: string;
  hidden?: boolean;
};
