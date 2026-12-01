import { AssetImage } from './AssetImage';

export function Hero() {
  return (
    <section className={"hero"}>
    <div className={"w-layout-blockcontainer container w-container"}>
    <div className={"hero-content-wrapper"}>
    <div className={"hero-content-left"}>
    <div className={"hero-content-top"}>
    <div className={"hero-description-button"}>
    <div className={"hero-title-description"}>
    <div className={"hero-tag-title"} data-np-source-delay="300">
    <div className={"hero-tag"}>
    <p className={"tag-text hero-tag-text"}>{"Trusted Family Care, Wherever You Are"}</p>
    </div>
    <h1 className={"hero-title"}>{"Care for Your Family, Even From Miles Away"}</h1>
    </div>
    <div className={"hero-description-block"} data-np-source-delay="500">
    <div className={"line hide"}>
    </div>
    <p className={"hero-description"}>{"Nirapod helps you arrange trusted, verified support for your loved ones in Bangladesh—whenever they need someone by their side."}</p>
    </div>
    </div>
    </div>
    </div>
    <div className={"hero-content-bottom"} data-np-source-delay="600">
    <div id="family-stories" className={"review-box"}>
    <AssetImage asset="hero/review-avatar" loading={"eager"} sizes={"(max-width: 560px) 100vw, 560px"} alt={"Image"} className={"review-author-image"} variants={[["hero/review-avatar-500","500w"],["hero/review-avatar","560w"]]} />
    <div className={"review-box-content"}>
    <div className={"review-text-icon"}>
    <p className={"hero-review-score"}>{"4.8"}</p>
    <div className={"review-box-line hero-review-line"}>
    </div>
    <AssetImage asset="icons/rating-star" loading={"eager"} alt={"Icon"} className={"rating-icon"} />
    </div>
    <p className={"review-text-total"}>{"325k+ Total Reviews"}</p>
    </div>
    </div>
    </div>
    </div>
    <div className={"hero-content-right"} data-np-source-delay="300">
    <AssetImage asset="backgrounds/hero-backdrop" loading={"eager"} sizes={"(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px"} alt={"BG Shape"} className={"hero-image-bg-shape"} variants={[["backgrounds/hero-backdrop-500","500w"],["backgrounds/hero-backdrop-800","800w"],["backgrounds/hero-backdrop-1080","1080w"],["backgrounds/hero-backdrop","1145w"]]} />
    <AssetImage asset="hero/hand-and-phone" className={"hero-image-middle"} alt={"Image"} sizes={"(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px"} loading={"eager"} variants={[["hero/hand-and-phone-500","500w"],["hero/hand-and-phone-800","800w"],["hero/hand-and-phone-1080","1080w"],["hero/hand-and-phone","1086w"]]} />
    <AssetImage asset="hero/left-decoration" className={"hero-shape-image-left"} alt={"Shape"} sizes={"(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px"} loading={"eager"} variants={[["hero/left-decoration-2-500","500w"],["hero/left-decoration-2-800","800w"],["hero/left-decoration-2-1080","1080w"],["hero/left-decoration","1498w"]]} />
    <AssetImage asset="hero/right-decoration" className={"hero-shape-image-right"} alt={"Shape"} sizes={"(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px"} loading={"eager"} variants={[["hero/right-decoration-2-500","500w"],["hero/right-decoration-2-800","800w"],["hero/right-decoration-2-1080","1080w"],["hero/right-decoration","1498w"]]} />
    <div className={"hero-image-linear"}>
    </div>
    </div>
    </div>
    </div>
    </section>
  );
}
