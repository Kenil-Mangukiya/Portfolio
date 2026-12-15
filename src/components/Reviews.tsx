import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { reviews } from '../data/reviews';
import type { Review } from '../data/reviews';

const visibleReviews = reviews.filter(
  (review) =>
    !(import.meta as ImportMeta & { env: { PROD: boolean } }).env.PROD ||
    !review.isPlaceholder,
);

const getInitials = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

const getCardsPerView = () => {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
};

const ReviewCard = ({ review }: { review: Review }) => {
  const metadata = [review.role, review.business, review.source].filter(
    (value): value is string => Boolean(value),
  );

  return (
    <article className="relative flex h-full flex-col rounded-2xl border border-[#1F2937] bg-[#111827] p-6 transition-[border-color,box-shadow] duration-200 hover:border-[rgba(34,211,238,0.4)] hover:shadow-[0_0_40px_rgba(34,211,238,0.08)]">
      <div
        className="flex items-center gap-0.5"
        role="img"
        aria-label={`${review.rating} out of 5 stars`}
      >
        {Array.from({ length: review.rating }, (_, index) => (
          <Star
            key={index}
            aria-hidden="true"
            className="h-4 w-4 fill-[#FBBF24] text-[#FBBF24]"
          />
        ))}
      </div>
      <Quote
        aria-hidden="true"
        className="absolute right-6 top-6 h-6 w-6 text-[#22D3EE]/40"
      />

      <p className="mt-5 flex-1 text-[15px] leading-[1.7] text-[#E2E8F0]">
        {review.quote}
      </p>

      <footer className="mt-6 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[rgba(34,211,238,0.12)] text-sm font-semibold text-[#22D3EE]"
        >
          {getInitials(review.name)}
        </span>
        <div className="min-w-0">
          <p className="text-[15px] font-semibold text-[#F1F5F9]">
            {review.name}
          </p>
          {metadata.length > 0 && (
            <p className="mt-0.5 text-xs text-[#94A3B8]">
              {metadata.join(' · ')}
            </p>
          )}
        </div>
      </footer>
    </article>
  );
};

const Reviews = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [cardsPerView, setCardsPerView] = useState(getCardsPerView);
  const [activePage, setActivePage] = useState(0);
  const pageCount = Math.ceil(visibleReviews.length / cardsPerView);
  const hasControls = visibleReviews.length > 3;

  const getPageLeft = useCallback(
    (track: HTMLDivElement, page: number) => {
      const pageCard = track.querySelectorAll<HTMLElement>('[data-review-card]')[
        page * cardsPerView
      ];
      if (!pageCard) return 0;

      const rawLeft =
        track.scrollLeft +
        pageCard.getBoundingClientRect().left -
        track.getBoundingClientRect().left;
      return Math.min(rawLeft, track.scrollWidth - track.clientWidth);
    },
    [cardsPerView],
  );

  useEffect(() => {
    const handleResize = () => {
      const nextCardsPerView = getCardsPerView();
      setCardsPerView((current) =>
        current === nextCardsPerView ? current : nextCardsPerView,
      );
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !hasControls) return;

    const updateActivePage = () => {
      let nextPage = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      for (let page = 0; page < pageCount; page += 1) {
        const distance = Math.abs(track.scrollLeft - getPageLeft(track, page));
        if (distance < closestDistance) {
          closestDistance = distance;
          nextPage = page;
        }
      }

      setActivePage((current) => current === nextPage ? current : nextPage);
    };

    const frame = window.requestAnimationFrame(updateActivePage);
    track.addEventListener('scroll', updateActivePage, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      track.removeEventListener('scroll', updateActivePage);
    };
  }, [cardsPerView, getPageLeft, hasControls, pageCount]);

  if (visibleReviews.length === 0) return null;

  const scrollToPage = (page: number) => {
    const track = trackRef.current;
    if (!track) return;

    const pageCard = track.querySelectorAll<HTMLElement>('[data-review-card]')[
      page * cardsPerView
    ];
    if (!pageCard) return;

    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';

    pageCard.scrollIntoView({
      behavior,
      block: 'nearest',
      inline: 'start',
    });
  };

  const handleTrackKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollToPage(Math.max(0, activePage - 1));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollToPage(Math.min(pageCount - 1, activePage + 1));
    }
  };

  return (
    <section
      id="reviews"
      className="scroll-mt-20 bg-[#0D1220] py-16 sm:scroll-mt-24 lg:py-20"
      aria-labelledby="reviews-heading"
    >
      <div className="mx-auto max-w-[1450px] px-4 sm:px-6 lg:px-8">
        <header className="text-center">
          <h2
            id="reviews-heading"
            className="text-balance text-4xl font-bold text-[#F1F5F9] md:text-5xl"
          >
            What clients say about working with me
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-lg text-[#94A3B8]">
            Feedback from clients I've built lead systems for.
          </p>
        </header>

        <div
          ref={trackRef}
          role="region"
          aria-label="Client reviews"
          tabIndex={0}
          onKeyDown={handleTrackKeyDown}
          className="mt-12 flex snap-x snap-mandatory items-stretch gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {visibleReviews.map((review, index) => (
            <div
              key={review.name}
              data-review-card
              className={`flex-none ${
                index % cardsPerView === 0
                  ? 'snap-start'
                  : '[scroll-snap-align:none]'
              }`}
              style={{
                flexBasis:
                  cardsPerView === 1
                    ? '85%'
                    : `calc((100% - ${24 * (cardsPerView - 1)}px) / ${cardsPerView})`,
                flexGrow: 0,
                flexShrink: 0,
              }}
            >
              <ReviewCard review={review} />
            </div>
          ))}
        </div>

        {hasControls && (
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Previous reviews"
              disabled={activePage === 0}
              onClick={() => scrollToPage(Math.max(0, activePage - 1))}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(34,211,238,0.5)] text-[#22D3EE] transition-colors duration-200 hover:bg-[rgba(34,211,238,0.1)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
            >
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2" aria-label="Review pages">
              {Array.from({ length: pageCount }, (_, page) => (
                <button
                  key={page}
                  type="button"
                  aria-label={`Go to review page ${page + 1}`}
                  aria-current={activePage === page ? 'true' : undefined}
                  onClick={() => scrollToPage(page)}
                  className="flex h-8 w-8 items-center justify-center"
                >
                  <span
                    className={`h-2 rounded-full border transition-colors duration-200 ${
                      activePage === page
                        ? 'w-6 border-[#22D3EE] bg-[#22D3EE]'
                        : 'w-2 border-[#334155] bg-[#1F2937]'
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-label="Next reviews"
              disabled={activePage === pageCount - 1}
              onClick={() => scrollToPage(Math.min(pageCount - 1, activePage + 1))}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(34,211,238,0.5)] text-[#22D3EE] transition-colors duration-200 hover:bg-[rgba(34,211,238,0.1)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
            >
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Reviews;
