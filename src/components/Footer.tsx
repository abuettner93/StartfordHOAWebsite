import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 border-t hairline mt-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <p className="font-display text-4xl lg:text-5xl tracking-tightest leading-[0.95]">
              Stratford <span className="italic text-terracotta">Place</span>
            </p>
            <p className="eyebrow mt-3">A neighborhood in Pelham, Alabama</p>
            <p className="font-body text-sm mt-6 max-w-sm text-ink/70 dark:text-parchment/70 leading-relaxed">
              A quiet community organized as a homeowners association — stewarding the
              covenants, common spaces, and shared interests of our residents.
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow mb-4">Navigate</p>
            <ul className="space-y-2 font-body text-sm">
              <li><Link className="link-underline" to="/board">The Board</Link></li>
              <li><Link className="link-underline" to="/documents">Documents</Link></li>
              <li><Link className="link-underline" to="/calendar">Calendar</Link></li>
              <li><Link className="link-underline" to="/faq">FAQ</Link></li>
              <li><Link className="link-underline" to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="eyebrow mb-4">Correspondence</p>
            <p className="font-body text-sm text-ink/70 dark:text-parchment/70 leading-relaxed">
              For questions, ARC requests, or general inquiries, please reach the
              board through our <Link to="/contact" className="link-underline text-ink dark:text-parchment">contact page</Link>,
              or email{' '}
              <a href="mailto:board@stratfordplacepelham.org" className="link-underline text-ink dark:text-parchment break-all">
                board@stratfordplacepelham.org
              </a>
              .
            </p>
            <p className="font-body text-sm mt-4 text-ink/70 dark:text-parchment/70 leading-relaxed">
              Stratford Place HOA
              <br />
              PO Box 474
              <br />
              Pelham, AL 35124
            </p>
          </div>
        </div>
        <div className="editorial-rule mt-16 mb-6" />
        <div className="flex flex-col md:flex-row justify-between gap-4 font-mono text-[11px] uppercase tracking-widest text-ink/50 dark:text-parchment/50">
          <span>&copy; {year} Stratford Place Homeowners Association</span>
          <span>Pelham &middot; Shelby County &middot; Alabama</span>
        </div>
      </div>
    </footer>
  );
}
