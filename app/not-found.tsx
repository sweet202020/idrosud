import { Button } from "@/components/ui";
export default function NotFound() {
  return (
    <section className="inner-hero">
      <div className="container">
        <h1>
          Riprendiamo
          <br />
          il filo.
        </h1>
        <div className="inner-intro">
          <p>
            Questa pagina non è disponibile. Torna alla homepage per esplorare
            le nostre soluzioni.
          </p>
          <Button href="/">Torna alla homepage</Button>
        </div>
      </div>
    </section>
  );
}
