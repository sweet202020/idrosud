# IDROSUD

Sito vetrina in italiano, realizzato con Next.js 16.4, React 19 e TypeScript. L’effetto acqua usa jQuery e jQuery Ripples distribuiti localmente in `public/vendor/`. Il progetto viene consegnato nel repository locale, senza pubblicazione.

## Avvio

```sh
npm install
npm run dev
```

Gli script di sviluppo e build usano Webpack, compatibile con il fallback SWC WebAssembly quando Windows blocca il modulo nativo. In questo caso l'avviso SWC resta visibile, ma non impedisce l'avvio; Turbopack richiede invece il modulo nativo.

Aprire l’URL mostrato nel terminale. Per la produzione:

L’anteprima LAN `http://192.168.1.7:3000` è autorizzata in `allowedDevOrigins` dentro `next.config.ts`, per consentire anche la connessione HMR. Se l’indirizzo locale cambia, aggiornare quella voce: una connessione HMR bloccata può lasciare il browser su una versione precedente. In sviluppo, i messaggi `[IDROSUD motion]` e `[IDROSUD ripple]` riportano lo stato degli effetti nella console e nei log di sviluppo di Next.js; non sono attivi in produzione.

```sh
npm run build
npm start
```

## Organizzazione

- `app/`: homepage, tre settori, chi siamo, contatti, promozioni, privacy, cookie e pagina 404; metadati per pagina, sitemap e robots.
- `app/globals.css`: sistema globale con palette, gradiente, tipografia, spaziatura, proporzioni dei media, durate, stili condivisi e regole responsive. Breakpoint centralizzati: tablet 1000px, mobile 700px; adattamento ampio a 1600px.
- `components/ui.tsx`: pulsanti con varianti, icone, contenitori di sezione, card, CTA e segnaposto media.
- `components/sections.tsx` e `sector-page.tsx`: sezioni e struttura riutilizzata dalle pagine dei tre settori.
- `components/header.tsx`: menu fisso con sfondo stone, navigazione compatta, pannello soluzioni e menu mobile. Gestisce Escape, chiusura esterna, focus e blocco dello scroll su mobile. `components/navigation.tsx` mantiene il footer ed esporta l’header. Gli stili usano `--header-offset` per lasciare spazio al contenuto e agli ancoraggi.
- `components/product-explorer.tsx`: selettore delle tre macrocategorie con radio nativi e pannelli CSS, utilizzabile anche senza JavaScript; ogni pannello include un link esplicito alla pagina del settore.
- `components/motion.tsx`: contenitore dichiarativo per gli ingressi allo scroll. `components/scroll-experience.tsx` usa IntersectionObserver e Web Animations per opacità e traslazione per far comparire i contenuti una sola volta. Gli elementi già visibili restano stabili; quelli sotto la schermata vengono preparati prima dell’ingresso. Contenitori e figli non vengono animati insieme, e i contenuti rivelati restano visibili anche quando cambia la preferenza di movimento. Non sono usate timeline che legano fotogramma e posizione di scroll. Focus e assenza di JavaScript mantengono il contenuto accessibile. Un MutationObserver registra anche i contenuti caricati dopo il layout da Next.js.
- Le animazioni seguono la preferenza di sistema. Il comando nel footer permette di attivarle o ridurle e recupera la scelta esplicita salvata con la chiave `idrosud-motion`. Video, scroll e acqua rispondono allo stesso evento di preferenza.
- `components/water-ripple-section.tsx`: effetto collegato ai blocchi esistenti tramite un aggancio invisibile. Applica l’effetto al blocco finale già presente, marcato con `waterEffect` sul componente `Section`/`CTASection` oppure `data-water-ripple`. La CTA condivisa nel layout, subito prima del footer, contiene il titolo "Ogni esigenza. La giusta soluzione." ed è l’unica sezione con effetto acqua, anche nelle pagine informative e nella 404. Usa lo stesso motore WebGL del riferimento Water Ripple Animation: jQuery Ripples 0.6.3, con jQuery 3.7.1. File e licenze MIT sono in `public/vendor/`; non si caricano script da CDN. La texture grafica è generata in memoria dai colori della palette; la fotografia del riferimento non viene importata. Le onde reagiscono a mouse e tocco e vengono generate automaticamente mentre il blocco è visibile. Il rendering viene nascosto fuori schermo, e a scheda nascosta; testo e link esistenti rimangono accessibili.
- `content/about.ts`: capitoli della storia aziendale e profili personali. Date, nomi, ruoli, biografie e citazione non confermati sono segnaposto espliciti. Modificare questi dati per completare `/chi-siamo`; i due profili sono esempi di impaginazione e non rappresentano il numero effettivo di persone in azienda.
- `content/site.ts`: contatti, navigazione, settori, categorie prodotto, domande frequenti e collegamenti agli articoli.
- `content/blog.ts`: archivio storico usato per riconoscere e reindirizzare i precedenti URL degli articoli verso `/promozioni`.
- `content/config.ts`: origine del sito per canonical, sitemap e dati strutturati. Copiare `.env.example` in `.env.local` e impostare `NEXT_PUBLIC_SITE_URL` con il dominio nuovo prima della build di pubblicazione. Il valore predefinito è `http://localhost:3000`; il sito precedente non viene utilizzato come fallback.

## Font locali

Le dichiarazioni `@font-face` sono in `app/globals.css`. Outfit variabile (100–900) è usato per i titoli; Manrope variabile (200–800) per testo e interfaccia. I file provengono da `public/assets/font/`; non vengono richiesti font esterni. Sono presenti anche Plus Jakarta Sans, Montserrat e Macondo, non utilizzati. Le licenze OFL restano nelle rispettive cartelle.

## Sostituire i segnaposto

Le fotografie fornite sono in `public/assets/images/`; le grafiche promozionali in `public/assets/promo/`. La selezione e i testi alternativi sono centralizzati in `content/media.ts`. `components/site-image.tsx` usa Next Image con dimensioni responsive (`sizes`), lazy loading sotto la piega e contenitori con proporzioni riservate per evitare salti di layout. Le foto principali vengono caricate subito.

Sono utilizzate foto del banco e delle persone in homepage e Chi siamo; pompe, accessori piscina, irrigatori e centraline nelle categorie e nei prodotti pertinenti. Nomi, ruoli e racconti restano segnaposto. Non sono state attribuite identità alle persone fotografate. Nei capitoli di storia, le foto attuali sono indicate come tali. I prodotti senza una fotografia specifica sono presentati come righe testuali, senza foto generiche di riempimento. Non rimangono segnaposto immagine; i contenuti aziendali non confermati restano segnaposto testuali. Nessun video simulato.

Per cambiare una foto modificare `content/media.ts`. Le locandine utilizzano `object-fit: contain` per mostrare integralmente testo e prezzo, le fotografie `cover` con ritagli responsive.

## Promozioni

La pagina pubblica delle offerte si trova in `/promozioni`. Menu desktop/mobile, footer e anteprima in homepage rimandano a questa pagina. I vecchi URL del blog e degli approfondimenti sono reindirizzati alle promozioni e non sono inclusi nella sitemap.

La promozione SUNNY (doccia solare da 25 litri con lavapiedi, €210 IVA inclusa) proviene dalla locandina fornita `hf_20261107_202944_ec6c6ed3-8e96-4819-aa72-2eb51b4edfc4.jpg`. Le dieci grafiche sono varianti della stessa offerta: viene mostrata una sola scheda. Non sono stati inventati scadenza, disponibilità o sconti comparativi; il sito invita a chiedere conferma in negozio. Testi, prezzo e immagine sono in `content/promotions.ts`; componenti in `components/promotions.tsx`. I dati in `content/blog.ts` servono per i redirect dei vecchi percorsi.

## Contatti e contenuti

Il modulo ha validazione HTML (campi obbligatori, email, lunghezze) e genera una bozza `mailto:`. Non esiste un backend: nessuna richiesta viene inviata dal sito, nessun dato è salvato. L’utente apre, verifica e invia la bozza nel proprio programma email. Telefono ed email diretta restano disponibili. Per un invio dal sito servirà implementare un endpoint, gestione errori e relativa informativa.

Le informazioni aziendali sono state verificate il 16 ottobre 2026 sulle pagine aziendali precedenti dedicate a piscine, giardinaggio, depurazione e contatti. La comunicazione riguarda fornitura di prodotti, ricambi e supporto alla scelta, senza attribuire all’azienda costruzione di piscine. Gli orari sono indicati come estivi, secondo la fonte, con invito a verificarli telefonicamente. Nessuna promozione o disponibilità è stata migrata.

Il blog precedente è stato sostituito dalle promozioni. I suoi URL e quelli degli approfondimenti vengono reindirizzati a `/promozioni` tramite `next.config.ts`; i dati degli articoli sono conservati come archivio storico, senza pagine pubbliche. I redirect dei settori e dei contatti rimangono attivi.

Privacy e cookie sono pagine locali che descrivono la configurazione attuale. Le informazioni dipendenti dall’hosting e dalla gestione aziendale dei dati sono esplicitamente segnate come da completare prima della pubblicazione. Queste due pagine sono escluse dall’indicizzazione e dalla sitemap finché le informative non sono completate. L’indirizzo email aziendale è conservato come recapito.

La direzione creativa prende spunto da [Nereus di Zolarys](https://www.zolarys.com/projects/nereus), con composizione originale, palette richiesta e fotografie aziendali fornite. Il simbolo a goccia e la favicon sono elementi grafici dell’interfaccia, non media fotografici.

## Verifica

`node tests/motion.test.cjs` esegue i test di regressione per contenuti caricati dopo il layout, keyframe/stagger, focus, preferenze di movimento ridotto, attivazione esplicita, comparsa dei contenuti anche in Chrome, avvio e pulizia del motore ripple. I test usano il runner nativo di Node e TypeScript già presente nel progetto. Questi controlli verificano la logica, non il rendering WebGL in un browser reale.

Build di produzione completata con successo, incluso il controllo TypeScript. Controlli HTTP superati sulle sette pagine, con titoli unici, canonical, descrizioni, lingua italiana, un solo H1 e media locali. Verificati anche font locali, sitemap, robots, favicon, quattro redirect 308 e risposta 404.

Dopo la migrazione del blog: build riuscita, controlli HTTP su homepage, archivio, sei articoli, pagine informative e contatti, inclusi tutti i rispettivi link interni. Verificati i sei redirect degli articoli, quelli degli archivi e le nuove voci della sitemap. Nessun collegamento HTTP al vecchio dominio o media remoti nelle pagine controllate. I loghi locali eventualmente aggiunti al progetto sono mantenuti.

Eseguire `npm run build` per compilazione, controllo TypeScript e prerendering. Verificare inoltre navigazione da tastiera, menu mobile (anche Escape), selettore settori, accordion e preparazione della bozza email. La verifica visiva in browser non era disponibile nella sessione di realizzazione: il controllo desktop/tablet/mobile resta da completare in un browser prima della pubblicazione.

Aggiornamento fotografie: selezionate 15 foto aziendali e una locandina SUNNY. Build di produzione e TypeScript superati; HTTP 200 sulle sei pagine interessate e su tutte le 16 immagini ottimizzate a 640 px. Verificata la presenza degli agganci ripple. Verifica visiva aggiornata con catture Chromium di desktop, telefono e tablet.

CTA finale condivisa nel root layout su tutte le pagine: una sola sezione con effetto acqua, sempre subito prima del footer. Rimossi gli effetti da promozioni, contenuti informativi, altre soluzioni e 404. La suite di regressione per scroll e ripple passa.

Il banner principale della homepage riproduce il file locale `public/assets/videos/people-swimming-and-relaxing-in-outdoor-pool-79397-720.mp4`: autoplay senza audio, loop, riproduzione inline, senza controlli del player. Il video occupa tutta la larghezza della pagina, fuori dal contenitore del testo. Il contenitore mantiene le proporzioni responsive per riservare lo spazio durante il caricamento.

Correzione hydration: gli ingressi allo scroll usano `Element.animate()` e non aggiungono classi o stili inline ai contenuti React ancora in streaming. Non sono usati ritardi arbitrari o `suppressHydrationWarning`. Le animazioni sono cancellate a fine ingresso, su focus, stampa, movimento ridotto e smontaggio della pagina. Nove test passano, inclusa la conservazione degli attributi server durante registrazione, avvio, completamento e pulizia delle animazioni.

Aggiornamento contenuti e contatti: sezione stagionale in homepage con una card Vasche idromassaggio (illustrazione editoriale) collegata alla relativa scheda. Coperture e docce piscina rimane nel catalogo; anche l’esploratore prodotti punta alle singole schede. Anni segnaposto rimossi dalla storia. Pulsanti Soluzioni e La nostra storia evidenziati su desktop e mobile. Collegamenti diretti centralizzati in `content/contact-links.ts`: WhatsApp sul mobile aziendale, mappa e ricerca Google; Instagram e Facebook restano non configurati fino alla conferma degli URL ufficiali e non compaiono come controlli inattivi. Nessuna affermazione su modelli, prezzi o disponibilità delle vasche idromassaggio.

Rifinitura Impeccable: mantenuta l’identità chiara esistente, con gerarchia più compatta, eliminazione delle etichette decorative e della striscia categorie ridondante, cornici fotografiche coerenti, scatti del team con volti interi e nessuna foto di negozio presentata come apparecchio di depurazione. I prodotti senza foto specifica sono descritti in righe testuali. La sezione stagionale presenta una sola card idromassaggio e la promozione in homepage usa un’anteprima compatta. I profili social senza URL confermato sono nascosti, non mostrati come finti controlli. Video locale a tutta larghezza, senza barra del player, con discreto comando pausa; pausa fuori schermo o a scheda nascosta. La preferenza animazioni nel footer rispetta il sistema e recupera la scelta esplicita già salvata. Verifiche Chromium desktop/telefono/tablet e acquisizioni movimento normale/ridotto archiviate localmente in `.impeccable/review/` (ignorata da Git). Revisione indipendente: menu e hover fotografico approvati; prestazioni WebGL su dispositivo fisico e gesti touch reali non misurati.

Il video principale ora fa da sfondo al banner: titolo, descrizione e pulsanti sono sovrapposti in un unico contenitore. Una velatura scura garantisce leggibilità; la larghezza resta piena, il contenuto cresce sulle schermate basse e il menu mantiene lo spazio di sicurezza. Comando pausa e link inferiore hanno aree separate.
