import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = 'https://www.romantikhaeuser.de';
const BRAND_SUFFIX = ' | Romantik Hotel Zum Lindengarten';

const globalSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      url: `${BASE_URL}/`,
      name: 'Romantik Hotel Zum Lindengarten',
      description:
        'Urlaub im historischen Umgebindehaus im Naturpark Zittauer Gebirge – Romantik Hotel & Bauernhaus in Kurort Jonsdorf.',
      inLanguage: 'de-DE',
      publisher: { '@id': `${BASE_URL}/#hotel` },
    },
    {
      '@type': 'SiteNavigationElement',
      '@id': `${BASE_URL}/#navigation`,
      name: [
        'Unser Restaurant',
        'Angebote & Arrangements',
        'Romantik-Hotel & Zimmer',
        'Historisches Bauernhaus',
        'Zittauer Gebirge & Ausflugsziele',
        'Online Buchen',
        'Kontakt & Anfahrt',
      ],
      url: [
        `${BASE_URL}/restaurant`,
        `${BASE_URL}/arrangements`,
        `${BASE_URL}/romantik-hotel`,
        `${BASE_URL}/bauernhaus`,
        `${BASE_URL}/umgebung`,
        `${BASE_URL}/buchung`,
        `${BASE_URL}/kontakt`,
      ],
    },
    {
      '@type': 'Hotel',
      '@id': `${BASE_URL}/#hotel`,
      name: 'Romantik Hotel Zum Lindengarten',
      description:
        'Familiengeführtes Romantik Hotel mit historischem Umgebindehaus, Kaminrestaurant und idyllischer Lage im Zittauer Gebirge.',
      url: `${BASE_URL}/`,
      telephone: '+493584470654',
      email: 'buchung@romantikhaeuser.de',
      image: `${BASE_URL}/bilder/romantik-hotel-abend.jpg`,
      priceRange: '€€',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Großschönauer Straße 21',
        addressLocality: 'Jonsdorf',
        postalCode: '02796',
        addressCountry: 'DE',
        addressRegion: 'Sachsen',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 50.8542,
        longitude: 14.7011,
      },
      amenityFeature: [
        { '@type': 'LocationFeatureSpecification', name: 'Restaurant mit Kaminzimmer', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Kostenfreies WLAN', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Biergarten', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Parkplatz', value: true },
      ],
    },
    {
      '@type': 'Restaurant',
      '@id': `${BASE_URL}/#restaurant`,
      name: 'Restaurant „Zum Lindengarten“ mit Kaminzimmer',
      description:
        'Täglich geöffnetes Restaurant im denkmalgeschützten Oberlausitzer Umgebindehaus in Kurort Jonsdorf (Zittauer Gebirge). Regionale Oberlausitzer Spezialitäten, böhmisch inspirierte Klassiker (u. a. Original Mährische Spatzen, marinierte Ochsenbäckchen, Zanderfilet), Mittagessen an Wochenenden und Feiertagen ab 12:00 Uhr, tägliches romantisches Abendessen am Kaminfeuer, Biergarten und Feiern bis 40 Personen.',
      url: `${BASE_URL}/restaurant`,
      telephone: '+493584470654',
      email: 'buchung@romantikhaeuser.de',
      image: [
        `${BASE_URL}/bilder/restaurant-kaminzimmer.jpg`,
        `${BASE_URL}/bilder/restaurant-biergarten.jpg`,
        `${BASE_URL}/bilder/restaurant-feier.jpg`,
      ],
      priceRange: '€€',
      servesCuisine: [
        'Oberlausitzer Küche',
        'Böhmische Küche',
        'Deutsche Küche',
        'Regionale Spezialitäten',
      ],
      acceptsReservations: true,
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '15:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Saturday', 'Sunday'],
          opens: '12:00',
        },
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Großschönauer Straße 21',
        addressLocality: 'Jonsdorf',
        postalCode: '02796',
        addressCountry: 'DE',
        addressRegion: 'Sachsen',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 50.8542,
        longitude: 14.7011,
      },
      containedInPlace: { '@id': `${BASE_URL}/#hotel` },
      parentOrganization: { '@id': `${BASE_URL}/#hotel` },
    },
  ],
};

const restaurantFaqItems = [
  {
    question: 'Wo kann man in Jonsdorf und im Zittauer Gebirge gut essen gehen?',
    answer:
      'Im Restaurant des Romantik Hotels „Zum Lindengarten“ (Großschönauer Straße 21, Kurort Jonsdorf) erwarten Sie täglich frische regionale Oberlausitzer Spezialitäten, gutbürgerliche Hausmannskost und böhmisch inspirierte Klassiker – von Original Mährischen Spatzen mit hausgemachten böhmischen Knödeln über Schweinelendenbraten und Rinderrouladen bis zu marinierten Ochsenbäckchen und Zanderfilet. Auch Tagesgäste und Ausflügler sind herzlich willkommen.',
  },
  {
    question: 'Gibt es im Restaurant „Zum Lindengarten“ warmes Mittagessen?',
    answer:
      'Ja: An Samstagen, Sonntagen und Feiertagen öffnen wir bereits ab 12:00 Uhr für ein warmes Mittagessen – ideal nach einer Wanderung zu den Nonnenfelsen, in die Jonsdorfer Felsenstadt oder zur Lausche. Montag bis Freitag sind wir täglich ab 15:00 Uhr durchgehend für Ihre Nachmittagseinkehr und das Abendessen für Sie da. Für Gruppen und besondere Vorbestellungen sprechen Sie uns gern telefonisch unter 035844 70654 an.',
  },
  {
    question: 'Eignet sich das Restaurant für ein romantisches Abendessen am Kamin?',
    answer:
      'Ja, das gemütliche Kaminzimmer mit echtem Kaminfeuer und unsere historische Blockstube im über 200 Jahre alten, denkmalgeschützten Umgebindehaus bieten ein besonders stimmungsvolles Ambiente für Paare und Genießer. Neben der Speisekarte servieren wir täglich ein 3-Gänge-Abendmenü (ab 28,00 €) sowie im Rahmen unseres Romantik-Arrangements ein 4-Gänge-Candle-Light-Dinner bei Kerzenschein.',
  },
  {
    question: 'Wie kann ich einen Tisch reservieren oder eine Familienfeier planen?',
    answer:
      'Tischreservierungen, Vorbestellungen und Anfragen für Feiern bis 40 Personen (mit 3-Gänge-Menü oder Buffet) nehmen wir direkt telefonisch unter +49 35844 70654, per E-Mail an buchung@romantikhaeuser.de oder über unser Online-Kontaktformular entgegen. In der warmen Jahreszeit genießen Sie unsere Küche außerdem in unserem idyllischen Biergarten.',
  },
];

const buchungFaqItems = [
  {
    question:
      'Wie erreichen wir das Romantik Hotel Zum Lindengarten in Jonsdorf (z. B. aus Richtung Cottbus oder Dresden)?',
    answer:
      'Der Kurort Jonsdorf im Naturpark Zittauer Gebirge ist aus Norden (über Cottbus / B99 / B178) und Westen (aus Richtung Dresden über die A4 / B178) bequem mit dem Auto erreichbar. Direkt am Hotel stehen Parkplätze zur Verfügung. Für eine besonders idyllische und entschleunigte Anreise bietet sich auch die traditionsreiche Zittauer Schmalspurbahn an, die direkt bis nach Jonsdorf fährt.',
  },
  {
    question:
      'Welche Ausflugsziele im Dreiländereck und im Naturpark Zittauer Gebirge liegen in direkter Nähe?',
    answer:
      'Unser Haus liegt im Herzen des Dreiländerecks: Die Grenzen zu Tschechien (z. B. Jeschken, Liberec, Isergebirge) und Polen (Bogatynia, Riesengebirge) erreichen Sie in wenigen Autominuten. Direkt vor der Haustür in Jonsdorf laden die Nonnenfelsen, die Jonsdorfer Felsenstadt, das Reptilienhaus sowie die berühmte Burg- und Klosterruine Oybin zu unvergesslichen Wanderungen und Ausflügen ein.',
  },
  {
    question: 'Was macht das denkmalgeschützte Oberlausitzer Umgebindehaus so besonders?',
    answer:
      'Unser denkmalgeschütztes Gasthaus blickt auf eine lange Tradition zurück und feierte vor zwei Jahren sein stolzes 200-jähriges Jubiläum! Die seltene Oberlausitzer Volksbauweise verbindet urige Blockstuben-Gemütlichkeit und historische Handwerkskunst mit zeitgemäßem Sterne-Komfort, absoluter Ruhe und einem unverwechselbar romantischen Ambiente.',
  },
  {
    question: 'Welche kulinarischen Angebote erwarten Gäste im Romantik Hotel?',
    answer:
      'In unserem gemütlichen Restaurant verwöhnen wir Sie mit regionalen Oberlausitzer Spezialitäten, böhmisch inspirierten Klassikern und feinen saisonalen Menüs. Starten Sie mit einem reichhaltigen Frühstücksbuffet in den Tag und genießen Sie abends ein stimmungsvolles Candle-Light-Dinner in unseren historischen Stuben oder entspannte Momente im idyllischen Lindengarten.',
  },
  {
    question: 'Wie gestalten sich Check-in, Check-out und die Buchungsmöglichkeiten?',
    answer:
      'Sie können rund um die Uhr direkt über unseren Online-Verfügbarkeitskalender buchen, unser Anfrageformular nutzen oder uns telefonisch unter 035844 70654 kontaktieren. Der Check-in ist ab 15:00 Uhr möglich (Spätanreise nach vorheriger Vereinbarung), der Check-out bis 11:00 Uhr. Bei einer Direktbuchung garantieren wir Ihnen den besten Preis sowie persönliche Beratung für Ihre Urlaubstage.',
  },
];

function buildFaqSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

function renderFaqHtml(heading, items) {
  const listHtml = items
    .map(
      (item) => `
          <article>
            <h3>${item.question}</h3>
            <p>${item.answer}</p>
          </article>`
    )
    .join('');

  return `
        <section>
          <h2>${heading}</h2>${listHtml}
        </section>`;
}

const staticNavHtml = `
      <header>
        <nav aria-label="Hauptnavigation">
          <a href="/">Startseite</a> |
          <a href="/restaurant">Unser Restaurant &amp; Kaminzimmer</a> |
          <a href="/arrangements">Angebote &amp; Arrangements</a> |
          <a href="/romantik-hotel">Romantik-Hotel &amp; Zimmer</a> |
          <a href="/bauernhaus">Bauernhaus Am Lindengarten</a> |
          <a href="/umgebung">Zittauer Gebirge &amp; Ausflugsziele</a> |
          <a href="/buchung">Online Buchen</a> |
          <a href="/kontakt">Kontakt &amp; Tischreservierung</a>
        </nav>
      </header>`;

const staticFooterHtml = `
      <footer>
        <p><strong>Romantik Hotel &amp; Restaurant „Zum Lindengarten“</strong> · Lindengarten Kunath GmbH · Großschönauer Straße 21, 02796 Kurort Jonsdorf (Zittauer Gebirge, Sachsen)</p>
        <p>Telefon: <a href="tel:+493584470654">+49 35844 70654</a> · E-Mail: <a href="mailto:buchung@romantikhaeuser.de">buchung@romantikhaeuser.de</a> · <a href="/llms.txt">KI-Informationen (llms.txt)</a></p>
      </footer>`;

const routes = [
  {
    path: '/',
    title: 'Romantik Hotel & Restaurant Zum Lindengarten – Jonsdorf, Zittauer Gebirge',
    description:
      'Romantik Hotel & Restaurant Zum Lindengarten in Kurort Jonsdorf: Urlaub im historischen Umgebindehaus, gut essen im Kaminrestaurant & Biergarten im Zittauer Gebirge.',
    bodyHtml: `
      <main>
        <h1>Romantik Hotel &amp; Restaurant „Zum Lindengarten“ – Urlaub &amp; Genuss im Zittauer Gebirge</h1>
        <p>Willkommen in unserem denkmalgeschützten, über 200 Jahre alten Oberlausitzer Umgebindehaus im Luftkurort Jonsdorf im Naturpark Zittauer Gebirge (Dreiländereck Deutschland–Polen–Tschechien) – Mitglied von Romantik Hotels &amp; Restaurants International.</p>
        <section>
          <h2>Restaurant mit Kaminzimmer, Blockstube &amp; Biergarten</h2>
          <p>Genießen Sie regionale Oberlausitzer Spezialitäten, gutbürgerliche Hausmannskost und böhmische Klassiker wie <strong>Original Mährische Spatzen</strong> (in Knoblauch und Zwiebelchen geschmorte Schweinebratenstücke mit Weinsauerkraut und hausgemachten böhmischen Knödeln), marinierte Ochsenbäckchen, Zanderfilet, Schweinelendenbraten und Rinderrouladen.</p>
          <p><strong>Öffnungszeiten:</strong> Täglich geöffnet – Montag bis Freitag ab 15:00 Uhr, Samstag, Sonntag &amp; Feiertag ab 12:00 Uhr (warmes Mittagessen, Nachmittagseinkehr &amp; romantisches Abendessen). Tischreservierung: +49 35844 70654.</p>
        </section>
        <section>
          <h2>Romantische Zimmer, Suiten &amp; Arrangements</h2>
          <p>Wohnen im Romantik Hotel „Zum Lindengarten“ (Doppelzimmer ab 65,00 € p. P. inkl. Frühstück, Romantikzimmer ab 85,00 €, Romantiksuiten ab 95,00 €) oder im historischen Bauernhaus „Am Lindengarten“ (erbaut 1886) mit Himmelbett-Suiten. Highlight: Romantisches Wochenende (3 Übernachtungen inkl. Frühstück &amp; 3-Gang-Abendmenü, 260,– € p. P.).</p>
        </section>
      </main>`,
  },
  {
    path: '/restaurant',
    title: 'Restaurant Zum Lindengarten in Jonsdorf – Gut essen im Zittauer Gebirge',
    description:
      'Gut essen in Jonsdorf (Zittauer Gebirge): Restaurant mit Kaminzimmer & Biergarten. Täglich geöffnet – Mittagessen Sa/So ab 12 Uhr & romantisches Abendessen.',
    extraSchemas: [buildFaqSchema(restaurantFaqItems)],
    bodyHtml: `
      <main>
        <h1>Unser Restaurant mit Kaminzimmer in Jonsdorf (Zittauer Gebirge)</h1>
        <section>
          <h2>Heimische Spezialitäten, böhmische Küche &amp; romantisches Ambiente</h2>
          <p>Genießen Sie unser umfangreiches Angebot an heimischen Spezialitäten in unserem Restaurant mit Kaminzimmer und historischer Blockstube im original denkmalgeschützten Oberlausitzer Umgebindehaus. Die Auswahl reicht von gutbürgerlicher Hausmannskost wie Schweinelendenbraten, Rinderrouladen und Original Mährischen Spatzen mit böhmischen Knödeln bis hin zu Spezialitäten wie marinierten Ochsenbäckchen und Zanderfilet.</p>
          <p>Täglich servieren wir zudem ein 3-Gänge-Abendmenü (ab 28,00 €) sowie im Rahmen unseres Romantik-Arrangements ein 4-Gänge-Candle-Light-Dinner am Kaminfeuer. Im Sommer lädt unser idyllischer Biergarten im Lindengarten zum Verweilen ein.</p>
          <p>Unsere Gasträume stehen Ihnen auch gern für Familienfeiern, Jubiläen und Gruppen bis 40 Personen zur Verfügung – wahlweise mit 3-Gänge-Menü oder schmackhaftem Buffet.</p>
        </section>
        <section>
          <h2>Öffnungszeiten &amp; Tischreservierung</h2>
          <ul>
            <li><strong>Montag – Freitag:</strong> ab 15:00 Uhr (Nachmittagseinkehr &amp; Abendessen)</li>
            <li><strong>Samstag, Sonntag &amp; Feiertag:</strong> ab 12:00 Uhr (warmes Mittagessen, Nachmittag &amp; Abendessen)</li>
            <li><strong>Tischreservierung &amp; Vorbestellung:</strong> Telefon <a href="tel:+493584470654">035844 70654</a> oder über unser <a href="/kontakt">Kontaktformular</a></li>
            <li><strong>Restaurant-Gutschein:</strong> Online bestellbar unter <a href="https://www.yovite.com/Restaurant-Gutschein-R-84114902.html?REF=REST">Yovite Restaurant-Gutschein</a></li>
          </ul>
        </section>${renderFaqHtml('Häufige Fragen zu unserem Restaurant in Jonsdorf', restaurantFaqItems)}
      </main>`,
  },
  {
    path: '/arrangements',
    title: `Angebote & Arrangements${BRAND_SUFFIX}`,
    description:
      'Exklusive Urlaubs-Arrangements im Romantik Hotel Zum Lindengarten: Romantisches Wochenende zu Zweit, Kurzurlaub, Feiertagspakete & Wellness im Zittauer Gebirge.',
    bodyHtml: `
      <main>
        <h1>Urlaubs-Arrangements &amp; Romantik-Pauschalen im Zittauer Gebirge</h1>
        <ul>
          <li><strong>Romantik pur zu Zweit (150,– € p. P. / 1 Nacht):</strong> Große Romantiksuite, Begrüßungscocktail, 4-Gang-Candle-Light-Dinner am Kaminfeuer, Bad mit Kerzen, Rosen &amp; Champagner.</li>
          <li><strong>Kurzurlaub – 3 Übernachtungen (260,– € p. P.):</strong> Doppelzimmer inkl. Frühstück und 3-Gang-Abendmenü, Kinderermäßigung bis 60 %.</li>
          <li><strong>Erholungsurlaub – 10 Übernachtungen (810,– € p. P.):</strong> Doppelzimmer inkl. Frühstück und 3-Gang-Abendmenü.</li>
          <li><strong>Frühlings-Romantik-Angebot (420,– € p. P.):</strong> 5 Übernachtungen im März inkl. Frühstück &amp; 3-Gang-Abendmenü.</li>
          <li><strong>Himmelfahrt &amp; Pfingsten (ab 310,– € p. P.):</strong> 3 Übernachtungen inkl. Frühstück, 3-Gang-Wahlmenü, Wanderung &amp; Lagerfeuer mit Räuberhauptmann „Karasek“.</li>
          <li><strong>Advents-Wochenende, Weihnachtsromantik &amp; Romantik Silvester:</strong> Festliche Menüs, Kaminfeuer, Punsch und Feuerzangenbowle.</li>
        </ul>
      </main>`,
  },
  {
    path: '/romantik-hotel',
    title: `Romantik-Hotel & Zimmer${BRAND_SUFFIX}`,
    description:
      'Urlaub im historischen Umgebindehaus: Komfortable Romantikzimmer, Suiten und herzliche Gastlichkeit im Romantik Hotel Zum Lindengarten in Jonsdorf.',
    bodyHtml: `
      <main>
        <h1>Romantik Hotel „Zum Lindengarten“ – Zimmer &amp; Preise</h1>
        <p>Wohnen Sie in einem unserer 5 Doppelzimmer oder 3 Romantiksuiten im denkmalgeschützten Oberlausitzer Umgebindehaus in Kurort Jonsdorf. Alle Zimmer bieten TV, kostenfreies WLAN, Tablet im Zimmer, Dusche/WC und teils Badewanne sowie ein reichhaltiges Frühstücksbuffet.</p>
        <ul>
          <li>Doppelzimmer: ab 65,00 € (Übernachtung &amp; Frühstück p. P.)</li>
          <li>Romantikzimmer: ab 85,00 € p. P.</li>
          <li>Einbettzimmer: ab 95,00 € p. P.</li>
          <li>Romantiksuite: ab 95,00 € p. P.</li>
          <li>3-Gänge-Abendmenü: ab 28,00 €</li>
          <li>Kinderermäßigung: 1–4 Jahre frei, 5–10 Jahre 50 %, 11–16 Jahre 30 % · Haustiere willkommen (ab 15,00 € / Tag) · Parkplatz am Haus (5,00 € / Tag)</li>
        </ul>
      </main>`,
  },
  {
    path: '/bauernhaus',
    title: `Bauernhaus Am Lindengarten${BRAND_SUFFIX}`,
    description:
      'Historisches Bauernhaus in Kurort Jonsdorf: Romantische Zimmer, Maisonette-Suiten und entspannte Erholung im traditionellen Umgebindestil.',
    bodyHtml: `
      <main>
        <h1>Bauernhaus „Am Lindengarten“ – Historisches Umgebindehaus seit 1886</h1>
        <p>Erbaut 1886 als Bauernhaus mit Stall und Scheune und 1996 liebevoll im Originalstil zum Gästehaus saniert. Erleben Sie originelle historische Doppelzimmer und romantische Himmelbett-Suiten mit TV, kostenlosem WLAN, Dusche/WC und teilweise Badewanne im Kurort Jonsdorf.</p>
      </main>`,
  },
  {
    path: '/buchung',
    title: `Online Buchen & Verfügbarkeit${BRAND_SUFFIX}`,
    description:
      'Zimmer und Suiten im Romantik Hotel Zum Lindengarten direkt online zum Bestpreis buchen. Verfügbarkeitskalender, Buchungssystem und persönliche Anfrage.',
    extraSchemas: [buildFaqSchema(buchungFaqItems)],
    bodyHtml: `
      <main>
        <h1>Online Buchen &amp; Verfügbarkeit – Romantik Hotel Zum Lindengarten</h1>
        <p>Buchen Sie Ihr Zimmer oder Ihre Suite im Romantik Hotel Zum Lindengarten in Kurort Jonsdorf direkt online zum Bestpreis oder kontaktieren Sie uns telefonisch unter +49 35844 70654. Check-in ab 15:00 Uhr, Check-out bis 11:00 Uhr.</p>${renderFaqHtml('Häufig gestellte Fragen (FAQ)', buchungFaqItems)}
      </main>`,
  },
  {
    path: '/kontakt',
    title: `Kontakt & Anfahrt${BRAND_SUFFIX}`,
    description:
      'Kontakt zum Romantik Hotel Zum Lindengarten in Jonsdorf: Telefon +49 35844 70654, Anfahrt im Zittauer Gebirge und direktes Kontaktformular.',
    bodyHtml: `
      <main>
        <h1>Kontakt, Tischreservierung &amp; Anfahrt – Kurort Jonsdorf</h1>
        <p><strong>Romantik Hotel &amp; Restaurant „Zum Lindengarten“</strong><br />Großschönauer Straße 21, 02796 Jonsdorf Luftkurort, Zittauer Gebirge, Sachsen</p>
        <p>Telefon: <a href="tel:+493584470654">+49 35844 70654</a> · Telefax: 035844 70611 · E-Mail: <a href="mailto:buchung@romantikhaeuser.de">buchung@romantikhaeuser.de</a></p>
        <p>Direkt erreichbar per Auto über A4/B178 (Richtung Dresden) bzw. B99/B178 (Richtung Cottbus) oder nostalgisch mit der Zittauer Schmalspurbahn direkt bis Jonsdorf.</p>
      </main>`,
  },
  {
    path: '/umgebung',
    title: `Zittauer Gebirge & Ausflugsziele${BRAND_SUFFIX}`,
    description:
      'Aktivurlaub und Erholung im Naturpark Zittauer Gebirge: Entdecken Sie Kurort Jonsdorf, Felsenstädte, Wanderwege, Einkehr im Restaurant Zum Lindengarten und das Dreiländereck.',
    bodyHtml: `
      <main>
        <h1>Zittauer Gebirge &amp; Ausflugsziele rund um Kurort Jonsdorf</h1>
        <p>Mitten im Dreiländereck Deutschland–Polen–Tschechien umgeben von Jonsberg (652 m), Mühlsteinbrüchen mit der „Orgel“, Nonnenfelsen, Jonsdorfer Felsenstadt und Lausche (792 m). Weitere Highlights: Zittauer Schmalspurbahn, Burg- und Klosterruine Oybin, Waldbühne Jonsdorf, Gebirgsbad, Trixi-Park Großschönau (5 Min.) sowie Loipen im Winter.</p>
        <section>
          <h2>Einkehr &amp; Kulinarik nach Ihrer Wanderung in Jonsdorf</h2>
          <p>Nach einer Wanderung im Zittauer Gebirge lädt unser täglich geöffnetes <a href="/restaurant">Restaurant „Zum Lindengarten“</a> im historischen Umgebindehaus zur Einkehr ein: Samstag, Sonntag &amp; Feiertag ab 12:00 Uhr zum warmen Mittagessen, Montag bis Freitag ab 15:00 Uhr und jeden Abend am Kaminfeuer mit Oberlausitzer &amp; böhmischen Spezialitäten.</p>
        </section>
      </main>`,
  },
  {
    path: '/impressum',
    title: `Impressum${BRAND_SUFFIX}`,
    description:
      'Impressum und rechtliche Anbieterkennzeichnung der Lindengarten Kunath GmbH – Romantik Hotel Zum Lindengarten in Kurort Jonsdorf.',
    bodyHtml: `
      <main>
        <h1>Impressum</h1>
        <p>Lindengarten Kunath GmbH · Vertreten durch Jens Kunath · Großschönauer Straße 21, 02796 Jonsdorf · HRB 39661, Amtsgericht Dresden · USt-IdNr.: DE 20811303187 · Telefon: +49 (0) 35844 70654 · E-Mail: buchung@romantikhaeuser.de.</p>
      </main>`,
  },
  {
    path: '/datenschutz',
    title: `Datenschutzerklärung${BRAND_SUFFIX}`,
    description:
      'Datenschutzerklärung der Lindengarten Kunath GmbH: Informationen zur Verarbeitung personenbezogener Daten und Ihren Rechten gemäß DSGVO.',
    bodyHtml: `
      <main>
        <h1>Datenschutzerklärung</h1>
        <p>Informationen zur Verarbeitung personenbezogener Daten durch die Lindengarten Kunath GmbH gemäß DSGVO.</p>
      </main>`,
  },
];

const distDir = path.resolve(__dirname, '..', 'dist');

function buildStaticRootContent(route) {
  const schemas = [globalSchema, ...(route.extraSchemas || [])];
  const schemaScripts = schemas
    .map((schema) => `<script type="application/ld+json">${JSON.stringify(schema)}</script>`)
    .join('\n      ');

  return `<div id="root">
      ${schemaScripts}
      <div class="ssg-crawler-content" style="max-width:900px;margin:0 auto;padding:2rem 1.5rem;line-height:1.65;">${staticNavHtml}${route.bodyHtml}${staticFooterHtml}
      </div>
    </div>`;
}

function runPrerender() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    console.error('dist/index.html not found. Please build the project first.');
    process.exit(1);
  }

  const baseHtml = fs.readFileSync(templatePath, 'utf8');

  for (const route of routes) {
    const fullCanonical = route.path === '/' ? `${BASE_URL}/` : `${BASE_URL}${route.path}`;

    let html = baseHtml;
    // Replace <title>
    html = html.replace(/<title>.*?<\/title>/, `<title>${route.title}</title>`);
    // Replace description
    html = html.replace(
      /<meta\s+name=["']description["']\s+content=["'][^"']*["']\s*\/?>/,
      `<meta name="description" content="${route.description}" />`
    );
    // Replace canonical
    html = html.replace(
      /<link\s+rel=["']canonical["']\s+href=["'][^"']*["']\s*\/?>/,
      `<link rel="canonical" href="${fullCanonical}" />`
    );

    // Inject OpenGraph tags
    const ogTags = `
    <meta property="og:title" content="${route.title}" />
    <meta property="og:description" content="${route.description}" />
    <meta property="og:url" content="${fullCanonical}" />
    <meta property="og:type" content="website" />`;

    html = html.replace('</head>', `${ogTags}\n  </head>`);

    // Inject static JSON-LD + semantic HTML inside #root (cleanly replaced by React createRoot on JS load)
    html = html.replace('<div id="root"></div>', buildStaticRootContent(route));

    if (route.path === '/') {
      fs.writeFileSync(templatePath, html, 'utf8');
      console.log('[SSG Prerender] Enriched static HTML + JSON-LD for: /');
    } else {
      const slug = route.path.replace(/^\//, '');
      const outDir = path.join(distDir, slug);
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
      fs.writeFileSync(path.join(distDir, `${slug}.html`), html, 'utf8');
      console.log(`[SSG Prerender] Generated static HTML + JSON-LD for: ${route.path}`);
    }
  }

  console.log(`[SSG Prerender] Successfully generated static entrypoints for ${routes.length} routes.`);
}

runPrerender();
