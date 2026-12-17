import { useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { CLIENT_REVIEWS, type ClientVideoReview } from "./testimonialsData";
import "./TrustAndResults.scss";

type TrustAndResultsProps = {
  ctaHref?: string;
  useRequestDemo?: boolean;
};

function QuoteGlyph({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="18"
      viewBox="0 0 24 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9.6 1.2C4.9 3.5 2.4 7.3 2.4 11.4c0 2.9 1.9 5.1 4.4 5.1 2.2 0 3.9-1.7 3.9-3.9 0-2.1-1.5-3.7-3.6-3.9.4-2.3 1.9-4.3 4.1-5.6L9.6 1.2Zm11.7 0c-4.7 2.3-7.2 6.1-7.2 10.2 0 2.9 1.9 5.1 4.4 5.1 2.2 0 3.9-1.7 3.9-3.9 0-2.1-1.5-3.7-3.6-3.9.4-2.3 1.9-4.3 4.1-5.6l-1.6-1.9Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8.5 5.5v13l10-6.5-10-6.5Z" fill="currentColor" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="6.5" y="5.5" width="3.8" height="13" rx="1.2" fill="currentColor" />
      <rect x="13.7" y="5.5" width="3.8" height="13" rx="1.2" fill="currentColor" />
    </svg>
  );
}

function SoundIcon({ muted }: { muted: boolean }) {
  if (muted) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11 5 6 9H2v6h4l5 4V5Z" />
        <path d="m22 9-6 6m0-6 6 6" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5 6 9H2v6h4l5 4V5Z" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

function ExpandIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </svg>
  );
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return "0:00";
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function ReviewSlideCard({ review }: { review: ClientVideoReview }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTimeLabel, setCurrentTimeLabel] = useState("0:00");
  const [durationLabel, setDurationLabel] = useState("1:07");

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => {
      setIsPlaying(false);
      setHasStarted(false);
      setProgress(0);
      setCurrentTimeLabel("0:00");
    };

    video.addEventListener("ended", handleEnded);
    return () => {
      video.removeEventListener("ended", handleEnded);
      video.pause();
    };
  }, [review.id]);

  const startOrTogglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (!hasStarted) {
      video.currentTime = 0;
      setHasStarted(true);
    }

    if (video.paused) {
      video.muted = isMuted;
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        video.muted = true;
        setIsMuted(true);
        await video.play().catch(() => null);
        setIsPlaying(!video.paused);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = (event: ReactMouseEvent) => {
    event.stopPropagation();
    const video = videoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (video) {
      video.muted = nextMuted;
    }
  };

  const handleFullscreen = (event: ReactMouseEvent) => {
    event.stopPropagation();
    const target = videoRef.current || frameRef.current;
    if (!target) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => null);
    } else if (target.requestFullscreen) {
      target.requestFullscreen().catch(() => null);
    }
  };

  const handleSeek = (event: ReactMouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    video.currentTime = ratio * video.duration;
    setProgress(ratio * 100);
    setCurrentTimeLabel(formatSeconds(video.currentTime));
  };

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;
    if (Number.isFinite(video.duration) && video.duration > 0) {
      setDurationLabel(formatSeconds(video.duration));
    }
    if (!hasStarted && video.currentTime === 0) {
      video.currentTime = 0.5;
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
    setProgress((video.currentTime / video.duration) * 100);
    setCurrentTimeLabel(formatSeconds(video.currentTime));
  };

  return (
    <div className="trust-results__slide-pair">
      <article className="trust-results__client-card">
        <div className="trust-results__card-top">
          <QuoteGlyph className="trust-results__quote-icon trust-results__quote-icon--soft" />
          <p className="trust-results__client-meta">{review.metaLabel}</p>
          <blockquote className="trust-results__quote trust-results__quote--dark">
            &ldquo;{review.quote}&rdquo;
          </blockquote>
        </div>

        <div className="trust-results__client-footer">
          <div className="trust-results__author trust-results__author--client">
            <span className="trust-results__avatar trust-results__avatar--client" aria-hidden="true">
              {review.initials}
            </span>
            <div>
              <strong>{review.authorName}</strong>
              <span>{review.companyName}</span>
            </div>
          </div>

          <span className="trust-results__partner-badge">
            <span className="trust-results__partner-dot" aria-hidden="true" />
            {review.badgeText}
          </span>
        </div>
      </article>

      <div className="trust-results__video-column" aria-label="Client video review">
        <div
          ref={frameRef}
          className={`trust-results__video-shell${isPlaying ? " is-playing" : ""}${
            hasStarted ? " has-started" : ""
          }`}
        >
          <div className="trust-results__video-stage">
            <video
              ref={videoRef}
              src={review.videoSrc}
              playsInline
              preload="metadata"
              onLoadedMetadata={handleLoadedMetadata}
              onTimeUpdate={handleTimeUpdate}
              onClick={startOrTogglePlay}
              aria-label={`Client review video by ${review.authorName} from ${review.companyName}`}
            />

            {/* Bespoke Studio Cover over visible video thumbnail */}
            <div
              className={`trust-results__video-cover${hasStarted ? " is-hidden" : ""}`}
              onClick={startOrTogglePlay}
              role="button"
              tabIndex={hasStarted ? -1 : 0}
              aria-label={`Watch client review from ${review.authorName} at ${review.companyName}`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  startOrTogglePlay();
                }
              }}
            >
              <div className="trust-results__cover-top">
                <span className="trust-results__cover-brand">
                  <img src="/assets/logo-white.png" alt="Jervix" />
                </span>
                <span className="trust-results__cover-duration-pill">
                  <span className="trust-results__cover-eq" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>{durationLabel}</span>
                </span>
              </div>

              <div className="trust-results__cover-bottom">
                <div className="trust-results__cover-play-row">
                  <span className="trust-results__cover-play-btn" aria-hidden="true">
                    <span className="trust-results__video-play-ring" />
                    <PlayIcon />
                  </span>
                  <div className="trust-results__cover-heading-group">
                    <span className="trust-results__cover-kicker">Verified Client Review</span>
                    <h3 className="trust-results__cover-headline">
                      &ldquo;Delivered cleanly and on schedule.&rdquo;
                    </h3>
                  </div>
                </div>

                <div className="trust-results__cover-footer">
                  <span className="trust-results__cover-avatar" aria-hidden="true">
                    {review.initials}
                  </span>
                  <div>
                    <strong>
                      {review.authorName} <em>· {review.companyName}</em>
                    </strong>
                    <span>{review.videoCaptionRole} · Watch story</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Active Playback Controls Overlay */}
            {hasStarted && (
              <>
                <div className="trust-results__video-top">
                  <button
                    type="button"
                    className="trust-results__video-icon-btn"
                    onClick={handleToggleMute}
                    aria-label={isMuted ? "Unmute client review video" : "Mute client review video"}
                  >
                    <SoundIcon muted={isMuted} />
                  </button>
                  <button
                    type="button"
                    className="trust-results__video-icon-btn"
                    onClick={handleFullscreen}
                    aria-label="View client review fullscreen"
                  >
                    <ExpandIcon />
                  </button>
                </div>

                <button
                  type="button"
                  className={`trust-results__video-play${isPlaying ? " is-playing" : ""}`}
                  onClick={startOrTogglePlay}
                  aria-label={isPlaying ? "Pause client review" : "Play client review"}
                >
                  {isPlaying ? <PauseIcon /> : <PlayIcon />}
                </button>

                <div className="trust-results__video-bottom">
                  <div className="trust-results__video-meta">
                    <div>
                      <span className="trust-results__video-eyebrow">Client review</span>
                      <strong>
                        {review.authorName} · {review.companyName}
                      </strong>
                    </div>
                    <span className="trust-results__video-duration">
                      {currentTimeLabel} / {durationLabel}
                    </span>
                  </div>
                  <div
                    className="trust-results__video-progress"
                    onClick={handleSeek}
                    role="slider"
                    aria-label="Video timeline"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(progress)}
                    tabIndex={0}
                  >
                    <span style={{ width: `${progress}%` }} />
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TrustAndResults({
  ctaHref = "#demo",
  useRequestDemo = true,
}: TrustAndResultsProps) {
  const totalSlides = CLIENT_REVIEWS.length + 1;
  const [activeSlide, setActiveSlide] = useState(0);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  };

  const currentReview = activeSlide < CLIENT_REVIEWS.length ? CLIENT_REVIEWS[activeSlide] : null;

  return (
    <section className="trust-results" aria-labelledby="trust-results-heading">
      <div className="trust-results__inner">
        <header className="trust-results__header-row">
          <div className="trust-results__header">
            <span className="trust-results__kicker">Trust and results</span>
            <h2 id="trust-results-heading">
              Built on trust,{" "}
              <span className="trust-results__heading-accent">proven by delivery</span>
            </h2>
            <p className="trust-results__subtitle">
              A word from our founder, and real stories from the businesses we build for.
            </p>
          </div>

          <div className="trust-results__slider-controls" aria-label="Testimonial slides">
            <span className="trust-results__slide-counter">
              0{activeSlide + 1} <span>/ 0{totalSlides}</span>
            </span>
            <div className="trust-results__slide-dots" role="tablist" aria-label="Select testimonial slide">
              {Array.from({ length: totalSlides }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={activeSlide === idx}
                  aria-label={
                    idx < CLIENT_REVIEWS.length
                      ? `Show review from ${CLIENT_REVIEWS[idx].authorName}`
                      : "Show upcoming client stories and launch invitation"
                  }
                  className={`trust-results__dot${activeSlide === idx ? " is-active" : ""}`}
                  onClick={() => setActiveSlide(idx)}
                />
              ))}
            </div>
            <div className="trust-results__slide-arrows">
              <button
                type="button"
                className="trust-results__arrow-btn"
                onClick={handlePrev}
                aria-label="Previous testimonial slide"
              >
                ←
              </button>
              <button
                type="button"
                className="trust-results__arrow-btn"
                onClick={handleNext}
                aria-label="Next testimonial slide"
              >
                →
              </button>
            </div>
          </div>
        </header>

        <div className="trust-results__stage">
          <article className="trust-results__founder-card">
            <div className="trust-results__card-top">
              <span className="trust-results__pill">Founder&rsquo;s message</span>
              <QuoteGlyph className="trust-results__quote-icon trust-results__quote-icon--gold" />
              <blockquote className="trust-results__quote trust-results__quote--light">
                Every great product starts as a simple idea. Our job is to turn it into something
                that works, delivered on schedule, at a fair price, through a process you can
                trust. We do not just build software. We build long-term partnerships.
              </blockquote>
            </div>

            <div className="trust-results__author trust-results__author--founder">
              <span className="trust-results__avatar trust-results__avatar--founder" aria-hidden="true">
                BK
              </span>
              <div>
                <strong>Bipin Kumar</strong>
                <span>Founder and CEO, Jervix Technologies</span>
              </div>
            </div>
          </article>

          <div className="trust-results__slides-viewport">
            {currentReview ? (
              <ReviewSlideCard key={currentReview.id} review={currentReview} />
            ) : (
              <div className="trust-results__slide-pair trust-results__slide-pair--upcoming">
                <article className="trust-results__client-card trust-results__future-card">
                  <div className="trust-results__card-top">
                    <span className="trust-results__future-pill">
                      <span className="trust-results__future-dot" aria-hidden="true" />
                      Fresh Stories In Production
                    </span>
                    <h3 className="trust-results__future-title">
                      New client stories are filming now.{" "}
                      <span>Ready to ship your boldest chapter?</span>
                    </h3>
                    <p className="trust-results__future-copy">
                      More founder interviews and platform launches are currently being captured
                      across AI, SaaS, web, and mobile engagements. Collaborate with our engineers
                      today and kick off your product milestone with clarity and momentum.
                    </p>
                  </div>

                  <div className="trust-results__future-highlights">
                    <div>
                      <strong>Sprint Velocity</strong>
                      <span>Rapid prototyping &amp; weekly live builds</span>
                    </div>
                    <div>
                      <strong>Full-Stack Bench</strong>
                      <span>AI, Web, Mobile &amp; SaaS under one roof</span>
                    </div>
                  </div>

                  <div className="trust-results__client-footer">
                    <a
                      href={ctaHref}
                      className="trust-results__future-cta"
                      data-request-demo={useRequestDemo ? true : undefined}
                    >
                      Launch With Our Team →
                    </a>
                    <button
                      type="button"
                      className="trust-results__back-btn"
                      onClick={() => setActiveSlide(0)}
                    >
                      ← Watch Amit&rsquo;s Review
                    </button>
                  </div>
                </article>

                <aside
                  className="trust-results__video-column"
                  aria-label="Next featured client showcase"
                >
                  <div className="trust-results__video-shell">
                    <div className="trust-results__next-frame">
                      <div className="trust-results__next-top">
                        <span className="trust-results__next-tag">Next Spotlight</span>
                        <strong>0{totalSlides}</strong>
                      </div>

                      <div className="trust-results__next-center">
                        <span className="trust-results__next-emblem" aria-hidden="true">
                          ★
                        </span>
                        <h4>Your Product Story Belongs Here</h4>
                        <p>
                          From initial architecture to live production launch—turn your vision into
                          our next showcase.
                        </p>
                      </div>

                      <ul className="trust-results__next-steps">
                        <li>
                          <span>01</span>
                          <strong>Align Vision &amp; Scope</strong>
                        </li>
                        <li>
                          <span>02</span>
                          <strong>Ship Weekly Builds</strong>
                        </li>
                        <li>
                          <span>03</span>
                          <strong>Scale With Confidence</strong>
                        </li>
                      </ul>
                    </div>
                  </div>
                </aside>
              </div>
            )}
          </div>
        </div>

        <div className="trust-results__cta-bar">
          <p>
            Have an idea?{" "}
            <span className="trust-results__cta-accent">Let&rsquo;s build it together.</span>
          </p>
          <a
            href={ctaHref}
            className="trust-results__cta-button"
            data-request-demo={useRequestDemo ? true : undefined}
          >
            Book a free call
          </a>
        </div>
      </div>
    </section>
  );
}
