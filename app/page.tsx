import Script from 'next/script';
import { SiteHeader } from './_home/SiteHeader';
import { Hero } from './_home/Hero';
import { Services } from './_home/Services';
import { WhyNirapod } from './_home/WhyNirapod';
import { Ecosystem } from './_home/Ecosystem';
import { CareJourney } from './_home/CareJourney';
import { DownloadApp } from './_home/DownloadApp';
import { FrequentlyAskedQuestions } from './_home/FrequentlyAskedQuestions';
import { Footer } from './_home/Footer';

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <WhyNirapod />
        <Ecosystem />
        <CareJourney />
        <DownloadApp />
        <FrequentlyAskedQuestions />
      </main>
      <Footer />
      <Script src="/assets/js/nirapod-preview-interactions.js" strategy="afterInteractive" />
    </>
  );
}
