// Photographs supplied by IDROSUD. Keep descriptions factual; identities are not confirmed.
export type SitePhoto = {
  src: string;
  alt: string;
  focus?: "center" | "upper";
  caption?: string;
  position?: string;
  fit?: "cover" | "contain";
};
const photo = (file: string, alt: string, focus: SitePhoto["focus"] = "center"): SitePhoto => ({
  src: `/assets/images/${file}.jpg`, alt, focus,
});
export const sitePhotos = {
  home: photo("DSC_4645", "Due persone dietro il banco del punto vendita IDROSUD", "upper"),
  company: photo("DSC_4645", "Due persone al banco del punto vendita IDROSUD", "upper"),
  about: photo("DSC_6184", "Le persone di IDROSUD al banco, tra prodotti e componenti", "upper"),
  aboutStory: [
    { ...photo("DSC_4553", "Due persone conversano al banco del punto vendita IDROSUD"), position: "center 24%" },
    { ...photo("DSC_4570", "Ritratto di un uomo dietro il banco"), position: "center 46%" },
    photo("DSC_4669", "Una persona con la maglia IDROSUD prende un componente dall’espositore"),
    { ...photo("DSC_4637", "Due persone posano dietro il banco IDROSUD"), position: "67% center" },
    { ...photo("DSC_4541", "Due persone discutono davanti agli scaffali del negozio"), position: "43% center" },
    { ...photo("DSC_4675", "Una persona sistema gli accessori da piscina sull’espositore"), position: "center 56%" },
    { ...photo("DSC_4505", "Un uomo lavora su un componente al banco"), position: "62% 40%" },
  ],
  today: photo("DSC_4651", "Una giornata al banco del punto vendita IDROSUD"),
  team: [
    photo("DSC_6161", "Ritratto al banco del punto vendita IDROSUD", "upper"),
    photo("DSC_4669", "Una persona con la maglia IDROSUD sceglie componenti d’irrigazione dagli scaffali"),
  ],
};
export const sectorPhotos: Record<string, { card: SitePhoto; hero: SitePhoto }> = {
  "piscine-e-ricambi": {
    card: photo("DSC_4442", "Pompe per piscina esposte nel punto vendita"),
    hero: photo("DSC_4442", "Accessori per la pulizia della piscina nel punto vendita IDROSUD"),
  },
  "giardinaggio-e-irrigazione": {
    card: photo("DSC_4462", "Tubi e componenti per l’irrigazione in esposizione"),
    hero: photo("pexels-dubart-8791457", "L’esposizione di prodotti per l’irrigazione da IDROSUD"),
  },
  "filtrazione-e-depurazione": {
    card: photo("DSC_4497", "Lavorazione di un componente al banco IDROSUD"),
    hero: photo("DSC_4497", "Un componente in lavorazione al banco di IDROSUD"),
  },
};
export const storePhoto: SitePhoto = {
  ...photo("DSC_4659", "L'esposizione del punto vendita IDROSUD"),
};

// Context photographs are captioned when no specific product photo was supplied.
export const productPhotos: Partial<Record<string, SitePhoto>> = {
  "Vasche idromassaggio": {
    ...photo("pexels-ron-lach-8844586", "Una persona si rilassa in una vasca idromassaggio all’aperto"),
    position: "center 65%",
  },
  "Pompe e filtrazione": photo("DSC_4598", "Due pompe per piscina con prefiltro"),
  "Pulizia e manutenzione": photo("DSC_4467", "Retini e spazzole per la pulizia della piscina"),
  "Accessori e ricambi": photo("DSC_4451", "Raccordi in PVC sul banco di lavoro"),
  "Coperture e docce piscina": photo("DSC_4610", "Scaffali di accessori esposti nel punto vendita IDROSUD"),
  "Centraline e programmatori": photo("DSC_4460", "Centraline e programmatori per l’irrigazione"),
  "Irrigatori": photo("DSC_4603", "Irrigatori e componenti dell’impianto in esposizione"),
  "Tubi, valvole e accessori": photo("DSC_4623", "Raccordi e accessori in PVC nel punto vendita"),
};

// Present-day photographs accompany the unfinished history without implying archival provenance.
export const historyPhotos: Record<string, SitePhoto> = {
  origini: { ...photo("DSC_4637", "Le persone al banco IDROSUD"), caption: "Il punto vendita oggi" },
  percorso: { ...photo("DSC_4522", "Un confronto al banco del punto vendita") },
  oggi: sitePhotos.today,
};
