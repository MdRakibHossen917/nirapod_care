import { AssetImage } from './AssetImage';

export function Footer() {
  return (
    <section className={"footer"}>
    <div className={"w-layout-blockcontainer container w-container"}>
    <div className={"footer-content-wrapper"}>
    <div className={"footer-content-top"}>
    <div className={"footer-description-social"}>
    <div className={"footer-logo-description"}>
    <a href={"/"} aria-current={"page"} className={"footer-logo-link w-inline-block w--current"}>
    <AssetImage asset="logo/nirapod-logo" sizes={"(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px"} alt={"Image"} loading={"lazy"} className={"footer-logo"} variants={[["logo/nirapod-logo-500","500w"],["logo/nirapod-logo-800","800w"],["logo/nirapod-logo-1080","1080w"],["logo/nirapod-logo","1280w"]]} />
    </a>
    <p className={"footer-description"}>{"Helping families arrange care for their loved ones in Bangladesh, wherever life takes them."}</p>
    </div>
    </div>
    <div className={"footer-manu-wrap"}>
    <div className={"footer-manu-list"}>
    <div className={"footer-manu-list-top"}>
    <p className={"footer-manu-title"}>{"Explore Nirapod"}</p>
    <div className={"footer-manu-line-wrap"}>
    <div className={"footer-manu-linear-line"}>
    </div>
    <div className={"footer-manu-middle-line"}>
    </div>
    </div>
    </div>
    <div className={"footer-manu-link-wrap"}>
    <a data-menu-button={""} href={"#Feature"} className={"manu-link w-inline-block"}>
    <div className={"manu-text-wrap"}>
    <p data-menu-text={""} className={"menu-text"}>{"Our Services"}</p>
    <p data-menu-text={""} className={"menu-text"}>{"Our Services"}</p>
    </div>
    </a>
    <a data-menu-button={""} href={"#why-nirapod"} className={"manu-link w-inline-block"}>
    <div className={"manu-text-wrap"}>
    <p data-menu-text={""} className={"menu-text"}>{"Why Nirapod"}</p>
    <p data-menu-text={""} className={"menu-text"}>{"Why Nirapod"}</p>
    </div>
    </a>
    <a data-menu-button={""} href={"#care-process"} className={"manu-link w-inline-block"}>
    <div className={"manu-text-wrap"}>
    <p data-menu-text={""} className={"menu-text"}>{"Care Process"}</p>
    <p data-menu-text={""} className={"menu-text"}>{"Care Process"}</p>
    </div>
    </a>
    <a data-menu-button={""} href={"#nirapod-app"} className={"manu-link w-inline-block"}>
    <div className={"manu-text-wrap"}>
    <p data-menu-text={""} className={"menu-text"}>{"The Nirapod App"}</p>
    <p data-menu-text={""} className={"menu-text"}>{"The Nirapod App"}</p>
    </div>
    </a>
    </div>
    </div>
    <div className={"footer-manu-list"}>
    <div className={"footer-manu-list-top"}>
    <p className={"footer-manu-title"}>{"Helpful Links"}</p>
    <div className={"footer-manu-line-wrap"}>
    <div className={"footer-manu-linear-line"}>
    </div>
    <div className={"footer-manu-middle-line"}>
    </div>
    </div>
    </div>
    <div className={"footer-manu-link-wrap"}>
    <a data-menu-button={""} href={"#FAQs"} className={"manu-link w-inline-block"}>
    <div className={"manu-text-wrap"}>
    <p data-menu-text={""} className={"menu-text"}>{"FAQs"}</p>
    <p data-menu-text={""} className={"menu-text"}>{"FAQs"}</p>
    </div>
    </a>
    <a data-menu-button={""} href={"#family-stories"} className={"manu-link w-inline-block"}>
    <div className={"manu-text-wrap"}>
    <p data-menu-text={""} className={"menu-text"}>{"Family Stories"}</p>
    <p data-menu-text={""} className={"menu-text"}>{"Family Stories"}</p>
    </div>
    </a>
    <a data-menu-button={""} href={"#download-app"} className={"manu-link w-inline-block"}>
    <div className={"manu-text-wrap"}>
    <p data-menu-text={""} className={"menu-text"}>{"Download App"}</p>
    <p data-menu-text={""} className={"menu-text"}>{"Download App"}</p>
    </div>
    </a>
    <a data-menu-button={""} href={"#Contact"} className={"manu-link w-inline-block"}>
    <div className={"manu-text-wrap"}>
    <p data-menu-text={""} className={"menu-text"}>{"Contact"}</p>
    <p data-menu-text={""} className={"menu-text"}>{"Contact"}</p>
    </div>
    </a>
    </div>
    </div>
    <div className={"footer-manu-list contact-list"}>
    <div className={"footer-manu-list-top"}>
    <p className={"footer-manu-title"}>{"Get in Touch"}</p>
    <div className={"footer-manu-line-wrap"}>
    <div className={"footer-manu-linear-line"}>
    </div>
    <div className={"footer-manu-middle-line"}>
    </div>
    </div>
    </div>
    <div className={"footer-contact-link-wrap"}>
    <div className={"footer-contact"}>
    <AssetImage asset="icons/contact-icon" loading={"lazy"} alt={"Icon"} className={"footer-contact-icon"} />
    <a href={"#Contact"} className={"footer-contact-link"}>{"Bangladesh"}</a>
    </div>
    <div className={"footer-contact middle"}>
    <AssetImage asset="icons/contact-icon-2" loading={"lazy"} alt={"Icon"} className={"footer-contact-icon"} />
    <a href={"#Contact"} className={"footer-contact-link"}>{"Send us a message"}</a>
    </div>
    </div>
    </div>
    </div>
    </div>
    <div className={"footer-content-bottom"}>
    <div className={"footer-divider-line"}>
    </div>
    <p className={"footer-bottom-text"}>{"© 2026 Nirapod. All rights reserved."}</p>
    </div>
    </div>
    </div>
    </section>
  );
}
