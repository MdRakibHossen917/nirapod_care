const EXPLORE_LINKS = [
  { href: '#Feature', label: 'Our Services' },
  { href: '#why-nirapod', label: 'Why Nirapod' },
  { href: '#care-process', label: 'Care Process' },
  { href: '#nirapod-app', label: 'The Nirapod App' },
] as const;

const HELPFUL_LINKS = [
  { href: '#FAQs', label: 'FAQs' },
  { href: '#family-stories', label: 'Family Stories' },
  { href: '#download-app', label: 'Download App' },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer np-footer" aria-label="Site footer">
      <div className="np-footer-artwork" aria-hidden="true">
        <svg
          className="np-footer-wave np-footer-wave-tl"
          viewBox="0 0 360 180"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0H280C220 74 130 132 0 156V0Z"
            fill="#A0E3D5"
            fillOpacity="0.34"
          />
        </svg>
        <svg
          className="np-footer-wave np-footer-wave-br"
          viewBox="0 0 820 320"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M820 320H76C235 212 435 190 618 128C705 98 772 52 820 0V320Z"
            fill="#A0E3D5"
            fillOpacity="0.32"
          />
        </svg>
      </div>

      <div className="w-layout-blockcontainer container w-container np-footer-container">
        <div className="np-footer-grid">
          <div className="np-footer-brand">
            <a href="#home" className="np-footer-logo-link" aria-label="Nirapodcare Home">
              <img
                src="/assets/brand/nirapodcare-logo.png"
                loading="lazy"
                width={890}
                height={480}
                alt="Nirapodcare"
                className="np-footer-logo"
              />
            </a>
            <p className="np-footer-description">
              Helping families arrange care for their loved ones in Bangladesh, wherever life takes them.
            </p>
            <a href="#download-app" className="np-footer-cta">
              <svg
                className="np-footer-cta-icon"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M10 3.5V12.25M10 12.25L6.5 8.75M10 12.25L13.5 8.75"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3.75 13.75V15C3.75 15.6904 4.30964 16.25 5 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V13.75"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Download App</span>
            </a>
          </div>

          <nav className="np-footer-col np-footer-nav-explore" aria-label="Explore Nirapod">
            <h2 className="np-footer-heading">Explore Nirapod</h2>
            <ul className="np-footer-list">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="np-footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="np-footer-col np-footer-nav-helpful" aria-label="Helpful Links">
            <h2 className="np-footer-heading">Helpful Links</h2>
            <ul className="np-footer-list">
              {HELPFUL_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="np-footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="np-footer-col np-footer-location-col">
            <h2 className="np-footer-heading">Location</h2>
            <div className="np-footer-location">
              <svg
                className="np-footer-location-icon"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M10 17.5C13.25 14.35 15.5 11.4 15.5 8.5C15.5 5.46243 13.0376 3 10 3C6.96243 3 4.5 5.46243 4.5 8.5C4.5 11.4 6.75 14.35 10 17.5Z"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="10" cy="8.5" r="2" stroke="currentColor" strokeWidth="1.75" />
              </svg>
              <span>Bangladesh</span>
            </div>
          </div>
        </div>

        <div className="np-footer-bottom">
          <p className="np-footer-copyright">© {year} Nirapod. All rights reserved.</p>
          <button
            type="button"
            className="np-footer-back-top"
            data-np-scroll-top="true"
            aria-label="Back to top"
          >
            <span className="np-footer-back-top-label">Back to top</span>
            <span className="np-footer-back-top-circle" aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="none">
                <path
                  d="M10 15V5M10 5L5.75 9.25M10 5L14.25 9.25"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
