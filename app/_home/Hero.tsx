import type { CSSProperties } from 'react';
import { AssetImage } from './AssetImage';

const DOT_COLS = [4, 16, 28, 40];
const DOT_ROWS = [4, 16.5, 29, 41.5, 54];

const CARE_PILLARS = [
  { src: '/assets/icons/service-icon-original.svg', alt: 'Home caregiver support' },
  { src: '/assets/icons/service-icon-2-original.svg', alt: 'Nursing care support' },
  { src: '/assets/icons/service-icon-3-original.svg', alt: 'Physiotherapy support' },
  { src: '/assets/icons/service-icon-4-original.svg', alt: 'Medicine delivery support' },
];

function HeroDotGrid({ variant }: { variant: 'left' | 'right' }) {
  const isRight = variant === 'right';
  return (
    <div className={`hero-dots hero-dots--${variant}`} aria-hidden="true">
      <svg className="hero-dots-svg" viewBox="0 0 46 58" width="46" height="58" fill="none">
        {DOT_ROWS.map((cy, rowIndex) =>
          DOT_COLS.map((cx, colIndex) => {
            const seqIndex = isRight
              ? (DOT_ROWS.length - 1 - rowIndex) * DOT_COLS.length + (DOT_COLS.length - 1 - colIndex)
              : rowIndex * DOT_COLS.length + colIndex;
            const style = { '--dot-index': seqIndex } as CSSProperties;
            return (
              <circle
                key={`${rowIndex}-${colIndex}`}
                className="hero-dot"
                cx={cx}
                cy={cy}
                r={2.3}
                style={style}
              />
            );
          }),
        )}
      </svg>
    </div>
  );
}

function HeroBackgroundWaves() {
  return (
    <>
      <div className="hero-mobile-artwork" aria-hidden="true">
        <svg
          className="hero-mobile-artwork-svg"
          viewBox="0 0 390 420"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <linearGradient id="npMobileBlobGrad" x1="195" y1="70" x2="195" y2="420" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A8EBDD" stopOpacity="0.82" />
              <stop offset="60%" stopColor="#BDEFE3" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#DDF7EF" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="npMobileBottomWaveGrad" x1="0" y1="330" x2="390" y2="420" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6ED5C4" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#A8EBDD" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#BDEFE3" stopOpacity="0.88" />
            </linearGradient>
          </defs>
          <path
            d="M -20 300 C 12 146 98 62 214 66 C 322 70 394 148 416 286 L 416 420 L -20 420 Z"
            fill="url(#npMobileBlobGrad)"
          />
          <path
            d="M 0 356 C 88 386 196 382 292 350 C 334 336 368 332 390 342 L 390 420 L 0 420 Z"
            fill="url(#npMobileBottomWaveGrad)"
          />
        </svg>
      </div>
      <div className="hero-right-wave" aria-hidden="true">
        <svg
          className="hero-right-wave-svg"
          viewBox="0 0 300 576"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <linearGradient id="npRightWaveGrad" x1="160" y1="245" x2="300" y2="520" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#94E8D8" stopOpacity="0.92" />
              <stop offset="58%" stopColor="#BCF2E5" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#DEF8F0" stopOpacity="0.48" />
            </linearGradient>
          </defs>
          <path
            d="M 300 246 C 244 258 206 296 170 356 C 128 424 84 500 10 576 L 300 576 Z"
            fill="url(#npRightWaveGrad)"
          />
        </svg>
      </div>
      <div className="hero-bottom-waves" aria-hidden="true">
        <svg
          className="hero-bottom-waves-svg"
          viewBox="0 0 1024 160"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <linearGradient id="npBottomSweepGrad" x1="318" y1="160" x2="960" y2="44" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#DEF8F0" stopOpacity="0.92" />
              <stop offset="45%" stopColor="#BCF2E5" stopOpacity="0.86" />
              <stop offset="78%" stopColor="#94E8D8" stopOpacity="0.76" />
              <stop offset="100%" stopColor="#DEF8F0" stopOpacity="0.90" />
            </linearGradient>
            <linearGradient id="npBottomRightGlowGrad" x1="810" y1="54" x2="1024" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#DEF8F0" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#E7FAF4" stopOpacity="0.94" />
            </linearGradient>
            <linearGradient id="npLeftWaveOuterGrad" x1="0" y1="32" x2="348" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6ED5C4" />
              <stop offset="52%" stopColor="#87DFD0" />
              <stop offset="100%" stopColor="#BCF2E5" />
            </linearGradient>
            <linearGradient id="npLeftWaveInnerGrad" x1="0" y1="70" x2="272" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1B9D91" />
              <stop offset="56%" stopColor="#35B2A5" />
              <stop offset="100%" stopColor="#6ED5C4" />
            </linearGradient>
          </defs>
          <path
            d="M 318 160 C 402 122 502 76 590 50 C 676 26 780 32 878 64 C 936 83 984 104 1024 118 L 1024 160 Z"
            fill="url(#npBottomSweepGrad)"
          />
          <path
            d="M 810 160 C 878 122 952 100 1024 108 L 1024 160 Z"
            fill="url(#npBottomRightGlowGrad)"
          />
          <path
            d="M 0 32 C 42 70 96 102 164 122 C 228 141 285 152 348 160 L 0 160 Z"
            fill="url(#npLeftWaveOuterGrad)"
          />
          <path
            d="M 0 70 C 32 96 78 118 134 132 C 186 145 232 153 272 160 L 0 160 Z"
            fill="url(#npLeftWaveInnerGrad)"
          />
        </svg>
      </div>
    </>
  );
}

export function Hero() {
  return (
    <section className="hero">
      <HeroBackgroundWaves />
      <HeroDotGrid variant="left" />
      <HeroDotGrid variant="right" />

      <div className="w-layout-blockcontainer container w-container">
        <div className="hero-content-wrapper">
          <div className="hero-content-left">
            <div className="hero-content-top">
              <div className="hero-description-button">
                <div className="hero-title-description">
                  <div className="hero-tag-title" data-np-source-delay="300">
                    <div className="hero-tag">
                      <span className="hero-tag-icon" aria-hidden="true">
                        <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
                          <path
                            d="M16 3.5 6 7.6v7.9c0 6.6 4.25 12.6 10 14.3 5.75-1.7 10-7.7 10-14.3V7.6L16 3.5Z"
                            fill="#019D82"
                          />
                          <path
                            d="m11.8 16.2 2.9 2.9 5.5-5.7"
                            stroke="#FFFFFF"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <p className="tag-text hero-tag-text">
                        Trusted Family Care, Wherever You Are
                      </p>
                    </div>
                    <h1 className="hero-title">
                      <span className="hero-title-line-1">Care for Your Family,</span>{' '}
                      <br className="hero-title-break" />
                      <span className="hero-title-line-2">Even From Miles Away</span>
                    </h1>
                  </div>
                  <div className="hero-description-block" data-np-source-delay="500">
                    <div className="line hide" />
                    <p className="hero-description">
                      Nirapod helps you arrange trusted, verified support for your loved ones in{' '}
                      <strong className="hero-description-emphasis">Bangladesh</strong>
                      —whenever they need someone by their side.
                    </p>
                  </div>
                </div>
                <div className="hero-cta-row" data-np-source-delay="550">
                  <a href="#download-app" className="hero-cta-primary">
                    <svg
                      aria-hidden="true"
                      width="25"
                      height="25"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
                    </svg>
                    <span>Download App</span>
                  </a>
                  <button
                    type="button"
                    className="hero-cta-video"
                    aria-disabled="true"
                    data-np-video-missing="true"
                    title="Product video is not yet available"
                  >
                    <span className="hero-play-circle" aria-hidden="true">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8.4 6.1a1 1 0 0 1 1.52-.85l8.45 5.4a1 1 0 0 1 0 1.7l-8.45 5.4A1 1 0 0 1 8.4 16.9V6.1Z" />
                      </svg>
                    </span>
                    <span className="hero-watch-label">Watch Video</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="hero-content-bottom" data-np-source-delay="600">
              <div id="family-stories" className="review-box">
                <div className="hero-pillar-circles" aria-hidden="true">
                  {CARE_PILLARS.map((pillar) => (
                    <span key={pillar.src} className="hero-pillar-circle">
                      <img src={pillar.src} alt="" width={54} height={54} loading="eager" />
                    </span>
                  ))}
                </div>
                <div className="review-box-line hero-review-line" aria-hidden="true" />
                <div className="review-box-content">
                  <p className="hero-review-score">Verified Family Care</p>
                  <p className="review-text-total">Caregiver, Nursing &amp; Support in Bangladesh</p>
                </div>
              </div>
            </div>
          </div>
          <div className="hero-content-right-spacer" aria-hidden="true" />
        </div>
      </div>

      {/* Independent full-width phone & hand layer relative to section.hero (unconstrained by .container) */}
      <div className="hero-phone-layer" data-np-source-delay="300">
        <svg
          className="hero-mobile-rays"
          viewBox="0 0 44 40"
          fill="none"
          aria-hidden="true"
        >
          <path d="M 8 18 L 15 5" stroke="#008D7E" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M 16 24 L 30 14" stroke="#008D7E" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M 18 32 L 33 30" stroke="#008D7E" strokeWidth="3.4" strokeLinecap="round" />
        </svg>
        <AssetImage
          asset="hero/hero-hand-phone"
          className="hero-image-middle"
          alt="Nirapod mobile app home screen held in hand"
          loading="eager"
        />
      </div>
    </section>
  );
}
