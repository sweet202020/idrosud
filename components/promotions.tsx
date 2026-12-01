import { promotions, type Promotion } from "@/content/promotions";
import { Button, Card, Section, SectionHeader } from "./ui";
import { PromotionGallery } from "./promotion-gallery";
import { RevealOnScroll } from "./motion";

export function PromotionCard({ promotion, eager = false }: { promotion: Promotion; eager?: boolean }) {
  return (
    <Card className="article-card promotion-card">
      <PromotionGallery images={promotion.images} eager={eager} />
      <div className="article-copy">
        <h3>{promotion.title}</h3>
        <p className="micro">{promotion.category} · OFFERTA INVERNALE</p>
        <p className="article-excerpt">{promotion.description}</p>
        <div className="promotion-conditions">
          <p className="promotion-price">{promotion.price} <span>{promotion.priceNote}</span></p>
          <p>{promotion.validity}</p>
        </div>
        <Button href="/contatti" variant="outline">
          Chiedi informazioni
        </Button>
      </div>
    </Card>
  );
}

export function PromotionsSection({
  preview = false,
}: {
  preview?: boolean;
}) {
  return (
    <Section className={`promotions-section${preview ? " promotions-section--preview" : ""}`}>
      <RevealOnScroll>
        {preview && <SectionHeader
          title={
            preview
              ? "La promozione del momento."
              : "Le promozioni, in un unico posto."
          }
        >
          {preview ? (
            <Button href="/promozioni" variant="text">
              Tutte le promozioni
            </Button>
          ) : (
            <p>
              Scopri i prodotti in promozione. Per disponibilità e condizioni,
              siamo a tua disposizione nel punto vendita.
            </p>
          )}
        </SectionHeader>}
        <div className="article-grid promotions-grid">
          {promotions.map((promotion) => (
            <PromotionCard promotion={promotion} eager={!preview} key={promotion.id} />
          ))}
        </div>
      </RevealOnScroll>
    </Section>
  );
}
