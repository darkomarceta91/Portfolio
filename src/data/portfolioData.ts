import dhairStudioPreview from '../assets/images/dhair_studio_preview_1796996762770.jpg';
import dhairWebsitePreview from '../assets/images/dhair_website_preview_1797006201358.jpg';
import geoexplorerPreview from '../assets/images/geoexplorer_gis_preview_1796996762996.jpg';
import grijanjePreview from '../assets/images/grijanje_app_preview_1796996764512.jpg';
import makibabyPreview from '../assets/images/makibaby_cam_preview_1796996764753.jpg';
import weatherPreview from '../assets/images/weather_app_preview_1796996764523.jpg';

export type Language = 'sr' | 'en';
export type ProjectCategory = 'all' | 'gis' | 'web-mobile' | 'utilities';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  featured?: boolean;
  status: string;
  description: string;
  problemSolved: string;
  technologies: string[];
  architectureHighlights: string[];
  implementedFeatures: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  previewImage: string;
  previewAlt: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  type: 'experience' | 'education';
  details: string;
}

export interface PortfolioContent {
  nav: {
    about: string;
    projects: string;
    skills: string;
    experience: string;
    contact: string;
    contactCta: string;
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  personal: {
    name: string;
    location: string;
    profession: string;
    email: string;
    githubUrl: string;
    linkedinUrl: string;
    heroHeading: string;
    heroSubheading: string;
    viewProjects: string;
    contactMe: string;
    emailCopied: string;
    openInteractive: string;
  };
  about: {
    kicker: string;
    heading: string;
    lead: string;
    paragraphs: string[];
    locationLabel: string;
    educationLabel: string;
    educationValue: string;
    focusLabel: string;
    focusValue: string;
  };
  projectsSection: {
    kicker: string;
    heading: string;
    subtitle: string;
    filters: { id: ProjectCategory; label: string }[];
    showcaseTab: string;
    showcaseShort: string;
    interactiveTab: string;
    verifiedStack: string;
    projectDetails: string;
    githubLabel: string;
    liveDemo: string;
    overviewHeading: string;
    architectureHeading: string;
    featuresHeading: string;
    technologiesHeading: string;
    close: string;
    viewOnGithub: string;
  };
  skillsSection: {
    kicker: string;
    heading: string;
    subtitle: string;
    allTab: string;
  };
  experienceSection: {
    kicker: string;
    heading: string;
    subtitle: string;
    filters: { id: 'all' | 'experience' | 'education'; label: string }[];
    experienceLabel: string;
    educationLabel: string;
  };
  contactSection: {
    kicker: string;
    heading: string;
    subtitle: string;
    emailLabel: string;
    sendEmail: string;
    copy: string;
    copied: string;
    backToTop: string;
  };
  projects: ProjectItem[];
  skillGroups: SkillGroup[];
  timeline: TimelineEntry[];
}

export const PORTFOLIO_CONTENT: Record<Language, PortfolioContent> = {
  sr: {
    nav: {
      about: 'O meni',
      projects: 'Projekti',
      skills: 'Vještine',
      experience: 'Iskustvo',
      contact: 'Kontakt',
      contactCta: 'Kontaktiraj me',
      skipToContent: 'Preskoči na glavni sadržaj',
      openMenu: 'Otvori navigaciju',
      closeMenu: 'Zatvori navigaciju',
      languageLabel: 'Izbor jezika',
    },
    personal: {
      name: 'Darko Marčeta',
      location: 'Banja Luka, Bosna i Hercegovina',
      profession: 'Frontend Developer | GIS i softverska rješenja',
      email: 'darkomarceta91@gmail.com',
      githubUrl: 'https://github.com/darkomarceta91',
      linkedinUrl: 'https://www.linkedin.com/in/darko-marceta-9342b89b',
      heroHeading: 'Izrada praktičnih digitalnih rješenja.',
      heroSubheading:
        'Ja sam developer sa obrazovanjem iz geodezije i strašću za razvoj web aplikacija, interaktivnih kartografskih rješenja i praktičnih softverskih proizvoda.',
      viewProjects: 'Pogledaj projekte',
      contactMe: 'Kontaktiraj me',
      emailCopied: 'Email kopiran',
      openInteractive: 'Otvori interaktivni prikaz',
    },
    about: {
      kicker: 'O meni',
      heading: 'Od geodezije do modernog web razvoja',
      lead: 'Spajam prostorno razmišljanje iz geodezije i kreativnu izradu korisničkih interfejsa kako bih pravio softver koji je jasan i koristan u praksi.',
      paragraphs: [
        'Sa završenim osnovnim studijama geodezije (240 ECTS) na Evropskom univerzitetu Brčko, stekao sam čvrstu osnovu u koordinatnim sistemima, prostornim mjerenjima i radu sa geografskim podacima — znanja koja direktno primjenjujem u web GIS aplikacijama i strukturi koda.',
        'Od 2016. godine radim na freelance web i digitalnim projektima, a praktično iskustvo u industriji dodatno sam razvijao kroz prakse u firmama Planet Soft (frontend razvoj) i Mania (frontend, WordPress i PHP), kao i kroz frontend razvoj u Q-Designu 2025. godine.',
        'Bilo da razvijam modularni React GIS prostor sa MapLibre i Turf.js bibliotekama ili poslovnu aplikaciju u Reactu, TypeScriptu i Kotlinu, fokusiram se na preglednu arhitekturu i funkcionalna rješenja.',
      ],
      locationLabel: 'Lokacija',
      educationLabel: 'Obrazovanje',
      educationValue: 'Osnovne studije geodezije · 240 ECTS',
      focusLabel: 'Fokus',
      focusValue: 'Frontend · Web GIS · Praktične aplikacije',
    },
    projectsSection: {
      kicker: 'Odabrani radovi',
      heading: 'Istaknuti projekti',
      subtitle:
        'Pregled početnih ekrana mojih web aplikacija, web sajtova i mobilnih servisa sa direktnim uvidom u funkcionalnosti i kod.',
      filters: [
        { id: 'all', label: 'Svi projekti' },
        { id: 'gis', label: 'GIS i mape' },
        { id: 'web-mobile', label: 'Web i mobilne aplikacije' },
        { id: 'utilities', label: 'Alati' },
      ],
      showcaseTab: 'Prikaz aplikacije',
      showcaseShort: 'Prikaz',
      interactiveTab: 'Interaktivni demo',
      verifiedStack: 'Verifikovane tehnologije',
      projectDetails: 'Detalji projekta',
      githubLabel: 'GitHub',
      liveDemo: 'Live Demo',
      overviewHeading: 'Pregled i namjena',
      architectureHeading: 'Arhitektura i struktura',
      featuresHeading: 'Implementirane funkcionalnosti',
      technologiesHeading: 'Korišćene tehnologije',
      close: 'Zatvori',
      viewOnGithub: 'Pogledaj na GitHubu',
    },
    skillsSection: {
      kicker: 'Vještine i alati',
      heading: 'Tehničke vještine',
      subtitle:
        'Tehnologije i alati koje koristim u svojim web aplikacijama, GIS projektima i višeplatformskim rješenjima.',
      allTab: 'Sve',
    },
    experienceSection: {
      kicker: 'Biografija',
      heading: 'Iskustvo i obrazovanje',
      subtitle:
        'Hronološki pregled angažmana u frontend razvoju, stručnih praksi, freelance projekata i obrazovanja iz geodezije.',
      filters: [
        { id: 'all', label: 'Sve' },
        { id: 'experience', label: 'Iskustvo' },
        { id: 'education', label: 'Obrazovanje' },
      ],
      experienceLabel: 'Iskustvo',
      educationLabel: 'Obrazovanje',
    },
    contactSection: {
      kicker: 'Kontakt',
      heading: 'Hajde da sarađujemo',
      subtitle:
        'Otvoren sam za prilike u oblasti frontend razvoja, GIS i web mapiranja, IT podrške, tehničkog konsaltinga i praktičnih softverskih projekata.',
      emailLabel: 'Email',
      sendEmail: 'Pošalji email',
      copy: 'Kopiraj',
      copied: 'Kopirano',
      backToTop: 'Na vrh',
    },
    projects: [
      {
        id: 'geoexplorer',
        title: 'GeoExplorer',
        subtitle: 'Interaktivni Web GIS radni prostor i prostorna analiza',
        category: 'gis',
        featured: true,
        status: 'Izdvojeni projekat · Web GIS',
        description:
          'Interaktivna web GIS aplikacija izrađena pomoću tehnologija React, Redux Toolkit, MapLibre GL JS, Turf.js i Axios. Omogućava prikaz, digitalizaciju, mjerenje i izvoz GeoJSON prostornih skupova podataka uz više podloga mapa i bez zavisnosti od plaćenih API ključeva.',
        problemSolved:
          'Čini prostornu analizu, geodezijsko mjerenje udaljenosti i površina te rad sa GeoJSON slojevima dostupnim direktno u pretraživaču.',
        technologies: [
          'React',
          'Vite',
          'Redux Toolkit',
          'MapLibre GL JS',
          'Turf.js',
          'Axios',
          'React Router',
          'CSS Modules',
        ],
        architectureHighlights: [
          'Modularna struktura po funkcionalnim cjelinama (map, layers, tools, inspector, attributeTable, search).',
          'Redux Toolkit slice-ovi (mapSlice, layersSlice, toolsSlice) za upravljanje mapom, slojevima i alatima za crtanje.',
          'Debounced pretraga lokacija putem OpenStreetMap Nominatim servisa uz Axios i AbortSignal otkazivanje zahtjeva.',
          'RFC 7946 GeoJSON validacija, normalizacija, izračunavanje bounding-box okvira i eksport fajlova.',
        ],
        implementedFeatures: [
          'MapLibre GL JS mapa sa prikazom WGS84 koordinata kursora u realnom vremenu, zum nivoom i 4 podloge (Dark, Light, Streets, Satellite).',
          'Upravljanje slojevima uz drag-and-drop uvoz GeoJSON fajlova, kreiranje novih slojeva, kontrolu vidljivosti i izvoz.',
          'Direktno unošenje Point, LineString i Polygon geometrija na mapu uz Feature Inspector panel.',
          'Turf.js mjerenje udaljenosti i površina poligona u realnom vremenu uz tabelu atributa sa sortiranjem i filtriranjem.',
        ],
        githubUrl: 'https://github.com/darkomarceta91/GIS-Aplikacija',
        previewImage: geoexplorerPreview,
        previewAlt:
          'Prikaz GeoExplorer web GIS aplikacije na laptopu sa interaktivnim slojevima mape, poligonima i panelom inspektora',
      },
      {
        id: 'dhair-studio',
        title: "D'Hair Studio",
        subtitle: 'Web PWA i nativna Android aplikacija za frizerski salon',
        category: 'web-mobile',
        status: 'Poslovna aplikacija',
        description:
          "Praktična poslovna aplikacija razvijena za frizerski salon D'Hair Studio iz Banje Luke. Povezuje React + TypeScript Progressive Web App i nativnu Android Kotlin (Jetpack Compose) aplikaciju preko zajedničkog Firebase Authentication i Firestore sistema.",
        problemSolved:
          'Zamjenjuje papirne sveske za termine jedinstvenim rasporedom, evidencijom formula za farbanje, zalihama materijala i podsjetnicima sinhronizovanim između weba i Android uređaja.',
        technologies: [
          'React',
          'TypeScript',
          'Vite',
          'Tailwind CSS',
          'Firebase Auth & Firestore',
          'Kotlin',
          'Jetpack Compose',
          'WorkManager',
        ],
        architectureHighlights: [
          'Dva povezana klijenta: Vite PWA web aplikacija i nativna Kotlin Android aplikacija (ba.dhairstudio.salonmanager).',
          'Zajednički Firestore modeli podataka i maperi koji sinhronizuju termine, klijente, usluge, zaposlene i potrošnju materijala.',
          'Kontrola pristupa po ulogama i verifikacija email adrese prije pristupa podacima salona.',
          'Pozadinska sinhronizacija putem Android WorkManagera, lokalno čuvanje podsjetnika i automatski GitHub Actions APK build.',
        ],
        implementedFeatures: [
          'Dnevni pregled i kalendar termina sa praćenjem statusa i trajanja usluga.',
          'Evidencija tretmana klijenata sa markama farbi, šiframa boja, omjerom miješanja i jačinom hidrogena.',
          'Naplata sa podrškom za djelimična ili potpuna plaćanja i automatskim umanjenjem utrošenog materijala.',
          'Slanje podsjetnika za termine putem Viber, WhatsApp i SMS kanala.',
        ],
        githubUrl: 'https://github.com/darkomarceta91/DhairStudioAplikacija',
        previewImage: dhairStudioPreview,
        previewAlt:
          "Prikaz D'Hair Studio web i Android aplikacije za zakazivanje termina na tabletu i telefonu u toplim krem i zlatnim tonovima",
      },
      {
        id: 'dhair-website',
        title: 'D’Hair Studio BL — Web sajt',
        subtitle: 'Prezentacioni i booking web sajt za frizerski salon',
        category: 'web-mobile',
        status: 'Web sajt za klijenta',
        description:
          'Moderan, responzivan web sajt izrađen za frizerski salon D’Hair Studio BL u Banjoj Luci. Sadrži editorijalni prikaz usluga i galerije, interaktivni odabir tretmana sa direktnim prelaskom na zakazivanje termina putem WhatsApp-a i SEO strukturisane podatke.',
        problemSolved:
          'Pruža salonu prepoznatljivo online prisustvo i jednostavan put od pregleda usluga do slanja pripremljenog upita za termin direktno sa mobilnog telefona ili računara.',
        technologies: [
          'React',
          'Vite',
          'Tailwind CSS',
          'JavaScript (ES6+)',
          'Lucide React',
          'Schema.org JSON-LD',
        ],
        architectureHighlights: [
          'Modularna React arhitektura podijeljena na jasne sekcije (Hero, About, Services, Gallery, Appointment, Contact).',
          'Povezan tok između kataloga usluga i forme za zakazivanje koji automatski popunjava izabrani tretman i glatko skroluje do rezervacije.',
          'Prilagođeni useReveal hook zasnovan na IntersectionObserver API-ju za suptilne animacije pojavljivanja.',
          'Kompletna SEO optimizacija sa OpenGraph meta podacima i Schema.org HairSalon JSON-LD šemom.',
        ],
        implementedFeatures: [
          'Katalog frizerskih usluga (Balayage i babylights, šišanje i feniranje, njega kose, svečane frizure) sa direktnim izborom za zakazivanje.',
          'Interaktivna forma za zakazivanje termina sa formatiranjem datuma, generisanjem WhatsApp poruke i opcijom kopiranja u međuspremnik.',
          'Galerija radova i sekcija kontakta sa integrisanim linkovima za lokaciju salona i društvene mreže.',
        ],
        githubUrl: 'https://github.com/darkomarceta91/DhairStudio-Website',
        previewImage: dhairWebsitePreview,
        previewAlt:
          'Prikaz D’Hair Studio BL web sajta na desktop ekranu u bijelim, krem i zlatnim tonovima sa naslovnom sekcijom i karticama usluga',
      },
      {
        id: 'makibaby-cam',
        title: 'MakiBaby-Cam',
        subtitle: 'Višeplatformski sistem za praćenje bebe (Web, Mobile i Android TV)',
        category: 'web-mobile',
        status: 'Višeplatformski sistem',
        description:
          'Sistem za nadzor bebe na više uređaja koji podržava uloge kamere, roditeljskog telefona i Android TV / Google Cast prijemnika. Kombinuje React + TypeScript interfejs, Node.js WebSocket signalizacioni server, WebRTC prenos i nativne Kotlin Compose aplikacije.',
        problemSolved:
          'Omogućava da postojeći Android telefoni, web pretraživači i Android TV uređaji funkcionišu kao povezan baby monitor sa QR uparivanjem, detekcijom zvuka/pokreta i istorijom spavanja.',
        technologies: [
          'Kotlin',
          'Jetpack Compose',
          'Room Database',
          'WebRTC',
          'React',
          'TypeScript',
          'Node.js & Express',
          'WebSockets (ws)',
        ],
        architectureHighlights: [
          'Višemodularni Android projekat sa mobile i tv varijantama i zajedničkim modulom za WebRTC, signalizaciju i senzore.',
          'Node.js + Express WebSocket signalizacioni backend sa QR uparivanjem i Docker, Caddy i Coturn konfiguracijom.',
          'Foreground servisi za kameru i nadzor sa oporavkom nakon ponovnog pokretanja uređaja.',
          'Lokalna Room baza podataka za bilježenje sesija spavanja i događaja zvuka ili pokreta.',
        ],
        implementedFeatures: [
          'WebRTC peer-to-peer prenos slike i zvuka u realnom vremenu između kamere, mobilne aplikacije i TV prijemnika.',
          'Uparivanje uređaja pomoću QR koda ili sobe uz dijagnostičke prikaze konekcije.',
          'Detekcija zvuka i pokreta na uređaju, noćni režim obrade slike i ugrađene uspavanke.',
          'Istorija sesija spavanja i notifikacije sa brzim akcijama na Androidu.',
        ],
        githubUrl: 'https://github.com/darkomarceta91/MakiBaby-Cam',
        previewImage: makibabyPreview,
        previewAlt:
          'Prikaz MakiBaby-Cam aplikacije na telefonu i smart TV-u sa prenosom kamere i indikatorima zvuka',
      },
      {
        id: 'weather-app',
        title: 'Weather App',
        subtitle: 'Aplikacija za vremensku prognozu u čistom JavaScriptu',
        category: 'utilities',
        status: 'Web aplikacija',
        description:
          'Responzivna web aplikacija za vremensku prognozu napisana od nule koristeći semantički HTML5, CSS3 i čisti ES6+ JavaScript — bez frontend okvira. Povezuje se na OpenWeatherMap REST API i prikazuje aktuelno vrijeme, sat u realnom vremenu i pretragu gradova.',
        problemSolved:
          'Pruža brzu pretragu prognoze po gradovima, petodnevni pregled temperatura i prikaz tačnog vremena koristeći direktne API pozive i rad sa DOM-om.',
        technologies: [
          'HTML5',
          'CSS3',
          'JavaScript (ES6+)',
          'OpenWeatherMap REST API',
          'Fetch API',
        ],
        architectureHighlights: [
          'Čista JavaScript implementacija bez eksternih okvira sa direktnim DOM selektorima i async/await REST pozivima.',
          'Digitalni sat sa osvježavanjem svake sekunde i dinamičko računanje dana u sedmici.',
          'Prikaz učitavanja i jasna obavještenja pri unosu nepostojećeg grada.',
        ],
        implementedFeatures: [
          'Automatsko učitavanje prognoze za Banju Luku pri otvaranju stranice.',
          'Pretraga gradova putem tastature (Enter) ili dugmeta za pretragu.',
          'Prikaz naziva grada i države, ikonica vremenskih prilika i temperatura u °C za naredne termine.',
        ],
        githubUrl: 'https://github.com/darkomarceta91/weather-by-darkomarceta',
        previewImage: weatherPreview,
        previewAlt:
          'Prikaz Weather App web stranice u desktop pretraživaču sa digitalnim satom, pretragom i pet kartica prognoze',
      },
      {
        id: 'grijanje',
        title: 'Grijanje — Kalorimetar kalkulator',
        subtitle: 'Mobilni kalkulator troškova grijanja i Capacitor Android aplikacija',
        category: 'utilities',
        status: 'Mobilni alat',
        description:
          'Praktična mobilna aplikacija (Cijena grijanja) koja na osnovu trenutne snage sa kalorimetra (kW) i podesive cijene za 1 MWh (KM) odmah računa potrošnju po satu i za 24 sata. Upakovana za Android pomoću Capacitora i GitHub Actions CI sistema.',
        problemSolved:
          'Omogućava korisnicima da direktno na telefonu za par sekundi vide koliki je trenutni trošak grijanja u KM po satu i na dnevnom nivou.',
        technologies: [
          'HTML5',
          'CSS3',
          'JavaScript',
          'Capacitor 6',
          'Android APK',
          'GitHub Actions CI',
        ],
        architectureHighlights: [
          'Lagana web aplikacija prilagođena radu bez interneta i upakovana u Android paket (ba.grijanje.app) putem Capacitora.',
          'Podrška za automatsku svijetlu i tamnu temu sistema uz precizno poravnanje brojeva.',
          'Automatski GitHub Actions proces za generisanje Android APK fajla.',
        ],
        implementedFeatures: [
          'Računanje potrošnje po satu (KM / h) i projekcije za 24 sata u realnom vremenu iz unosa snage u kW.',
          'Izmjenjiva cijena 1 MWh koja se lokalno pamti između pokretanja aplikacije.',
          'Tastatura prilagođena unosu decimalnih brojeva i brzo resetovanje polja.',
        ],
        githubUrl: 'https://github.com/darkomarceta91/Grijanje',
        previewImage: grijanjePreview,
        previewAlt:
          'Prikaz mobilne aplikacije Grijanje na Android telefonu sa kalkulatorom potrošnje po satu i poljima za snagu i tarifu',
      },
    ],
    skillGroups: [
      {
        id: 'frontend',
        title: 'Frontend razvoj',
        description: 'Izrada responzivnih, pristupačnih interfejsa i interaktivnih web aplikacija.',
        items: [
          'HTML5 i CSS3',
          'JavaScript (ES6+)',
          'TypeScript',
          'React',
          'Redux Toolkit',
          'Vite',
          'Tailwind CSS',
          'WordPress i PHP',
        ],
      },
      {
        id: 'gis',
        title: 'GIS i kartografija',
        description: 'Primjena geodezijskih osnova u interaktivnim web mapama i prostornim analizama.',
        items: [
          'MapLibre GL JS',
          'Mapbox GL JS',
          'Turf.js',
          'GeoJSON (RFC 7946)',
          'Nominatim geokodiranje',
          'GIS i geoprostorne tehnologije',
          'Geodezija i koordinatni sistemi',
        ],
      },
      {
        id: 'apis',
        title: 'Programiranje i API-ji',
        description: 'Povezivanje REST servisa, prenosa u realnom vremenu i mobilnih klijenata.',
        items: [
          'REST API-ji',
          'Axios',
          'Firebase (Auth i Firestore)',
          'Kotlin i Jetpack Compose',
          'WebRTC i WebSockets',
          'Node.js i Express',
          'Python (osnovno znanje)',
        ],
      },
      {
        id: 'tools',
        title: 'Alati i dizajn',
        description: 'Kontrola verzija, grafički dizajn, pakovanje za mobilne uređaje i automatizacija.',
        items: [
          'Git i GitHub',
          'GitHub Actions CI',
          'Capacitor',
          'Adobe Photoshop',
          'Adobe Illustrator',
          'Alati za grafički dizajn',
        ],
      },
    ],
    timeline: [
      {
        period: '2016 — 2026',
        role: 'Freelance web razvoj i digitalni projekti',
        organization: 'Samostalno · Banja Luka',
        type: 'experience',
        details:
          'Dizajn i razvoj praktičnih web aplikacija, poslovnih alata za klijente, interaktivnih mapa i prilagođenih digitalnih projekata od ideje do objave.',
      },
      {
        period: '2025',
        role: 'Frontend developer',
        organization: 'Q-Design',
        type: 'experience',
        details:
          'Frontend razvoj fokusiran na čiste responzivne interfejse, modularne komponente i isporuku modernih web rješenja.',
      },
      {
        period: '2024',
        role: 'Praksa — Frontend, WordPress i PHP',
        organization: 'Mania',
        type: 'experience',
        details:
          'Stručna praksa usmjerena na frontend implementaciju, prilagođavanje WordPress tema i rad sa PHP web šablonima u agencijskom okruženju.',
      },
      {
        period: '2023',
        role: 'Praksa — Frontend razvoj',
        organization: 'Planet Soft',
        type: 'experience',
        details:
          'Završena praksa iz frontend razvoja uz rad sa modernim JavaScriptom, React komponentama i timskim razvojem softvera.',
      },
      {
        period: '240 ECTS',
        role: 'Osnovne studije geodezije',
        organization: 'Evropski univerzitet Brčko',
        type: 'education',
        details:
          'Visokoškolsko inženjersko obrazovanje iz oblasti geodezije, prostornih mjerenja, koordinatnih sistema i geoprostornih podataka.',
      },
    ],
  },
  en: {
    nav: {
      about: 'About',
      projects: 'Projects',
      skills: 'Skills',
      experience: 'Experience',
      contact: 'Contact',
      contactCta: 'Contact Me',
      skipToContent: 'Skip to main content',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageLabel: 'Language selector',
    },
    personal: {
      name: 'Darko Marčeta',
      location: 'Banja Luka, Bosnia and Herzegovina',
      profession: 'Frontend Developer | GIS & Software Solutions',
      email: 'darkomarceta91@gmail.com',
      githubUrl: 'https://github.com/darkomarceta91',
      linkedinUrl: 'https://www.linkedin.com/in/darko-marceta-9342b89b',
      heroHeading: 'Building Practical Digital Solutions.',
      heroSubheading:
        "I'm a developer with a background in geodesy and a passion for building web applications, interactive mapping solutions and practical software products.",
      viewProjects: 'View My Projects',
      contactMe: 'Contact Me',
      emailCopied: 'Email copied',
      openInteractive: 'Open Interactive View',
    },
    about: {
      kicker: 'About',
      heading: 'From Geodesy to Creative Web Software',
      lead: 'I bring together spatial thinking from geodesy and creative frontend craftsmanship to build software people actually enjoy using.',
      paragraphs: [
        "With a Bachelor's degree in Geodesy (240 ECTS) from European University Brčko, I learned how to model real-world coordinates, spatial boundaries, and structured geographic data—skills that translate naturally into interactive web mapping and clean UI architecture.",
        'Since 2016 I have been building freelance web and digital projects, strengthened by hands-on internships at Planet Soft (frontend development) and Mania (frontend, WordPress, and PHP), as well as frontend work at Q-Design in 2025.',
        'From web-based GIS workspaces with MapLibre and Turf.js to cross-platform business tools in React, TypeScript, and Kotlin, I focus on clarity, usability, and code I can explain down to every component.',
      ],
      locationLabel: 'Location',
      educationLabel: 'Education',
      educationValue: 'B.Sc. in Geodesy · 240 ECTS',
      focusLabel: 'Focus',
      focusValue: 'Frontend · Web GIS · Practical Apps',
    },
    projectsSection: {
      kicker: 'Selected Work',
      heading: 'Featured Projects',
      subtitle:
        'Initial-screen previews of my web applications, websites, and mobile services with verified architecture and source repositories.',
      filters: [
        { id: 'all', label: 'All Projects' },
        { id: 'gis', label: 'GIS & Mapping' },
        { id: 'web-mobile', label: 'Web & Mobile Apps' },
        { id: 'utilities', label: 'Utilities' },
      ],
      showcaseTab: 'App Showcase',
      showcaseShort: 'Showcase',
      interactiveTab: 'Interactive Demo',
      verifiedStack: 'Verified Stack',
      projectDetails: 'Project Details',
      githubLabel: 'GitHub',
      liveDemo: 'Live Demo',
      overviewHeading: 'Overview & Purpose',
      architectureHeading: 'Architecture & Structure',
      featuresHeading: 'Implemented Features',
      technologiesHeading: 'Technologies Used',
      close: 'Close',
      viewOnGithub: 'View on GitHub',
    },
    skillsSection: {
      kicker: 'Skills & Craft',
      heading: 'Technical Skills',
      subtitle:
        'Technologies and creative tools used across my web applications, GIS solutions, and cross-platform projects.',
      allTab: 'All',
    },
    experienceSection: {
      kicker: 'Background',
      heading: 'Experience & Education',
      subtitle:
        'Chronological record of frontend development roles, agency internships, freelance projects, and geodesy education.',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'experience', label: 'Experience' },
        { id: 'education', label: 'Education' },
      ],
      experienceLabel: 'Experience',
      educationLabel: 'Education',
    },
    contactSection: {
      kicker: 'Get in Touch',
      heading: "Let's Work Together",
      subtitle:
        'Available for opportunities in frontend development, GIS & web mapping, IT support, technical consulting, and practical software projects.',
      emailLabel: 'Email',
      sendEmail: 'Send Email',
      copy: 'Copy',
      copied: 'Copied',
      backToTop: 'Top',
    },
    projects: [
      {
        id: 'geoexplorer',
        title: 'GeoExplorer',
        subtitle: 'Interactive Web GIS Workspace & Spatial Analysis',
        category: 'gis',
        featured: true,
        status: 'Featured Project · Web GIS',
        description:
          'An interactive browser-based GIS application built with React, Redux Toolkit, MapLibre GL JS, Turf.js, and Axios. Designed for visualizing, digitizing, measuring, and exporting GeoJSON spatial datasets with multiple basemaps and zero paid API dependencies.',
        problemSolved:
          'Makes spatial inspection, geodesic distance/area measurement, and GeoJSON layer management accessible directly in a clean web workspace.',
        technologies: [
          'React',
          'Vite',
          'Redux Toolkit',
          'MapLibre GL JS',
          'Turf.js',
          'Axios',
          'React Router',
          'CSS Modules',
        ],
        architectureHighlights: [
          'Modular feature-sliced structure separating map, layers, tools, inspector, attributeTable, and search.',
          'Redux Toolkit slices (mapSlice, layersSlice, toolsSlice) coordinating basemaps, drawing modes, and active layer selection.',
          'Debounced OpenStreetMap Nominatim location search built with Axios and AbortSignal request cancellation.',
          'RFC 7946 GeoJSON validation, normalization, bounding-box zoom, and client-side file export.',
        ],
        implementedFeatures: [
          'MapLibre GL JS map canvas with live WGS84 cursor coordinates, zoom readout, and 4 basemap styles (Dark, Light, Streets, Satellite).',
          'Layer manager supporting drag-and-drop GeoJSON import, custom layer creation, visibility toggles, and export.',
          'On-map digitization for Point, LineString, and Polygon geometries plus a Feature Inspector panel.',
          'Real-time Turf.js distance and polygon area measurement alongside a sortable, filterable Attribute Table.',
        ],
        githubUrl: 'https://github.com/darkomarceta91/GIS-Aplikacija',
        previewImage: geoexplorerPreview,
        previewAlt:
          'GeoExplorer web GIS application running on a laptop showing interactive dark map layers, spatial polygons, and inspector sidebar',
      },
      {
        id: 'dhair-studio',
        title: "D'Hair Studio",
        subtitle: 'Hair Salon Booking Web PWA & Native Android App',
        category: 'web-mobile',
        status: 'Production Business App',
        description:
          "A tailored business management application created for D'Hair Studio in Banja Luka. Pairs a warm editorial React + TypeScript Progressive Web App with a native Kotlin Jetpack Compose Android app backed by Firebase Authentication and Firestore.",
        problemSolved:
          'Replaces manual appointment notebooks with real-time scheduling, hair color formula history, inventory tracking, and client reminders synchronized across web and Android.',
        technologies: [
          'React',
          'TypeScript',
          'Vite',
          'Tailwind CSS',
          'Firebase Auth & Firestore',
          'Kotlin',
          'Jetpack Compose',
          'WorkManager',
        ],
        architectureHighlights: [
          'Dual-client setup combining a Vite PWA web interface with a native Kotlin Android app (ba.dhairstudio.salonmanager).',
          'Shared Firestore models and mappers syncing appointments, clients, services, staff, and material consumption.',
          'Role verification and email verification gates safeguarding salon management operations.',
          'Android WorkManager background sync and local reminder persistence with automated GitHub Actions APK builds.',
        ],
        implementedFeatures: [
          'Today agenda and calendar scheduling screens with appointment statuses and duration tracking.',
          'Client treatment log capturing dye brands, color codes, mixing ratios, developer strength, and notes.',
          'Checkout modal supporting partial or full payments and material usage deductions.',
          'Appointment reminder workflow integrating Viber, WhatsApp, and SMS messaging channels.',
        ],
        githubUrl: 'https://github.com/darkomarceta91/DhairStudioAplikacija',
        previewImage: dhairStudioPreview,
        previewAlt:
          "D'Hair Studio web and Android salon booking interface displayed on a tablet and smartphone in warm ivory, blush, and gold tones",
      },
      {
        id: 'dhair-website',
        title: 'D’Hair Studio BL — Salon Website',
        subtitle: 'Editorial Salon Showcase & Booking Website',
        category: 'web-mobile',
        status: 'Client Website',
        description:
          'A responsive editorial website crafted for the D’Hair Studio BL hair salon in Banja Luka. Features curated hair services and gallery sections, an interactive service-to-booking workflow via WhatsApp, and HairSalon SEO structured data.',
        problemSolved:
          'Gives the salon a polished online presence with a frictionless path from browsing treatments to sending a pre-filled appointment request.',
        technologies: [
          'React',
          'Vite',
          'Tailwind CSS',
          'JavaScript (ES6+)',
          'Lucide React',
          'Schema.org JSON-LD',
        ],
        architectureHighlights: [
          'Modular React structure organized by page sections (Hero, About, Services, Gallery, Appointment, Contact).',
          'Connected service-to-appointment state flow that pre-fills the selected treatment and scrolls smoothly to the booking form.',
          'Custom IntersectionObserver-based useReveal hook for subtle scroll entrance transitions.',
          'Complete SEO metadata including OpenGraph tags and Schema.org HairSalon JSON-LD structured data.',
        ],
        implementedFeatures: [
          'Curated hair service catalog (Balayage & babylights, cut & blowout, care rituals, bridal updos) linked directly to booking.',
          'Interactive appointment request form generating formatted WhatsApp booking messages with clipboard copy fallback.',
          'Visual gallery, salon story section, and direct contact & map directions integration.',
        ],
        githubUrl: 'https://github.com/darkomarceta91/DhairStudio-Website',
        previewImage: dhairWebsitePreview,
        previewAlt:
          'D’Hair Studio BL hair salon website displayed on a desktop screen in crisp white, cream, and gold tones with service cards',
      },
      {
        id: 'makibaby-cam',
        title: 'MakiBaby-Cam',
        subtitle: 'Cross-Device Baby Monitor for Web, Mobile & Android TV',
        category: 'web-mobile',
        status: 'Multi-Platform System',
        description:
          'A multi-device baby monitoring ecosystem supporting Camera Station, Parent Mobile, and Android TV / Google Cast Receiver roles. Combines a React + TypeScript interface, Node.js WebSocket signaling server, WebRTC streaming, and native Kotlin Compose apps.',
        problemSolved:
          'Turns everyday phones, browsers, and Android TVs into a connected baby monitor with QR pairing, sound/motion alerts, and sleep event tracking.',
        technologies: [
          'Kotlin',
          'Jetpack Compose',
          'Room Database',
          'WebRTC',
          'React',
          'TypeScript',
          'Node.js & Express',
          'WebSockets (ws)',
        ],
        architectureHighlights: [
          'Multi-module Android codebase with mobile and tv flavors plus a shared WebRTC and signaling library.',
          'Node.js + Express WebSocket signaling backend with QR-code pairing and Docker, Caddy, and Coturn deployment setup.',
          'Foreground camera and parent monitoring services with Android boot recovery.',
          'Local Room database storing sleep sessions and sound or motion detection events.',
        ],
        implementedFeatures: [
          'Real-time WebRTC peer-to-peer video and audio streaming across mobile, web, and TV receivers.',
          'QR code and room-based device pairing with diagnostic connection checks.',
          'Audio sound detection, motion detection, night-vision enhancement, and lullaby playback.',
          'Sleep session history views and notification alert actions.',
        ],
        githubUrl: 'https://github.com/darkomarceta91/MakiBaby-Cam',
        previewImage: makibabyPreview,
        previewAlt:
          'MakiBaby-Cam smartphone and smart TV monitor displaying live nocturnal nursery camera stream and audio level meters',
      },
      {
        id: 'weather-app',
        title: 'Weather App',
        subtitle: 'Vanilla JavaScript Weather & Forecast Web Client',
        category: 'utilities',
        status: 'Web Application',
        description:
          'A responsive weather web app built from scratch with semantic HTML5, CSS3, and vanilla ES6+ JavaScript—no frontend frameworks. Fetches live metric forecasts from the OpenWeatherMap REST API paired with a live clock and city search.',
        problemSolved:
          'Delivers fast city weather lookups, 5-slot forecast cards, and continuous time/date updates using pure browser APIs and asynchronous fetch.',
        technologies: [
          'HTML5',
          'CSS3',
          'JavaScript (ES6+)',
          'OpenWeatherMap REST API',
          'Fetch API',
        ],
        architectureHighlights: [
          'Framework-free vanilla JavaScript codebase using clean DOM selectors and async/await REST calls.',
          'Live 1-second digital clock and dynamic weekday header generation.',
          'Loading screen transition and user-friendly error handling for unrecognized cities.',
        ],
        implementedFeatures: [
          'Loads Banja Luka forecast automatically on startup.',
          'Interactive city search supporting keyboard Enter and button submission.',
          'Displays city/country labels, weather condition icons, and 5-slot metric (°C) temperatures.',
        ],
        githubUrl: 'https://github.com/darkomarceta91/weather-by-darkomarceta',
        previewImage: weatherPreview,
        previewAlt:
          'Weather App desktop browser view showing sunny wheat field backdrop, digital clock, city search, and five daily temperature cards',
      },
      {
        id: 'grijanje',
        title: 'Grijanje — Calorimeter Calculator',
        subtitle: 'Mobile Heating Cost Utility & Capacitor Android App',
        category: 'utilities',
        status: 'Mobile Utility',
        description:
          'A clean, mobile-first utility (Cijena grijanja) that converts calorimeter power readings (kW) and configurable 1 MWh tariffs (KM) into instant hourly and 24-hour heating costs. Packaged for Android with Capacitor and automated GitHub Actions APK builds.',
        problemSolved:
          'Helps residents immediately see real-time hourly and daily heating expenses directly from calorimeter kW readings on their phone.',
        technologies: [
          'HTML5',
          'CSS3',
          'JavaScript',
          'Capacitor 6',
          'Android APK',
          'GitHub Actions CI',
        ],
        architectureHighlights: [
          'Lightweight single-page web bundle wrapped with Capacitor (ba.grijanje.app) for native Android distribution.',
          'Automatic light and dark color-scheme support with tabular numeric styling.',
          'Automated GitHub Actions workflow building downloadable APK artifacts.',
        ],
        implementedFeatures: [
          'Real-time hourly (KM / h) and 24-hour cost calculation from calorimeter kW input.',
          'Editable 1 MWh tariff rate remembered locally across sessions.',
          'Mobile-optimized decimal keyboard input and instant reset action.',
        ],
        githubUrl: 'https://github.com/darkomarceta91/Grijanje',
        previewImage: grijanjePreview,
        previewAlt:
          'Grijanje Android smartphone calculator interface on a bright architectural desk showing teal energy consumption and tariff fields',
      },
    ],
    skillGroups: [
      {
        id: 'frontend',
        title: 'Frontend Development',
        description: 'Crafting responsive, accessible interfaces and interactive web applications.',
        items: [
          'HTML5 & CSS3',
          'JavaScript (ES6+)',
          'TypeScript',
          'React',
          'Redux Toolkit',
          'Vite',
          'Tailwind CSS',
          'WordPress & PHP',
        ],
      },
      {
        id: 'gis',
        title: 'GIS & Mapping',
        description: 'Bringing geodesy fundamentals into interactive browser maps and spatial analysis.',
        items: [
          'MapLibre GL JS',
          'Mapbox GL JS',
          'Turf.js',
          'GeoJSON (RFC 7946)',
          'Nominatim Geocoding',
          'GIS & Geospatial Technologies',
          'Geodesy & Coordinate Systems',
        ],
      },
      {
        id: 'apis',
        title: 'Programming & APIs',
        description: 'Connecting REST services, real-time streaming, and cross-platform mobile apps.',
        items: [
          'REST APIs',
          'Axios',
          'Firebase (Auth & Firestore)',
          'Kotlin & Jetpack Compose',
          'WebRTC & WebSockets',
          'Node.js & Express',
          'Python (Basic Knowledge)',
        ],
      },
      {
        id: 'tools',
        title: 'Tools & Design',
        description: 'Visual design, version control, mobile packaging, and automated builds.',
        items: [
          'Git & GitHub',
          'GitHub Actions CI',
          'Capacitor',
          'Adobe Photoshop',
          'Adobe Illustrator',
          'Graphic Design Tools',
        ],
      },
    ],
    timeline: [
      {
        period: '2016 — 2026',
        role: 'Freelance Web Developer & Digital Projects',
        organization: 'Independent · Banja Luka',
        type: 'experience',
        details:
          'Designing and building practical web applications, client business tools, interactive mapping projects, and custom websites from concept to delivery.',
      },
      {
        period: '2025',
        role: 'Frontend Developer',
        organization: 'Q-Design',
        type: 'experience',
        details:
          'Frontend development focused on clean responsive interfaces, reusable components, and modern web delivery.',
      },
      {
        period: '2024',
        role: 'Frontend, WordPress & PHP Intern',
        organization: 'Mania',
        type: 'experience',
        details:
          'Internship centered on frontend implementation, WordPress customization, and PHP-based web projects in an agency team.',
      },
      {
        period: '2023',
        role: 'Frontend Development Intern',
        organization: 'Planet Soft',
        type: 'experience',
        details:
          'Completed a frontend development internship building modern JavaScript and React interfaces in a collaborative software team.',
      },
      {
        period: '240 ECTS',
        role: "Bachelor's Degree in Geodesy",
        organization: 'European University Brčko',
        type: 'education',
        details:
          'Undergraduate engineering education covering geodesy, spatial measurement, coordinate frameworks, and geospatial data principles.',
      },
    ],
  },
};
