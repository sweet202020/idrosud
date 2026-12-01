"use client";

import { useState } from "react";
import { contactLinks } from "@/content/contact-links";
import { company } from "@/content/site";
import { Arrow } from "./ui";

export function ContactMap() {
  const [view, setView] = useState<"map" | "satellite">("satellite");

  return (
    <section className="contact-map" id="dove-siamo" aria-labelledby="contact-map-title">
      <div className="contact-map-bar">
        <h2 id="contact-map-title">Vieni a trovarci</h2>
        <div className="contact-map-views" role="group" aria-label="Vista della mappa">
          <button type="button" aria-pressed={view === "map"} onClick={() => setView("map")}>Mappa</button>
          <button type="button" aria-pressed={view === "satellite"} onClick={() => setView("satellite")}>Satellite</button>
        </div>
      </div>
      <iframe
        src={view === "satellite" ? `${contactLinks.mapsEmbed}&t=k` : contactLinks.mapsEmbed}
        title="Google Maps – IDROSUD, Viale Giuseppe Grassi 1/D, Lecce"
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
      <div className="contact-map-bar contact-map-location">
        <p><strong>IDROSUD</strong><span>{company.address} · {company.city}</span></p>
        <a href={contactLinks.maps} target="_blank" rel="noopener noreferrer">
          Indicazioni stradali <Arrow diagonal />
          <span className="visually-hidden"> (si apre in una nuova scheda)</span>
        </a>
      </div>
    </section>
  );
}
