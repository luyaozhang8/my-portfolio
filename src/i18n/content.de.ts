// Deutsche Inhalte: nur Text, in derselben Struktur wie content.ts.
// Projekte werden über den slug zugeordnet, Listen (Punkte, Absätze, Tabellenzeilen) über die Reihenfolge.
// Felder ohne Übersetzung erscheinen auf Englisch.
// 注意：德语的职业名词和“学生”有性别之分（Entwickler/Entwicklerin），这里保留英文职位名，并用中性的说法。
import type { Translation } from './localize';

export const DE: Translation = {
  PROFILE: {
    location: "Wohnhaft in Salzburg, Österreich",
    workStatus: "Auf Praktikumssuche",
    languages: "Englisch (C1), Chinesisch (Muttersprache)",
  },

  HERO: {
    tagline: "Ich entwickle interaktive Webkarten und Geodaten-Dashboards — zuletzt für Erdbebenmonitoring und Daten zur seismischen Gefährdung.",
    sub: "Im Copernicus Master in Digital Earth (GeoVIS-Schwerpunkt), mit Praxiserfahrung in der Entwicklung von WebGIS-Plattformen für das Erdbebenmonitoring.",
  },

  ABOUT: {
    paragraphs: [
      "Ich bin Luyao, entwickle WebGIS-Frontends und bin von Natur aus neugierig. Meinen Bachelor of Engineering in Informationsmanagement und Informationssystemen — einem informatiknahen Studiengang — habe ich am Institute of Disaster Prevention gemacht; dort haben mich Kurse in GIS und Webprogrammierung zur Entwicklung von Software rund um Karten und Geodaten gebracht.",
      "Während meines Praktikums bei GeoQuater Digital Earth habe ich das Frontend von vier seismischen WebGIS-Projekten mit Vue.js, OpenLayers und GeoServer geleitet — zwei davon gingen noch während meiner Zeit dort in Betrieb. Heute studiere ich im Copernicus Master in Digital Earth (Erasmus Mundus, GeoVIS-Schwerpunkt) in Salzburg und Olmütz.",
      "Ich suche ein Praktikum in der WebGIS-Entwicklung — Webkarten, Geodaten-Dashboards oder Werkzeuge zur Datenvisualisierung, auch Erdbeobachtung für humanitäre und ökologische Fragen.",
    ],
  },

  EXPERIENCE: [
    {
      period: "Okt. 2026 — Sep. 2028",
      org: "Erasmus Mundus Joint Master · GeoVIS-Schwerpunkt",
      place: "Salzburg, Österreich & Olmütz, Tschechien",
      desc: "Gemeinsamer Master in Erdbeobachtung, Geoinformatik und Geovisualisierung.",
    },
    {
      period: "Okt. 2023 — Apr. 2024",
      place: "Hebei, China",
      desc: "Leitung der Frontend-Entwicklung für 4 seismische WebGIS-Projekte; 2 davon gingen noch während des Praktikums in Betrieb, mit positivem Kundenfeedback.",
    },
    {
      period: "Okt. 2020 — Jun. 2024",
      role: "B.Eng. Informationsmanagement & Informationssysteme",
      place: "Hebei, China",
      desc: "Kernfächer: GIS-Grundlagen und -Anwendungen, Datenstrukturen und Algorithmen, Webprogrammierung, maschinelles Lernen.",
      points: [
        "Notendurchschnitt 90/100 · Top 5 % des Studiengangs",
        "Stipendium des Präsidenten (2021) · Stipendium erster Klasse (2022, 2023)",
        "Abschlussarbeit: ETAS-basiertes Nachbeben-Prognosesystem (Full-Stack, Vue.js + Spring Boot)",
      ],
    },
  ],

  SKILLS: [
    { title: "WebGIS & Kartografie" },
    { title: "Frontend" },
    { title: "Backend & Daten" },
    { title: "Erdbeobachtung & Fernerkundung", items: ["Google Earth Engine", "QGIS", "ArcGIS Pro", "Python (Colab)", "Change Detection", "Unüberwachte Klassifikation (K-means)", "Genauigkeitsbewertung"] },
    { title: "Werkzeuge" },
  ],

  PROJECTS: {
    "xinjiang-fault-db": {
      year: "2023–24 · Demo 2026",
      context: "Praktikum",
      role: "Frontend-Entwicklung",
      shortTitle: "Datenbank aktiver Störungen in Städten",
      oneLiner: "Im Praktikum entwickelt (7 Module, 32 % schnelleres Laden der Karte); später auf offene Daten umgestellt als Live-Demo.",
      liveBadge: "Live-Demo",
      label: "WebGIS-Engineering · Praktikum",
      title: "Datenbank zur Erkundung aktiver Störungen und Bewertung der Erdbebengefährdung in Städten Xinjiangs",
      period: "Dez. 2023 – Apr. 2024 · Open-Data-Demo 2026",
      summary: "Eine WebGIS-Plattform zur Verwaltung von Störungserkundung, Risikoerhebung, Bohrungen, thematischen Karten und Bodenbewegungsparametern in den Städten Xinjiangs, entwickelt während meines Praktikums (Video). Da sie mit Kundendaten läuft, habe ich sie später auf offene europäische Daten umgestellt, damit sie öffentlich gezeigt werden kann, und sie optimiert und erweitert (Live-Demo).",
      highlights: [
        "Über 20 Seiten in der Kartenansicht und 7 Fachmodulen umgesetzt",
        "Laden der OpenLayers-Karte um 32 % beschleunigt",
        "Gemeinsame Komponenten und Hilfsfunktionen gekapselt, um doppelten Code zu reduzieren",
        "Browserübergreifende Tests in Chrome, Firefox und Edge",
        "Open-Data-Demo: Kundendaten durch offene europäische Daten ersetzt und Standortprüfung, Ranking der Störungsaktivität, Erdbebenszenarien und druckfertige Karten ergänzt, auf Englisch, Deutsch und Chinesisch",
      ],
      meta: [["Art", "Unternehmens-WebGIS · Praktikum"], ["Rolle", "Frontend-Entwicklung"]],
      links: { liveLabel: "Live-Demo" },
      caseStudy: [
        {
          heading: "Das Praktikumsprojekt",
          paragraphs: [
            "Bei GeoQuater Digital Earth habe ich am Frontend dieser Plattform zur Erkundung aktiver Störungen und Bewertung der Erdbebengefährdung in Städten Xinjiangs gearbeitet, mit Vue.js, OpenLayers und GeoServer. Das Video oben zeigt das ursprüngliche System.",
          ],
          bullets: [
            "Über 20 Seiten in der Kartenansicht und 7 Fachmodulen umgesetzt",
            "Laden der OpenLayers-Karte um 32 % beschleunigt",
            "Gemeinsame Komponenten und Hilfsfunktionen gekapselt, um doppelten Code zu reduzieren",
            "Browserübergreifende Tests in Chrome, Firefox und Edge",
          ],
        },
        {
          heading: "Open-Data-Demo",
          paragraphs: [
            "Das ursprüngliche System läuft mit Kundendaten und kann nicht veröffentlicht werden. Ich habe es auf offene europäische Daten umgestellt — Störungen aus EFSM20, NOAFaults und QAFI sowie den EMSC-Erdbebenkatalog —, damit alle es ansehen und nutzen können, und es anschließend optimiert und erweitert.",
          ],
          bullets: [
            "**Standortprüfung**: Entfernung zur nächsten aktiven Störung und Erdbeben in der Nähe, für jede Adresse oder jeden Klick in die Karte",
            "**Störungsaktivität**: Störungen nach Erdbeben in ihrer Nähe seit 1998 gereiht, mit jährlicher Zeitreihe",
            "**Erdbebenszenarien**: Intensitätsschätzung mit der Gleichung von Allen et al. (2012), eine Checkliste für die ersten 12 Stunden und druckfertige Karten",
            "**Echtzeit und mehrsprachig**: aktuelle EMSC-Erdbeben und eine Oberfläche auf Englisch, Deutsch und Chinesisch",
          ],
          link: { label: "Live-Demo öffnen" },
        },
        {
          heading: "Grenzen",
          paragraphs: [
            "Die Demo beruht auf öffentlichen Daten und ersetzt weder eine fachliche, standortspezifische Erdbebengefährdungsanalyse noch offizielle Notfallinformationen.",
          ],
        },
      ],
    },

    "al-fawwar-built-up-change": {
      context: "Hackathon · Team",
      role: "Mein Teil eines Teams",
      shortTitle: "Al-Fawwar Camp im Detail",
      oneLiner: "Change Detection mit 1 m: Gebäude im Kern des Camps +1 %, Bevölkerung +10 % — das Camp wird dichter.",
      label: "Erdbeobachtung · Humanitär",
      title: "Eine Landschaft im Wandel bei Hebron — Al-Fawwar Camp im Detail",
      period: "Nov. 2026",
      summary: "Ein GeoHumanitarian-Hackathon mit 15 Studierenden zu einer Frage von Ärzte ohne Grenzen (MSF): Wie hat sich die Landschaft um Hebron seit 2020 verändert? Während die Gruppe Veränderungen von Vegetation, Landbedeckung, Gebäuden und Bevölkerung in der Region kartierte, habe ich einen besonderen Ort genauer betrachtet — das Flüchtlingslager Al-Fawwar —, um zu sehen, ob es dem regionalen Trend folgt. Wächst das Camp in die Breite oder in die Höhe?",
      highlights: [
        "Fünfstufigen Change-Detection-Workflow auf 1-m-Bildern aufgebaut: Koregistrierung, K-means-Klassifikation, Maskierung, manuelle Prüfung und genauigkeitsbasierte Korrektur",
        "Gezeigt, dass ein naiver Bildvergleich vor allem Rauschen liefert: 96 % der markierten Pixel im Kern des Camps wurden als Versatz, Schatten oder Schärfeunterschied entfernt",
        "Ergebnis: Der Kern des Camps ist kaum gewachsen (+1 % neue Gebäude), sein 200-m-Ring um +11 %, das Dorf Khursa um +17 %",
        "Bilder mit PCBS-Bevölkerungsprognosen verknüpft: +10 % Menschen auf fast gleicher Gebäudefläche — das Camp verdichtet sich",
        "Validierung mit 20 Zufallspunkten pro Klasse: 77,5 % Gesamtübereinstimmung in Al-Fawwar, 76,2 % in Khursa; die schwache Klasse „verschwunden“ (40 %) offen ausgewiesen",
      ],
      tags: ["Google Earth Engine", "Python (Colab)", "QGIS", "ArcGIS Pro", "K-means", "Change Detection", "Genauigkeitsbewertung"],
      meta: [
        ["Art", "Gruppen-Hackathon · eigene Detailstudie"],
        ["Meine Rolle", "Analyse des Al-Fawwar Camps (allein, eigene Daten)"],
        ["Kurs", "GeoHumanitarian Action · Copernicus Master in Digital Earth"],
      ],
      links: { liveLabel: "StoryMap der Gruppe", codeLabel: "StoryMap-Repository" },
      caseStudy: [
        {
          heading: "Das Gruppenprojekt",
          paragraphs: [
            "Ärzte ohne Grenzen hat unseren Kurs gefragt, wie Erdbeobachtung Landschaftsveränderungen um Hebron zwischen 2020 und 2026 zeigen kann. Über zwei bis drei Wochen haben etwa fünfzehn von uns die Arbeit nach Themen aufgeteilt — Vegetation, Landbedeckung, Gebäude und Bevölkerung —, jede Person mit eigenen Daten, und die Ergebnisse gemeinsam in einer StoryMap geschrieben.",
          ],
          team: {
            themes: ["Vegetationswandel", "Landbedeckungswandel", "Gebäudewandel", "Bevölkerungswandel"],
            focus: "Detailstudie: Flüchtlingslager Al-Fawwar (mein Teil)",
            linked: ["Gebäudewandel", "Bevölkerungswandel"],
          },
          link: { label: "StoryMap der Gruppe ansehen" },
        },
        {
          heading: "Warum das Camp im Detail",
          paragraphs: [
            "Regionale Analysen beschreiben das Durchschnittsbild. Ein Flüchtlingslager ist kein durchschnittlicher Ort: Es ist klein, sehr dicht und begrenzt, und kann sich daher ganz anders verändern als die Städte und Dörfer um es herum. Genau diesen Unterschied wollte ich sehen — folgt das Camp dem regionalen Wachstum von Gebäuden und Bevölkerung oder nicht?",
            "Meine Frage war einfach: *Wächst das Camp in die Breite oder in die Höhe?* Als fairen Vergleich habe ich dieselbe Analyse für **Khursa** durchgeführt, ein gewöhnliches Dorf in der Nähe.",
          ],
          images: [{ caption: "Untersuchungsgebiete: Al-Fawwar Camp (Magenta) und das Dorf Khursa (Gelb).", alt: "Satellitenübersicht des Projektgebiets mit dem Al-Fawwar Camp in Magenta und dem Dorf Khursa in Gelb umrandet" }],
        },
        {
          heading: "Warum 1-m-Bilder",
          paragraphs: [
            "Regionale Veränderungskartierung arbeitet meist mit Sentinel-2 bei 10 m. In diesem Maßstab ist das Camp ein einziger grauer Block; einzelne Gebäude werden erst bei etwa 1 m sichtbar. Ich habe daher zwei Szenen aus Esri World Imagery Wayback verwendet, vom **2. Februar 2022** und vom **29. Januar 2026**.",
          ],
          images: [{ caption: "Dasselbe Camp bei 10 m (Sentinel-2-Maßstab) und bei 1 m (Esri Wayback).", alt: "Das Al-Fawwar Camp bei 10 m und bei 1 m Pixelgröße nebeneinander" }],
        },
        {
          heading: "In fünf Schritten von zwei Bildern zu geprüfter Veränderung",
          steps: [
            { title: "Bilder", text: "2022-02-02 und 2026-01-29, Esri Wayback, ~1 m." },
            { title: "Ausrichten + klassifizieren", text: "Beide Szenen koregistrieren; K-means auf Farbe und Textur; Dachklassen auswählen." },
            { title: "Maskieren + entrauschen", text: "OSM-Straßen, Schatten und Vegetation entfernen; 2 m Lagetoleranz; Mindestfläche 30 m²." },
            { title: "Manuell prüfen", text: "Die größten Flächen in QGIS prüfen; 20 Zufallspunkte pro Klasse." },
            { title: "Korrigieren + vergleichen", text: "Zahlen mit der Stichprobengenauigkeit korrigieren; Kern des Camps, 200-m-Ring, Dorf Khursa und dessen Ring vergleichen." },
          ],
          notes: [
            "Ein Beispiel, warum Maskierung wichtig war: Für den Klassifikator sehen Straßen wie Flachdächer aus. Straßenstreifen machten **17–19 % der Pixel** aus, die zunächst als „bebaut“ markiert waren, daher habe ich sie mit OpenStreetMap-Straßen maskiert.",
          ],
          images: [{ caption: "Beispiel zu Schritt 3: bebaute Pixel vor und nach dem Entfernen der OSM-Straßenstreifen.", alt: "Fünfstufiger Workflow und ein Beispiel bebauter Pixel vor und nach dem Entfernen von Straßenstreifen" }],
        },
        {
          heading: "Die meiste „Veränderung“ war Rauschen",
          paragraphs: [
            "Ein direkter Vergleich der beiden Zeitpunkte markiert fast überall Veränderung — selbst in Blöcken, in denen nichts gebaut wurde. Die Szene von 2022 ist schärfer mit kurzen Schatten; die von 2026 ist unschärfer mit langen Schatten, und Blickwinkel und Ausrichtung weichen leicht ab.",
            "Nach Koregistrierung, Schattenmaske, 2 m Lagetoleranz und 30 m² Mindestfläche blieben nur **4 %** der markierten Pixel im Kern des Camps und **17 %** im umgebenden Ring als echte Veränderung übrig.",
          ],
          bars: {
            title: "Anteil der als „verändert“ markierten Pixel",
            valueLabel: "Als echte Veränderung behalten",
            restLabel: "Als Rauschen entfernt",
            rows: [{ label: "Kern des Camps" }, { label: "200-m-Ring" }],
          },
          images: [{ alt: "Dieselben Blöcke im Kern des Camps 2022 und 2026 mit unterschiedlicher Schärfe und Schatten, sowie der Anteil behaltener und entfernter markierter Pixel" }],
        },
        {
          heading: "Was sich verändert hat",
          paragraphs: [
            "Der Kern des Camps ist kaum gewachsen: Neue Gebäude entsprechen etwa **+1 %** der Gebäude von 2022. Der meiste Neubau liegt am südlichen und südöstlichen Rand, im 200-m-Ring um das Camp (**+11 %**), der unter den vier verglichenen Gebieten auch die höchste Dichte neuer Gebäudefläche pro km² hatte.",
          ],
          stats: [
            { label: "Kern des Camps, neue Gebäude in % der Gebäude von 2022" },
            { label: "200-m-Ring um das Camp" },
            { value: "Am höchsten", label: "Neue Gebäudefläche pro km² der vier Gebiete, im Ring um das Camp" },
          ],
          images: [{ caption: "Orange = neu bebaut, Blau = als verschwunden markiert (manuell geprüft). Rechts: neue bebaute Fläche pro 50-m-Zelle.", alt: "Karte der Bebauungsänderung im Al-Fawwar Camp 2022 bis 2026 und neue Gebäudefläche pro 50-m-Zelle" }],
        },
        {
          heading: "Im Vergleich mit einem gewöhnlichen Dorf",
          paragraphs: [
            "Das Dorf Khursa zeigt das umgekehrte Muster: Anfangs war wenig Fläche bebaut, und es ist deutlich stärker gewachsen.",
          ],
          table: {
            head: ["Gebiet", "Neue Gebäude 2022→2026 (% der Gebäude von 2022, korrigiert)", "Bebaute Fläche 2022"],
            rows: [
              ["Al-Fawwar, Kern des Camps", "+1 %", "48 %"],
              ["Al-Fawwar, 200-m-Ring", "+11 %", "24 %"],
              ["Dorf Khursa", "+17 %", "8 %"],
              ["Khursa, 200-m-Ring", "+19 %", "6 %"],
            ],
          },
          notes: [
            "Fast die Hälfte des Camp-Kerns war 2022 bereits bebaut, es bleibt also wenig freie Fläche zum Bauen.",
          ],
          images: [{ caption: "Gelb = Dorfgrenze laut PCBS. Helle, kahle Hänge im Norden wurden bei der Korrektur entfernt.", alt: "Neue Gebäude und bestehende Bebauung: Al-Fawwar Camp im Vergleich mit dem Dorf Khursa, mit der Veränderungskarte von Khursa" }],
        },
        {
          heading: "Mehr Menschen auf derselben Fläche",
          paragraphs: [
            "Bilder zeigen Grundflächen, keine Menschen, daher habe ich sie mit Bevölkerungszahlen kombiniert. Laut PCBS-Prognosen wuchs das Camp im selben Zeitraum von **8.618 auf 9.506** Menschen (**+10 %**), während die Gebäudegrundfläche nur um etwa 1 % zunahm. Die Grundfläche pro Person sank von etwa **16 auf 15 m²**. Für Khursa wurde die Bevölkerung aus dem Trend 2017–2021 geschätzt (+11 %), und das Gebäudewachstum (+17 %) lag darüber.",
            "Zusammen mit null erfassten Abrissen im Camp für 2022–2026 (Bilder und OCHA-Daten) deutet das darauf hin, dass das Camp **in die Höhe statt in die Breite wächst** — zusätzliche Stockwerke oder dichter belegte Wohnungen. Satelliten sehen keine Stockwerke, es ist also eine Schlussfolgerung, keine Messung. Zum Vergleich: UNRWA meldete 2023 etwa 47.000 Menschen pro km² im Camp.",
          ],
          images: [{ alt: "Bevölkerungswachstum und neue Gebäude im Al-Fawwar Camp und im Dorf Khursa, Grundfläche pro Person und eine Ansicht des Camp-Kerns 2026" }],
        },
        {
          heading: "Wie belastbar das ist",
          table: {
            head: ["Klasse (je 20 Zufallspunkte)", "Al-Fawwar", "Khursa"],
            rows: [
              ["Bebaut, unverändert", "95 %", "90 %"],
              ["Nicht bebaut", "95 %", "100 %"],
              ["Neu", "80 %", "75 %"],
              ["Verschwunden", "40 %", "40 %"],
              ["Gesamt", "77,5 %", "76,2 %"],
            ],
          },
          notes: [
            "Die Zahlen in diesem Projekt sind korrigiert: Manuell geprüfte Flächen zählen als geprüft, der Rest wird mit der Stichprobengenauigkeit abgezinst.",
            "**Grenzen.** Die Klasse „verschwunden“ ist unzuverlässig (40 %) — Parallaxe und verbleibende Schatten sehen oft wie verschwindende Gebäude aus —, daher weise ich Abrisse nicht allein aus Bildern aus. Unterschiedliche Aufnahmedaten, Schärfe und Blickwinkel begrenzen, was optische 1-m-Daten zeigen können. Bevölkerungszahlen sind Prognosen, keine Zählungen. Und aus Bildern lässt sich nicht erkennen, wer ein Gebäude gebaut hat oder warum.",
          ],
        },
        {
          heading: "Was die Detailansicht zeigt",
          paragraphs: [
            "Aus regionaler Sicht bedeutet Wachstum neue Gebäude, die sich über offenes Land ausbreiten. Im Detail erzählt Al-Fawwar eine andere Geschichte: Der Kern des Camps hat fast keinen Platz mehr und dehnt sich kaum aus, während die Bevölkerung weiter wächst — das Camp wächst also **nach oben und nach innen**, nicht nach außen. Neubau entsteht an seinen Rändern, im umgebenden Ring.",
            "Genau diesen Unterschied kann ein regionaler Blick bei 10 m nicht zeigen, und deshalb habe ich das Camp als eigenen Fall behandelt. Meine Analyse ist ein eigenes Kapitel der StoryMap der Gruppe.",
          ],
        },
        {
          heading: "Was ich gelernt habe",
          bullets: [
            "Bei 1 m liegt die Schwierigkeit der Change Detection nicht darin, Veränderung zu finden, sondern zu belegen, dass sie echt ist. Die meiste Zeit ging in das Entfernen falscher Veränderung.",
            "Ein schwaches Ergebnis (40 % für „verschwunden“) offen auszuweisen, ist Teil des Ergebnisses.",
            "Ein Vergleichsgebiet (Khursa) hat aus einer einzelnen Zahl einen Befund gemacht.",
            "In einem sensiblen Kontext zählt präzise und neutrale Sprache genauso viel wie die Analyse.",
            "In einem Gruppenprojekt hat mir die Suche nach dem Ort, an dem das Gesamtbild nicht stimmen könnte, eine klare, eigenständige Fragestellung gegeben.",
          ],
        },
        {
          heading: "Zusammenarbeit und Credits",
          paragraphs: [
            "Jede Person war für ein Thema zuständig und hat eigene Daten gesucht. Eine Person im Team hat einen GitHub-basierten StoryMap-Editor eingerichtet, in dem wir unsere Kapitel gemeinsam geschrieben haben. Die Al-Fawwar-Analyse auf dieser Seite — Daten, Methode und Ergebnisse — ist mein eigener Beitrag; die vollständigen Team-Credits stehen in der StoryMap.",
          ],
          link: { label: "StoryMap der Gruppe ansehen" },
        },
      ],
    },

    "seismic-test-site": {
      context: "Praktikum",
      role: "Frontend-Entwicklung",
      shortTitle: "Feldsystem für ein seismisches Testgebiet",
      oneLiner: "Rollenbasierter Zugriff für 3 Nutzerrollen und Aufgaben-Workflows auf Kartenebenen.",
      label: "Systemarchitektur",
      title: "Seismisches Testgebiet China — System zur Verwaltung der Arbeiten vor Ort",
      period: "Nov. 2023 – Mär. 2024",
      summary: "Ein Verwaltungssystem für Bohrprojekte in einem nationalen seismischen Testgebiet, das Kartenebenen mit Aufgabenstatistiken für Personal, Leitung und Baufirmen verbindet.",
      highlights: [
        "Rollenbasierte Zugriffskontrolle (RBAC) für 3 Nutzerrollen entworfen",
        "5 Kernseiten umgesetzt: Anmeldung, Baufirmen, Bohraufträge und mehr",
        "Benachrichtigungen und Freigabe-Workflows für Aufgaben umgesetzt",
      ],
      meta: [["Art", "Verwaltungssystem"], ["Schwerpunkt", "Zugriffskontrolle & Workflow"]],
    },

    "etas-aftershock": {
      context: "Bachelorarbeit",
      role: "Full-Stack-Entwicklung",
      shortTitle: "ETAS-Nachbebenprognose",
      oneLiner: "Nachbeben-Wahrscheinlichkeitskarten aus über 8.000 Datensätzen; Marker laden 64 % schneller.",
      label: "Bachelorarbeit · Full-Stack",
      title: "ETAS-basiertes System zur Nachbebenprognose",
      period: "Sep. 2023 – Mai 2024",
      summary: "Meine Bachelorarbeit: ein Full-Stack-System, das das ETAS-Modell auf historische Erdbebendaten anwendet und die räumliche Wahrscheinlichkeit von Nachbeben auf einer Karte darstellt.",
      highlights: [
        "REST-API in Spring Boot für über 8.000 seismische Datensätze",
        "Kartenmarker per Lazy Loading: 64 % schnellere Antwort",
        "Python-Crawler und pandas/NumPy-Pipeline für Erdbebendaten des CENC",
      ],
      meta: [["Art", "Bachelorarbeit · Full-Stack-System"], ["Rolle", "Full-Stack-Entwicklung"]],
    },
  },
};
