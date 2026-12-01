import { SeasonalIdeas } from "@/components/seasonal-ideas";
import { PromotionsSection } from "@/components/promotions";
import { siteUrl } from "@/content/config";
import { ProductExplorer } from "@/components/product-explorer";
import { HeroVideo } from "@/components/hero-video";
import { company } from "@/content/site";
import { Button } from "@/components/ui";
import {
  CompanyIntro,
  SectorsSection,
  Strengths,
} from "@/components/sections";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <>
      <section className="hero hero--video">
        <HeroVideo />
        <div className="container hero-inner">
          <div className="hero-content">
            <div className="hero-title">
              <h1>
                Dove c’è acqua,
                <br />
                noi ci <span>siamo.</span>
              </h1>
            </div>
            <div className="hero-bottom">
              <p>
                Ricambi e accessori per piscine, prodotti per il giardinaggio e
                l’irrigazione, sistemi di filtrazione e depurazione dell’acqua.
              </p>
              <div className="hero-actions">
                <Button href="#soluzioni">Esplora soluzioni da cambiare</Button>
                <Button href="/contatti" variant="outline">Contattaci</Button>
              </div>
            </div>
          </div>
          <div className="hero-media-footer">
            <span className="micro">L’ACQUA È IL NOSTRO ELEMENTO.</span>
            <a className="scroll-link" href="#soluzioni">Scopri le soluzioni</a>
          </div>
        </div>
      </section>
      <SectorsSection />
      <ProductExplorer />
      <CompanyIntro />
      <Strengths />
      <SeasonalIdeas />
      <PromotionsSection preview />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Store",
            name: company.name,
            url: siteUrl.origin,
            telephone: company.phone,
            email: company.email,
            address: {
              "@type": "PostalAddress",
              streetAddress: company.address,
              addressLocality: "Lecce",
              postalCode: "73100",
              addressCountry: "IT",
            },
          }),
        }}
      />
    </>
  );
}
