export type Lang = "de" | "en";

export type Localized = { de: string; en: string };

export type Img = { src: string; width: number; height: number };

export type Project = {
  slug: string;
  num: string;
  title: string;
  course: Localized;
  year: string;
  location: Localized;
  program: Localized;
  cover: Img;
  coverAlt: Localized;
  paragraphs: Localized[];
  plates: Img[];
};

export const projects: Project[] = [
  {
    slug: "hully",
    num: "01",
    title: "Hully",
    course: { de: "Entwerfen Hochbau", en: "Building Design Studio" },
    year: "2026",
    location: { de: "Grenada, Karibik", en: "Grenada, Caribbean" },
    program: { de: "Schutzbau-Katalog", en: "Shelter catalogue" },
    cover: { src: "/projects/hully/cover.jpg", width: 2200, height: 1196 },
    coverAlt: {
      de: "Schnitt durch den Schutzbau Hully",
      en: "Section through the Hully shelter",
    },
    paragraphs: [
      {
        de: "Das Projekt wurde auf Initiative von AMBIBRA entwickelt, um einen Katalog für Schutzbauten auf Grenada zu erstellen, da die Insel in einer Hurrikanzone der Karibik liegt und 2024 stark vom Hurrikan Beryl betroffen war. Wichtig war dabei, eine einfach montierbare Konstruktion aus lokalen Materialien zu entwickeln, die zugleich gegen starke Winde widerstandsfähig ist und die Sammlung von Regenwasser ermöglicht.",
        en: "The project was initiated by AMBIBRA to create a catalogue of shelter buildings for Grenada, as the island lies within a Caribbean hurricane zone and was severely affected by Hurricane Beryl in 2024. The central aim was to develop an easily assembled structure made of local materials — one that withstands strong winds while also allowing rainwater to be collected.",
      },
      {
        de: "Als Inspiration für die Konstruktion diente die lokale Bootsbautradition, die zum immateriellen Kulturerbe der UNESCO zählt. Die Wahl beruhte darauf, dass auf der Insel Handwerker vorhanden sind, die ihre bestehenden Fähigkeiten für den Bau von Hully einsetzen können, während zugleich das kulturelle Erbe sichtbar gemacht und in den Vordergrund gestellt wird.",
        en: "The structure draws its inspiration from the local boat-building tradition, which is recognised as UNESCO intangible cultural heritage. This choice was made because the island already has craftsmen who can apply their existing skills to building Hully — while at the same time making this cultural heritage visible and placing it at the forefront.",
      },
      {
        de: "Die Konstruktion besteht aus Glulam-Rahmen, die wie Rippen ausgebildet sind und an einem mittig verlaufenden Hauptrahmen, dem Kiel, befestigt werden. Die gesamte Struktur steht auf niedrigen Betonstützen, um das Holz während der Regenzeit vor Feuchtigkeit zu schützen.",
        en: "The construction consists of glulam frames shaped like ribs, fixed to a central main frame — the keel. The entire structure rests on low concrete supports to protect the timber from moisture during the rainy season.",
      },
    ],
    plates: [
      { src: "/projects/hully/plate-2.jpg", width: 2200, height: 1555 },
      { src: "/projects/hully/plate-3.jpg", width: 2200, height: 1555 },
    ],
  },
  {
    slug: "kunstberg",
    num: "02",
    title: "Kunstberg",
    course: { de: "Entwerfen Hochbau", en: "Building Design Studio" },
    year: "2025",
    location: { de: "Wien", en: "Vienna" },
    program: { de: "Kunstuniversität, Umbau", en: "Art university, conversion" },
    cover: { src: "/projects/kunstberg/cover.jpg", width: 1323, height: 602 },
    coverAlt: {
      de: "Axonometrische Darstellung der Kunstuniversität",
      en: "Axonometric view of the art university",
    },
    paragraphs: [
      {
        de: "In diesem Projekt besteht das Hauptziel darin, die ehemalige Wirtschaftsuniversität in eine Kunstuniversität umzuwandeln. Wichtig war dabei nicht nur, das Programm der Universität unterzubringen, sondern auch ausreichend Freiraum für Freizeitaktivitäten sowohl für die Bewohner dieses Viertels als auch für die gesamte Stadt zu schaffen.",
        en: "The main goal of this project is to transform the former University of Economics into an art university. The task was not only to accommodate the university's programme, but also to create generous open space for leisure — both for the residents of the neighbourhood and for the city as a whole.",
      },
      {
        de: "Das zentrale Merkmal des Projekts ist eine ein Kilometer lange Rampe, die auf Straßenniveau beginnt, alle Ebenen durchzieht und auf dem Dach mit einer Terrasse, einer Bar und einem Kino endet.",
        en: "The defining feature of the project is a one-kilometre-long ramp that begins at street level, threads through every floor and ends on the roof with a terrace, a bar and a cinema.",
      },
      {
        de: "Die Eingänge zur Universität befinden sich auf mehreren Seiten: Der Haupteingang liegt im Westen, die studentischen Eingänge im Norden und Osten, und der Zugang zur Bibliothek sowie zu den Wohnheimen im Süden. Alle diese Eingänge führen auf das Niveau −1, das als urbaner Platz gestaltet ist. Dieser bietet mehrere Cafés, Mensa, Erholungsbereiche, eine Ausstellung, ein Theater sowie Tanzsäle.",
        en: "The university is entered from several sides: the main entrance lies to the west, the student entrances to the north and east, and access to the library and dormitories to the south. All entrances lead to level −1, designed as an urban plaza offering several cafés, a canteen, recreation areas, an exhibition space, a theatre and dance halls.",
      },
      {
        de: "Somit ist der vordere Bereich als öffentlicher Raum organisiert, während der hintere Bereich den Studierenden als privater Bereich mit Werkstätten, Küchen sowie Erholungs- und Kommunikationszonen dient. Diese beiden Bereiche werden durch eine Reihe von Erschließungskernen voneinander getrennt. Nach diesem Prinzip sind die Ebenen −1, 0, 1 und 2 gestaltet. In den Stockwerken 3 bis 5 befinden sich verschiedene Hörsäle sowie Lern- und Arbeitsräume.",
        en: "The front part of the building is thus organised as public space, while the rear serves students as a private zone with workshops, kitchens and areas for rest and exchange. The two zones are separated by a row of circulation cores. Levels −1, 0, 1 and 2 follow this principle; floors 3 to 5 house various lecture halls along with study and work spaces.",
      },
      {
        de: "Die Rampenlandschaft dient als Wanderweg, der alle Ebenen verbindet, jedoch eigenständig funktioniert und nicht die primäre Erschließung des Gebäudes darstellt. Sie beginnt auf Straßenniveau und führt zunächst zu den Büros und dem Eingang des Wohnheims, dann weiter zur Mensa und anschließend auf Ebene −1, wo sich der Platz mit allen Angeboten für Besucher und Studierende befindet. Die nächste Station ist das Niveau 0 mit dem Eingang zur Bibliothek und zur Universität. Danach durchquert die Rampe das Ausstellungsgebäude und führt weiter zu den beiden Ebenen des Theaters. Anschließend umschließt sie die oberen Stockwerke und bietet Aussichtspunkte in alle Richtungen. Den Abschluss der Route bildet die offene Dachterrasse mit einer Bar und einem Kino.",
        en: "The ramp landscape acts as a promenade connecting all levels, yet it functions independently and is not the building's primary circulation. Starting at street level, it first leads to the offices and the dormitory entrance, then on to the canteen and down to level −1, where the plaza with all its offerings for visitors and students is located. The next stop is level 0 with the entrances to the library and the university. The ramp then passes through the exhibition building and continues to the two levels of the theatre. Finally it wraps around the upper floors, offering viewpoints in every direction, and the route culminates in the open roof terrace with a bar and a cinema.",
      },
    ],
    plates: [
      { src: "/projects/kunstberg/plate-2.jpg", width: 2200, height: 1555 },
      { src: "/projects/kunstberg/plate-3.jpg", width: 2200, height: 1555 },
      { src: "/projects/kunstberg/plate-4.jpg", width: 2200, height: 1555 },
      { src: "/projects/kunstberg/plate-5.jpg", width: 2200, height: 1555 },
      { src: "/projects/kunstberg/plate-6.jpg", width: 2200, height: 1555 },
    ],
  },
  {
    slug: "luftbar",
    num: "03",
    title: "Luftbar",
    course: { de: "Entwerfen Hochbau", en: "Building Design Studio" },
    year: "2024",
    location: { de: "TU Wien", en: "TU Wien" },
    program: { de: "Revitalisierung im Bestand", en: "Adaptive reuse" },
    cover: { src: "/projects/luftbar/cover.jpg", width: 1323, height: 601 },
    coverAlt: {
      de: "Schnittmodell der Luftbar",
      en: "Sectional model of the Luftbar",
    },
    paragraphs: [
      {
        de: "Der Entwurf zielt auf einen sensiblen Umgang mit dem Bestand im Innenhof der Technischen Universität Wien, der ursprünglich als Forschungsgebäude für Experimente mit Windturbinen genutzt wurde, um vorhandene Strukturen zu betonen und neues Leben in das Gebäude zu bringen. Dabei wird nach einer neuen Nutzung gesucht, die sowohl den Studierenden als auch der Leitung der Technischen Universität Wien zugutekommt. Das Gebäude wird in verschiedene Bereiche unterteilt, die eine flexible und unabhängige Nutzung ermöglichen.",
        en: "The design takes a sensitive approach to the existing building in the courtyard of TU Wien — originally a research facility for wind-turbine experiments — emphasising its existing structures and bringing new life into the building. It searches for a new use that benefits both the students and the university administration. The building is divided into distinct areas that allow flexible, independent use.",
      },
      {
        de: "Die Geschosse sind durch ein Treppenhaus und barrierefrei per Aufzug verbunden. Vier Eingänge ermöglichen eine flexible Nutzung der Bereiche. Im Erdgeschoss befindet sich die Bar, flankiert von einem Saal und einer Studentenküche. Das Obergeschoss beherbergt einen Veranstaltungsraum, im Untergeschoss befinden sich WCs und Lagerräume. Unterschiedliche Materialien unterstreichen die jeweilige Raumnutzung.",
        en: "The floors are connected by a staircase and, barrier-free, by a lift. Four entrances allow the areas to be used flexibly. The ground floor holds the bar, flanked by a hall and a student kitchen. The upper floor houses an event space, while the basement contains toilets and storage. Different materials underline the use of each space.",
      },
      {
        de: "Der Pavillon dient als Übergangsraum zwischen Innen und Außen, mit Schiebetüren für natürliche Belüftung und Vorhängen zur flexiblen Abtrennung. Er lädt zum Entspannen oder für vielseitige Aktivitäten ein.",
        en: "The pavilion serves as a transitional space between inside and outside, with sliding doors for natural ventilation and curtains for flexible partitioning. It invites visitors to relax or hosts a wide range of activities.",
      },
      {
        de: "Das Café ist ein Treffpunkt für Studierende, Gäste und Mitarbeitende. Die Studentenküche, ausgestattet mit einem Automaten und Kochmöglichkeiten, kann durch eine Schiebetür von der Bar getrennt werden, um eine unabhängige Nutzung zu ermöglichen. So entsteht eine flexible Raumstruktur, die verschiedene Aktivitäten gleichzeitig zulässt.",
        en: "The café is a meeting point for students, guests and staff. The student kitchen, equipped with a vending machine and cooking facilities, can be separated from the bar by a sliding door for independent use. The result is a flexible spatial structure that accommodates several activities at once.",
      },
    ],
    plates: [
      { src: "/projects/luftbar/plate-2.jpg", width: 2200, height: 1555 },
      { src: "/projects/luftbar/plate-3.jpg", width: 2200, height: 1555 },
    ],
  },
  {
    slug: "cocoon",
    num: "04",
    title: "Cocoon",
    course: { de: "Studio Hochbau", en: "Building Construction Studio" },
    year: "2023",
    location: { de: "Donau, Wien", en: "Danube, Vienna" },
    program: { de: "Bahnhof & Brückengebäude", en: "Station & bridge building" },
    cover: { src: "/projects/cocoon/cover.jpg", width: 1290, height: 598 },
    coverAlt: {
      de: "Modellfoto des Projekts Cocoon",
      en: "Model photograph of the Cocoon project",
    },
    paragraphs: [
      {
        de: "Der Platz an der Donau ist speziell. Einerseits bietet er wunderschöne, noch unbenutzte Grünflächen, andererseits wird er von den vorherrschenden Materialien des sich ausdehnenden Stadtdschungels immer weiter überhäuft. Um alle Bausteine einer wachsenden Stadt zu verbinden und zu verbessern, wurde ein Projekt entwickelt, das mit seinen ausbreitenden Armen alle Bereiche miteinbezieht und gleichzeitig allen Besuchern, Bewohnern, Arbeitenden oder Durchreisenden einen Aufenthaltsort bietet, der zum Verweilen bei jedem Wind und Wetter einlädt.",
        en: "The site on the Danube is special. On the one hand it offers beautiful, still-unused green spaces; on the other, it is increasingly buried under the prevailing materials of the expanding urban jungle. To connect and improve all the building blocks of a growing city, the project extends its arms to draw in every part of the site — while offering visitors, residents, workers and travellers alike a place to linger in any wind and weather.",
      },
      {
        de: "Zwei Hauptmerkmale waren dabei ausschlaggebend. Erstens sollte dem Radverkehr, dem kein eigener Übergang gewidmet ist — unabhängig davon, aus welcher Richtung man ankommt —, eine Möglichkeit geboten werden, die Insel zu überqueren, ohne vom Rad abzusteigen. Zweitens sollte ein verbindender neuer Bahnhof entstehen, der einen Knotenpunkt zwischen der Vorortlinie und der Linie Richtung Klosterneuburg bietet. Das hat uns dazu geführt, einen Entwurf anzustreben, der diese zwei Merkmale vereinen kann: Man sollte sich auf Rad- und Fußweg wie in das Gebäude eingesaugt fühlen.",
        en: "Two key aims drove the design. First, cyclists — who have no dedicated crossing of their own, whichever direction they arrive from — should be able to cross the island without dismounting. Second, a new connecting station should form an interchange between the suburban line and the line towards Klosterneuburg. This led to a design that unites both: on bike path and footpath alike, you should feel drawn into the building as if pulled in by its current.",
      },
      {
        de: "Das Gebäude selbst besteht aus sechs Stockwerken mit verschiedensten Nutzungen und misst eine Gesamtlänge von 205 Metern: von öffentlichen Einrichtungen wie Auditorien, Bibliotheken, Theatersälen, Kinderbereichen und Sportplätzen bis hin zu Cafés, Bars und Restaurants sowie umnutzbaren Flächen für Sportangebote, Pop-up-Möglichkeiten und spontane Unterkünfte.",
        en: "The building itself comprises six storeys of highly varied uses and measures 205 metres in total length: from public facilities such as auditoria, libraries, theatre halls, children's areas and sports grounds, to cafés, bars and restaurants, as well as adaptable spaces for sport, pop-ups and spontaneous accommodation.",
      },
      {
        de: "Die Gebäudehülle wurde aus einer Mischform aus Fachwerkbogen und Fachwerkrahmen konzipiert. Die Fachwerkkonstruktion besteht aus runden Stahlhohlprofilen mit einem Meter Durchmesser sowie Stahlbetondeckenscheiben, welche vom Fachwerk, von den vier Stahlbeton-Erschließungskernen und den 18 Stahlbetonstützen getragen werden. Die maximalen Spannweiten zwischen den Stützen betragen 22 Meter, die maximalen Auskragungen der Deckenscheiben nach innen 6 Meter. Außen werden die Deckenscheibenlasten vom Fachwerk aufgenommen und abgetragen.",
        en: "The envelope is conceived as a hybrid of trussed arch and trussed frame. The truss structure consists of circular hollow steel sections one metre in diameter, together with reinforced-concrete floor slabs carried by the truss, four reinforced-concrete circulation cores and 18 reinforced-concrete columns. Maximum spans between columns reach 22 metres; the slabs cantilever up to 6 metres inwards. On the outside, the slab loads are taken up and carried away by the truss.",
      },
    ],
    plates: [
      { src: "/projects/cocoon/plate-2.jpg", width: 2200, height: 1555 },
      { src: "/projects/cocoon/plate-3.jpg", width: 2200, height: 1555 },
    ],
  },
  {
    slug: "toyen-fair",
    num: "05",
    title: "Tøyen Fair",
    course: { de: "Bachelorarbeit", en: "Bachelor Thesis" },
    year: "2022",
    location: { de: "Oslo, Norwegen", en: "Oslo, Norway" },
    program: { de: "Festivalzentrum, Umnutzung", en: "Festival centre, reuse" },
    cover: { src: "/projects/toyen-fair/cover.jpg", width: 2200, height: 1537 },
    coverAlt: {
      de: "Schnitt durch das Festivalzentrum im Ex-Munch-Museum",
      en: "Section through the festival centre in the former Munch Museum",
    },
    paragraphs: [
      {
        de: "Das Øyafestival ist eine große jährliche Musikveranstaltung in Oslo, Norwegen, die jeden Sommer im Tøyen-Park stattfindet, eine Vielzahl von Konzerten bietet und zahlreiche Besucher anzieht.",
        en: "The Øya Festival is a major annual music event in Oslo, Norway, taking place every summer in Tøyen Park, offering a multitude of concerts and drawing large crowds of visitors.",
      },
      {
        de: "Das Ex-Munch-Museum als neues Festivalzentrum soll eine neue Funktion der „fünften Bühne“ erhalten, die für alle zugänglich ist und als Ort für Gemeinschaft und Amateure genutzt wird. Ähnlich wie auf einem Jahrmarkt, auf dem die Verkäufer die verschiedenen Waren präsentieren und anbieten, soll es jedem möglich sein, sein eigenes Talent zu zeigen und auch die anderen Künste und Künstler kennenzulernen.",
        en: "As the new festival centre, the former Munch Museum takes on a new role as the \"fifth stage\" — open to everyone and dedicated to community and amateurs. Much like a fairground where vendors present and offer their various goods, anyone should be able to show their own talent and discover the other arts and artists.",
      },
      {
        de: "Das Ex-Munch-Museum wird eine Plattform für Workshops und Veranstaltungen und einfach ein Treffpunkt für alle interessierten Menschen sein, die gleichzeitig das ganze Jahr über das Gefühl eines Festivals vermitteln.",
        en: "The former Munch Museum becomes a platform for workshops and events — and simply a meeting place for anyone interested — conveying the feeling of a festival all year round.",
      },
    ],
    plates: [
      { src: "/projects/toyen-fair/plate-2.jpg", width: 2200, height: 1555 },
      { src: "/projects/toyen-fair/plate-3.jpg", width: 2200, height: 1555 },
      { src: "/projects/toyen-fair/plate-4.jpg", width: 2200, height: 1555 },
    ],
  },
  {
    slug: "bruecke",
    num: "06",
    title: "Brücke",
    course: { de: "Studio Wohnbau", en: "Housing Design Studio" },
    year: "2021",
    location: { de: "Handelskai, Wien", en: "Handelskai, Vienna" },
    program: { de: "Wohnbau am Donauufer", en: "Housing on the Danube bank" },
    cover: { src: "/projects/bruecke/cover.jpg", width: 1355, height: 1500 },
    coverAlt: {
      de: "Axonometrie des Wohnbaus am Donauufer",
      en: "Axonometric view of the housing block on the Danube bank",
    },
    paragraphs: [
      {
        de: "Das Konzept dieses Wohnbaus versteht sich als städtebauliche Brücke, die das Donauufer räumlich und funktional mit der Stadt verknüpft. Um den urbanen Charakter zu stärken, ist das Erdgeschoss als belebte Quartiersstraße konzipiert, die sämtliche Infrastrukturen der alltäglichen Nahversorgung integriert.",
        en: "The concept of this housing project understands itself as an urban bridge, linking the Danube bank to the city both spatially and functionally. To strengthen its urban character, the ground floor is conceived as a lively neighbourhood street that integrates all the infrastructure of everyday local supply.",
      },
      {
        de: "Die Wohnebenen zeichnen sich durch ein hohes Maß an Freiraumqualität aus: Das erste Obergeschoss ist als geschützter, gemeinschaftlicher Innenhof ausgebildet, während großzügige Dachterrassen den Bewohnern als Begegnungszonen mit weitreichenden Ausblicken dienen.",
        en: "The residential levels are distinguished by a high quality of open space: the first floor is formed as a sheltered communal courtyard, while generous roof terraces serve the residents as meeting zones with far-reaching views.",
      },
      {
        de: "Das heterogene Raumprogramm bietet eine große typologische Vielfalt — von Maisonetten bis hin zu Geschosswohnungen. Ergänzt werden die Grundrisse durch private Freiräume wie Gärten oder durchgehende Terrassenbänder, die sich über die gesamte Wohnungslänge erstrecken. Diese Bandbreite an Wohnformen fördert gezielt eine soziale Durchmischung und das Zusammenleben unterschiedlichster Bewohnergruppen.",
        en: "The heterogeneous programme offers great typological variety — from maisonettes through to single-storey apartments. The floor plans are complemented by private open spaces such as gardens or continuous terrace bands running the full length of the dwelling. This range of housing forms deliberately encourages a social mix and the coexistence of very different groups of residents.",
      },
    ],
    plates: [
      { src: "/projects/bruecke/plate-2.jpg", width: 2200, height: 1556 },
      { src: "/projects/bruecke/plate-3.jpg", width: 2200, height: 1556 },
      { src: "/projects/bruecke/plate-4.jpg", width: 2200, height: 1556 },
      { src: "/projects/bruecke/plate-5.jpg", width: 2200, height: 1556 },
    ],
  },
  {
    slug: "halle-64",
    num: "07",
    title: "Halle 64",
    course: { de: "Studio Hochbau", en: "Building Construction Studio" },
    year: "2020",
    location: { de: "Wien", en: "Vienna" },
    program: { de: "Stützenfreie Halle", en: "Column-free hall" },
    cover: { src: "/projects/halle-64/cover.jpg", width: 1380, height: 653 },
    coverAlt: {
      de: "Modellfoto der Halle 64 von außen",
      en: "Model photograph of Halle 64 from the outside",
    },
    paragraphs: [
      {
        de: "Der Entwurf versteht sich als zeitgemäße Neuinterpretation der Gestaltungsprinzipien von Max Bill. Durch den Einsatz moderner Konstruktionsmethoden adaptiert das Konzept dessen charakteristische formale Klarheit und Leichtigkeit ebenso wie das zugrundeliegende 5 × 5 Meter Achsraster und die spezifischen Raumhöhen.",
        en: "The design understands itself as a contemporary reinterpretation of Max Bill's design principles. Through the use of modern construction methods, the concept adapts his characteristic formal clarity and lightness, along with the underlying 5 × 5 metre axial grid and its specific room heights.",
      },
      {
        de: "Das räumliche Zentrum bildet eine stützenfreie, 15 × 30 Meter messende Halle. Diese Disposition garantiert eine maximale Nutzungsflexibilität für vielfältige Bespielungen, von Ausstellungen bis hin zu Sportevents. Die enorme Spannweite von 15 Metern wird dabei durch leistungsfähige Fachwerkträger überbrückt.",
        en: "The spatial centre is formed by a column-free hall measuring 15 × 30 metres. This arrangement guarantees maximum flexibility of use for a wide range of programmes, from exhibitions to sporting events. The enormous span of 15 metres is bridged by high-performance truss girders.",
      },
      {
        de: "Ein zentrales architektonisches Motiv ist die nach außen verlagerte Primärstruktur: Das Tragwerk, die Fügungen und sämtliche konstruktiven Details werden bewusst ablesbar gemacht und ästhetisch inszeniert. Vorgehängte, elementierte Wandscheiben aus Eternit gewährleisten eine effiziente Montage und unterstreichen den seriellen, modularen Charakter des Gebäudes.",
        en: "A central architectural motif is the primary structure displaced to the outside: the load-bearing structure, the joints and all constructive details are deliberately made legible and staged aesthetically. Prefabricated Eternit wall panels, hung in front of the structure, ensure efficient assembly and underline the serial, modular character of the building.",
      },
    ],
    plates: [
      { src: "/projects/halle-64/plate-2.jpg", width: 1380, height: 1370 },
      { src: "/projects/halle-64/plate-3.jpg", width: 1420, height: 1290 },
      { src: "/projects/halle-64/plate-4.jpg", width: 2200, height: 1556 },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
