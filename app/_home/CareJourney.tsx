import { AssetImage } from './AssetImage';

function CareProgress({ currentStep, interactive = false }: { currentStep?: number; interactive?: boolean }) {
  return (
    <div className={interactive ? 'np-wheel-dots np-story-dots' : 'np-wheel-dots'} role="group" aria-label="Care journey progress">
      {[1, 2, 3, 4].map((step) => interactive ? (
        <button key={step} className="np-story-dot" type="button" aria-label={`Go to step ${step} of 4`} />
      ) : (
        <span key={step} className="np-wheel-dot" role="img" aria-label={`Step ${step} of 4`}
          aria-current={step === currentStep ? 'step' : undefined} />
      ))}
    </div>
  );
}

export function CareJourney() {
  return (
    <section id={"care-process"} className={"step-area"}>
    <div data-np-care-phones={"true"}>
    <AssetImage asset="care-journey/01-home" data-np-care-screen={"0"} alt={"Nirapod app — Home Screen"} sizes={"100vw"} loading={"lazy"} variants={[["care-journey/01-home-500","500w"],["care-journey/01-home-800","800w"],["care-journey/01-home","887w"]]} />
    <AssetImage asset="care-journey/02-select-service" data-np-care-screen={"1"} alt={"Nirapod app — Select Service"} sizes={"100vw"} loading={"lazy"} variants={[["care-journey/02-select-service-500","500w"],["care-journey/02-select-service-800","800w"],["care-journey/02-select-service","887w"]]} />
    <AssetImage asset="care-journey/03-select-caregiver" data-np-care-screen={"2"} alt={"Nirapod app — Select Caregiver"} sizes={"100vw"} loading={"lazy"} variants={[["care-journey/03-select-caregiver-500","500w"],["care-journey/03-select-caregiver-800","800w"],["care-journey/03-select-caregiver","887w"]]} />
    <AssetImage asset="care-journey/04-booking-preview" data-np-care-screen={"3"} alt={"Nirapod app — Booking Preview"} sizes={"100vw"} loading={"lazy"} variants={[["care-journey/04-booking-preview-500","500w"],["care-journey/04-booking-preview-800","800w"],["care-journey/04-booking-preview","887w"]]} />
    <CareProgress />
    <CareProgress interactive />
    </div>
    <div className="np-wheel-runway">
        <div className="np-wheel-stage">
        <div className="np-wheel-inner">
        <svg className="np-wheel-arc" aria-hidden="true">
        </svg>
        <div className="np-wheel-heading">
        <p className="np-wheel-kicker">YOUR CARE JOURNEY</p>
        <h2>Care in Four<br />Simple Steps.</h2>
        </div>
        <div className="np-wheel-details" role="list">
        <article role="listitem" className="np-wheel-detail">
        <div className="np-wheel-mobile-number">01</div>
        <div className="np-wheel-title-row">
        <span className="np-wheel-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24">
        <rect x="3" y="7" width="18" height="14" rx="3"/>
        <path d="M8 7V4h8v3M12 11v6M9 14h6"/>
        </svg>
        </span>
        <h3>Choose a Service</h3>
        </div>
        <p>Select the type of care your loved one needs.</p>
        <div className="np-wheel-stacked-phone"><CareProgress currentStep={1} /></div>
        </article>
        <article role="listitem" className="np-wheel-detail">
        <div className="np-wheel-mobile-number">02</div>
        <div className="np-wheel-title-row">
        <span className="np-wheel-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24">
        <rect x="5" y="4" width="14" height="17" rx="2"/>
        <path d="M9 4V2h6v2M9 10h6M9 14h6M9 18h4"/>
        </svg>
        </span>
        <h3>Share Your Care Needs</h3>
        </div>
        <p>Add the location, schedule and care requirements.</p>
        <div className="np-wheel-stacked-phone"><CareProgress currentStep={2} /></div>
        </article>
        <article role="listitem" className="np-wheel-detail">
        <div className="np-wheel-mobile-number">03</div>
        <div className="np-wheel-title-row">
        <span className="np-wheel-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24">
        <path d="M20.8 5.8a5 5 0 0 0-7.1 0L12 7.5l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 21l8.8-8.1a5 5 0 0 0 0-7.1Z"/>
        </svg>
        </span>
        <h3>Get Matched With Care</h3>
        </div>
        <p>Nirapod arranges a suitable care professional for your booking.</p>
        <div className="np-wheel-stacked-phone"><CareProgress currentStep={3} /></div>
        </article>
        <article role="listitem" className="np-wheel-detail">
        <div className="np-wheel-mobile-number">04</div>
        <div className="np-wheel-title-row">
        <span className="np-wheel-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24">
        <rect x="6" y="2" width="12" height="20" rx="3"/>
        <path d="m9 11 2 2 4-4M11 18h2"/>
        </svg>
        </span>
        <h3>Stay Connected</h3>
        </div>
        <p>Track your booking and care updates in the app.</p>
        <div className="np-wheel-stacked-phone"><CareProgress currentStep={4} /></div>
        </article>
        </div>
        <div className="np-wheel-controls">
        <button type="button" aria-label="Previous step">‹</button>
        <div className="np-wheel-progress">
        <span>01 / 04</span>
        <div className="np-wheel-track">
        <i>
        </i>
        </div>
        </div>
        <button type="button" aria-label="Next step">›</button>
        </div>
        </div>
        </div>
        </div>
    </section>
  );
}
