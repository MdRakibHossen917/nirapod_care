import { AssetImage } from './AssetImage';

export function SiteHeader() {
  return (
    <div id="home" className={"page-wrapper"}>
    <div id={""} className={"main-header-1"}>
    <div className={"w-layout-blockcontainer header-container w-container"}>
    <div className={"header-logo"}>
    <a href="#home" aria-label="Nirapod Care home" aria-current={"page"} className={"link-logo w-inline-block w--current"}>
    <AssetImage asset="logo/nirapod-logo" loading={"eager"} alt={"Nirapodcare"} className={"main-logo"} />
    </a>
    </div>
    <div className={"header-menu"}>
    <ul role={"list"} className={"primary-menu"}>
    <li className={"primary-menu-item"}>
    <a href="#home" aria-current={"page"} className={"menu-item-link w-inline-block w--current np-menu-selected"}>{"Home"}</a>
    </li>
    <li className={"primary-menu-item"}>
    <a href={"#why-nirapod"} className={"menu-item-link w-inline-block"}>{"About"}</a>
    </li>
    <li className={"primary-menu-item"}>
    <a href={"#Feature"} className={"menu-item-link w-inline-block"}>{"Services"}</a>
    </li>
    <li className={"primary-menu-item"}>
    <a href={"#care-process"} className={"menu-item-link w-inline-block"}>{"How It Works"}</a>
    </li>
    <li className={"primary-menu-item"}>
    <a href={"#FAQs"} className={"menu-item-link w-inline-block"}>{"FAQs"}</a>
    </li>
    </ul>
    </div>
    <div className={"header-buttons-wrap"}>
    <a href={"#download-app"} className={"button-text-light nirapod-header-download"}>
      <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
      </svg>
      {"Download Now"}
    </a>
    </div>
    <button type="button" className="hamburger-menu-mobile" aria-label="Menu" aria-expanded="false" aria-controls="preview-mobile-menu">
    <div className={"hamburger-line-top"}>
    </div>
    <div className={"hamburger-line-middle"}>
    </div>
    <div className={"hamburger-line-bottom"} />
    </button>
    </div>
    <div id="preview-mobile-menu" className="header-mobile" inert>
    <div className={"header-mobile-inner"}>
    <div className={"header-mobile-branding"}>
    <div className={"header-logo"}>
    <a href="#home" aria-label="Nirapod Care home" aria-current={"page"} className={"link-logo w-inline-block w--current"}>
    <AssetImage asset="logo/nirapod-logo" loading={"lazy"} alt={"Nirapodcare"} className={"main-logo"} />
    </a>
    </div>
    </div>
    <div className={"header-mobile-navigation"}>
    <ul role={"list"} className={"mobile-main-navigation"}>
    <li className={"mobile-menu-item"}>
    <div className={"menu-item-group"}>
    <a href="#home" aria-current={"page"} className={"menu-mobile-item-link w-inline-block w--current"}>
    <div className={"mobile-menu-item-text"}>{"Home"}</div>
    </a>
    </div>
    </li>
    <li className={"mobile-menu-item"}>
    <div className={"menu-item-group"}>
    <a href={"#why-nirapod"} className={"menu-mobile-item-link w-inline-block"}>
    <div className={"mobile-menu-item-text"}>{"About"}</div>
    </a>
    </div>
    </li>
    <li className={"mobile-menu-item"}>
    <div className={"menu-item-group"}>
    <a href={"#Feature"} className={"menu-mobile-item-link w-inline-block"}>{"Services"}</a>
    </div>
    </li>
    <li className={"mobile-menu-item"}>
    <div className={"menu-item-group"}>
    <a href={"#care-process"} className={"menu-mobile-item-link w-inline-block"}>{"How It Works"}</a>
    </div>
    </li>
    <li className={"mobile-menu-item"}>
    <div className={"menu-item-group"}>
    <a href={"#FAQs"} className={"menu-mobile-item-link w-inline-block"}>{"FAQs"}</a>
    </div>
    </li>
    </ul>
    </div>
    </div>
    </div>
    <div className={"header-divider"}>
    <div className={"rain-drop-item"}>
    <div className={"rain-drop"}>
    </div>
    </div>
    <div className={"rain-drop-item"}>
    <div className={"rain-drop"}>
    </div>
    </div>
    </div>
    </div>
    </div>
  );
}
