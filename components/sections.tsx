import Link from "next/link";
import { SiteImage } from "./site-image";
import { sitePhotos, sectorPhotos } from "@/content/media";
import { sectors, type Sector } from "@/content/site";
import {
  Arrow,
  Button,
  Card,
  Section,
  SectionHeader,
} from "./ui";
import { RevealOnScroll } from "./motion";
export function CategoryCard({ sector }: { sector: Sector }) {
  return (
    <Card className="category-card">
      <Link href={`/${sector.slug}`} className="category-link">
        <SiteImage photo={sectorPhotos[sector.slug]?.card} label={sector.media} />
        <div className="category-copy">
          <h3>{sector.title}</h3>
          <p>{sector.description}</p>
          <span className="text-link">
           Esplora soluzioni da cambiare <Arrow />
          </span>
        </div>
      </Link>
    </Card>
  );
}
export function SectorsSection() {
  return (
    <Section id="soluzioni" className="solutions-section">
      <RevealOnScroll>
        <SectionHeader
          title="L’acqua ci unisce."
        >
          <p>
            Tre ambiti, un unico punto di riferimento.
            <br />
            Prodotti e competenza per ciò che ti serve.
          </p>
        </SectionHeader>
        <div className="category-grid">
          {sectors.map((s) => (
            <CategoryCard key={s.slug} sector={s} />
          ))}
        </div>
      </RevealOnScroll>
    </Section>
  );
}
export function CompanyIntro() {
  return (
    <Section className="company-section">
      <RevealOnScroll className="company-grid">
        <div>
          <h2>
            La competenza
            <br />
            prende <span>forma.</span>
          </h2>
          <p>
            Ascoltare, capire, orientare. Per noi tutto parte dalle tue
            esigenze: dalla scelta di un ricambio alla cura del verde, fino al
            trattamento dell’acqua.
          </p>
          <p>
            Affianchiamo privati e professionisti con prodotti, conoscenza
            tecnica e assistenza pre e post vendita.
          </p>
          <Button href="/chi-siamo">
            La nostra storia
          </Button>
        </div>
        <div className="company-visual">
          <SiteImage photo={sitePhotos.company} label="Le persone di IDROSUD" ratio="landscape" sizes="(max-width: 700px) 92vw, 45vw" />
          <span className="visual-caption">
            LECCE, PUGLIA <span>ACQUA · TECNOLOGIA · PERSONE</span>
          </span>
        </div>
      </RevealOnScroll>
    </Section>
  );
}
export function Strengths() {
  return (
    <Section className="strengths-section">
      <RevealOnScroll>
        <SectionHeader
          title="Prima i tuoi bisogni."
        />
        <div className="feature-grid">
          {[
            {
              title: "Competenza tecnica",
              text: "Un aiuto per orientarti tra prodotti, componenti e soluzioni.",
            },
            {
              title: "Ascolto e cortesia",
              text: "Un confronto diretto per comprendere le tue esigenze.",
            },
            {
              title: "Prima e dopo l’acquisto",
              text: "Assistenza pre e post vendita per accompagnare la tua scelta.",
            },
          ].map((f) => (
            <Card className="feature-card" key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </Card>
          ))}
        </div>
      </RevealOnScroll>
    </Section>
  );
}
