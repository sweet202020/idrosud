import { SiteImage } from "./site-image";
import { sectorPhotos, productPhotos } from "@/content/media";
import { type Sector, sectors, productAnchor } from "@/content/site";
import {
  Button,
  Card,
  Section,
  SectionHeader,
} from "./ui";
import { CategoryCard } from "./sections";
import { RevealOnScroll } from "./motion";
export function SectorPage({ sector }: { sector: Sector }) {
  const isFiltration = sector.slug === "filtrazione-e-depurazione";
  const contactHref = isFiltration ? "/contatti#scrivici" : "/contatti";

  return (
    <>
      <section className={isFiltration ? "inner-hero filtration-hero" : "inner-hero"}>
        <div className="container">
          <div>
            <h1>{isFiltration ? sector.title : sector.tagline}</h1>
            <div className="inner-intro">
              <p>{sector.intro}</p>
              {isFiltration ? (
                <div className="filtration-actions">
                  <Button href="#sistemi-e-componenti">Esplora le soluzioni</Button>
                  <Button href={contactHref} variant="text">Chiedi informazioni</Button>
                </div>
              ) : (
                <Button href={contactHref}>Chiedi informazioni</Button>
              )}
            </div>
          </div>
          <SiteImage
            photo={sectorPhotos[sector.slug]?.hero}
            label={sector.media}
            ratio={isFiltration ? "landscape" : "wide"}
            sizes={isFiltration ? "(max-width: 850px) 92vw, (max-width: 1600px) 45vw, 690px" : "(max-width: 1600px) 92vw, 1440px"}
            eager
          />
        </div>
      </section>
      <Section
        className={isFiltration ? "filtration-products" : undefined}
        id={isFiltration ? "sistemi-e-componenti" : undefined}
      >
        <RevealOnScroll>
          <SectionHeader title={isFiltration ? "Sistemi e componenti" : "Quello che ti serve."} />
          <div className="product-grid">
            {sector.products.map((product) => {
              const productPhoto = productPhotos[product.title];
              const layoutClass = product.title === "Vasche idromassaggio"
                ? " product-card--spa"
                : !isFiltration && !productPhoto ? " product-card--text" : "";
              return (
                <Card className={`product-card${layoutClass}`} key={product.title} id={productAnchor(product.title)}>
                  {productPhoto && <SiteImage photo={productPhoto} label={product.title} sizes="(max-width: 700px) 92vw, 45vw" />}
                  <div className="product-copy">
                    <h3>{product.title}</h3>
                    <p>{product.text}</p>
                    <Button href={contactHref} variant="text">
                      Chiedi informazioni
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </RevealOnScroll>
      </Section>
      <Section className={isFiltration ? "faq-section filtration-faq" : "faq-section"}>
        <SectionHeader title="Da dove iniziare?" />
        <div className="accordion">
          {sector.faqs.map((f) => (
            <details key={f.q}>
              <summary>
                {f.q}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </Section>
      <Section>
        <SectionHeader
          title="Le altre soluzioni."
        />
        <div className="category-grid category-grid--two">
          {sectors
            .filter((s) => s.slug !== sector.slug)
            .map((s) => (
              <CategoryCard sector={s} key={s.slug} />
            ))}
        </div>
      </Section>
    </>
  );
}
