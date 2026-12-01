import { Button, Card, Section } from "./ui";
import { RevealOnScroll } from "./motion";

export function SeasonalIdeas() {
  return (
    <Section className="seasonal-section" id="idee-per-la-stagione">
      <RevealOnScroll className="seasonal-layout">
        <div className="seasonal-intro">
          <h2>In questi mesi nascono le idee,<br /><span>a maggio si concretizzano.</span></h2>
          <p>Pensa al tuo spazio all’aperto. Partiamo dalle tue idee, per scegliere insieme cosa approfondire.</p>
          <Button href="/contatti" variant="outline">Raccontaci la tua idea</Button>
        </div>
        <Card className="product-card seasonal-card">
          <div className="media seasonal-video">
            <video autoPlay controls muted playsInline preload="none" poster="/assets/images/idromassaggio-video-poster.jpg" aria-label="Video della vasca idromassaggio">
              <source src="/assets/videos/8844953-uhd_2160_4096_25fps.mp4" type="video/mp4" />
              Il browser non supporta la riproduzione video.
            </video>
          </div>
          <div className="product-copy">
            <h3>Vasche idromassaggio</h3>
            <p>Un angolo da dedicare a te. Raccontaci lo spazio che hai e come vorresti viverlo.</p>
            <Button href="/piscine-e-ricambi#vasche-idromassaggio" variant="text">Esplora le soluzioni</Button>
          </div>
        </Card>
      </RevealOnScroll>
    </Section>
  );
}
