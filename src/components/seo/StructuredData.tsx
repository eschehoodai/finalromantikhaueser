import { BASE_URL } from './SEO';

export default function StructuredData() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        'url': `${BASE_URL}/`,
        'name': 'Romantik Hotel Zum Lindengarten',
        'description': 'Urlaub im historischen Umgebindehaus im Naturpark Zittauer Gebirge – Romantik Hotel & Bauernhaus in Kurort Jonsdorf.',
        'inLanguage': 'de-DE',
        'publisher': {
          '@id': `${BASE_URL}/#hotel`
        }
      },
      {
        '@type': 'SiteNavigationElement',
        '@id': `${BASE_URL}/#navigation`,
        'name': [
          'Unser Restaurant',
          'Angebote & Arrangements',
          'Romantik-Hotel & Zimmer',
          'Historisches Bauernhaus',
          'Zittauer Gebirge & Ausflugsziele',
          'Online Buchen',
          'Kontakt & Anfahrt'
        ],
        'url': [
          `${BASE_URL}/restaurant`,
          `${BASE_URL}/arrangements`,
          `${BASE_URL}/romantik-hotel`,
          `${BASE_URL}/bauernhaus`,
          `${BASE_URL}/umgebung`,
          `${BASE_URL}/buchung`,
          `${BASE_URL}/kontakt`
        ]
      },
      {
        '@type': 'Hotel',
        '@id': `${BASE_URL}/#hotel`,
        'name': 'Romantik Hotel Zum Lindengarten',
        'description': 'Familiengeführtes Romantik Hotel mit historischem Umgebindehaus, Kaminrestaurant und idyllischer Lage im Zittauer Gebirge.',
        'url': `${BASE_URL}/`,
        'telephone': '+493584470654',
        'email': 'buchung@romantikhaeuser.de',
        'image': `${BASE_URL}/bilder/romantik-hotel-abend.jpg`,
        'priceRange': '€€',
        'address': {
          '@type': 'PostalAddress',
          'streetAddress': 'Großschönauer Straße 21',
          'addressLocality': 'Jonsdorf',
          'postalCode': '02796',
          'addressCountry': 'DE',
          'addressRegion': 'Sachsen'
        },
        'geo': {
          '@type': 'GeoCoordinates',
          'latitude': 50.8542,
          'longitude': 14.7011
        },
        'amenityFeature': [
          {
            '@type': 'LocationFeatureSpecification',
            'name': 'Restaurant mit Kaminzimmer',
            'value': true
          },
          {
            '@type': 'LocationFeatureSpecification',
            'name': 'Kostenfreies WLAN',
            'value': true
          },
          {
            '@type': 'LocationFeatureSpecification',
            'name': 'Biergarten',
            'value': true
          },
          {
            '@type': 'LocationFeatureSpecification',
            'name': 'Parkplatz',
            'value': true
          }
        ]
      },
      {
        '@type': 'Restaurant',
        '@id': `${BASE_URL}/#restaurant`,
        'name': 'Restaurant „Zum Lindengarten“ mit Kaminzimmer',
        'description': 'Täglich geöffnetes Restaurant im denkmalgeschützten Oberlausitzer Umgebindehaus in Kurort Jonsdorf (Zittauer Gebirge). Regionale Oberlausitzer Spezialitäten, böhmisch inspirierte Klassiker (u. a. Original Mährische Spatzen, marinierte Ochsenbäckchen, Zanderfilet), Mittagessen an Wochenenden und Feiertagen ab 12:00 Uhr, tägliches romantisches Abendessen am Kaminfeuer, Biergarten und Feiern bis 40 Personen.',
        'url': `${BASE_URL}/restaurant`,
        'telephone': '+493584470654',
        'email': 'buchung@romantikhaeuser.de',
        'image': [
          `${BASE_URL}/bilder/restaurant-kaminzimmer.jpg`,
          `${BASE_URL}/bilder/restaurant-biergarten.jpg`,
          `${BASE_URL}/bilder/restaurant-feier.jpg`
        ],
        'priceRange': '€€',
        'servesCuisine': [
          'Oberlausitzer Küche',
          'Böhmische Küche',
          'Deutsche Küche',
          'Regionale Spezialitäten'
        ],
        'acceptsReservations': true,
        'openingHoursSpecification': [
          {
            '@type': 'OpeningHoursSpecification',
            'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            'opens': '15:00'
          },
          {
            '@type': 'OpeningHoursSpecification',
            'dayOfWeek': ['Saturday', 'Sunday'],
            'opens': '12:00'
          }
        ],
        'address': {
          '@type': 'PostalAddress',
          'streetAddress': 'Großschönauer Straße 21',
          'addressLocality': 'Jonsdorf',
          'postalCode': '02796',
          'addressCountry': 'DE',
          'addressRegion': 'Sachsen'
        },
        'geo': {
          '@type': 'GeoCoordinates',
          'latitude': 50.8542,
          'longitude': 14.7011
        },
        'containedInPlace': {
          '@id': `${BASE_URL}/#hotel`
        },
        'parentOrganization': {
          '@id': `${BASE_URL}/#hotel`
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
