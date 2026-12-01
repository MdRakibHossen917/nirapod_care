import { AssetImage } from './AssetImage';

const headingLines = ['Stay Connected.', 'Stay Involved.', 'Stay Assured.'];

export function DownloadApp() {
  return (
    <section id={"download-app"} className={"apps"}>
    <div className={"w-layout-blockcontainer container w-container"}>
    <div className={"apps-content-wrapper"}>
    <div className={"apps-content-right"}>
    <div className={"apps-title-description"}>
    <div className={"apps-title-area"} data-np-source-delay="200">
    <p className={"tag-text"}>{"Care for Your Family, From Anywhere"}</p>
    <h2 className={"section-title neutral-01-text"}>
      {headingLines.map((line, index) => (
        <span key={line}>{index > 0 ? ' ' : ''}{line}</span>
      ))}
    </h2>
    </div>
    <p className={"section-description neutral-02-text"} data-np-source-delay="400">{"Manage your family’s care from anywhere with Nirapod. Book trusted support, track services, and stay connected with your loved ones in Bangladesh."}</p>
    </div>
    <div className={"apps-link-wrap"} data-np-source-delay="600">
    <a href={"https://www.apple.com/app-store/"} className={"app-store w-inline-block"}>
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35-4.87-5.02-4.15-12.66 1.38-12.94 1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.53 4.06ZM12.03 7.29c-.15-2.23 1.66-4.07 3.74-4.25.29 2.57-2.33 4.5-3.74 4.25Z"/>
      </svg>
      <span className="app-button-text-wrap">
        <span className="app-button-caption">Download on the</span>
        <strong>App Store</strong>
      </span>
    </a>
    <a href={"https://play.google.com/store/games?hl=en"} className={"google-play w-inline-block"}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path d="M4 4.6v14.8a1 1 0 0 0 1.5.86l14-7.4a1 1 0 0 0 0-1.76l-14-7.4A1 1 0 0 0 4 4.6Z"/>
        <path d="m4.5 4.2 11 11m-11 4.6 11-11"/>
      </svg>
      <span className="app-button-text-wrap">
        <span className="app-button-caption">Get it on</span>
        <strong>Google Play</strong>
      </span>
    </a>
    </div>
    </div>
    <div className={"apps-content-left"}>
    <div className={"apps-content-bg-shape"}>
    <AssetImage asset="backgrounds/download-decoration" className={"apss-bg-shape-image"} alt={"Shape"} sizes={"100vw"} loading={"lazy"} variants={[["backgrounds/download-decoration-2-500","500w"],["backgrounds/download-decoration-2-800","800w"],["backgrounds/download-decoration-2-1080","1080w"],["backgrounds/download-decoration","1126w"]]} />
    </div>
    <AssetImage asset="ecosystem/download-app-phone" className={"apps-absolute-image-block"} alt={"Image"} sizes={"100vw"} loading={"lazy"} variants={[["ecosystem/download-app-phone-500","500w"],["ecosystem/download-app-phone-800","800w"],["ecosystem/download-app-phone-1080","1080w"],["ecosystem/download-app-phone","1448w"]]} />
    </div>
    </div>
    </div>
    <div className={"apps-bg-shape-right"}>
    <AssetImage asset="backgrounds/download-right-decoration" loading={"lazy"} alt={"Shape"} className={"apps-bg-right-shape"} />
    </div>
    </section>
  );
}
