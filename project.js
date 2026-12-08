const projects = {
  "returportalen": {
    published: false,
    title: "Returportalen",
    kicker: "UX case",
    summary: "Fra en fragmentert returprosess til en sammenhengende digital tjeneste for Brodrene Dahl.",
    tags: ["UX Lead", "Tjenestedesign", "Kundeportalen", "Salesforce"],
    sections: [
      {
        eyebrow: "Kort introduksjon",
        title: "En returprosess involverte hele organisasjonen",
        text: "Prosessen involverte kunder, selgere, servicesentre, transport, lager og returmedarbeidere. Målet var å forbedre det digitale grensesnittet og skape en mer effektiv og transparent tjeneste på tvers av hele organisasjonen.",
        image: "assets/cases/slides/03.png",
        imageAlt: "Introduksjon til Returportalen og kundeskjermen"
      },
      {
        eyebrow: "Utfordringen",
        title: "En kompleks prosess med lav digital bruk",
        text: "Kundene opplevde returprosessen som tidkrevende og komplisert, manglet oversikt over status og var usikre på returvilkår. Internt førte mangelfull informasjon til manuelt arbeid og behov for avklaringer.",
        bullets: [
          "9 prosent av returene ble registrert digitalt",
          "36 prosent av innleverte returer hadde avvik",
          "72 dager var alderen på den eldste ubehandlede standardreturen",
          "Designutfordring: Gjøre retur enklere og mer forutsigbart for kunden, samtidig som datakvaliteten bedres og intern behandling effektiviseres"
        ],
        image: "assets/cases/slides/04.png",
        imageAlt: "Utfordringen, nøkkeltall og mobilvisning for returregistrering"
      },
      {
        eyebrow: "Min rolle",
        title: "Fra innsikt til konsept og tverrfaglig gjennomføring",
        text: "Som UX Lead jobbet jeg med å forstå behovene til både kunder og ansatte, prioritere tiltak og forme løsningen sammen med forretning, fagrådgivere og utvikling.",
        bulletGroups: [
          {
            title: "Mitt bidrag",
            items: [
              "Innsiktsarbeid med kunder og returmiljøet",
              "Gjennomgang av dagens løsning og kundereisen",
              "Observasjon av returregistrering i praksis",
              "Kartlegging av arbeidsprosesser og friksjonspunkter",
              "UX-konsept og gjennomgang av løsningsforslag",
              "Samarbeid med forretning, fagressurser og utvikling"
            ]
          },
          {
            title: "Tre sentrale behov",
            items: [
              "Enkelhet: Det måtte bli enklere å registrere riktig informasjon",
              "Transparens: Kunden måtte kunne følge saken og forstå resultatet",
              "Sammenheng: Informasjonen måtte følge returen gjennom hele arbeidsprosessen"
            ]
          }
        ],
        image: "assets/cases/slides/05.png",
        imageAlt: "Arbeidsprosess, mitt bidrag og de tre sentrale behovene"
      },
      {
        eyebrow: "Løsningen",
        title: "Fra registreringsskjema til en helhetlig returtjeneste",
        text: "Den nye løsningen ga kundene ett sted for registrering og oppfølging av returer. Returinformasjonen ble også tilgjengelig for salgsapparatet i Salesforce, slik at ansatte kunne se registrerte returer og status uten den samme manuelle oppfølgingen.",
        bulletGroups: [
          {
            title: "For kunden",
            items: [
              "Digital registrering av retur",
              "Oversikt over pågående og tidligere saker",
              "Status gjennom returprosessen",
              "Estimerte returgebyrer",
              "Forklaring og bildedokumentasjon ved avvik",
              "Bedre forståelse av hvorfor en retur eventuelt ble avvist"
            ]
          },
          {
            title: "For returmedarbeiderne",
            items: [
              "Digital godkjenning og avvisning",
              "Registrering og dokumentasjon av avvik",
              "Kontroll og videresending mellom lokasjoner",
              "Informasjon som kunne oppdateres direkte i kundens portal"
            ]
          }
        ],
        image: "assets/cases/slides/06.png",
        imageAlt: "Returtjenesten sett fra kunden og returmedarbeiderne"
      },
      {
        eyebrow: "Effekt og læring",
        title: "Kundeopplevelsen og arbeidsprosessen måtte løses sammen",
        text: "Mye av verdien lå ikke i enkeltfunksjoner, men i å gjøre informasjon og oppgaver synlige gjennom hele returprosessen. Å gjøre det enklere for kunden gjorde det også enklere for de ansatte.",
        quote: "Vi elsker den nye returportalen og hvor effektivt det har blitt",
        metrics: [
          ["6 600+", "returer etter pilotstart i mai 2025 og full lansering i slutten av juni"],
          ["10,8% → 12,7%", "kunder som registrerte returer i portalen, fra august 2024 til august 2025"]
        ],
        afterMetrics: "Styringsgruppematerialet viste at det fortsatt var behov for å arbeide med digital adopsjon.",
        image: "assets/cases/slides/07.png",
        imageAlt: "Effekt og læring fra Returportalen"
      }
    ]
  },
  "multibrand-designsystem": {
    title: "Multibrand designsystem og KI",
    kicker: "Designsystem og KI",
    summary: "Vi gjorde designsystemet forståelig for mennesker, KI og agenter.",
    tags: ["Designsystem", "Semantiske tokens", "KI", "Multibrand"],
    sections: [
      {
        eyebrow: "Utfordringen",
        title: "Designbeslutninger måtte bli eksplisitte",
        text: "Det eksisterende designsystemet løste tradisjonelle behov for designere og utviklere, men hadde begrensninger når KI-verktøy og agenter skulle forstå og bruke beslutningene.",
        bullets: [
          "Semantiske roller var ikke tydelig nok eksponert",
          "Designvalg var vanskelige å overstyre på tvers av merkevarer",
          "KI måtte tolke visuelle mønstre fremfor eksplisitte regler",
          "Agentbaserte arbeidsflyter hadde begrenset støtte"
        ],
        image: "assets/cases/multibrand-primitives.png",
        imageAlt: "Administrasjon av semantiske designsystemvalg"
      },
      {
        eyebrow: "Målet",
        title: "Ett multibrand system for mennesker og agenter",
        text: "Løsningen skulle fungere for designere, utviklere og KI-agenter, gjengi merkevaretilpasning uten kodeendringer og gjøre det enklere å skalere og eksperimentere.",
        bullets: [
          "Semantiske tokens som eksplisitt beslutningslag",
          "Merkevaretilpasning uten å endre komponentkoden",
          "Strukturerte komponenter og agentvennlige arbeidsflyter",
          "Et grunnlag for raskere prototyping og validering"
        ],
        image: "assets/cases/DS-darkmode-stepper.png",
        imageAlt: "Dark mode komponentvisning i Byggportal designsystem"
      },
      {
        eyebrow: "Mitt bidrag",
        title: "Fra systemarkitektur til fungerende produkt",
        text: "Jeg definerte systemarkitektur, tokens og komponentmodell, brukte KI som designpartner gjennom omfattende prompting og utviklet en administrasjonsflate for semantiske valg.",
        bullets: [
          "Systemarkitektur, tokens og komponentmodell",
          "KI som partner i utforsking og iterasjon",
          "Semantiske valg eksponert i en administrasjonsvisning",
          "Konsept til fungerende løsning"
        ],
        image: "assets/cases/multibrand-semantic.png",
        imageAlt: "Multibrand visning i designsystemet"
      },
      {
        eyebrow: "Innovasjonsplattform",
        title: "Fra designsystem til shell for produktutvikling",
        text: "Etter at systemet var på plass ble det brukt som fundament for migrering av selvbetjeningstjenester, raskere test av konsepter og gjenbruk på tvers av merkevarer.",
        image: "assets/cases/multibrand-components.png",
        imageAlt: "Designsystemkomponenter"
      }
    ]
  },
  "innovasjonsplattform": {
    title: "Innovasjonsplattform og KI",
    kicker: "Produktplattform og mikrofrontends",
    summary: "Fra eksisterende designsystem til et felles shell for raskere produktutvikling og testing av nye kundeopplevelser.",
    tags: ["UX Design Lead", "Mikrofrontends", "KI", "Produktutforskning"],
    sections: [
      {
        eyebrow: "Utfordringen",
        title: "Systemet måtte fungere i reelle tjenester",
        text: "Etter at det nye designsystemet var på plass oppsto en ny utfordring: Hvordan kunne systemet valideres i reelle tjenester, og hvordan kunne ideer utforskes uten å bygge komplette løsninger først?",
        bullets: [
          "Hvordan validere at systemet faktisk fungerte i reelle tjenester",
          "Hvordan redusere tiden mellom idé og testbar løsning",
          "Hvordan utforske nye brukeropplevelser uten å bygge komplette løsninger først",
          "Hvordan støtte stadig flere mikrofrontends i ett felles miljø"
        ],
        image: "assets/cases/innovasjonsplattform-prosjekter.png",
        imageAlt: "Felles produktmiljø og brukeradministrasjon"
      },
      {
        eyebrow: "Målet",
        title: "Bruke designsystemet som fundament",
        text: "Målet var å migrere eksisterende selvbetjeningstjenester, gjøre utvikling og testing raskere, gjenbruke på tvers av merkevarer og integrere mikrofrontends i ett felles shell.",
        bullets: [
          "Migrering av eksisterende selvbetjeningstjenester",
          "Hurtigere utvikling og testing",
          "Gjenbruk på tvers av merkevarer",
          "Utforskning av nye kundeopplevelser",
          "Integrasjon av mikrofrontends i ett felles shell"
        ],
        image: "assets/cases/innovasjonsplattform-produkter.png",
        imageAlt: "Utforsking av nye produkter og kundeopplevelser"
      },
      {
        eyebrow: "Min rolle",
        title: "UX-ledelse for å gjøre systemet aktivt",
        text: "Som UX Design Lead tok jeg initiativ til å bruke designsystemet som en aktiv produktplattform.",
        bullets: [
          "Flyttet eksisterende selvbetjeningstjenester inn i det nye systemet",
          "Etablerte et felles shell for digitale tjenester",
          "Brukte KI og prompting til å utforske nye strukturer og navigasjonsmønstre",
          "Gjorde det mulig å teste mikrofrontends i en realistisk kontekst",
          "Knyttet løsningene mot ekte data fra DSP",
          "Utforsket produktvisning, ordreflyt og checkout"
        ],
        image: "assets/cases/innovasjonsplattform-prosjekter.png",
        imageAlt: "Prosjektoversikt i den nye produktplattformen"
      },
      {
        eyebrow: "Resultatet",
        title: "Raskere utforskning og mindre kontekstbytte",
        text: "Det nye shellet og designsystemet gjorde det mulig å flytte mindre forbedringer ut av utviklingskoen, validere konsepter før utviklingsressurser ble involvert og redusere kontekstbyttet for utviklerne.",
        bullets: [
          "Flytte mindre UX-forbedringer ut av utviklingskoen",
          "Validere konsepter før utviklingsressurser ble involvert",
          "Redusere kontekstbytte for utviklerne",
          "La utviklere fokusere på komplekse forretningskritiske oppgaver",
          "Øke hastigheten på utforsking og iterasjon"
        ],
        image: "assets/cases/innovasjonsplattform-produkter.png",
        imageAlt: "Resultatoversikt og produktvisualisering"
      }
    ]
  },
  "byggportal": {
    title: "Montimera kundereise",
    kicker: "UX Design Lead",
    summary: "Fra konverteringsproblem i handlekurven til innsikt i hele kundereisen og logistikkmodellen.",
    tags: ["UX", "Mikrofrontends", "Innsikt", "Logistikk"],
    sections: [
      {
        eyebrow: "Utfordringen",
        title: "Vi ble bedt om å redusere frafall i handlekurven",
        text: "Analyse av kjøpsstrakten viste betydelig drop-off sent i kjøpsreisen. Hypotesen var at problemet lå i handlekurven eller checkout.",
        image: "assets/cases/Kasse-kraning.png",
        imageAlt: "Kassevisning fra handlekurven"
      },
      {
        eyebrow: "Innsikt",
        title: "Problemet lå tidligere i kjøreisen",
        text: "Vi oppdaget at utfordringen i praksis var knyttet til kompleks logistikk. Tilgjengeligheten avhang av geografi, varetyper, distribusjonslager og leveringsmodell.",
        bullets: [
          "Varen kunne leveres hjemme i Bergen, men bare hentes i enkelte varehus i Oslo",
          "B2B-kunder møtte bestillingsvarer og lange leveringstider",
          "Relevans i søk ikke ga kundene produkter de faktisk kunne kjøpe",
          "Problemet ble synlig i handlekurven, men oppstod tidligere i reisen"
        ],
        image: "assets/cases/Flytskjema-montimera.png",
        imageAlt: "Flytskjema for Montimeras kundereise"
      },
      {
        eyebrow: "Løsningen",
        title: "Gjør tilgjengelighet synlig tidlig i prosessen",
        text: "Vi innførte postnummer tidligere i prosessen for produkter på distribusjonslager og justerte søkealgoritmer og sorteringsregler.",
        bullets: [
          "Vis faktisk tilgjengelighet og leveringsmuligheter",
          "La kunden velge hentested når varen ikke kunne leveres",
          "Prioriter produkter med høy tilgjengelighet",
          "Vis produkter som må hentes eller bestilles lenger ned i søket"
        ],
        image: "assets/cases/HenteVaren.png",
        imageAlt: "Løsning for å hente varen"
      },
      {
        eyebrow: "Mitt bidrag",
        title: "UX-ledelse på tvers av innkjøp og tjenestedesign",
        text: "Som UX Design Lead tok jeg initiativ til å bruke designsystemet som en aktiv produktplattform, etablere et felles shell og teste mikrofrontends i en realistisk kontekst.",
        bullets: [
          "Flyttet selvbetjeningstjenester inn i et felles system",
          "Brukte KI og prompting til å utforske nye strukturer",
          "Koblede løsninger mot ekte data fra DSP",
          "Utforsket produktvisning, ordreflyt og checkout"
        ]
      },
      {
        eyebrow: "Resultater og læring",
        title: "Forbedring kom fra å løse riktig problem",
        text: "Viktige læringer knyttet til logistikk, tilgjengelighet og hvordan produkter ble prioritert i søk la grunnlaget for en mer relevant kundeopplevelse.",
        metrics: [
          ["20%", "omtrent forbedring i konverteringsrate for Optimera"],
          ["50%", "forbedring i beste måned etter lansering for Montér"]
        ]
      }
    ]
  },
  "markant-energy": {
    title: "Markant Energy",
    kicker: "Profil og nettside",
    summary: "Markant Energy er en ny norsk aktør i LPG-markedet i Norge. Prosjektet omfatter logo, profil og en enkel, oversiktlig nettside med fokus på å samle leads.",
    tags: ["Profil", "Squarespace"],
    images: [
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591959979924-6CL6Q01EGAVI22J0E6EX/Hero_natur_1.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591610533811-QAZXAKB3DT4AJD46WYX1/Markantlogo_hvit.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591611580538-2OIIVK39EC98OW804UUV/Markant_energy.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591611580536-BG9Y1WYEGHZN895WN04Z/Markant_butan.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591611580540-EM9I1FGSL8Z0MHOCP9O8/Markant_gr%C3%B8nn_gass.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591611605438-99RCJCMNHZTTBRYYA5KE/Hero_anlegg.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591611730095-XOOQKPQ4DA9X3FE60REQ/hero_pattern.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591610347943-LKM87T9V7U75KU3F47UA/Hero_natur.png"
    ]
  },
  "plusculture": {
    title: "PlusCulture",
    kicker: "Digital løsning",
    summary: "En plattform der medarbeidere kan sette agendaen, påvirke kulturen og bli hørt. Gjennom målkort, ideer og anerkjennelser stimuleres handlinger som gjør en forskjell.",
    tags: ["UX", "UI", "Prototyping", "Brukertesting"],
    images: [
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591622839389-Z932JILR0LKRLGQEXX6T/PlusCulture_hero.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591622979240-0G2TIZHE7Z3WG4OO6QQ2/feed.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591622898865-AEU1X64FJ4GJCSRRMLAD/Meny.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591622898375-67WBPV4V8KH5QBU85E3G/quiz+2.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591622901305-PXT27DLY0KZ8IKEMIQIE/Profil.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591622900502-MC3C5XA6AIOUYQ1IL82T/ide+1.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591622899715-68CO8RTT3M51Z0HX63MB/kudos+2.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1589310112943-9XXIBVK5R2VN322FIEPX/PC_screens.png"
    ]
  },
  "oslokru": {
    title: "Oslo Kru",
    kicker: "Bookingsystem og crew-app",
    summary: "Redesign av bookingsystemet for Oslo Kru, et Oslobasert firma som leier ut personell til arrangementer. Løsningen gjør arbeidsoppgaver mer oversiktlige og bedrer kommunikasjonen mellom administrasjonen og crew.",
    tags: ["Prototyping", "Innsikt", "UX", "Design"],
    images: [
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1589277419183-KFS0RHMBVZKMRXSP2R3Y/smartmockups_ka3qq7tb.jpg",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591613944126-HBURMGN0CH8T3GESKE5C/KruCall_admin1.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591613944128-7U6UYI853GTW2KW96YWK/KruCall_admin2.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591613944411-J33KUY2EBQKW8GN2QIMF/KruCall_admin3.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591615489169-HDJ6D038R9JKP2AO9LSX/KruCall_app.png"
    ]
  },
  "agrol": {
    title: "Agrol",
    kicker: "Responsiv nettside",
    summary: "Agrol.no er landbrukets eget fordelsprogram. Siden gjør det enklere å finne og bruke fordeler som passer, med et klart og oversiktlig responsivt oppsett.",
    tags: ["UX", "UI", "Responsivt design"],
    images: [
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591621359319-6ZCNFGGWJU0X73FD544U/Agrol-thumb.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591621747809-OGL8L05EXFE5I1MZI827/Startside+innlogget+mobil.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591622023262-08DDKDOQK3UYFH7X0M5T/iPhone+8+Plus+Copy.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591621767006-4YWNFWNL8HFXC5ZYZW1M/Kategori.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591621775195-3VNVN2YBXQ5PNKCKG1GG/Startside.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591621776624-9AQ5IA1FVDM7441LQL42/Kategori+med+hero.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591621769510-QZRZJPU7V4P02TXOWG16/CircleK.png"
    ]
  },
  "bohus": {
    title: "Bohus - nettbutikk",
    kicker: "Konsept, UX og UI",
    summary: "Ny nettbutikk for Bohus med større vekt på inspirasjon og salgsutløsende innhold. Løsningen flytter fokuset fra ren produktgjennomgang til en mer inspirerende handleopplevelse.",
    tags: ["Konsept", "UX", "UI"],
    images: [
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1589276120569-215Q2JKP2BQ4TSMC8DL1/smartmockups_ka3pydid.jpg"
    ]
  },
  "julekalender": {
    title: "Norwegian Reward - julekalender",
    kicker: "Design, UX og optimalisering",
    summary: "Arbeid med Norwegian Rewards julekalender over tre år, med mål om å øke konverteringen for partnere. Løsningen bidro til sterk brukerengasjement og ble Norges største julekalender i flere år.",
    tags: ["43% økning", "248.000 påmeldte", "Kr 24 mill. partnersalg"],
    images: [
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1589277769447-MV70XTYD5LBIUM1ZKGHE/NRJulekalender_hero.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591953565498-0QLP8HKF3STY8R0A3PN4/NR1.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591954100850-AUJHPOIVDXU5B740F1TZ/NR3.png",
      "https://images.squarespace-cdn.com/content/v1/5e98948b2ace0a1ea8a9453a/1591953565034-A3KIQ9NFOXN3TQ84MHZE/NR2.png"
    ]
  }
};

const slug = new URLSearchParams(window.location.search).get("slug");
const project = projects[slug];

if (!project || project.published === false) {
  window.location.replace("index.html");
} else {
  document.title = `${project.title} — wirum.design`;
  document.querySelector("#project-kicker").textContent = project.kicker;
  document.querySelector("#project-title").textContent = project.title;
  document.querySelector("#project-summary").textContent = project.summary;

  const tagContainer = document.querySelector("#project-tags");
  project.tags.forEach((tag) => {
    const element = document.createElement("span");
    element.className = "tag";
    element.textContent = tag;
    tagContainer.appendChild(element);
  });

  if (["multibrand-designsystem", "innovasjonsplattform", "byggportal"].includes(slug)) {
    const caseOrder = ["multibrand-designsystem", "innovasjonsplattform", "byggportal"];
    const currentIndex = caseOrder.indexOf(slug);
    const nextSlug = caseOrder[(currentIndex + 1) % caseOrder.length];
    const nextProject = projects[nextSlug];
    const nextNavigation = document.querySelector("#next-project");
    const nextLink = document.createElement("a");
    nextLink.href = `project.html?slug=${nextSlug}`;
    nextLink.innerHTML = `<span>Neste case</span><strong>${nextProject.title}</strong><b aria-hidden="true">→</b>`;
    nextNavigation.appendChild(nextLink);
  }

  if (project.sections) {
    const sectionsContainer = document.querySelector("#project-sections");

    project.sections.forEach((section, sectionIndex) => {
      const sectionElement = document.createElement("section");
      sectionElement.className = "case-section";

      const copy = document.createElement("div");
      copy.className = "case-copy";

      const eyebrow = document.createElement("p");
      eyebrow.className = "case-eyebrow";
      eyebrow.textContent = section.eyebrow;
      copy.appendChild(eyebrow);

      const title = document.createElement("h2");
      title.textContent = section.title;
      copy.appendChild(title);

      if (section.text) {
        const text = document.createElement("p");
        text.className = "case-text";
        text.textContent = section.text;
        copy.appendChild(text);
      }

      if (section.bullets) {
        const bullets = document.createElement("ul");
        bullets.className = "case-bullets";
        section.bullets.forEach((item) => {
          const bullet = document.createElement("li");
          bullet.textContent = item;
          bullets.appendChild(bullet);
        });
        copy.appendChild(bullets);
      }

      if (section.bulletGroups) {
        const groups = document.createElement("div");
        groups.className = "case-bullet-groups";
        section.bulletGroups.forEach(({ title, items }) => {
          const group = document.createElement("div");
          group.className = "case-bullet-group";
          const heading = document.createElement("h3");
          heading.textContent = title;
          group.appendChild(heading);
          const bullets = document.createElement("ul");
          bullets.className = "case-bullets";
          items.forEach((item) => {
            const bullet = document.createElement("li");
            bullet.textContent = item;
            bullets.appendChild(bullet);
          });
          group.appendChild(bullets);
          groups.appendChild(group);
        });
        copy.appendChild(groups);
      }

      if (section.quote) {
        const quote = document.createElement("blockquote");
        quote.className = "case-quote";
        quote.textContent = `«${section.quote}»`;
        copy.appendChild(quote);
      }

      if (section.metrics) {
        const metrics = document.createElement("div");
        metrics.className = "case-metrics";
        section.metrics.forEach(([value, label]) => {
          const metric = document.createElement("div");
          metric.className = "case-metric";
          metric.innerHTML = `<strong>${value}</strong><span>${label}</span>`;
          metrics.appendChild(metric);
        });
        copy.appendChild(metrics);
      }

      if (section.afterMetrics) {
        const note = document.createElement("p");
        note.className = "case-note";
        note.textContent = section.afterMetrics;
        copy.appendChild(note);
      }

      sectionElement.appendChild(copy);

      if (section.image) {
        const media = document.createElement("figure");
        media.className = "case-media";
        const image = document.createElement("img");
        image.src = section.image;
        image.alt = section.imageAlt || `${project.title} – visualisering`;
        image.loading = sectionIndex === 0 ? "eager" : "lazy";
        media.appendChild(image);
        sectionElement.appendChild(media);
      }

      sectionsContainer.appendChild(sectionElement);
    });
  } else {
    const gallery = document.querySelector("#project-gallery");
    project.images.forEach((src, index) => {
      const image = document.createElement("img");
      image.src = src;
      image.alt = `${project.title} – bilde ${index + 1}`;
      image.loading = index === 0 ? "eager" : "lazy";
      gallery.appendChild(image);
    });
  }
}
