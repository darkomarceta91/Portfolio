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

export const PERSONAL_INFO = {
  name: 'Darko Marčeta',
  location: 'Banja Luka, Bosnia and Herzegovina',
  profession: 'Frontend Developer | GIS & Software Solutions',
  email: 'darkomarceta91@gmail.com',
  githubUrl: 'https://github.com/darkomarceta91',
  linkedinUrl: 'https://www.linkedin.com/in/darko-marceta-9342b89b',
  heroHeading: 'Building Practical Digital Solutions.',
  heroSubheading:
    "I'm a developer with a background in geodesy and a passion for building web applications, interactive mapping solutions and practical software products.",
};

export const ABOUT_CONTENT = {
  lead: 'I bring together spatial thinking from geodesy and creative frontend craftsmanship to build software people actually enjoy using.',
  paragraphs: [
    "With a Bachelor's degree in Geodesy (240 ECTS) from European University Brčko, I learned how to model real-world coordinates, spatial boundaries, and structured geographic data—skills that translate naturally into interactive web mapping and clean UI architecture.",
    'Since 2016 I have been building freelance web and digital projects, strengthened by hands-on internships at Planet Soft (frontend development) and Mania (frontend, WordPress, and PHP), as well as frontend work at Q-Design in 2025.',
    'From web-based GIS workspaces with MapLibre and Turf.js to cross-platform business tools in React, TypeScript, and Kotlin, I focus on clarity, usability, and code I can explain down to every component.',
  ],
};

export const PROJECTS: ProjectItem[] = [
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
    previewImage: '/src/assets/images/geoexplorer_gis_preview_1796996762996.jpg',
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
    previewImage: '/src/assets/images/dhair_studio_preview_1796996762770.jpg',
    previewAlt:
      "D'Hair Studio web and Android salon booking interface displayed on a tablet and smartphone in warm ivory, blush, and gold tones",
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
    previewImage: '/src/assets/images/makibaby_cam_preview_1796996764753.jpg',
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
    previewImage: '/src/assets/images/weather_app_preview_1796996764523.jpg',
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
      'A clean, mobile-first utility (`Cijena grijanja`) that converts calorimeter power readings (kW) and configurable 1 MWh tariffs (KM) into instant hourly and 24-hour heating costs. Packaged for Android with Capacitor and automated GitHub Actions APK builds.',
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
    previewImage: '/src/assets/images/grijanje_app_preview_1796996764512.jpg',
    previewAlt:
      'Grijanje Android smartphone calculator interface on a bright architectural desk showing teal energy consumption and tariff fields',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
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
];

export const EXPERIENCE_TIMELINE: TimelineEntry[] = [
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
];
