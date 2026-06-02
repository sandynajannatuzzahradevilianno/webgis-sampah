import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useState, useRef } from "react";

// ── Fix icon default Leaflet ──────────────────────────────────────
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// ── Icon merah untuk hasil pencarian ─────────────────────────────
const redIcon = L.icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

// ── Parse berbagai format koordinat ──────────────────────────────
export const parseLocation = (loc) => {
  if (!loc) return null;

  // WKB hex string
  if (typeof loc === "string" && /^[0-9A-F]+$/i.test(loc)) {
    const bytes = new Uint8Array(
      loc.match(/.{1,2}/g).map((b) => parseInt(b, 16))
    );
    const view = new DataView(bytes.buffer);
    const offset = loc.startsWith("0101000020") ? 9 : 5;
    return {
      lng: view.getFloat64(offset, true),
      lat: view.getFloat64(offset + 8, true),
    };
  }

  // WKT POINT string
  if (typeof loc === "string") {
    const m = loc.match(/POINT\s*\(\s*([^\s]+)\s+([^\s]+)\s*\)/i);
    if (m) return { lat: parseFloat(m[2]), lng: parseFloat(m[1]) };
  }

  // GeoJSON object
  if (typeof loc === "object") {
    return loc.coordinates
      ? { lat: loc.coordinates[1], lng: loc.coordinates[0] }
      : loc;
  }

  return null;
};

// ── MapController: fly-to + klik peta ────────────────────────────
function MapController({ setLatLng, center }) {
  const map = useMap();

  useEffect(() => {
    if (center) map.flyTo([center.lat, center.lng], 15, { duration: 1.2 });
  }, [center, map]);

  useMapEvents({
    click: (e) => setLatLng && setLatLng(e.latlng),
  });

  return null;
}

// ── SearchControl: di LUAR MapContainer ──────────────────────────
function SearchControl({ onResult }) {
  const [query, setQuery]           = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState("");
  const [activeIdx, setActiveIdx]   = useState(-1);
  const debounceRef                 = useRef(null);
  const lastSuggestions             = useRef([]);

  // ── Debounce autocomplete saat mengetik ──
  const handleChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    setError("");
    setActiveIdx(-1);

    clearTimeout(debounceRef.current);
    if (val.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(val)}&limit=6`,
          { headers: { "Accept-Language": "id" } }
        );
        const data = await res.json();
        setSuggestions(data);
        lastSuggestions.current = data;
      } catch {
        // abaikan error autocomplete
      }
    }, 350);
  };

  // ── Pilih dari dropdown ──
  const handleSelect = (item) => {
    const firstName = item.display_name.split(",")[0].trim();
    setQuery(firstName);
    setSuggestions([]);
    setActiveIdx(-1);
    onResult({
      lat: parseFloat(item.lat),
      lng: parseFloat(item.lon),
      label: item.display_name,
    });
  };

  // ── Navigasi keyboard ──
  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((prev) => Math.min(prev + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIdx >= 0 && lastSuggestions.current[activeIdx]) {
        handleSelect(lastSuggestions.current[activeIdx]);
      } else {
        handleSearch();
      }
    } else if (e.key === "Escape") {
      setSuggestions([]);
      setActiveIdx(-1);
    }
  };

  // ── Cari dengan tombol / Enter tanpa saran aktif ──
  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    setSuggestions([]);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`,
        { headers: { "Accept-Language": "id" } }
      );
      const data = await res.json();
      if (data.length === 0) {
        setError("Lokasi tidak ditemukan.");
      } else {
        handleSelect(data[0]);
      }
    } catch {
      setError("Gagal menghubungi server pencarian.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: "relative", width: "100%", fontFamily: "sans-serif" }}>
      {/* ── Baris input + tombol ── */}
      <div
        style={{
          display: "flex",
          borderRadius: 6,
          overflow: "visible",
          boxShadow: "0 2px 8px rgba(0,0,0,.2)",
        }}
      >
        <input
          type="text"
          value={query}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onBlur={() => setTimeout(() => setSuggestions([]), 150)}
          placeholder="Cari lokasi…"
          autoComplete="off"
          style={{
            flex: 1,
            padding: "9px 12px",
            border: "1px solid #d1d5db",
            borderRight: "none",
            borderRadius: "6px 0 0 6px",
            fontSize: 14,
            outline: "none",
            background: "#fff",
            color: "#111",
          }}
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          style={{
            padding: "9px 16px",
            background: loading ? "#93c5fd" : "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "0 6px 6px 0",
            cursor: loading ? "not-allowed" : "pointer",
            fontSize: 14,
            fontWeight: 500,
            whiteSpace: "nowrap",
            transition: "background 0.15s",
          }}
        >
          {loading ? "…" : "🔍 Cari"}
        </button>
      </div>

      {/* ── Dropdown saran ── */}
      {suggestions.length > 0 && (
        <ul
          style={{
            position: "absolute",
            top: "calc(100% + 4px)",
            left: 0,
            right: 0,
            margin: 0,
            padding: 0,
            listStyle: "none",
            background: "#fff",
            border: "1px solid #e5e7eb",
            borderRadius: 6,
            boxShadow: "0 8px 24px rgba(0,0,0,.15)",
            maxHeight: 240,
            overflowY: "auto",
            zIndex: 9999,
          }}
        >
          {suggestions.map((s, i) => {
            const parts = s.display_name.split(",");
            const name  = parts[0].trim();
            const sub   = parts.slice(1, 3).join(", ").trim();
            return (
              <li
                key={s.place_id}
                onMouseDown={(e) => { e.preventDefault(); handleSelect(s); }}
                onMouseEnter={() => setActiveIdx(i)}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 8,
                  padding: "9px 12px",
                  cursor: "pointer",
                  background: i === activeIdx ? "#eff6ff" : "#fff",
                  borderBottom: i < suggestions.length - 1 ? "1px solid #f3f4f6" : "none",
                  transition: "background 0.1s",
                }}
              >
                <span style={{ fontSize: 16, marginTop: 1, flexShrink: 0 }}>📍</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: "#111" }}>{name}</div>
                  {sub && (
                    <div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>{sub}</div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {/* ── Pesan error ── */}
      {error && (
        <div
          style={{
            marginTop: 6,
            padding: "7px 12px",
            background: "#fee2e2",
            color: "#b91c1c",
            borderRadius: 6,
            fontSize: 13,
          }}
        >
          ⚠ {error}
        </div>
      )}
    </div>
  );
}

// ── Komponen utama Map ────────────────────────────────────────────
export default function Map({ data = [], setLatLng, selectedMarker }) {
  const [searchResult, setSearchResult] = useState(null);

  const defaultCenter =
    selectedMarker ||
    parseLocation(data[0]?.location) || {
      lat: -7.7994,
      lng: 110.3695,
    };

  // selectedMarker lebih prioritas dari hasil search
  const flyTarget = selectedMarker || searchResult;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {/* ✅ Search bar di LUAR MapContainer — tidak tertutup tile layer */}
      <SearchControl onResult={setSearchResult} />

      <MapContainer
        center={[defaultCenter.lat, defaultCenter.lng]}
        zoom={13}
        style={{ height: "350px", borderRadius: 8, zIndex: 0 }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />

        <MapController setLatLng={setLatLng} center={flyTarget} />

        {/* Marker data */}
        {data.map((item, i) => {
          const pos = parseLocation(item.location);
          return (
            pos && (
              <Marker key={i} position={[pos.lat, pos.lng]}>
                <Popup>
                  <b>{item.nama}</b>
                  <br />
                  {item.alamat}
                  <br />
                  Status: {item.pembayaran?.[0]?.status || "Belum Bayar"}
                </Popup>
              </Marker>
            )
          );
        })}

        {/* Marker selectedMarker dari props */}
        {selectedMarker && (
          <Marker position={[selectedMarker.lat, selectedMarker.lng]} />
        )}

        {/* Marker hasil pencarian (merah), hanya tampil jika tidak ada selectedMarker */}
        {searchResult && !selectedMarker && (
          <Marker
            position={[searchResult.lat, searchResult.lng]}
            icon={redIcon}
          >
            <Popup>{searchResult.label || "Hasil pencarian"}</Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}