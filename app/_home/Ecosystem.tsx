import BalancedEcosystemScene from './BalancedEcosystemScene';

export function Ecosystem() {
  return (
    <section id={"nirapod-app"} className={"counter section-padding"}>
    <div data-np-eco={"true"}>
    <div data-np-eco-copy={"true"}>
    <div data-np-eco-eyebrow={"true"}>{"Connected care, simplified"}</div>
    <h2 data-np-eco-title={"true"}>{"Everything Your Family Needs, Together."}</h2>
    <p data-np-eco-intro={"true"}>{"From the first booking to ongoing updates, Nirapod keeps care organized, visible and easy to manage."}</p>
    </div>
    <BalancedEcosystemScene phoneSrc="/assets/ecosystem/nirapod-uniform-01-home.png" />
    </div>
    </section>
  );
}
