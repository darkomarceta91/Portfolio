import {
  CalendarDays,
  Camera,
  CloudSun,
  Compass,
  Layers,
  MapPin,
  Plus,
  QrCode,
  Ruler,
  Scissors,
  Search,
  Smartphone,
  Sparkles,
  Sun,
  Users,
} from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectVisualProps {
  project: ProjectItem;
  compact?: boolean;
  onImageClick?: () => void;
}

export function ProjectVisual({
  project,
  compact = false,
  onImageClick,
}: ProjectVisualProps) {
  const heightClass = compact
    ? 'h-56 sm:h-64'
    : 'h-64 sm:h-80 lg:h-full lg:min-h-[360px]';

  return (
    <div
      onClick={onImageClick}
      className={`group relative w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-xs transition-all duration-200 ${heightClass} ${
        onImageClick ? 'cursor-pointer hover:border-slate-300 hover:shadow-md' : ''
      }`}
      aria-label={project.previewAlt}
    >
      {project.id === 'geoexplorer' && <GeoExplorerHomeScreen />}
      {project.id === 'dhair-studio' && <DHairAppHomeScreen />}
      {project.id === 'dhair-website' && <DHairWebsiteHomeScreen />}
      {project.id === 'makibaby-cam' && <MakiBabyHomeScreen />}
      {project.id === 'weather-app' && <WeatherHomeScreen />}
      {project.id === 'grijanje' && <GrijanjeHomeScreen />}
    </div>
  );
}

function BrowserChrome({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-white">
      <div className="flex h-7 shrink-0 items-center justify-between border-b border-slate-200 bg-slate-100/90 px-2.5 sm:px-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          <span className="h-2 w-2 rounded-full bg-slate-300" />
        </div>
        <span className="truncate rounded border border-slate-200/80 bg-white px-2 py-0.5 font-mono text-[9.5px] text-slate-500 max-w-[70%] sm:px-2.5 sm:text-[10px]">
          {url}
        </span>
        <span className="w-4 sm:w-6" aria-hidden="true" />
      </div>
      <div className="relative flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

function GeoExplorerHomeScreen() {
  return (
    <BrowserChrome url="geoexplorer · GIS Workspace">
      <div className="flex h-full flex-col bg-[#0b111b] text-[#f1f5f9] select-none">
        {/* TopBar */}
        <div className="flex h-9 shrink-0 items-center justify-between gap-2 border-b border-slate-800 bg-[#111927] px-2.5 text-[10.5px] sm:px-3 sm:text-[11px]">
          <div className="flex items-center gap-1.5 font-semibold shrink-0 sm:gap-2">
            <Compass className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
            <span>GeoExplorer</span>
            <span className="ml-2 hidden sm:inline text-[10px] font-normal text-[#38bdf8]">
              Workspace
            </span>
            <span className="hidden sm:inline text-[10px] font-normal text-slate-400">
              Guide
            </span>
          </div>
          <div className="flex min-w-0 items-center gap-1.5 rounded border border-slate-700 bg-[#0b111b] px-2 py-0.5 text-[9.5px] text-slate-400 sm:text-[10px]">
            <Search className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
            <span className="truncate">Search location...</span>
          </div>
        </div>

        {/* Main 3-panel GIS workspace */}
        <div className="grid flex-1 grid-cols-12 overflow-hidden">
          {/* Left LayerPanel */}
          <div className="col-span-5 border-r border-slate-800 bg-[#111927] p-2 text-[9.5px] sm:col-span-3 sm:p-2.5 sm:text-[10px]">
            <div className="flex items-center justify-between font-semibold text-slate-200">
              <span className="inline-flex items-center gap-1">
                <Layers className="h-3 w-3 text-[#38bdf8]" aria-hidden="true" />
                Layers
              </span>
              <span className="text-[#38bdf8]">+ New</span>
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="flex items-center justify-between gap-1 rounded border border-slate-700/60 bg-[#172234] px-1.5 py-1 sm:px-2">
                <span className="flex items-center gap-1.5 truncate">
                  <span className="h-2 w-2 shrink-0 rounded-xs bg-[#38bdf8]" />
                  <span className="truncate">Cities</span>
                </span>
                <span className="text-[8.5px] text-slate-400 shrink-0">Pt</span>
              </div>
              <div className="flex items-center justify-between gap-1 rounded bg-[#172234]/60 px-1.5 py-1 sm:px-2">
                <span className="flex items-center gap-1.5 truncate text-slate-300">
                  <span className="h-2 w-2 shrink-0 rounded-xs bg-amber-400" />
                  <span className="truncate">Corridors</span>
                </span>
                <span className="text-[8.5px] text-slate-500 shrink-0">Ln</span>
              </div>
              <div className="flex items-center justify-between gap-1 rounded bg-[#172234]/60 px-1.5 py-1 sm:px-2">
                <span className="flex items-center gap-1.5 truncate text-slate-300">
                  <span className="h-2 w-2 shrink-0 rounded-xs bg-emerald-400" />
                  <span className="truncate">Zones</span>
                </span>
                <span className="text-[8.5px] text-slate-500 shrink-0">Poly</span>
              </div>
            </div>
          </div>

          {/* Center MapLibre Canvas */}
          <div className="relative col-span-7 bg-[#0b111b] sm:col-span-6">
            {/* Measure Toolbar */}
            <div className="absolute top-1.5 left-1.5 right-1.5 z-10 flex items-center justify-between gap-1 rounded border border-slate-700/80 bg-[#111927]/95 px-2 py-1 text-[8.5px] text-slate-200 sm:right-auto sm:top-2 sm:left-2 sm:text-[9px]">
              <span className="inline-flex items-center gap-1 truncate">
                <Ruler className="h-2.5 w-2.5 shrink-0 text-[#38bdf8]" aria-hidden="true" />
                Turf.js: 142.4 km
              </span>
              <span className="hidden text-[#38bdf8] sm:inline">Dark · Satellite</span>
            </div>

            <svg viewBox="0 0 260 150" className="h-full w-full">
              <defs>
                <pattern id="gis-home-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path
                    d="M 24 0 L 0 0 0 24"
                    fill="none"
                    stroke="rgba(148,163,184,0.08)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="260" height="150" fill="url(#gis-home-grid)" />
              <path
                d="M 15 110 C 60 80, 120 120, 180 75 T 250 45"
                fill="none"
                stroke="rgba(245,158,11,0.45)"
                strokeWidth="1.4"
              />
              <polygon
                points="68,95 124,48 188,68 156,118"
                fill="rgba(56,189,248,0.14)"
                stroke="#38bdf8"
                strokeWidth="1.4"
              />
              <circle cx="88" cy="76" r="4" fill="#38bdf8" stroke="#0b111b" strokeWidth="1.5" />
              <circle cx="152" cy="102" r="3.5" fill="#38bdf8" stroke="#0b111b" strokeWidth="1.5" />
              <circle cx="48" cy="46" r="3" fill="#38bdf8" />
              <text x="95" y="74" fill="#f1f5f9" fontSize="8" fontFamily="Plus Jakarta Sans, sans-serif">
                Banja Luka
              </text>
              <text x="158" y="105" fill="#cbd5e1" fontSize="7.5" fontFamily="Plus Jakarta Sans, sans-serif">
                Sarajevo
              </text>
            </svg>

            <div className="absolute right-1.5 bottom-1.5 rounded border border-slate-800 bg-[#111927]/90 px-1.5 py-0.5 font-mono text-[8px] text-slate-300 sm:text-[8.5px]">
              44.7722, 17.1910
            </div>
          </div>

          {/* Right FeatureInspector */}
          <div className="hidden border-l border-slate-800 bg-[#111927] p-2.5 text-[9.5px] sm:col-span-3 sm:block">
            <p className="font-semibold text-slate-200">Feature Inspector</p>
            <div className="mt-2 space-y-1 border-t border-slate-800 pt-2 text-slate-400">
              <p className="font-medium text-slate-100">Banja Luka</p>
              <p>Type: Point</p>
              <p>Elev: 163 m</p>
              <p>Pop: 185,042</p>
            </div>
          </div>
        </div>

        {/* Bottom Attribute Table bar */}
        <div className="flex h-6 shrink-0 items-center justify-between gap-2 border-t border-slate-800 bg-[#111927] px-2.5 font-mono text-[8.5px] text-slate-400 sm:px-3 sm:text-[9px]">
          <span className="truncate">Attribute Table · Sort · Export GeoJSON</span>
          <span className="shrink-0 text-[#38bdf8]">MapLibre</span>
        </div>
      </div>
    </BrowserChrome>
  );
}

function DHairWebsiteHomeScreen() {
  return (
    <BrowserChrome url="dhairstudiobl · banja luka">
      <div className="relative flex h-full flex-col overflow-hidden bg-[#FAF8F5] text-[#141416] select-none">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5] via-[#FAF8F5]/92 to-[#E5D5BE]/60"
        />
        <div
          aria-hidden="true"
          className="absolute -right-8 top-6 h-56 w-56 rounded-full bg-[#C8A97E]/25 blur-2xl"
        />

        {/* Navbar */}
        <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[#141416]/8 bg-white/80 px-3 py-2 text-[10px] sm:px-4">
          <span
            style={{ fontFamily: 'Georgia, serif' }}
            className="truncate text-xs font-semibold tracking-wide text-[#141416]"
          >
            D’Hair Studio BL
          </span>
          <div className="hidden sm:flex items-center gap-3 text-[9.5px] text-[#141416]/75">
            <span>Početna</span>
            <span>O nama</span>
            <span>Usluge</span>
            <span>Galerija</span>
            <span>Kontakt</span>
          </div>
          <span className="shrink-0 rounded bg-[#141416] px-2 py-0.5 text-[9px] font-medium text-white">
            Zakaži termin
          </span>
        </div>

        {/* Hero body matching exact HairSalon Hero.jsx */}
        <div className="relative z-10 flex flex-1 items-center px-4 py-3 sm:px-7 sm:py-4">
          <div className="max-w-full sm:max-w-[78%]">
            <p className="text-[8.5px] font-semibold tracking-[0.2em] uppercase text-[#8A6A3E] sm:text-[9px]">
              D’Hair Studio BL · Banja Luka
            </p>
            <h4
              style={{ fontFamily: 'Georgia, serif' }}
              className="mt-1.5 text-lg font-normal leading-tight text-[#141416] sm:mt-2 sm:text-2xl"
            >
              Ljepota počinje u detaljima.
            </h4>
            <p className="mt-1.5 text-[10px] leading-relaxed text-[#141416]/80 sm:mt-2 sm:text-[10.5px]">
              Mjesto gdje kosa dobija posebnu pažnju, a svaki stil svoju priču.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2 sm:mt-3.5">
              <span className="rounded bg-[#C8A97E] px-2.5 py-1 text-[9.5px] font-semibold text-[#141416] sm:px-3 sm:py-1.5 sm:text-[10px]">
                Zakaži termin
              </span>
              <span className="rounded border border-[#141416]/30 bg-white/70 px-2.5 py-1 text-[9.5px] font-medium text-[#141416] sm:px-3 sm:py-1.5 sm:text-[10px]">
                Istraži salon
              </span>
            </div>
          </div>
        </div>
      </div>
    </BrowserChrome>
  );
}

function DHairAppHomeScreen() {
  return (
    <div className="flex h-full w-full flex-col bg-[#FAF7F2] text-[#221F1D] select-none">
      {/* Top App Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-[#221F1D]/8 bg-white px-3 py-2 sm:px-4 sm:py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F9EBEC] text-[#C4797F]">
            <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p
              style={{ fontFamily: 'Georgia, serif' }}
              className="truncate text-xs font-semibold leading-none sm:text-sm"
            >
              D&apos;Hair Studio
            </p>
            <p className="mt-0.5 truncate text-[9px] text-[#6E655F] sm:text-[9.5px]">
              Salon Manager · Banja Luka
            </p>
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#C4797F] px-2 py-1 text-[9.5px] font-semibold text-white whitespace-nowrap sm:px-2.5 sm:text-[10px]">
          <Plus className="h-3 w-3" aria-hidden="true" />
          Novi termin
        </span>
      </div>

      {/* Today Screen content */}
      <div className="flex-1 space-y-2 overflow-hidden p-3 sm:p-3.5">
        <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[10.5px]">
          <span className="font-semibold text-[#221F1D]">Današnji raspored</span>
          <span className="shrink-0 rounded bg-[#F7F1E4] px-2 py-0.5 text-[9px] font-medium text-[#8B6A37]">
            Salon otvoren
          </span>
        </div>

        <div className="space-y-1.5 sm:space-y-2">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-[#221F1D]/8 bg-white p-2 shadow-2xs sm:p-2.5">
            <div className="min-w-0">
              <p className="truncate text-[10.5px] font-semibold sm:text-[11px]">
                09:30 · Balayage i feniranje
              </p>
              <p className="truncate text-[9px] text-[#6E655F] sm:text-[9.5px]">
                120 min · Formula 8.1
              </p>
            </div>
            <span className="shrink-0 rounded-md bg-emerald-50 px-1.5 py-0.5 text-[8.5px] font-semibold text-emerald-700 sm:px-2 sm:text-[9px]">
              Potvrđeno
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-xl border border-[#221F1D]/8 bg-white p-2 shadow-2xs sm:p-2.5">
            <div className="min-w-0">
              <p className="truncate text-[10.5px] font-semibold sm:text-[11px]">
                12:00 · Šišanje i njega kose
              </p>
              <p className="truncate text-[9px] text-[#6E655F] sm:text-[9.5px]">
                60 min · Podsjetnik Viber
              </p>
            </div>
            <span className="shrink-0 rounded-md bg-[#F9EBEC] px-1.5 py-0.5 text-[8.5px] font-semibold text-[#A3545B] sm:px-2 sm:text-[9px]">
              Zakazano
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Tab Navigation */}
      <div className="grid grid-cols-4 border-t border-[#221F1D]/8 bg-white py-1.5 text-center text-[9px] font-medium text-[#6E655F] sm:text-[9.5px]">
        <span className="flex flex-col items-center gap-0.5 font-semibold text-[#C4797F]">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          Danas
        </span>
        <span className="flex flex-col items-center gap-0.5">
          <CalendarDays className="h-3 w-3" aria-hidden="true" />
          Kalendar
        </span>
        <span className="flex flex-col items-center gap-0.5">
          <Users className="h-3 w-3" aria-hidden="true" />
          Klijenti
        </span>
        <span className="flex flex-col items-center gap-0.5">
          <Smartphone className="h-3 w-3" aria-hidden="true" />
          Više
        </span>
      </div>
    </div>
  );
}

function MakiBabyHomeScreen() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#091930] p-3.5 text-[#F5F8FD] select-none sm:p-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[#6FA6FF]/20 blur-2xl"
      />

      <div className="relative z-10">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#13294B] text-[#A8C7FA] ring-1 ring-white/15 sm:h-10 sm:w-10">
            <Camera className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h4 className="truncate text-sm font-bold tracking-wide text-white sm:text-base">
              MAKIBABY SLEEP
            </h4>
            <p className="truncate text-[10px] text-[#A8C7FA] sm:text-[10.5px]">
              Bezbednost i miran san vašeg mališana.
            </p>
          </div>
        </div>

        <p className="mt-2.5 line-clamp-3 text-[9.5px] leading-relaxed text-[#CBD7EA] sm:mt-3 sm:text-[10px]">
          Pratite bebu uživo sa drugog telefona ili Android TV-a — kod kuće i u pokretu. Bez dodatnih lozinki, bez reklama i bez pretplata.
        </p>
      </div>

      <div className="relative z-10 grid grid-cols-2 gap-2 pt-2.5 sm:gap-2.5 sm:pt-3">
        <div className="rounded-xl border border-white/15 bg-[#102546] p-2.5 sm:p-3">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold text-white sm:text-[11px]">
            <Camera className="h-3.5 w-3.5 shrink-0 text-[#6FA6FF]" aria-hidden="true" />
            <span className="truncate">Dečija kamera</span>
          </div>
          <p className="mt-1 text-[9px] text-[#CBD7EA] sm:text-[9.5px]">
            WebRTC video, zvuk i pokret
          </p>
        </div>

        <div className="rounded-xl border border-[#6FA6FF]/35 bg-[#16325C] p-2.5 sm:p-3">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold text-white sm:text-[11px]">
            <QrCode className="h-3.5 w-3.5 shrink-0 text-[#A8C7FA]" aria-hidden="true" />
            <span className="truncate">Roditeljski nadzor</span>
          </div>
          <p className="mt-1 text-[9px] text-[#CBD7EA] sm:text-[9.5px]">
            QR povezivanje i TV prikaz
          </p>
        </div>
      </div>
    </div>
  );
}

function WeatherHomeScreen() {
  return (
    <BrowserChrome url="weather-by-darkomarceta">
      <div className="relative flex h-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#1D4E89] via-[#2B6CB0] to-[#B78B28] p-3 text-white select-none sm:p-4">
        {/* Top Row: Clock + City */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-mono text-sm font-semibold leading-none tabular-nums sm:text-base">
              14:32:08
            </p>
            <p className="mt-1 text-[8.5px] text-blue-100 sm:text-[9.5px]">
              Petak, 11 Decembar 2026
            </p>
          </div>

          <div className="text-right shrink-0">
            <p className="inline-flex items-center gap-1 text-xs font-bold sm:text-sm">
              <MapPin className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              Banja Luka, BA
            </p>
          </div>
        </div>

        {/* Searchbar matching index.html */}
        <div className="mx-auto flex w-full max-w-full items-center gap-1.5 sm:max-w-xs">
          <div className="flex-1 truncate rounded-full bg-white/90 px-2.5 py-1 text-[9.5px] text-slate-600 sm:px-3 sm:text-[10px]">
            Banja Luka
          </div>
          <span className="shrink-0 rounded-full bg-[#465366] px-2.5 py-1 text-[9.5px] font-medium text-white sm:px-3 sm:text-[10px]">
            Search
          </span>
        </div>

        {/* 5-day weatherbar matching index.html */}
        <div className="grid grid-cols-5 gap-1 sm:gap-1.5">
          {[
            { label: 'TODAY', temp: '18°', Icon: Sun },
            { label: 'MON', temp: '19°', Icon: CloudSun },
            { label: 'TUE', temp: '16°', Icon: Sun },
            { label: 'WED', temp: '15°', Icon: CloudSun },
            { label: 'THU', temp: '20°', Icon: Sun },
          ].map(({ label, temp, Icon }) => (
            <div
              key={label}
              className="flex flex-col items-center justify-between rounded-lg border border-white/15 bg-slate-900/35 px-1 py-1.5 backdrop-blur-xs sm:px-1.5 sm:py-2"
            >
              <span className="rounded-full bg-[#465366] px-1 py-0.5 text-[7px] font-semibold sm:px-2 sm:text-[8.5px]">
                {label}
              </span>
              <Icon className="my-1 h-3.5 w-3.5 text-amber-200 sm:my-1.5 sm:h-4 sm:w-4" aria-hidden="true" />
              <span className="font-mono text-[11px] font-bold tabular-nums sm:text-xs">
                {temp}
              </span>
            </div>
          ))}
        </div>

        <p className="text-center text-[8px] text-white/80 sm:text-[8.5px]">
          Created By Darko Marceta 2023.
        </p>
      </div>
    </BrowserChrome>
  );
}

function GrijanjeHomeScreen() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#E8EEF0] p-3 text-[#12262B] select-none sm:p-4">
      <div className="w-full max-w-[290px] space-y-2 sm:space-y-2.5">
        <h4 className="text-sm font-bold tracking-tight text-[#12262B]">
          Cijena grijanja
        </h4>

        <div className="rounded-2xl bg-[#0F6E6E] p-3 text-white shadow-xs sm:p-3.5">
          <p className="text-[10px] text-white/85">Potrošnja po satu</p>
          <div className="mt-0.5 flex items-baseline gap-1.5">
            <span className="font-mono text-2xl font-extrabold tabular-nums">0,00</span>
            <span className="text-xs font-semibold">KM / h</span>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-white/25 pt-1.5 text-[10px]">
            <span>Za 24 sata</span>
            <strong className="font-mono tabular-nums">0,00 KM</strong>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-[#C9D6DA] bg-white px-2.5 py-1.5 sm:py-2">
            <p className="truncate text-[9px] text-[#5B6F75]">Snaga s kalorimetra</p>
            <div className="mt-0.5 flex items-baseline justify-between font-mono text-sm font-bold tabular-nums">
              <span className="text-[#5B6F75]/60">0</span>
              <span className="text-[10px] font-semibold text-[#5B6F75]">kW</span>
            </div>
          </div>

          <div className="rounded-xl border border-[#C9D6DA] bg-white px-2.5 py-1.5 sm:py-2">
            <p className="truncate text-[9px] text-[#5B6F75]">Cijena 1 MWh</p>
            <div className="mt-0.5 flex items-baseline justify-between font-mono text-sm font-bold tabular-nums">
              <span>155</span>
              <span className="text-[10px] font-semibold text-[#5B6F75]">KM</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
