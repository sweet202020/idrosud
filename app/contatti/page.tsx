import { Arrow, Section } from "@/components/ui";
import { ContactMap } from "@/components/contact-map";
import { ContactForm } from "@/components/contact-form";
import { SiteImage } from "@/components/site-image";
import { storePhoto } from "@/content/media";
import { company } from "@/content/site";
export const metadata = {
  alternates: { canonical: "/contatti" },
  title: "Contatti",
  description:
    "Contatta IDROSUD a Lecce: Viale Grassi 1/D, telefono 0832 359673, info@idrosudsrls.it.",
  openGraph: {
    title: "Contatti | IDROSUD",
    description:
      "Parliamo della tua esigenza. Trovi IDROSUD a Lecce, Viale Grassi 1/D.",
  },
};
export default function Page() {
  return (
    <>
      <section className="inner-hero contact-hero">
        <div className="container contact-hero-layout">
          <div className="contact-intro">
            <h1>Come possiamo aiutarti?</h1>
            <p className="lead">Un ricambio da trovare, un prodotto da scegliere o un consiglio. Raccontaci cosa ti serve.</p>
          </div>
          <ContactMap />
          <div className="contact-details">
            <div className="contact-channels">
              <div>
                <p>Telefono</p>
                <a href="tel:+390832359673">{company.phone}</a>
                <a href="tel:+393477290629">{company.mobile}</a>
              </div>
              <div>
                <p>Email</p>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </div>
            </div>
            <a className="text-link contact-form-link" href="#scrivici">Vai al modulo <Arrow /></a>
          </div>
        </div>
      </section>
      <Section className="contact-section" id="scrivici">
        <div className="contact-layout">
          <div className="contact-visit">
            <h2>Orari estivi</h2>
            <dl>
              <div><dt>Lunedì – venerdì</dt><dd>7:30 – 13:00 / 16:30 – 19:30</dd></div>
              <div><dt>Sabato</dt><dd>8:30 – 13:00</dd></div>
            </dl>
            <p className="form-note">Per gli orari aggiornati, chiamaci prima della visita.</p>
            <SiteImage photo={storePhoto} label="Punto vendita IDROSUD" sizes="(max-width: 900px) 92vw, 36vw" />
          </div>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
