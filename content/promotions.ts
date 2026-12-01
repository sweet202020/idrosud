// Details transcribed from the supplied SUNNY poster; no expiry or stock level was supplied.
export const promotions = [{
  id: "doccia-sunny",
  category: "Piscine e accessori",
  title: "Doccia solare SUNNY 25 litri",
  description: "Soffione, miscelatore e lavapiedi, con serbatoio da 25 litri. Vieni a vederla nel nostro punto vendita a Lecce.",
  price: "€210",
  priceNote: "IVA inclusa",
  validity: "Offerta invernale. Contattaci per disponibilità e condizioni.",
  images: [
    {
      src: "/assets/promo/hf_20261107_202531_68fcce99-1238-49e4-9192-ebdd3ff59c74.jpg",
      alt: "Doccia solare SUNNY da 25 litri in funzione a bordo piscina",
      label: "Vista a bordo piscina",
    },
    {
      src: "/assets/promo/hf_20261107_202944_ec6c6ed3-8e96-4819-aa72-2eb51b4edfc4.jpg",
      alt: "Doccia solare SUNNY con indicazioni di soffione, serbatoio da 25 litri, miscelatore e lavapiedi",
      label: "Dettagli della doccia",
    },
    {
      src: "/assets/promo/hf_20261107_204041_00f9f8d1-f0ff-4a88-9ab1-c243680b053c.jpg",
      alt: "Doccia solare SUNNY con il getto del lavapiedi in uso",
      label: "Lavapiedi in uso",
    },
  ],
}];
export type Promotion = (typeof promotions)[number];
