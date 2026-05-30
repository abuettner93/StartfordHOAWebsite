import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="max-w-[1400px] mx-auto px-6 lg:px-12 py-32 lg:py-48">
      <p className="eyebrow mb-6">Error 404</p>
      <h1 className="font-display text-[clamp(4rem,14vw,12rem)] tracking-tightest leading-[0.85]">
        Off the <span className="italic text-terracotta">map</span>.
      </h1>
      <p className="font-body text-base lg:text-lg mt-8 max-w-md leading-relaxed opacity-70">
        We couldn't find the page you were looking for. It may have moved or never
        existed in the first place.
      </p>
      <Link to="/" className="btn-primary mt-10">
        Return Home <span aria-hidden>&rarr;</span>
      </Link>
    </section>
  );
}
