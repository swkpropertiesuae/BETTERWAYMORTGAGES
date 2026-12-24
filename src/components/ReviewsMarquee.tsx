import { REVIEWS, type Review } from '@/data/reviews';

// Adapted from 21st.dev "Testimonials Marquee" (shadcnspace/marquee-01): two rows, opposite directions, edge fades, pause on hover. CSS-only.
function Stars() {
  return (
    <span role="img" aria-label="5 stars" className="flex gap-0.5 text-[#e8b23a]">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </span>
  );
}

function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" className="h-4 w-4" role="img" aria-label="Google review">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function Card({ r, clone }: { r: Review; clone?: boolean }) {
  return (
    <figure className="bw-review-card" aria-hidden={clone || undefined}>
      <div className="flex items-center justify-between">
        <Stars />
        <GoogleG />
      </div>
      <blockquote dir="auto" className="mt-3 line-clamp-5 text-[14px] leading-relaxed text-[#2a3443]">
        “{r.text}”
      </blockquote>
      <figcaption className="mt-4 flex items-center gap-2.5">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-[#070e1a] text-[12px] font-bold text-[#fcf1b7]">
          {r.name.charAt(0)}
        </span>
        <span dir="auto" className="text-[13px] font-semibold text-[#070e1a]">
          {r.name}
        </span>
      </figcaption>
    </figure>
  );
}

function Row({ items, reverse }: { items: Review[]; reverse?: boolean }) {
  // Content doubled so translateX(-50%) loops seamlessly.
  return (
    <div className="bw-review-marquee" dir="ltr">
      <div className={`bw-review-track ${reverse ? 'bw-review-track--rev' : ''}`}>
        {[...items, ...items].map((r, i) => (
          <Card key={`${r.name}-${i}`} r={r} clone={i >= items.length} />
        ))}
      </div>
    </div>
  );
}

export default function ReviewsMarquee() {
  const half = Math.ceil(REVIEWS.length / 2);
  return (
    <div className="space-y-4">
      <Row items={REVIEWS.slice(0, half)} />
      <Row items={REVIEWS.slice(half)} reverse />
    </div>
  );
}
