// Polskie treści: tylko tekst, w tej samej strukturze co content.ts.
// Projekty są dopasowane po slug, listy (punkty, akapity, wiersze tabel) po kolejności.
// Pola bez tłumaczenia pokazują się po angielsku.
// 注意：波兰语第一人称过去时会体现性别，这里统一用现在时、无人称形式或名词，避免性别化的词形。
import type { Translation } from './localize';

export const PL: Translation = {
  PROFILE: {
    location: "Mieszkam w Salzburgu (Austria)",
    workStatus: "Szukam stażu",
    languages: "angielski (C1), chiński (ojczysty)",
  },

  HERO: {
    tagline: "Tworzę interaktywne mapy internetowe i geoprzestrzenne dashboardy — ostatnio do monitoringu trzęsień ziemi i danych o zagrożeniu sejsmicznym.",
    sub: "Studia Copernicus Master in Digital Earth (ścieżka GeoVIS) i praktyczne doświadczenie we wdrażaniu platform WebGIS do monitoringu trzęsień ziemi.",
  },

  ABOUT: {
    paragraphs: [
      "Nazywam się Luyao, zajmuję się front-endem aplikacji WebGIS, a z natury lubię odkrywać. Mam tytuł inżyniera na kierunku Zarządzanie informacją i systemy informacyjne — programie o profilu informatycznym — w Institute of Disaster Prevention. To tam zajęcia z GIS i programowania webowego wciągnęły mnie w tworzenie oprogramowania opartego na mapach i danych przestrzennych.",
      "Na stażu w GeoQuater Digital Earth front-end czterech sejsmicznych projektów WebGIS (Vue.js, OpenLayers, GeoServer) był w moich rękach — dwa z nich weszły do użytku jeszcze w trakcie stażu. Obecnie studiuję na Copernicus Master in Digital Earth (Erasmus Mundus, ścieżka GeoVIS) w Salzburgu i Ołomuńcu.",
      "Szukam stażu z zakresu WebGIS: tworzenie map internetowych, geoprzestrzennych dashboardów lub narzędzi do wizualizacji danych, także w obserwacji Ziemi na potrzeby kwestii humanitarnych i środowiskowych.",
    ],
  },

  EXPERIENCE: [
    {
      period: "paź 2026 — wrz 2028",
      org: "Wspólne studia magisterskie Erasmus Mundus · ścieżka GeoVIS",
      place: "Salzburg (Austria) i Ołomuniec (Czechy)",
      desc: "Wspólne studia magisterskie z obserwacji Ziemi, geoinformatyki i geowizualizacji.",
    },
    {
      period: "paź 2023 — kwi 2024",
      place: "Hebei, Chiny",
      desc: "Kierowanie front-endem 4 sejsmicznych projektów WebGIS; 2 z nich wdrożono i używano jeszcze w trakcie stażu, z pozytywnymi opiniami klienta.",
    },
    {
      period: "paź 2020 — cze 2024",
      role: "Studia inżynierskie: Zarządzanie informacją i systemy informacyjne",
      place: "Hebei, Chiny",
      desc: "Główne przedmioty: podstawy i zastosowania GIS, struktury danych i algorytmy, programowanie webowe, uczenie maszynowe.",
      points: [
        "Średnia 90/100 · top 5% na kierunku",
        "Stypendium rektora (2021) · stypendium I stopnia (2022, 2023)",
        "Praca dyplomowa: system prognozowania wstrząsów wtórnych oparty na ETAS (full-stack, Vue.js + Spring Boot)",
      ],
    },
  ],

  SKILLS: [
    { title: "WebGIS i kartografia" },
    { title: "Front-end" },
    { title: "Back-end i dane" },
    { title: "Obserwacja Ziemi i teledetekcja", items: ["Google Earth Engine", "QGIS", "ArcGIS Pro", "Python (Colab)", "Detekcja zmian", "Klasyfikacja nienadzorowana (K-means)", "Ocena dokładności"] },
    { title: "Narzędzia" },
  ],

  PROJECTS: {
    "xinjiang-fault-db": {
      year: "2023–24 · demo 2026",
      context: "Staż",
      role: "Front-end developer",
      shortTitle: "Baza aktywnych uskoków miejskich",
      oneLiner: "Powstała na stażu (7 modułów, mapa ładuje się o 32% szybciej); potem przeniesiona na otwarte dane jako demo na żywo.",
      liveBadge: "Demo na żywo",
      label: "Inżynieria WebGIS · Staż",
      title: "Baza danych do wykrywania aktywnych uskoków miejskich i oceny zagrożenia sejsmicznego w Sinciangu",
      period: "gru 2023 – kwi 2024 · demo na otwartych danych 2026",
      summary: "Platforma WebGIS do zarządzania wykrywaniem aktywnych uskoków, spisem ryzyka, odwiertami, mapami tematycznymi i parametrami ruchu gruntu w miastach Sinciangu, rozwijana podczas mojego stażu (wideo). Ponieważ działa na danych klienta, później powstała jej wersja na otwartych danych europejskich, którą można pokazać publicznie — zoptymalizowana i rozbudowana (demo na żywo).",
      highlights: [
        "Ponad 20 stron w widoku mapy i 7 modułach biznesowych",
        "Ładowanie mapy OpenLayers szybsze o 32%",
        "Wspólne komponenty i narzędzia ograniczające powielanie kodu",
        "Testy w różnych przeglądarkach: Chrome, Firefox i Edge",
        "Demo na otwartych danych: dane klienta zastąpione otwartymi danymi europejskimi; nowe funkcje — sprawdzanie lokalizacji, ranking aktywności uskoków, scenariusze trzęsień ziemi i mapy do druku, po angielsku, niemiecku i chińsku",
      ],
      meta: [["Typ", "Korporacyjny WebGIS · Staż"], ["Rola", "Front-end developer"]],
      links: { liveLabel: "Demo na żywo" },
      caseStudy: [
        {
          heading: "Projekt ze stażu",
          paragraphs: [
            "W GeoQuater Digital Earth front-end tej platformy do wykrywania aktywnych uskoków miejskich i oceny zagrożenia sejsmicznego w Sinciangu był moim zadaniem; stos technologiczny: Vue.js, OpenLayers i GeoServer. Wideo powyżej pokazuje oryginalny system.",
          ],
          bullets: [
            "Ponad 20 stron w widoku mapy i 7 modułach biznesowych",
            "Ładowanie mapy OpenLayers szybsze o 32%",
            "Wspólne komponenty i narzędzia ograniczające powielanie kodu",
            "Testy w różnych przeglądarkach: Chrome, Firefox i Edge",
          ],
        },
        {
          heading: "Demo na otwartych danych",
          paragraphs: [
            "Oryginalny system działa na danych klienta i nie może być upubliczniony. Dlatego powstała jego wersja na otwartych danych europejskich — uskoki z EFSM20, NOAFaults i QAFI oraz katalog trzęsień ziemi EMSC — którą każdy może obejrzeć i wypróbować; następnie została zoptymalizowana i rozbudowana.",
          ],
          bullets: [
            "**Sprawdzanie lokalizacji**: odległość do najbliższego aktywnego uskoku i pobliskie trzęsienia ziemi dla dowolnego adresu lub kliknięcia na mapie",
            "**Aktywność uskoków**: ranking uskoków według pobliskich trzęsień ziemi od 1998 r., z rocznym szeregiem czasowym",
            "**Scenariusze trzęsień ziemi**: szacunki intensywności z równania Allen i in. (2012), 12-godzinna lista działań i mapy do druku",
            "**Czas rzeczywisty i wielojęzyczność**: najnowsze trzęsienia ziemi z EMSC i interfejs po angielsku, niemiecku i chińsku",
          ],
          link: { label: "Otwórz demo na żywo" },
        },
        {
          heading: "Ograniczenia",
          paragraphs: [
            "Demo opiera się na danych publicznych i nie zastępuje profesjonalnej oceny zagrożenia sejsmicznego dla konkretnej lokalizacji ani oficjalnych komunikatów kryzysowych.",
          ],
        },
      ],
    },

    "al-fawwar-built-up-change": {
      context: "Hackathon · zespół",
      role: "Moja część pracy zespołu",
      shortTitle: "Obóz Al-Fawwar z bliska",
      oneLiner: "Detekcja zmian w 1 m: zabudowa rdzenia obozu +1%, ludność +10% — obóz się zagęszcza.",
      label: "Obserwacja Ziemi · Pomoc humanitarna",
      title: "Zmieniający się krajobraz Hebronu — zbliżenie na obóz Al-Fawwar",
      period: "lis 2026",
      summary: "Hackathon GeoHumanitarian z udziałem 15 studentów, z pytaniem od Lekarzy bez Granic (MSF): jak zmienił się krajobraz wokół Hebronu od 2020 roku? Grupa mapowała zmiany roślinności, pokrycia terenu, zabudowy i ludności w całym regionie, a moja część to zbliżenie na jedno szczególne miejsce — obóz dla uchodźców Al-Fawwar — aby sprawdzić, czy podąża za trendem regionalnym. Czy obóz rośnie wszerz, czy w górę?",
      highlights: [
        "Pięcioetapowy proces wykrywania zmian na zdjęciach 1 m: koregistracja, klasyfikacja K-means, maskowanie, ręczna kontrola i korekta na podstawie dokładności",
        "Wykazanie, że naiwne porównanie zdjęć to głównie szum: 96% oznaczonych pikseli w rdzeniu obozu usunięto jako przesunięcie, cień lub różnice ostrości",
        "Wynik: rdzeń obozu prawie nie urósł (+1% nowych budynków), pierścień 200 m wokół niego +11%, a wieś Khursa +17%",
        "Połączenie zdjęć z prognozami ludności PCBS: +10% mieszkańców na niemal tej samej powierzchni zabudowy — obóz się zagęszcza",
        "Walidacja na 20 losowych punktach na klasę: ogólna zgodność 77,5% w Al-Fawwar i 76,2% w Khursie; słaba klasa „zniknięte” (40%) podana otwarcie",
      ],
      tags: ["Google Earth Engine", "Python (Colab)", "QGIS", "ArcGIS Pro", "K-means", "Detekcja zmian", "Ocena dokładności"],
      meta: [
        ["Typ", "Hackathon grupowy · własne studium w zbliżeniu"],
        ["Moja rola", "Analiza obozu Al-Fawwar (samodzielnie, własne dane)"],
        ["Kurs", "GeoHumanitarian Action · Copernicus Master in Digital Earth"],
      ],
      links: { liveLabel: "StoryMap grupy", codeLabel: "Repozytorium StoryMap" },
      caseStudy: [
        {
          heading: "Projekt grupowy",
          paragraphs: [
            "Lekarze bez Granic zapytali naszą grupę, jak obserwacja Ziemi może pokazać zmiany krajobrazu wokół Hebronu w latach 2020–2026. Przez dwa–trzy tygodnie około piętnastu osób podzieliło pracę tematycznie — roślinność, pokrycie terenu, zabudowa i ludność — każdy z własnymi danymi, a wyniki wspólnie opisaliśmy w jednej StoryMap.",
          ],
          team: {
            themes: ["Zmiany roślinności", "Zmiany pokrycia terenu", "Zmiany zabudowy", "Zmiany ludności"],
            focus: "Zbliżenie: obóz dla uchodźców Al-Fawwar (moja część)",
            linked: ["Zmiany zabudowy", "Zmiany ludności"],
          },
          link: { label: "Zobacz StoryMap grupy" },
        },
        {
          heading: "Dlaczego zbliżenie na obóz",
          paragraphs: [
            "Analizy regionalne opisują przeciętny obraz. Obóz dla uchodźców nie jest przeciętnym miejscem: jest mały, bardzo gęsty i ograniczony, więc może zmieniać się zupełnie inaczej niż okoliczne miasta i wsie. Celem było zobaczyć właśnie tę różnicę — czy obóz podąża za regionalnym wzrostem zabudowy i ludności, czy nie?",
            "Moje pytanie było proste: *czy obóz rośnie wszerz, czy w górę?* Aby mieć uczciwy punkt odniesienia, tę samą analizę wykonano dla **Khursy**, zwykłej pobliskiej wsi.",
          ],
          images: [{ caption: "Obszary badań: obóz Al-Fawwar (magenta) i wieś Khursa (żółty).", alt: "Przegląd satelitarny obszaru projektu z obozem Al-Fawwar zaznaczonym na magentowo i wsią Khursa na żółto" }],
        },
        {
          heading: "Dlaczego zdjęcia 1 m",
          paragraphs: [
            "Regionalne mapowanie zmian zwykle korzysta z Sentinel-2 w rozdzielczości 10 m. W tej skali obóz to jedna szara plama; pojedyncze budynki stają się widoczne dopiero przy ok. 1 m. Dlatego użyte zostały dwie sceny Esri World Imagery Wayback: z **2 lutego 2022** i **29 stycznia 2026**.",
          ],
          images: [{ caption: "Ten sam obóz w rozdzielczości 10 m (skala Sentinel-2) i 1 m (Esri Wayback).", alt: "Obóz Al-Fawwar przy pikselu 10 m i 1 m obok siebie" }],
        },
        {
          heading: "Pięć kroków od dwóch zdjęć do zweryfikowanej zmiany",
          steps: [
            { title: "Zdjęcia", text: "2022-02-02 i 2026-01-29, Esri Wayback, ~1 m." },
            { title: "Koregistracja + klasyfikacja", text: "Wyrównanie obu scen; K-means na kolorze i teksturze; wybór klas dachów." },
            { title: "Maskowanie + odszumianie", text: "Usunięcie dróg z OSM, cieni i roślinności; tolerancja położenia 2 m; minimalny płat 30 m²." },
            { title: "Ręczna kontrola", text: "Przegląd największych płatów w QGIS; 20 losowych punktów na klasę." },
            { title: "Korekta + porównanie", text: "Korekta wyników według dokładności z próby; porównanie rdzenia obozu, pierścienia 200 m, wsi Khursa i jej pierścienia." },
          ],
          notes: [
            "Przykład, dlaczego maskowanie było ważne: dla klasyfikatora drogi wyglądają jak płaskie dachy. Pasy dróg stanowiły **17–19% pikseli** początkowo oznaczonych jako „zabudowa”, dlatego zostały zamaskowane drogami z OpenStreetMap.",
          ],
          images: [{ caption: "Przykład kroku 3: piksele zabudowy przed i po usunięciu pasów dróg z OSM.", alt: "Pięcioetapowy proces i przykład pikseli zabudowy przed i po usunięciu pasów dróg" }],
        },
        {
          heading: "Większość „zmian” to szum",
          paragraphs: [
            "Bezpośrednie porównanie dwóch dat oznacza zmianę niemal wszędzie — nawet w kwartałach, w których nic nie zbudowano. Scena z 2022 r. jest ostrzejsza, z krótkimi cieniami; scena z 2026 r. jest bardziej rozmyta, z długimi cieniami, a kąt widzenia i wyrównanie nieco się różnią.",
            "Po koregistracji, masce cieni, tolerancji położenia 2 m i minimalnym płacie 30 m² jako rzeczywistą zmianę zachowano tylko **4%** oznaczonych pikseli w rdzeniu obozu i **17%** w otaczającym pierścieniu.",
          ],
          bars: {
            title: "Udział pikseli oznaczonych jako „zmienione”",
            valueLabel: "Zachowane jako rzeczywista zmiana",
            restLabel: "Usunięte jako szum",
            rows: [{ label: "Rdzeń obozu" }, { label: "Pierścień 200 m" }],
          },
          images: [{ alt: "Te same kwartały w rdzeniu obozu w 2022 i 2026 r., z różną ostrością i cieniami, oraz udział oznaczonych pikseli zachowanych lub usuniętych" }],
        },
        {
          heading: "Co się zmieniło",
          paragraphs: [
            "Rdzeń obozu prawie nie urósł: nowe budynki to około **+1%** zabudowy z 2022 r. Większość nowej zabudowy leży wzdłuż południowej i południowo-wschodniej krawędzi, w pierścieniu 200 m wokół obozu (**+11%**), który miał też największą gęstość nowej powierzchni zabudowy na km² spośród czterech porównywanych obszarów.",
          ],
          stats: [
            { label: "Rdzeń obozu: nowe budynki jako % budynków z 2022 r." },
            { label: "Pierścień 200 m wokół obozu" },
            { value: "Najwięcej", label: "nowej zabudowy na km² spośród czterech obszarów — w pierścieniu obozu" },
          ],
          images: [{ caption: "Pomarańczowy = nowa zabudowa, niebieski = oznaczone jako zniknięte (sprawdzone ręcznie). Po prawej: nowa powierzchnia zabudowy na komórkę 50 m.", alt: "Mapa zmian zabudowy obozu Al-Fawwar 2022–2026 i nowa powierzchnia budynków na komórkę 50 m" }],
        },
        {
          heading: "W porównaniu ze zwykłą wsią",
          paragraphs: [
            "Wieś Khursa pokazuje odwrotny wzorzec: na początku budynki zajmowały niewiele terenu, a przyrost był znacznie większy.",
          ],
          table: {
            head: ["Obszar", "Nowe budynki 2022→2026 (% budynków z 2022 r., po korekcie)", "Teren zajęty przez budynki w 2022 r."],
            rows: [
              ["Rdzeń obozu Al-Fawwar"],
              ["Pierścień 200 m Al-Fawwar"],
              ["Wieś Khursa"],
              ["Pierścień 200 m Khursy"],
            ],
          },
          notes: [
            "W 2022 r. prawie połowa rdzenia obozu była już zabudowana, więc zostało niewiele wolnego terenu pod budowę.",
          ],
          images: [{ caption: "Żółty = granica wsi wg PCBS. Jasne, odsłonięte zbocza na północy usunięto w ramach korekty.", alt: "Nowe budynki i istniejąca zabudowa: obóz Al-Fawwar a wieś Khursa, z mapą zmian Khursy" }],
        },
        {
          heading: "Więcej ludzi na tym samym terenie",
          paragraphs: [
            "Zdjęcia pokazują obrysy budynków, a nie ludzi, dlatego zostały połączone z danymi o ludności. Według prognoz PCBS liczba mieszkańców obozu w tym samym okresie wzrosła z **8618 do 9506** (**+10%**), podczas gdy powierzchnia zabudowy wzrosła tylko o ok. 1%. Powierzchnia zabudowy na osobę spadła z ok. **16 do 15 m²**. Dla Khursy liczbę ludności oszacowano na podstawie trendu z lat 2017–2021 (+11%), a przyrost zabudowy (+17%) był od niego większy.",
            "Wraz z brakiem wyburzeń w obozie w latach 2022–2026 (według zdjęć i danych OCHA) wskazuje to, że obóz **rośnie w górę, a nie wszerz** — dodatkowe piętra lub większe zagęszczenie mieszkań. Satelity nie widzą pięter, więc to wniosek, a nie pomiar. Dla kontekstu: UNRWA podała w 2023 r. około 47 000 osób na km² w obozie.",
          ],
          images: [{ alt: "Wzrost ludności a nowe budynki w obozie Al-Fawwar i wsi Khursa, zabudowa na osobę oraz widok rdzenia obozu w 2026 r." }],
        },
        {
          heading: "Na ile można temu ufać",
          table: {
            head: ["Klasa (po 20 losowych punktów)", "Al-Fawwar", "Khursa"],
            rows: [
              ["Zabudowa bez zmian"],
              ["Brak zabudowy"],
              ["Nowe"],
              ["Zniknięte"],
              ["Ogółem", "77,5%", "76,2%"],
            ],
          },
          notes: [
            "Liczby w tym projekcie są skorygowane: płaty sprawdzone ręcznie liczą się jako sprawdzone, pozostałe są pomniejszone według dokładności z próby.",
            "**Ograniczenia.** Klasa „zniknięte” jest niewiarygodna (40%) — paralaksa i resztki cieni często wyglądają jak znikające budynki — dlatego wyburzenia nie są tu podawane na podstawie samych zdjęć. Różne daty zdjęć, ostrość i kąty widzenia ograniczają to, co mogą pokazać dane optyczne 1 m. Dane o ludności to prognozy, a nie spisy. Ze zdjęć nie da się też ustalić, kto i dlaczego postawił dany budynek.",
          ],
        },
        {
          heading: "Co pokazuje zbliżenie",
          paragraphs: [
            "Z perspektywy regionu wzrost oznacza nowe budynki rozlewające się na otwarty teren. Z bliska Al-Fawwar opowiada inną historię: rdzeń obozu nie ma już prawie miejsca i prawie się nie rozszerza, a liczba mieszkańców wciąż rośnie — obóz rośnie więc **w górę i do środka**, nie wszerz. Nowa zabudowa powstaje na jego obrzeżach, w otaczającym pierścieniu.",
            "Tej różnicy nie pokaże regionalny obraz w rozdzielczości 10 m — i dlatego obóz potraktowano jako osobny przypadek. Moja analiza to osobny rozdział StoryMap grupy.",
          ],
        },
        {
          heading: "Wnioski na przyszłość",
          bullets: [
            "W rozdzielczości 1 m trudność w wykrywaniu zmian nie polega na ich znalezieniu, lecz na udowodnieniu, że są prawdziwe. Najwięcej czasu pochłonęło usuwanie fałszywych zmian.",
            "Podanie słabego wyniku (40% dla „zniknięte”) jest częścią wyniku.",
            "Obszar porównawczy (Khursa) zamienił pojedynczą liczbę we wniosek.",
            "W drażliwym kontekście precyzyjne i neutralne sformułowania są równie ważne jak sama analiza.",
            "W projekcie grupowym szukanie miejsca, w którym ogólny obraz może się nie sprawdzać, dało mi jasne, samodzielne pytanie badawcze.",
          ],
        },
        {
          heading: "Jak pracowaliśmy i podziękowania",
          paragraphs: [
            "Każda osoba odpowiadała za jeden temat i sama szukała danych. Jedna osoba z zespołu przygotowała edytor StoryMap oparty na GitHubie, w którym razem pisaliśmy nasze rozdziały. Analiza Al-Fawwar na tej stronie — dane, metoda i wyniki — to mój indywidualny wkład; pełna lista autorów znajduje się w StoryMap.",
          ],
          link: { label: "Zobacz StoryMap grupy" },
        },
      ],
    },

    "seismic-test-site": {
      context: "Staż",
      role: "Front-end developer",
      shortTitle: "System terenowy poligonu sejsmicznego",
      oneLiner: "Kontrola dostępu dla 3 ról użytkowników i przepływy zadań na warstwach mapy.",
      label: "Architektura systemu",
      title: "Chiński Sejsmiczny Poligon Badawczy — system zarządzania pracami terenowymi",
      period: "lis 2023 – mar 2024",
      summary: "System zarządzania projektami wierceń na krajowym sejsmicznym poligonie badawczym, łączący warstwy mapy ze statystykami zadań dla pracowników, kierownictwa i ekip wykonawczych.",
      highlights: [
        "Kontrola dostępu oparta na rolach (RBAC) dla 3 ról użytkowników",
        "5 kluczowych stron: logowanie, wykonawcy, zadania wiertnicze i inne",
        "Powiadomienia i przepływ zatwierdzania zadań",
      ],
      meta: [["Typ", "System zarządzania"], ["Nacisk", "Kontrola dostępu i przepływ pracy"]],
    },

    "etas-aftershock": {
      context: "Praca inżynierska",
      role: "Full-stack developer",
      shortTitle: "Prognoza wstrząsów wtórnych ETAS",
      oneLiner: "Mapy prawdopodobieństwa wstrząsów wtórnych z ponad 8000 rekordów; znaczniki ładują się o 64% szybciej.",
      label: "Praca inżynierska · Full-stack",
      title: "System prognozowania wstrząsów wtórnych oparty na modelu ETAS",
      period: "wrz 2023 – maj 2024",
      summary: "Moja praca inżynierska: system full-stack, który stosuje model ETAS do historycznych danych sejsmicznych i mapuje przestrzenne prawdopodobieństwo wstrząsów wtórnych.",
      highlights: [
        "REST API w Spring Boot obsługujące ponad 8000 rekordów sejsmicznych",
        "Leniwe ładowanie znaczników mapy: odpowiedź szybsza o 64%",
        "Crawler w Pythonie i potok pandas/NumPy dla danych o trzęsieniach ziemi z CENC",
      ],
      meta: [["Typ", "Praca inżynierska · system full-stack"], ["Rola", "Full-stack developer"]],
    },
  },
};
