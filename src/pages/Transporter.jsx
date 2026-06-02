import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import Map, { parseLocation } from "../components/Map";

// ─── THEME (selaras Login.jsx & Admin.jsx) ────────────────────────────────────
const NAVY        = "#0D3B6E";
const NAVY2       = "#1A5C9E";
const BG          = "#EBF4FF";
const BORDER      = "#D1E4F5";
const MUTED       = "#6B8AAA";
const WHITE       = "#ffffff";
const GREEN       = "#16a34a";
const BLUE        = "#2563eb";
const RED         = "#dc2626";
const CARD_SHADOW = "0 4px 24px rgba(13,59,110,0.10)";

const s = {
  // ── Layout ──
  page: {
    display: "flex",
    minHeight: "100vh",
    background: BG,
    fontFamily: "'Poppins', sans-serif",
  },

  // ── Sidebar ──
  sidebar: {
    width: 220,
    background: NAVY,
    display: "flex",
    flexDirection: "column",
    padding: "0 0 1.5rem",
    flexShrink: 0,
    boxShadow: "4px 0 24px rgba(13,59,110,0.18)",
  },
  sidebarBrand: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "1.4rem 1.4rem 1.2rem",
    borderBottom: "1px solid rgba(255,255,255,0.1)",
    marginBottom: "0.8rem",
  },
  brandIconBox: {
    width: 36, height: 36,
    background: "rgba(255,255,255,0.15)",
    borderRadius: 10,
    display: "flex", alignItems: "center", justifyContent: "center",
    border: "1px solid rgba(255,255,255,0.2)",
    flexShrink: 0,
  },
  brandName: {
    fontFamily: "'Nunito', sans-serif",
    fontWeight: 800, fontSize: 15,
    color: WHITE, margin: 0,
  },
  brandSub: {
    fontSize: 10,
    color: "rgba(255,255,255,0.5)",
    margin: 0,
  },
  navItem: (active) => ({
    display: "flex", alignItems: "center", gap: 10,
    padding: "10px 1.4rem",
    cursor: "pointer",
    borderRadius: "0 12px 12px 0",
    marginRight: 12,
    marginBottom: 2,
    background: active ? "rgba(255,255,255,0.15)" : "transparent",
    borderLeft: active ? `3px solid ${WHITE}` : "3px solid transparent",
    color: active ? WHITE : "rgba(255,255,255,0.6)",
    fontSize: 13, fontWeight: active ? 600 : 400,
    transition: "all 0.2s",
    userSelect: "none",
  }),
  navIcon: {
    display: "flex", alignItems: "center", justifyContent: "center",
    width: 20,
  },
  sidebarFooter: {
    marginTop: "auto",
    padding: "0 1.2rem",
  },
  logoutBtn: {
    width: "100%",
    display: "flex", alignItems: "center", gap: 8,
    padding: "9px 12px",
    background: "rgba(220,38,38,0.15)",
    border: "1px solid rgba(220,38,38,0.3)",
    borderRadius: 10,
    color: "#FCA5A5",
    fontSize: 13, fontWeight: 600,
    cursor: "pointer",
    fontFamily: "'Poppins', sans-serif",
    transition: "background 0.2s",
  },

  // ── Main ──
  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  topbar: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "1rem 1.8rem",
    background: WHITE,
    borderBottom: `1px solid ${BORDER}`,
    boxShadow: "0 2px 12px rgba(13,59,110,0.06)",
  },
  topbarTitle: {
    fontFamily: "'Nunito', sans-serif",
    fontWeight: 800, fontSize: 18,
    color: NAVY, margin: 0,
  },
  topbarSub: {
    fontSize: 12, color: MUTED, margin: 0,
  },
  driverBadge: {
    display: "flex", alignItems: "center", gap: 6,
    background: BG,
    border: `1px solid ${BORDER}`,
    borderRadius: 20,
    padding: "5px 12px",
    fontSize: 12, color: NAVY2, fontWeight: 600,
  },
  content: {
    flex: 1,
    padding: "1.5rem 1.8rem",
    overflowY: "auto",
  },

  // ── Stats ──
  statsRow: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 14,
    marginBottom: 20,
  },
  statCard: (accent) => ({
    background: WHITE,
    borderRadius: 16,
    padding: "1.1rem 1.3rem",
    boxShadow: CARD_SHADOW,
    border: `1px solid ${BORDER}`,
    borderTop: `3px solid ${accent}`,
    display: "flex", flexDirection: "column", gap: 4,
  }),
  statLabel: {
    fontSize: 11, color: MUTED, fontWeight: 600,
    textTransform: "uppercase", letterSpacing: "0.06em",
  },
  statValue: {
    fontFamily: "'Nunito', sans-serif",
    fontSize: 28, fontWeight: 800, color: NAVY, lineHeight: 1,
  },
  statSub: { fontSize: 11, color: MUTED },

  // ── Table card ──
  tableCard: {
    background: WHITE,
    borderRadius: 16,
    boxShadow: CARD_SHADOW,
    border: `1px solid ${BORDER}`,
    overflow: "hidden",
  },
  tableHeader: {
    padding: "1rem 1.4rem",
    borderBottom: `1px solid ${BORDER}`,
    display: "flex", alignItems: "center", justifyContent: "space-between",
  },
  tableTitle: {
    fontFamily: "'Nunito', sans-serif",
    fontWeight: 800, fontSize: 15, color: NAVY, margin: 0,
  },
  table: { width: "100%", borderCollapse: "collapse" },
  th: {
    padding: "10px 14px",
    background: BG,
    fontSize: 11, fontWeight: 700,
    color: NAVY2, textAlign: "left",
    textTransform: "uppercase", letterSpacing: "0.06em",
    borderBottom: `1px solid ${BORDER}`,
  },
  td: {
    padding: "10px 14px",
    borderBottom: `1px solid ${BORDER}`,
    fontSize: 13, color: "#1e293b",
    verticalAlign: "middle",
  },

  // ── Buttons ──
  btn: (color = NAVY2) => ({
    display: "inline-flex", alignItems: "center", gap: 5,
    background: color,
    color: WHITE,
    border: "none",
    padding: "5px 11px",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 11.5, fontWeight: 600,
    fontFamily: "'Poppins', sans-serif",
    marginRight: 4,
    transition: "opacity 0.2s",
  }),
  badgePill: (ok) => ({
    display: "inline-block",
    padding: "3px 10px",
    borderRadius: 20,
    fontSize: 11, fontWeight: 600,
    background: ok ? "#dcfce7" : "#eff6ff",
    color: ok ? "#15803d" : "#1d4ed8",
    border: `1px solid ${ok ? "#bbf7d0" : "#bfdbfe"}`,
  }),

  // ── Map card ──
  mapCard: {
    background: WHITE,
    borderRadius: 16,
    boxShadow: CARD_SHADOW,
    border: `1px solid ${BORDER}`,
    overflow: "hidden",
  },
  mapHeader: {
    padding: "1rem 1.4rem",
    borderBottom: `1px solid ${BORDER}`,
  },
};

// ── Nav items ──────────────────────────────────────────────────────────────────
const NAV = [
  {
    key: "peta", label: "Peta Warga",
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>,
  },
  {
    key: "warga", label: "Data Warga",
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  },
  {
    key: "tugas", label: "Tugas Saya",
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
export default function Transporter() {
  const [tab, setTab]   = useState("peta");
  const [data, setData] = useState({ warga: [], tugas: [] });
  const [myId, setMyId] = useState(null);

  const fetchAll = async (tid) => {
    const { data: w } = await supabase.from("warga").select("*, pembayaran(status)");
    const { data: t } = await supabase.from("pengangkutan").select("*, warga(*)").eq("transporter_id", tid || myId);
    setData({ warga: w || [], tugas: t || [] });
  };

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) { setMyId(user.id); fetchAll(user.id); }
    });
  }, []);

  const handleAction = async (id, status) => {
    await supabase.from("pengangkutan").update({ status }).eq("id", id);
    fetchAll();
  };

  const ambilTugas = async (wargaId) => {
    await supabase.from("pengangkutan").insert({ warga_id: wargaId, transporter_id: myId, status: "proses" });
    fetchAll();
  };

  const openRoute = (loc) => {
    const p = parseLocation(loc);
    if (p) window.open(`https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`, "_blank");
    else alert("Lokasi tidak tersedia");
  };

  const logout = () => { supabase.auth.signOut(); window.location.href = "/"; };

  const selesaiCount = data.tugas.filter(t => t.status === "selesai").length;
  const prosesCount  = data.tugas.filter(t => t.status === "proses").length;

  const activeNav = NAV.find(n => n.key === tab);

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=Poppins:wght@400;500;600&display=swap" rel="stylesheet" />

      <div style={s.page}>

        {/* ── SIDEBAR ── */}
        <aside style={s.sidebar}>
          <div style={s.sidebarBrand}>
            <div style={s.brandIconBox}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
            </div>
            <div>
              <p style={s.brandName}>MyApp</p>
              <p style={s.brandSub}>Driver Panel</p>
            </div>
          </div>

          <nav>
            {NAV.map(n => (
              <div key={n.key} style={s.navItem(tab === n.key)} onClick={() => setTab(n.key)}>
                <span style={s.navIcon}>{n.icon}</span>
                {n.label}
              </div>
            ))}
          </nav>

          <div style={s.sidebarFooter}>
            <button onClick={logout} style={s.logoutBtn}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              Logout
            </button>
          </div>
        </aside>

        {/* ── MAIN ── */}
        <div style={s.main}>

          {/* Topbar */}
          <header style={s.topbar}>
            <div>
              <h1 style={s.topbarTitle}>{activeNav?.label || "Driver"}</h1>
              <p style={s.topbarSub}>Kelola rute dan tugas pengangkutan</p>
            </div>
            <div style={s.driverBadge}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
              Driver
            </div>
          </header>

          <div style={s.content}>

            {/* ── Stats ── */}
            <div style={s.statsRow}>
              <div style={s.statCard(GREEN)}>
                <span style={s.statLabel}>Tugas Selesai</span>
                <span style={s.statValue}>{selesaiCount}</span>
                <span style={s.statSub}>dari {data.tugas.length} total tugas</span>
              </div>
              <div style={s.statCard(BLUE)}>
                <span style={s.statLabel}>Sedang Proses</span>
                <span style={s.statValue}>{prosesCount}</span>
                <span style={s.statSub}>tugas aktif saat ini</span>
              </div>
            </div>

            {/* ── PETA ── */}
            {tab === "peta" && (
              <div style={s.mapCard}>
                <div style={s.mapHeader}>
                  <p style={s.tableTitle}>Peta Sebaran Warga</p>
                </div>
                <div style={{ padding: "1rem" }}>
                  <Map data={data.warga} />
                </div>
              </div>
            )}

            {/* ── WARGA ── */}
            {tab === "warga" && (
              <div style={s.tableCard}>
                <div style={s.tableHeader}>
                  <p style={s.tableTitle}>Daftar Warga</p>
                  <span style={{ fontSize: 12, color: MUTED }}>{data.warga.length} data</span>
                </div>
                <table style={s.table}>
                  <thead>
                    <tr>
                      <th style={s.th}>#</th>
                      <th style={s.th}>Nama</th>
                      <th style={s.th}>Alamat</th>
                      <th style={s.th}>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.warga.map((w, i) => (
                      <tr key={w.id}>
                        <td style={{ ...s.td, color: MUTED, width: 40 }}>{i + 1}</td>
                        <td style={s.td}><strong>{w.nama}</strong></td>
                        <td style={{ ...s.td, color: MUTED }}>{w.alamat}</td>
                        <td style={s.td}>
                          <button onClick={() => ambilTugas(w.id)} style={s.btn(GREEN)}>
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14"/><path d="M5 12l7 7 7-7"/></svg>
                            Ambil
                          </button>
                          <button onClick={() => openRoute(w.location)} style={s.btn(BLUE)}>
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
                            Rute
                          </button>
                        </td>
                      </tr>
                    ))}
                    {data.warga.length === 0 && (
                      <tr><td colSpan={4} style={{ ...s.td, textAlign: "center", color: MUTED, padding: "2rem" }}>Tidak ada data</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {/* ── TUGAS ── */}
            {tab === "tugas" && (
              <div style={s.tableCard}>
                <div style={s.tableHeader}>
                  <p style={s.tableTitle}>Tugas Saya</p>
                  <span style={{ fontSize: 12, color: MUTED }}>{data.tugas.length} tugas</span>
                </div>
                <table style={s.table}>
                  <thead>
                    <tr>
                      <th style={s.th}>#</th>
                      <th style={s.th}>Warga</th>
                      <th style={s.th}>Status</th>
                      <th style={s.th}>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.tugas.map((t, i) => (
                      <tr key={t.id}>
                        <td style={{ ...s.td, color: MUTED, width: 40 }}>{i + 1}</td>
                        <td style={s.td}><strong>{t.warga?.nama}</strong></td>
                        <td style={s.td}>
                          <span style={s.badgePill(t.status === "selesai")}>
                            {t.status === "selesai" ? "✓ Selesai" : "⏳ Proses"}
                          </span>
                        </td>
                        <td style={s.td}>
                          {t.status === "proses" && (
                            <button onClick={() => handleAction(t.id, "selesai")} style={s.btn(GREEN)}>
                              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                              Selesai
                            </button>
                          )}
                          <button onClick={() => openRoute(t.warga?.location)} style={s.btn(BLUE)}>
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
                            Rute
                          </button>
                        </td>
                      </tr>
                    ))}
                    {data.tugas.length === 0 && (
                      <tr><td colSpan={4} style={{ ...s.td, textAlign: "center", color: MUTED, padding: "2rem" }}>Belum ada tugas</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}

          </div>
        </div>
      </div>
    </>
  );
}