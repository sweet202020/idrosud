import {
  Button,
  Card,
  Section,
  SectionHeader,
} from "@/components/ui";
import { SiteImage } from "@/components/site-image";
import { sitePhotos, historyPhotos } from "@/content/media";
import { RevealOnScroll } from "@/components/motion";
import { companyHistory, teamProfiles } from "@/content/about";

export const metadata = {
  alternates: { canonical: "/chi-siamo" },
  title: "Chi siamo · La nostra storia",
  description:
    "Le persone, le origini e il percorso di IDROSUD a Lecce. Una storia aziendale da raccontare attraverso i suoi protagonisti.",
  openGraph: {
    title: "Le persone e la storia di IDROSUD",
    description:
      "Dietro il nostro nome, le persone. Conosci il lato umano di IDROSUD.",
    url: "/chi-siamo",
  },
};

export default function About() {
  return (
    <>
      <section className="inner-hero about-hero">
        <div className="container">
          <h1>
            Prima di un nome,
            <br />
            le <span>persone.</span>
          </h1>
          <div className="inner-intro">
            <p>
              Un’azienda si racconta attraverso chi le dà vita. Qui trovano
              spazio le origini di IDROSUD, i ricordi e le persone che ne fanno
              parte.
            </p>
            <Button href="#la-nostra-storia">
              Segui la nostra storia
            </Button>
          </div>
          <SiteImage photo={sitePhotos.about} label="Le persone di IDROSUD" ratio="wide" sizes="(max-width: 1600px) 92vw, 1440px" eager />
          <div className="visual-caption">
            <span>LECCE, PUGLIA</span>
            <span>PERSONE · RICORDI · LEGAMI</span>
          </div>
        </div>
      </section>
      <Section className="about-story">
        <RevealOnScroll className="about-introduction">
          <h2 id="about-story-title">
            Ogni percorso ha i suoi <span>protagonisti.</span>
          </h2>
          <p className="about-story-copy">
            Una conversazione al banco, un componente da preparare, gli
            accessori da sistemare. Il lavoro di tutti i giorni nel nostro
            punto vendita di Lecce.
          </p>
        </RevealOnScroll>
        <ul className="about-story-photos" role="list" aria-labelledby="about-story-title">
          {sitePhotos.aboutStory.map((photo, index, photos) => {
            const wide = index === 0 || index === photos.length - 1;
            const mobileSize = index === 0 ? "92vw" : "45vw";

            return (
              <li key={photo.src}>
                <SiteImage
                  photo={photo}
                  label={photo.alt}
                  sizes={`(max-width: 700px) ${mobileSize}, ${wide ? "min(61vw, 950px)" : "min(30vw, 470px)"}`}
                />
              </li>
            );
          })}
        </ul>
      </Section>
      <Section id="la-nostra-storia" className="history-section">
        <SectionHeader
          title="Il filo della nostra storia."
        >
          <p>
            Tre capitoli da completare con ricordi, persone e fotografie aziendali.
          </p>
        </SectionHeader>
        <div className="history-timeline" data-scroll-timeline>
          <div className="history-line" aria-hidden="true">
            <span />
          </div>
          {companyHistory.map((chapter) => (
            <article className="story-chapter" key={chapter.id}>
              <div className="story-period">
                <span className="story-dot" aria-hidden="true" />
                <p>{chapter.period}</p>
              </div>
              <div className="story-content">
                <h3>
                  {chapter.id === "origini"
                    ? "Da un’idea, un inizio."
                    : chapter.id === "percorso"
                      ? "Le tappe che ci uniscono."
                      : "Una storia che continua."}
                </h3>
                <p className="content-placeholder-label">
                  SEGNAPOSTO · TESTO DA COMPLETARE
                </p>
                <p>{chapter.story}</p>
              </div>
              <SiteImage photo={historyPhotos[chapter.id]} label={chapter.media} />
            </article>
          ))}
        </div>
      </Section>
      <Section className="team-section">
        <SectionHeader
          title="Un volto, una storia."
        >
          <p>
            I profili seguenti sono segnaposto: nomi, ruoli e racconti personali
            saranno inseriti con le informazioni del team.
          </p>
        </SectionHeader>
        <div className="team-grid">
          {teamProfiles.map((person, index) => (
            <Card className="team-profile" key={person.id}>
              <SiteImage photo={sitePhotos.team[index]} label={person.media} ratio="portrait" sizes="(max-width: 700px) 92vw, 45vw" />
              <div className="team-profile-copy">
                <p className="content-placeholder-label">
                  SEGNAPOSTO PROFILO {String(index + 1).padStart(2, "0")}
                </p>
                <h3>{person.name}</h3>
                <p className="team-role">{person.role}</p>
                <p>{person.biography}</p>
              </div>
            </Card>
          ))}
        </div>
        <RevealOnScroll className="about-manifesto">
          <p className="story-quote">
            [Inserire una frase autentica del fondatore o di una persona del
            team.]
          </p>
          <p className="content-placeholder-label">
            SEGNAPOSTO CITAZIONE · [NOME E RUOLO]
          </p>
        </RevealOnScroll>
      </Section>
    </>
  );
}
