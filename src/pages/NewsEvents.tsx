import { useCallback, useEffect, useState } from 'react';
import { Calendar, ArrowRight, X, RefreshCw } from 'lucide-react';
import {
  getNewsEvents,
  type NewsEventItem,
} from '@/services/newsEventsApi';

/* Seconds each card takes to pass by. Increase for slower movement. */
const SECONDS_PER_CARD = 6;

/* Minimum cards in one loop so the track always fills the screen. */
const MIN_CARDS_PER_LOOP = 6;

export default function NewsEvents() {
  const [selected, setSelected] = useState<NewsEventItem | null>(null);
  const [newsItems, setNewsItems] = useState<NewsEventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadNewsEvents = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const items = await getNewsEvents();
      setNewsItems(Array.isArray(items) ? items : []);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load news and events.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadNewsEvents();
  }, [loadNewsEvents]);

  const formatDate = (date: string) => {
    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) {
      return 'Date to be announced';
    }

    return parsed.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const getImageUrl = (
    item: NewsEventItem
  ): string | undefined => {
    const record = item as NewsEventItem & {
      imageUrl?: string | null;
      imageURL?: string | null;
      image?: string | null;
      ImageUrl?: string | null;
      imagePath?: string | null;
    };

    const value =
      record.imageUrl ??
      record.imageURL ??
      record.ImageUrl ??
      record.imagePath ??
      record.image;

    return typeof value === 'string' && value.trim()
      ? value
      : undefined;
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const getDayValue = (date: string): number | null => {
    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) {
      return null;
    }

    parsed.setHours(0, 0, 0, 0);
    return parsed.getTime();
  };

  const isEvent = (item: NewsEventItem) =>
    item.type?.trim().toLowerCase() === 'event';

  /* NEWS: every item that is not an event, newest first. */
  const newsOnly = newsItems
    .filter((item) => !isEvent(item))
    .sort((a, b) => {
      const aTime = getDayValue(a.date);
      const bTime = getDayValue(b.date);

      if (aTime === null && bTime === null) return 0;
      if (aTime === null) return 1;
      if (bTime === null) return -1;

      return bTime - aTime;
    });

  /* EVENTS: all events (nothing hidden by date; only the admin deletes).
     Upcoming first (soonest first), then past (most recent first). */
  const allEvents = newsItems.filter(isEvent).sort((a, b) => {
    const aTime = getDayValue(a.date);
    const bTime = getDayValue(b.date);

    if (aTime === null && bTime === null) return 0;
    if (aTime === null) return 1;
    if (bTime === null) return -1;

    const aUpcoming = aTime >= today.getTime();
    const bUpcoming = bTime >= today.getTime();

    if (aUpcoming && bUpcoming) return aTime - bTime;
    if (aUpcoming) return -1;
    if (bUpcoming) return 1;

    return bTime - aTime;
  });

  const renderImage = (
    item: NewsEventItem,
    className: string
  ) => {
    const imageUrl = getImageUrl(item);

    return imageUrl ? (
      <img
        className={className}
        src={imageUrl}
        alt={item.title}
        loading="lazy"
        onError={(event) => {
          event.currentTarget.style.display = 'none';
        }}
      />
    ) : (
      <div
        className={`${className} news-image-placeholder`}
        aria-label="No image"
      >
        <Calendar size={30} />
        <span>Madha College</span>
      </div>
    );
  };

  const renderCard = (
    item: NewsEventItem,
    key: string,
    isClone: boolean
  ) => (
    <article
      className="news-event-card"
      key={key}
      aria-hidden={isClone || undefined}
    >
      {renderImage(item, 'news-event-image')}

      <div className="news-event-card-body">
        <div className="news-event-date">
          <Calendar size={16} />
          <span>{formatDate(item.date)}</span>
        </div>

        <span className="news-category">{item.type}</span>

        <div className="news-event-content">
          <h3>{item.title}</h3>
          <p>{item.excerpt}</p>
        </div>

        <button
          className="news-details-button"
          type="button"
          tabIndex={isClone ? -1 : undefined}
          onClick={() => setSelected(item)}
        >
          View Details
          <ArrowRight size={16} />
        </button>
      </div>
    </article>
  );

  /* Moving row: cards slide left to right in an endless loop.
     Hover pauses it; moving the mouse away resumes it. */
  const renderMarquee = (
    items: NewsEventItem[],
    prefix: string,
    emptyText: string
  ) => {
    if (items.length === 0) {
      return <p className="news-empty">{emptyText}</p>;
    }

    const repeatCount = Math.max(
      1,
      Math.ceil(MIN_CARDS_PER_LOOP / items.length)
    );

    const loopItems: NewsEventItem[] = [];
    for (let i = 0; i < repeatCount; i += 1) {
      loopItems.push(...items);
    }

    const duration = loopItems.length * SECONDS_PER_CARD;

    return (
      <div className="news-marquee">
        <div
          className="news-marquee-track"
          style={{ animationDuration: `${duration}s` }}
        >
          {loopItems.map((item, index) =>
            renderCard(item, `${prefix}-a-${index}-${item.id}`, index >= items.length)
          )}
          {loopItems.map((item, index) =>
            renderCard(item, `${prefix}-b-${index}-${item.id}`, true)
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="news-page">
      {/* All News & Events CSS is included in this file */}
      <style>{`
        /* =========================================
           MADHA COLLEGE OF PHYSIOTHERAPY
           NEWS & EVENTS STYLES
        ========================================= */

        :root {
          --news-green: #103d2e;
          --news-green-dark: #082b20;
          --news-green-light: #137a66;
          --news-gold: #d8b54c;
          --news-gold-bright: #f1cf62;
          --news-gold-glow: rgba(216, 181, 76, 0.36);
          --news-text-muted: #65746d;
          --news-border: #e2eae5;
        }

        .news-page {
          position: relative;
          display: block;
          width: 100%;
          min-height: 400px;
          background: #fff;
          color: #17392f;
          overflow-x: hidden;
        }

        .news-container {
          width: min(1050px, 92%);
          margin: 0 auto;
        }

        /* PAGE HEADER */

        .news-page-header {
          padding: 65px 0;
          background: var(--news-green);
          color: #fff;
        }

        .news-eyebrow {
          margin: 0 0 12px;
          color: var(--news-gold-bright);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .news-page-header h1 {
          margin: 0;
          font-size: clamp(32px, 5vw, 46px);
          font-weight: 700;
        }

        .news-header-description {
          max-width: 580px;
          margin: 15px 0 0;
          color: #d4e1da;
          font-size: 15px;
          line-height: 1.8;
        }

        .news-accent-line {
          width: 55px;
          height: 3px;
          margin-top: 16px;
          border-radius: 5px;
          background: var(--news-gold);
          box-shadow: 0 0 12px var(--news-gold-glow);
        }

        /* SECTIONS */

        .news-section {
          padding: 48px 0 12px;
        }

        .news-section-heading {
          margin-bottom: 25px;
        }

        .news-section-heading h2 {
          margin: 0;
          color: var(--news-green);
          font-size: 28px;
          font-weight: 700;
        }

        /* MOVING CARDS (LEFT TO RIGHT LOOP) */

        .news-marquee {
          position: relative;
          width: auto;
          /* extend a little to the right; left edge stays under the heading */
          margin-right: -400px;
          overflow: hidden;
          /* room so the hover lift and glow are not clipped */
          padding: 14px 0 26px;
        }

        .news-marquee-track {
          display: flex;
          width: max-content;
          align-items: stretch;
          animation-name: news-marquee-ltr;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          animation-play-state: running;
          will-change: transform;
        }

        /* Mouse over (or finger held down) = stop. Release = move again. */
        .news-marquee:hover .news-marquee-track,
        .news-marquee:active .news-marquee-track,
        .news-marquee:focus-within .news-marquee-track {
          animation-play-state: paused;
        }

        /* Moves from left to right: starts shifted left by one full set
           and slides right back to the start, then repeats seamlessly. */
        @keyframes news-marquee-ltr {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }

        /* EVENT / NEWS CARD */

        .news-event-card {
          position: relative;
          display: flex;
          flex: 0 0 320px;
          width: 320px;
          min-width: 0;
          margin-right: 26px;
          flex-direction: column;
          overflow: hidden;
          border: 1px solid rgba(216, 181, 76, 0.62);
          border-radius: 4px;
          background: #fff;
          box-shadow: 0 4px 14px rgba(16, 61, 46, 0.06);
          transition:
            transform 0.25s ease,
            border-color 0.25s ease,
            box-shadow 0.25s ease;
        }

        .news-event-card:hover {
          transform: translateY(-5px);
          border-color: #f1cf62;
          box-shadow:
            0 0 0 1px rgba(241, 207, 98, 0.72),
            0 0 18px rgba(216, 181, 76, 0.62),
            0 0 36px rgba(216, 181, 76, 0.32),
            0 12px 28px rgba(16, 61, 46, 0.12);
        }

        .news-event-card:focus-within {
          outline: 2px solid #d8b54c;
          outline-offset: 4px;
          box-shadow: 0 0 24px rgba(216, 181, 76, 0.5);
        }

        .news-event-image {
          display: block;
          width: 100%;
          height: 190px;
          flex: 0 0 190px;
          object-fit: cover;
          background: #f5f7f4;
        }

        .news-event-card-body {
          display: flex;
          flex: 1;
          flex-direction: column;
          align-items: flex-start;
          gap: 12px;
          padding: 18px;
        }

        .news-event-date {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--news-green-light);
          font-size: 12px;
          font-weight: 700;
        }

        .news-event-date svg {
          flex: 0 0 auto;
        }

        .news-event-content {
          width: 100%;
          min-width: 0;
        }

        .news-event-content h3 {
          margin: 0 0 8px;
          color: var(--news-green);
          font-size: 19px;
          font-weight: 700;
          line-height: 1.45;
          overflow-wrap: anywhere;
        }

        .news-event-content p {
          margin: 0;
          color: var(--news-text-muted);
          font-size: 14px;
          line-height: 1.7;
          overflow-wrap: anywhere;
          display: -webkit-box;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* BUTTONS */

        .news-details-button {
          display: inline-flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 11px 15px;
          border: 1px solid var(--news-gold);
          border-radius: 3px;
          background: var(--news-gold);
          color: var(--news-green-dark);
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition:
            background 0.2s ease,
            box-shadow 0.2s ease;
        }

        .news-event-card .news-details-button {
          width: 100%;
          margin-top: auto;
        }

        .news-details-button:hover {
          background: #e6ca78;
          box-shadow: 0 0 14px rgba(216, 181, 76, 0.35);
        }

        .news-category {
          display: inline-block;
          padding: 6px 10px;
          border: 1px solid rgba(216, 181, 76, 0.5);
          border-radius: 3px;
          background: #fbf6e5;
          color: var(--news-green);
          font-size: 11px;
          font-weight: 700;
        }

        .news-text-button {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          margin-top: auto;
          padding: 0;
          border: 0;
          background: transparent;
          color: var(--news-green-light);
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
        }

        .news-text-button:hover {
          color: #b28b22;
          text-shadow: 0 0 10px rgba(216, 181, 76, 0.28);
        }

        /* LOADING, ERROR AND EMPTY STATES */

        .news-empty {
          padding: 24px;
          border: 1px solid var(--news-gold);
          border-radius: 3px;
          background: #fff;
          color: var(--news-text-muted);
          text-align: center;
          box-shadow: 0 0 14px rgba(216, 181, 76, 0.2);
        }

        .news-refresh-row {
          padding-bottom: 24px;
        }

        /* IMAGE PLACEHOLDER */

        .news-image-placeholder {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          color: #7a8a81;
          background:
            linear-gradient(
              135deg,
              rgba(216, 181, 76, 0.12),
              rgba(16, 61, 46, 0.06)
            ),
            #f5f7f4;
          font-size: 12px;
          font-weight: 700;
        }

        /* DETAILS MODAL */

        .news-modal-overlay {
          position: fixed;
          z-index: 9999;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(5, 24, 18, 0.72);
        }

        .news-modal {
          position: relative;
          width: min(600px, 100%);
          max-height: 85vh;
          overflow-y: auto;
          padding: 28px;
          border: 1px solid var(--news-gold);
          border-radius: 6px;
          background: #fff;
          box-shadow:
            0 0 0 1px rgba(216, 181, 76, 0.3),
            0 0 26px rgba(216, 181, 76, 0.4);
        }

        .news-modal-image {
          display: block;
          width: 100%;
          max-height: 300px;
          margin-bottom: 20px;
          border-radius: 4px;
          object-fit: cover;
        }

        .news-modal-close {
          position: absolute;
          top: 12px;
          right: 12px;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border: 1px solid rgba(216, 181, 76, 0.4);
          border-radius: 3px;
          background: #fff;
          color: var(--news-green);
          cursor: pointer;
        }

        .news-modal h2 {
          margin: 16px 35px 10px 0;
          color: var(--news-green);
          font-size: 25px;
          line-height: 1.5;
        }

        .news-modal-date {
          display: flex;
          align-items: center;
          gap: 7px;
          color: var(--news-green-light);
          font-size: 13px;
          font-weight: 600;
        }

        .news-modal-content {
          margin: 22px 0;
          color: var(--news-text-muted);
          font-size: 15px;
          line-height: 1.9;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        /* MOBILE */

        @media (max-width: 560px) {
          .news-page-header {
            padding: 48px 0;
          }

          .news-section {
            padding-top: 34px;
          }

          .news-section-heading h2 {
            font-size: 24px;
          }

          .news-marquee {
            margin-right: -4vw;
          }

          .news-event-card {
            flex-basis: 270px;
            width: 270px;
            margin-right: 18px;
          }

          .news-event-image {
            height: 170px;
            flex-basis: 170px;
          }

          .news-event-card-body {
            padding: 17px;
          }

          .news-modal {
            padding: 24px 18px;
          }
        }

        /* REDUCED MOTION: stop auto-moving, let the person scroll sideways */

        @media (prefers-reduced-motion: reduce) {
          .news-marquee {
            overflow-x: auto;
          }

          .news-marquee-track {
            animation: none;
          }

          .news-event-card {
            transition: none;
          }
        }
      `}</style>

      {/* PAGE HEADER */}
      <section className="news-page-header">
        <div className="news-container">
          <p className="news-eyebrow">
            MADHA COLLEGE OF PHYSIOTHERAPY
          </p>

          <h1>News &amp; Events</h1>

          <div className="news-accent-line" />

          <p className="news-header-description">
            Stay updated with the latest announcements and activities
            at our college.
          </p>
        </div>
      </section>

      {/* LOADING STATE */}
      {loading ? (
        <section className="news-section">
          <div className="news-container">
            <p className="news-empty">
              Loading news and events...
            </p>
          </div>
        </section>
      ) : error ? (
        /* ERROR STATE */
        <section className="news-section">
          <div className="news-container">
            <p className="news-empty" role="alert">
              {error}
            </p>

            <button
              className="news-details-button"
              type="button"
              onClick={() => void loadNewsEvents()}
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        </section>
      ) : (
        <>
          {/* 1. NEWS (moving cards) */}
          <section className="news-section">
            <div className="news-container">
              <div className="news-section-heading">
                <h2>News</h2>
                <div className="news-accent-line" />
              </div>

              {renderMarquee(
                newsOnly,
                'news',
                'No news at the moment.'
              )}
            </div>
          </section>

          {/* 2. EVENTS (moving cards) */}
          <section className="news-section">
            <div className="news-container">
              <div className="news-section-heading">
                <h2>Events</h2>
                <div className="news-accent-line" />
              </div>

              {renderMarquee(
                allEvents,
                'events',
                'No events at the moment.'
              )}
            </div>
          </section>

          {/* REFRESH BUTTON */}
          <div className="news-container news-refresh-row">
            <button
              className="news-text-button"
              type="button"
              onClick={() => void loadNewsEvents()}
            >
              <RefreshCw size={16} />
              Refresh News &amp; Events
            </button>
          </div>
        </>
      )}

      {/* DETAILS MODAL */}
      {selected && (
        <div
          className="news-modal-overlay"
          onClick={() => setSelected(null)}
        >
          <section
            className="news-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="news-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="news-modal-close"
              type="button"
              aria-label="Close details"
              onClick={() => setSelected(null)}
            >
              <X size={22} />
            </button>

            {renderImage(selected, 'news-modal-image')}

            <span className="news-category">
              {selected.type}
            </span>

            <h2 id="news-modal-title">
              {selected.title}
            </h2>

            <p className="news-modal-date">
              <Calendar size={16} />
              {formatDate(selected.date)}
            </p>

            <p className="news-modal-content">
              {selected.content || selected.excerpt}
            </p>

            <button
              className="news-details-button"
              type="button"
              onClick={() => setSelected(null)}
            >
              Close
            </button>
          </section>
        </div>
      )}
    </div>
  );
}