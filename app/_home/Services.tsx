import { AssetImage } from './AssetImage';
import assets from './image-assets.json';

export function Services() {
  const artwork = assets['services/service-card-background'];
  const source = artwork.placeholder ? undefined : artwork.src;

  return (
    <section data-card-background={source} data-np-original-cards={source ? undefined : 'source-unavailable'} id={"Feature"} className={"feature section-padding-v2"}>
    <div className={"w-layout-blockcontainer container w-container"}>
    <div className={"feature-content-wrapper"}>
    <div className={"feature-title-area"}>
    <p className={"nirapod-services-eyebrow"}>{"OUR CARE SERVICES"}</p>
    <h2 className={"section-title"}>{"The Right Care, When You Need It Most"}</h2>
    </div>
    <div className={"feature-card-wrap"}>
    <div className={"feature-card"}>
    <div className={"feature-card-content-wrap color_card_01"}>
    <AssetImage asset="icons/service-icon" loading={"lazy"} alt={"Icon"} className={"feature-card-icon"} />
    <div className={"feature-card-content"}>
    <p className={"feature-card-title"}>{"Home Caregiver"}</p>
    <p className={"feature-card-description"}>{"Trained and verified caregivers for daily assistance and personal care at home."}</p>
    </div>
    </div>
    <div className={"feature-card-bg-linear"}>
    </div>
    </div>
    <div className={"feature-card color_card_03 card_two"}>
    <div className={"feature-card-content-wrap"}>
    <AssetImage asset="icons/service-icon-2" loading={"lazy"} alt={"Icon"} className={"feature-card-icon"} />
    <div className={"feature-card-content"}>
    <p className={"feature-card-title"}>{"Nursing Care"}</p>
    <p className={"feature-card-description"}>{"Professional nursing support for your loved ones at home or in hospital."}</p>
    </div>
    </div>
    </div>
    <div className={"feature-card color_card_03"}>
    <div className={"feature-card-content-wrap"}>
    <AssetImage asset="icons/service-icon-3" loading={"lazy"} alt={"Icon"} className={"feature-card-icon"} />
    <div className={"feature-card-content"}>
    <p className={"feature-card-title"}>{"Physiotherapy"}</p>
    <p className={"feature-card-description"}>{"Physiotherapy support to help with mobility, recovery and everyday movement."}</p>
    </div>
    </div>
    </div>
    <div className={"feature-card"}>
    <div className={"feature-card-content-wrap color_card_04"}>
    <AssetImage asset="icons/service-icon-4" loading={"lazy"} alt={"Icon"} className={"feature-card-icon"} />
    <div className={"feature-card-content"}>
    <p className={"feature-card-title"}>{"Medicine Delivery"}</p>
    <p className={"feature-card-description"}>{"Convenient delivery of prescribed medicines directly to your loved ones."}</p>
    </div>
    </div>
    <div className={"feature-card-bg-linear"}>
    </div>
    </div>
    </div>
    </div>
    </div>
    </section>
  );
}
