import { useState } from 'react';
import { Monitor, Moon, Music, Ruler, Sun, Volume2 } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectVisualProps {
  project: ProjectItem;
  mode: 'preview' | 'interactive';
  compact?: boolean;
  onImageClick?: () => void;
}

export function ProjectVisual({
  project,
  mode,
  compact = false,
  onImageClick,
}: ProjectVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const heightClass = compact ? 'h-56 sm:h-64' : 'h-64 sm:h-80 lg:h-full lg:min-h-[340px]';

  if (mode === 'interactive') {
    return (
      <div
        className={`flex w-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-3.5 ${heightClass}`}
      >
        {project.id === 'geoexplorer' && <GeoExplorerInteractive />}
        {project.id === 'dhair-studio' && <DHairInteractive />}
        {project.id === 'makibaby-cam' && <MakiBabyInteractive />}
        {project.id === 'weather-app' && <WeatherInteractive />}
        {project.id === 'grijanje' && <GrijanjeInteractive />}
      </div>
    );
  }

  return (
    <div
      onClick={onImageClick}
      className={`group relative w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 ${heightClass} ${
        onImageClick ? 'cursor-pointer' : ''
      }`}
    >
      {!imgFailed ? (
        <img
          src={project.previewImage}
          alt={project.previewAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-blue-50 p-6 text-center">
          <p className="text-base font-semibold text-slate-800">{project.title}</p>
          <p className="mt-1 text-xs text-slate-500">{project.subtitle}</p>
        </div>
      )}
    </div>
  );
}

const GEO_CITIES = [
  { name: 'Banja Luka', coords: '44.7722° N, 17.1910° E', elevation: '163 m', role: 'Regional Center', x: 112, y: 86 },
  { name: 'Sarajevo', coords: '43.8563° N, 18.4131° E', elevation: '518 m', role: 'Capital', x: 188, y: 122 },
  { name: 'Zagreb', coords: '45.8150° N, 15.9819° E', elevation: '122 m', role: 'Capital', x: 56, y: 42 },
  { name: 'Belgrade', coords: '44.7866° N, 20.4489° E', elevation: '117 m', role: 'Capital', x: 282, y: 88 },
];

function GeoExplorerInteractive() {
  const [basemap, setBasemap] = useState<'Streets' | 'Light' | 'Dark' | 'Satellite'>('Light');
  const [selectedCity, setSelectedCity] = useState(GEO_CITIES[0]);
  const [measureOn, setMeasureOn] = useState(true);

  const mapBg =
    basemap === 'Dark'
      ? 'bg-[#0F172A] text-slate-100 border-slate-700'
      : basemap === 'Satellite'
      ? 'bg-[#1E293B] text-slate-100 border-slate-700'
      : basemap === 'Streets'
      ? 'bg-[#EFF6FF] text-slate-900 border-blue-200'
      : 'bg-white text-slate-900 border-slate-200';

  return (
    <div className="flex h-full flex-col justify-between gap-2.5 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1">
          {(['Light', 'Streets', 'Dark', 'Satellite'] as const).map((style) => (
            <button
              key={style}
              type="button"
              onClick={() => setBasemap(style)}
              className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                basemap === style
                  ? 'bg-[#2563EB] text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900'
              }`}
            >
              {style}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setMeasureOn((prev) => !prev)}
          className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
            measureOn
              ? 'bg-blue-100 text-[#1D4ED8]'
              : 'bg-white text-slate-600 border border-slate-200'
          }`}
        >
          <Ruler className="h-3 w-3" aria-hidden="true" />
          <span>{measureOn ? 'Turf Measure: On' : 'Turf Measure: Off'}</span>
        </button>
      </div>

      <div className={`relative flex-1 overflow-hidden rounded-lg border p-2 ${mapBg}`}>
        <svg viewBox="0 0 340 155" className="h-full w-full max-h-[165px]">
          <path
            d="M 20 120 Q 100 50, 190 95 T 320 55"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.12"
            strokeWidth="1.5"
          />
          {measureOn && (
            <>
              <line
                x1={GEO_CITIES[0].x}
                y1={GEO_CITIES[0].y}
                x2={GEO_CITIES[1].x}
                y2={GEO_CITIES[1].y}
                stroke="#2563EB"
                strokeDasharray="4 3"
                strokeWidth="1.8"
              />
              <text
                x="148"
                y="96"
                fill="#2563EB"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
              >
                ~142 km
              </text>
            </>
          )}

          {GEO_CITIES.map((city) => {
            const active = city.name === selectedCity.name;
            return (
              <g
                key={city.name}
                onClick={() => setSelectedCity(city)}
                className="cursor-pointer"
              >
                <circle
                  cx={city.x}
                  cy={city.y}
                  r={active ? 7 : 5}
                  fill={active ? '#2563EB' : '#64748B'}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text
                  x={city.x}
                  y={city.y - 10}
                  textAnchor="middle"
                  fill="currentColor"
                  fontSize="9"
                  fontWeight={active ? '700' : '500'}
                >
                  {city.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[11px] text-slate-700">
        <span className="font-semibold text-slate-900">
          {selectedCity.name} · {selectedCity.role}
        </span>
        <span className="font-mono text-slate-500 tabular-nums">
          {selectedCity.coords} · Elev {selectedCity.elevation}
        </span>
      </div>
    </div>
  );
}

function DHairInteractive() {
  const [tab, setTab] = useState<'schedule' | 'formula' | 'checkout'>('schedule');

  return (
    <div className="flex h-full flex-col justify-between gap-2.5 rounded-lg bg-[#FAF7F2] p-3 text-[#221F1D] border border-[#E8DFD3]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8DFD3] pb-2">
        <span className="font-semibold text-sm text-[#221F1D]">D&apos;Hair Studio</span>
        <div className="flex items-center gap-1">
          {(
            [
              { id: 'schedule', label: 'Today' },
              { id: 'formula', label: 'Color Formula' },
              { id: 'checkout', label: 'Checkout' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                tab === item.id
                  ? 'bg-[#C4797F] text-white'
                  : 'bg-white text-[#6E655F] hover:text-[#221F1D]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'schedule' && (
        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between rounded-lg bg-white p-2.5 border border-[#EDE6DC]">
            <div>
              <p className="font-semibold">10:00 · Balayage &amp; Styling</p>
              <p className="text-[11px] text-[#6E655F]">Status: Confirmed · 120 min</p>
            </div>
            <span className="text-[11px] font-medium text-[#B5915B]">Web + Android Sync</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-white p-2.5 border border-[#EDE6DC]">
            <div>
              <p className="font-semibold">13:30 · Color Touch-Up</p>
              <p className="text-[11px] text-[#6E655F]">Reminder channel: Viber · 90 min</p>
            </div>
            <span className="text-[11px] font-medium text-[#C4797F]">Scheduled</span>
          </div>
        </div>
      )}

      {tab === 'formula' && (
        <div className="rounded-lg bg-white p-3 border border-[#EDE6DC] text-xs space-y-1.5">
          <p className="font-semibold text-[#221F1D]">Sample Treatment Record</p>
          <p className="text-[#6E655F]">Color Code: 8.1 Ash Blonde · Ratio 1:1.5</p>
          <p className="text-[#6E655F]">Developer: 6% (20 Vol) · Time: 35 min</p>
        </div>
      )}

      {tab === 'checkout' && (
        <div className="rounded-lg bg-white p-3 border border-[#EDE6DC] text-xs space-y-1.5">
          <p className="font-semibold text-[#221F1D]">Payment &amp; Inventory Tracking</p>
          <p className="text-[#6E655F]">Supports Cash / Card, partial payments, and automatic dye stock deduction in Firestore.</p>
        </div>
      )}

      <p className="text-[11px] text-[#6E655F]">
        Interactive UI preview · React PWA + Kotlin Jetpack Compose
      </p>
    </div>
  );
}

function MakiBabyInteractive() {
  const [role, setRole] = useState<'camera' | 'parent' | 'tv'>('parent');
  const [audioWatch, setAudioWatch] = useState(true);
  const [nightVision, setNightVision] = useState(false);
  const [lullaby, setLullaby] = useState(false);

  return (
    <div className="flex h-full flex-col justify-between gap-2.5 rounded-lg bg-[#091930] p-3 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/70 pb-2">
        <span className="text-xs font-semibold text-blue-200">MakiBaby-Cam</span>
        <div className="flex items-center gap-1">
          {(
            [
              { id: 'camera', label: 'Camera' },
              { id: 'parent', label: 'Parent Mobile' },
              { id: 'tv', label: 'Android TV' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setRole(item.id)}
              className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                role === item.id
                  ? 'bg-[#2563EB] text-white'
                  : 'bg-slate-800/80 text-slate-300 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 rounded-lg border border-slate-700/80 bg-[#0F2342] p-3 text-xs flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-white">
            {role === 'camera' && 'Baby Camera Foreground Service'}
            {role === 'parent' && 'Parent WebRTC Monitor'}
            {role === 'tv' && 'Android TV / Cast Receiver'}
          </span>
          <span className="text-[11px] font-mono text-blue-300">QR Paired · WebRTC</span>
        </div>

        <p className="my-2 text-[11px] text-slate-300">
          {role === 'camera' &&
            'Streams live video/audio while running AudioSoundDetector, MotionDetector, and NightVisionProcessor.'}
          {role === 'parent' &&
            'Receives live stream, real-time sound/motion notifications, and Room sleep session history.'}
          {role === 'tv' &&
            'Displays full-screen nursery monitor stream on Android TV flavor or Cast receiver.'}
        </p>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setAudioWatch((p) => !p)}
            className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] ${
              audioWatch ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            <Volume2 className="h-3 w-3" aria-hidden="true" />
            <span>Audio Alert: {audioWatch ? 'On' : 'Off'}</span>
          </button>

          <button
            type="button"
            onClick={() => setNightVision((p) => !p)}
            className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] ${
              nightVision ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            <Moon className="h-3 w-3" aria-hidden="true" />
            <span>Night Vision: {nightVision ? 'On' : 'Off'}</span>
          </button>

          <button
            type="button"
            onClick={() => setLullaby((p) => !p)}
            className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] ${
              lullaby ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            <Music className="h-3 w-3" aria-hidden="true" />
            <span>Lullaby: {lullaby ? 'Playing' : 'Off'}</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
        <Monitor className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
        <span>WebSocket Signaling + Kotlin Mobile &amp; TV</span>
      </div>
    </div>
  );
}

const WEATHER_SAMPLE = {
  'Banja Luka': { country: 'BA', temps: ['18°', '19°', '16°', '15°', '20°'] },
  Sarajevo: { country: 'BA', temps: ['15°', '16°', '13°', '14°', '17°'] },
  Zagreb: { country: 'HR', temps: ['17°', '18°', '17°', '16°', '19°'] },
  Belgrade: { country: 'RS', temps: ['19°', '20°', '18°', '17°', '21°'] },
};

function WeatherInteractive() {
  const [city, setCity] = useState<keyof typeof WEATHER_SAMPLE>('Banja Luka');
  const current = WEATHER_SAMPLE[city];
  const labels = ['TODAY', 'TUE', 'WED', 'THU', 'FRI'];

  return (
    <div className="flex h-full flex-col justify-between rounded-lg bg-gradient-to-b from-[#1D4ED8] via-[#2563EB] to-[#CA8A04]/85 p-3.5 text-white">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-bold">
            {city}, {current.country}
          </p>
          <p className="text-[11px] text-blue-100">Vanilla JS · OpenWeatherMap Preview</p>
        </div>

        <div className="flex flex-wrap gap-1">
          {(Object.keys(WEATHER_SAMPLE) as Array<keyof typeof WEATHER_SAMPLE>).map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => setCity(name)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                city === name
                  ? 'bg-white text-slate-900'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-5 gap-1.5 pt-3">
        {labels.map((day, idx) => (
          <div
            key={day}
            className="flex flex-col items-center justify-between rounded-lg bg-white/15 p-2 text-center backdrop-blur-sm"
          >
            <span className="text-[10px] font-semibold text-blue-50">{day}</span>
            <Sun className="my-1.5 h-4 w-4 text-amber-200" aria-hidden="true" />
            <span className="font-mono text-sm font-bold tabular-nums">
              {current.temps[idx]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function GrijanjeInteractive() {
  const [powerKw, setPowerKw] = useState('5.0');
  const [priceMwh, setPriceMwh] = useState('155');

  const kw = Math.max(0, parseFloat(powerKw.replace(',', '.')) || 0);
  const price = Math.max(0, parseFloat(priceMwh.replace(',', '.')) || 0);
  const hourly = (kw / 1000) * price;
  const daily = hourly * 24;

  return (
    <div className="flex h-full flex-col justify-between gap-2.5 rounded-lg bg-[#E8EEF0] p-3 text-[#12262B]">
      <div className="rounded-xl bg-[#0F6E6E] p-3 text-white">
        <div className="flex items-baseline justify-between gap-2">
          <div>
            <p className="text-[11px] text-teal-100">Potrošnja po satu</p>
            <p className="font-mono text-2xl font-bold tabular-nums">
              {hourly.toFixed(2).replace('.', ',')} <span className="text-sm font-medium">KM / h</span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-teal-100">Za 24 sata</p>
            <p className="font-mono text-sm font-semibold tabular-nums">
              {daily.toFixed(2).replace('.', ',')} KM
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <label className="rounded-lg border border-[#C9D6DA] bg-white p-2 text-xs">
          <span className="block text-[10px] text-[#5B6F75]">Snaga (kW)</span>
          <input
            type="number"
            step="0.5"
            min="0"
            value={powerKw}
            onChange={(e) => setPowerKw(e.target.value)}
            className="mt-0.5 w-full bg-transparent font-mono text-sm font-bold text-[#12262B] focus:outline-none tabular-nums"
          />
        </label>

        <label className="rounded-lg border border-[#C9D6DA] bg-white p-2 text-xs">
          <span className="block text-[10px] text-[#5B6F75]">Cijena 1 MWh (KM)</span>
          <input
            type="number"
            step="1"
            min="0"
            value={priceMwh}
            onChange={(e) => setPriceMwh(e.target.value)}
            className="mt-0.5 w-full bg-transparent font-mono text-sm font-bold text-[#12262B] focus:outline-none tabular-nums"
          />
        </label>
      </div>
    </div>
  );
}
