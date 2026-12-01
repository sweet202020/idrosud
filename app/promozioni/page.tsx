import { Button } from "@/components/ui";
import { PromotionsSection } from "@/components/promotions";
export const metadata = {
  title: "Promozioni",
  description:
    "Lo spazio IDROSUD dedicato alle promozioni per piscine, giardinaggio, irrigazione e trattamento dell’acqua.",
  alternates: { canonical: "/promozioni" },
  openGraph: {
    title: "Promozioni | IDROSUD",
    description: "Prodotti e promozioni nel mondo dell’acqua e del verde.",
    url: "/promozioni",
  },
};
export default function PromotionsPage() {
  return (
    <>
      <section className="inner-hero promotions-hero">
        <div className="container">
          <h1>
            Le promozioni IDROSUD.
          </h1>
          <div className="inner-intro">
            <p>
              Consulta l’offerta e chiedici informazioni su caratteristiche,
              disponibilità e condizioni in negozio.
            </p>
            <Button href="/contatti" variant="outline">
              Contattaci per informazioni
            </Button>
          </div>
        </div>
      </section>
      <PromotionsSection />
    </>
  );
}
