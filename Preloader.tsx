import { useMemo, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import { Loader2, Minus, Plus, Radio, SquareStack } from "lucide-react";
import { useMarkersData } from "../hooks/useMarkersData";
import type { MapMarker, MarkerType } from "../types/marker";

const FALLBACK_CENTER: [number, number] = [54.7818, 32.0401];

// Иконка маркера строится только из типа/статуса точки —
// сама точка на карте определяется исключительно координатами lat/lng.
function pinIcon(type: MarkerType, status: MapMarker["status"]) {
  const color = type === "digital" ? "#ff4d1c" : "#0d0d0d";
  const glyph =
    type === "digital"
      ? '<path d="M4 5h16v9H4z"/><path d="M9 18h6"/><path d="M12 14v4"/>'
      : '<path d="M4 20V8l8-4 8 4v12"/><path d="M4 20h16"/>';
  const html = `
    <div style="position:relative;width:30px;height:30px;">
      ${type === "digital" ? `<span class="marker-pulse" style="background:${color}33;"></span>` : ""}
      <div class="marker-pin" style="width:30px;height:30px;background:${color};opacity:${status === "booked" ? 0.45 : 1};">
        <span style="display:flex;">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f2f1ed" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${glyph}</svg>
        </span>
      </div>
    </div>`;
  return L.divIcon({ html, className: "", iconSize: [30, 30], iconAnchor: [15, 28], popupAnchor: [0, -26] });
}

function ZoomControls() {
  const map = useMap();
  return (
    <div className="absolute bottom-5 right-5 z-[400] flex flex-col overflow-hidden rounded-xl border border-black/10 bg-[#f2f1ed]/90 backdrop-blur-md">
      <button
        onClick={() => map.zoomIn()}
        className="flex h-9 w-9 items-center justify-center border-b border-black/10 hover:bg-black/5"
        aria-label="Приблизить"
      >
        <Plus size={15} />
      </button>
      <button
        onClick={() => map.zoomOut()}
        className="flex h-9 w-9 items-center justify-center hover:bg-black/5"
        aria-label="Отдалить"
      >
        <Minus size={15} />
      </button>
    </div>
  );
}

export default function MapSection() {
  const { data, loading, error } = useMarkersData();
  const [filter, setFilter] = useState<"all" | MarkerType>("all");
  const [active, setActive] = useState<MapMarker | null>(null);

  const markers = data?.markers ?? [];

  const filtered = useMemo(
    () => markers.filter((m) => filter === "all" || m.type === filter),
    [markers, filter]
  );

  const counts = useMemo(
    () => ({
      static: markers.filter((m) => m.type === "static").length,
      digital: markers.filter((m) => m.type === "digital").length,
    }),
    [markers]
  );

  const center: [number, number] = data
    ? [data.center.lat, data.center.lng]
    : FALLBACK_CENTER;

  return (
    <section id="map" className="relative border-t border-black/10 px-6 py-24 md:px-14 md:py-32">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="font-display text-xs uppercase tracking-[0.4em] text-black/40">
            02 / Карта размещений
          </span>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
            Рекламные поверхности Смоленска
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-black/60">
          Интерактивная карта наших рекламных мест — статичные щиты 3×6 и
          цифровые LED-экраны в ключевых точках города. Координаты и статус
          каждой поверхности хранятся в одном JSON-файле и обновляются без
          пересборки сайта.
        </p>
      </div>

      <div className="relative h-[80vh] min-h-[560px] overflow-hidden rounded-[2rem] border border-black/10 bg-[#eae9e4] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.35)]">
        {error && (
          <div className="absolute inset-0 z-[500] flex items-center justify-center bg-[#eae9e4] px-6 text-center text-sm text-black/60">
            Не удалось загрузить data/markers.json ({error}). Проверьте, что
            файл доступен по этому пути на сервере.
          </div>
        )}

        {loading && !error && (
          <div className="absolute inset-0 z-[500] flex items-center justify-center gap-2 bg-[#eae9e4] text-sm text-black/50">
            <Loader2 size={16} className="animate-spin" />
            Загрузка точек карты…
          </div>
        )}

        {!loading && !error && (
          <div className="map-grayscale h-full w-full">
            <MapContainer
              center={center}
              zoom={13}
              minZoom={12}
              maxZoom={17}
              scrollWheelZoom={false}
              zoomControl={false}
              style={{ height: "100%", width: "100%" }}
            >
              <TileLayer
                attribution='&copy; <a href="https://carto.com/attributions">CARTO</a> &copy; OpenStreetMap'
                url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
              />
              {filtered.map((m) => (
                <Marker
                  key={m.id}
                  position={[m.lat, m.lng]}
                  icon={pinIcon(m.type, m.status)}
                  eventHandlers={{ click: () => setActive(m) }}
                >
                  <Popup>
                    <div className="min-w-[180px] font-sans">
                      <p className="text-[10px] uppercase tracking-widest text-black/50">
                        {m.type === "digital" ? "Цифровой экран" : "Статичный щит"}
                      </p>
                      <p className="mt-1 font-semibold">{m.address}</p>
                      <p className="mt-1 text-xs text-black/60">{m.format}</p>
                      <p className="mt-1 text-xs text-black/60">{m.district}</p>
                      <p className="mt-1 text-xs text-black/60">{m.traffic}</p>
                      <p className="mt-2 text-xs font-semibold uppercase tracking-wide">
                        {m.status === "booked" ? (
                          <span className="text-black/40">Забронировано</span>
                        ) : (
                          <span className="text-[#0a8a4a]">Свободно</span>
                        )}
                      </p>
                    </div>
                  </Popup>
                </Marker>
              ))}
              <ZoomControls />
            </MapContainer>
          </div>
        )}

        {/* Панель фильтров */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-between p-4 sm:p-6">
          <div className="pointer-events-auto flex gap-2 rounded-full border border-black/10 bg-[#f2f1ed]/85 p-1.5 text-xs font-semibold uppercase tracking-wide backdrop-blur-md">
            {(
              [
                { key: "all", label: "Все", icon: null },
                { key: "static", label: "Щиты", icon: SquareStack },
                { key: "digital", label: "Digital", icon: Radio },
              ] as const
            ).map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-colors ${
                  filter === f.key ? "bg-[#0d0d0d] text-white" : "text-black/60 hover:text-black"
                }`}
              >
                {f.icon ? <f.icon size={13} /> : null}
                {f.label}
              </button>
            ))}
          </div>

          <div className="pointer-events-auto hidden flex-col items-end gap-1 rounded-2xl border border-black/10 bg-[#f2f1ed]/85 px-4 py-3 text-xs backdrop-blur-md sm:flex">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#0d0d0d]" /> {counts.static} статичных щитов
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff4d1c]" /> {counts.digital} digital-экранов
            </span>
          </div>
        </div>

        {/* Карточка выбранной точки (моб. дублирование попапа) */}
        {active && (
          <div className="pointer-events-none absolute bottom-5 left-5 z-[500] hidden max-w-xs rounded-2xl border border-black/10 bg-[#f2f1ed]/95 p-4 text-sm shadow-lg backdrop-blur-md sm:block">
            <p className="text-[10px] uppercase tracking-widest text-black/50">
              {active.type === "digital" ? "Цифровой экран" : "Статичный щит"} · {active.district}
            </p>
            <p className="mt-1 font-semibold">{active.address}</p>
          </div>
        )}
      </div>
    </section>
  );
}
