import { AssetImage } from './AssetImage';

export function SiteHeader() {
  return (
    <div className={"page-wrapper"}>
    <div id={""} className={"main-header-1"}>
    <div className={"w-layout-blockcontainer header-container w-container"}>
    <div className={"header-logo"}>
    <a href={"/"} aria-current={"page"} className={"link-logo w-inline-block w--current"}>
    <AssetImage asset="logo/nirapod-logo" loading={"lazy"} sizes={"(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px"} alt={""} className={"main-logo"} variants={[["logo/nirapod-logo-500","500w"],["logo/nirapod-logo-800","800w"],["logo/nirapod-logo-1080","1080w"],["logo/nirapod-logo","1280w"]]} />
    </a>
    </div>
    <div className={"header-menu"}>
    <ul role={"list"} className={"primary-menu"}>
    <li className={"primary-menu-item"}>
    <a href={"/"} aria-current={"page"} className={"menu-item-link w-inline-block w--current"}>
    <div className={"text-block"}>{"Home"}</div>
    <div style={{"WebkitTransform":"translate3d(0, 0, 0) scale3d(0, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)","MozTransform":"translate3d(0, 0, 0) scale3d(0, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)","transform":"translate3d(0, 0, 0) scale3d(0, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)"}} className={"menu-divider-lv1"}>
    </div>
    </a>
    </li>
    <li className={"primary-menu-item"}>
    <a href={"#why-nirapod"} className={"menu-item-link w-inline-block"}>
    <div className={"text-block-2"}>{"About"}</div>
    <div style={{"WebkitTransform":"translate3d(0, 0, 0) scale3d(0, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)","MozTransform":"translate3d(0, 0, 0) scale3d(0, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)","transform":"translate3d(0, 0, 0) scale3d(0, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)"}} className={"menu-divider-lv1"}>
    </div>
    </a>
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
    <li className={"primary-menu-item"}>
    <a href={"#Contact"} className={"menu-item-link w-inline-block"}>
    <div className={"text-block-6"}>{"Contact"}</div>
    <div style={{"WebkitTransform":"translate3d(0, 0, 0) scale3d(0, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)","MozTransform":"translate3d(0, 0, 0) scale3d(0, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)","transform":"translate3d(0, 0, 0) scale3d(0, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)"}} className={"menu-divider-lv1"}>
    </div>
    </a>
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
    <a href={"/"} aria-current={"page"} className={"link-logo w-inline-block w--current"}>
    <AssetImage asset="logo/nirapod-logo" loading={"lazy"} sizes={"(max-width: 1280px) 100vw, 1280px"} alt={""} className={"main-logo"} variants={[["logo/nirapod-logo-500","500w"],["logo/nirapod-logo-800","800w"],["logo/nirapod-logo-1080","1080w"],["logo/nirapod-logo","1280w"]]} />
    </a>
    </div>
    </div>
    <div className={"header-mobile-navigation"}>
    <ul role={"list"} className={"mobile-main-navigation"}>
    <li className={"mobile-menu-item"}>
    <div className={"menu-item-group"}>
    <a href={"/"} aria-current={"page"} className={"menu-mobile-item-link w-inline-block w--current"}>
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
    <li className={"mobile-menu-item"}>
    <div className={"menu-item-group"}>
    <a href={"#Contact"} className={"menu-mobile-item-link w-inline-block"}>
    <div className={"mobile-menu-item-text"}>{"Contact"}</div>
    </a>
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
