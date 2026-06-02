import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import Map from "../components/Map";

// ─── THEME (selaras Login.jsx, Admin.jsx, Transporter.jsx) ───────────────────
const NAVY        = "#0D3B6E";
const NAVY2       = "#1A5C9E";
const BG          = "#EBF4FF";
const BORDER      = "#D1E4F5";
const MUTED       = "#6B8AAA";
const WHITE       = "#ffffff";
const GREEN       = "#16a34a";
const AMBER       = "#f59e0b";
const PURPLE      = "#7c3aed";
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
  topbarSub: { fontSize: 12, color: MUTED, margin: 0 },
  wargaBadge: {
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

  // ── Two-column grid ──
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 16,
  },

  // ── Card ──
  card: {
    background: WHITE,
    borderRadius: 16,
    boxShadow: CARD_SHADOW,
    border: `1px solid ${BORDER}`,
    overflow: "hidden",
    marginBottom: 16,
  },
  cardHeader: (accent = NAVY) => ({
    padding: "0.85rem 1.2rem",
    borderBottom: `1px solid ${BORDER}`,
    borderTop: `3px solid ${accent}`,
    display: "flex", alignItems: "center", gap: 8,
  }),
  cardTitle: {
    fontFamily: "'Nunito', sans-serif",
    fontWeight: 800, fontSize: 14,
    color: NAVY, margin: 0,
  },
  cardBody: { padding: "1.2rem" },

  // ── Form fields ──
  label: {
    display: "block",
    fontSize: 11.5, fontWeight: 600,
    color: NAVY,
    marginBottom: 5,
    letterSpacing: "0.04em",
  },
  fieldWrap: { position: "relative", display: "flex", alignItems: "center", marginBottom: 10 },
  fieldIcon: {
    position: "absolute", left: 13,
    color: "#5B9BD5",
    display: "flex", alignItems: "center",
    pointerEvents: "none",
  },
  input: {
    width: "100%",
    padding: "10px 12px 10px 38px",
    borderRadius: 10,
    border: `1.5px solid ${BORDER}`,
    background: BG,
    fontFamily: "'Poppins', sans-serif",
    fontSize: 13,
    color: NAVY,
    outline: "none",
    boxSizing: "border-box",
  },

  // ── Buttons ──
  btn: (color = NAVY2, full = true) => ({
    display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
    background: color,
    color: WHITE,
    border: "none",
    padding: "10px 14px",
    borderRadius: 10,
    cursor: "pointer",
    fontSize: 13, fontWeight: 600,
    fontFamily: "'Poppins', sans-serif",
    width: full ? "100%" : "auto",
    marginBottom: 8,
    transition: "opacity 0.2s",
  }),

  // ── History items ──
  historyItem: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "8px 0",
    borderBottom: `1px solid ${BORDER}`,
    fontSize: 13,
  },
  badgePill: (color, bg, border) => ({
    display: "inline-block",
    padding: "3px 10px",
    borderRadius: 20,
    fontSize: 11, fontWeight: 600,
    background: bg,
    color: color,
    border: `1px solid ${border}`,
  }),
};

// ── Nav items ──────────────────────────────────────────────────────────────────
const NAV = [
  {
    key: "profil", label: "Profil & Lokasi",
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  },
  {
    key: "aksi", label: "Aksi & Layanan",
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>,
  },
  {
    key: "riwayat", label: "Riwayat",
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
export default function Warga() {
  const [tab, setTab]     = useState("profil");
  const [warga, setWarga] = useState(null);
  const [latLng, setLatLng] = useState(null);
  const [form, setForm]   = useState({ nama: "", alamat: "", jenis: "", berat: "" });
  const [history, setHistory] = useState({ sampah: [], bayar: [], angkut: [] });

  const refresh = async (id) => {
    const s1 = await supabase.from("sampah").select("*").eq("warga_id", id);
    const b  = await supabase.from("pembayaran").select("*").eq("warga_id", id);
    const a  = await supabase.from("pengangkutan").select("*").eq("warga_id", id);
    setHistory({ sampah: s1.data || [], bayar: b.data || [], angkut: a.data || [] });
  };

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        supabase.from("warga").select("*").eq("user_id", user.id).maybeSingle()
          .then(({ data }) => {
            if (data) {
              setWarga(data);
              setForm(f => ({ ...f, nama: data.nama, alamat: data.alamat }));
              refresh(data.id);
            }
          });
      }
    });
  }, []);

  const saveProfile = async () => {
    if (!latLng) return alert("Pilih lokasi pada peta!");
    const user = (await supabase.auth.getUser()).data.user;
    const payload = {
      user_id: user.id,
      nama: form.nama,
      alamat: form.alamat,
      location: `POINT(${latLng.lng} ${latLng.lat})`,
    };
    const { data } = warga
      ? await supabase.from("warga").update(payload).eq("id", warga.id).select().single()
      : await supabase.from("warga").insert(payload).select().single();
    if (data) { setWarga(data); alert("Profil disimpan!"); refresh(data.id); }
  };

  const addData = async (table, payload) => {
    if (!warga) return alert("Simpan profil dulu!");
    await supabase.from(table).insert({ warga_id: warga.id, ...payload });
    alert("Berhasil!");
    refresh(warga.id);
  };

  const logout = () => { supabase.auth.signOut(); window.location.href = "/"; };

  const activeNav = NAV.find(n => n.key === tab);

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=Poppins:wght@400;500;600&display=swap" rel="stylesheet" />

      <div style={s.page}>

        {/* ── SIDEBAR ── */}
        <aside style={s.sidebar}>
          <div style={s.sidebarBrand}>
            <div style={s.brandIconBox}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22" fill="none" stroke="white" strokeWidth="1.5"/>
              </svg>
            </div>
            <div>
              <p style={s.brandName}>MyApp</p>
              <p style={s.brandSub}>Portal Warga</p>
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
              <h1 style={s.topbarTitle}>{activeNav?.label}</h1>
              <p style={s.topbarSub}>
                {warga ? `Halo, ${warga.nama}` : "Lengkapi profil Anda terlebih dahulu"}
              </p>
            </div>
            <div style={s.wargaBadge}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              Warga
            </div>
          </header>

          <div style={s.content}>

            {/* ── PROFIL & LOKASI ── */}
            {tab === "profil" && (
              <div style={s.grid}>
                <div>
                  <div style={s.card}>
                    <div style={s.cardHeader(NAVY)}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={NAVY2} strokeWidth="2" strokeLinecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                      <p style={s.cardTitle}>Data Diri</p>
                    </div>
                    <div style={s.cardBody}>
                      <label style={s.label}>Nama Lengkap</label>
                      <div style={s.fieldWrap}>
                        <span style={s.fieldIcon}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>
                        <input style={s.input} placeholder="Nama lengkap" value={form.nama}
                          onChange={e => setForm({ ...form, nama: e.target.value })} />
                      </div>

                      <label style={s.label}>Alamat</label>
                      <div style={s.fieldWrap}>
                        <span style={s.fieldIcon}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg></span>
                        <input style={s.input} placeholder="Alamat lengkap" value={form.alamat}
                          onChange={e => setForm({ ...form, alamat: e.target.value })} />
                      </div>

                      <button onClick={saveProfile} style={s.btn(NAVY)}>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
                        Simpan Profil & Lokasi
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <div style={s.card}>
                    <div style={s.cardHeader(NAVY2)}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={NAVY2} strokeWidth="2" strokeLinecap="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/></svg>
                      <p style={s.cardTitle}>Pilih Lokasi di Peta</p>
                    </div>
                    <div style={{ padding: "0.8rem" }}>
                      <Map setLatLng={setLatLng} selectedMarker={latLng} />
                      {latLng && (
                        <p style={{ fontSize: 11, color: MUTED, marginTop: 6, textAlign: "center" }}>
                          📍 {latLng.lat.toFixed(5)}, {latLng.lng.toFixed(5)}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── AKSI & LAYANAN ── */}
            {tab === "aksi" && (
              <div style={s.grid}>
                {/* Kirim Sampah */}
                <div style={s.card}>
                  <div style={s.cardHeader(GREEN)}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={GREEN} strokeWidth="2" strokeLinecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
                    <p style={s.cardTitle}>Data Sampah</p>
                  </div>
                  <div style={s.cardBody}>
                    <label style={s.label}>Jenis Sampah</label>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
                      {[
                        { label: "🍃 Organik",    value: "Organik" },
                        { label: "🧴 Plastik",    value: "Plastik" },
                        { label: "📄 Kertas",     value: "Kertas" },
                        { label: "🥫 Logam",      value: "Logam" },
                        { label: "🔌 Elektronik", value: "Elektronik" },
                        { label: "🧪 B3",         value: "B3" },
                        { label: "🪣 Lainnya",    value: "Lainnya" },
                      ].map(opt => {
                        const active = form.jenis === opt.value;
                        return (
                          <button
                            key={opt.value}
                            onClick={() => setForm({ ...form, jenis: active ? "" : opt.value })}
                            style={{
                              padding: "6px 13px",
                              borderRadius: 20,
                              border: `1.5px solid ${active ? GREEN : BORDER}`,
                              background: active ? "#dcfce7" : BG,
                              color: active ? "#15803d" : MUTED,
                              fontSize: 12, fontWeight: active ? 700 : 500,
                              cursor: "pointer",
                              fontFamily: "'Poppins', sans-serif",
                              transition: "all 0.15s",
                            }}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                    {form.jenis === "Lainnya" && (
                      <div style={s.fieldWrap}>
                        <span style={s.fieldIcon}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg></span>
                        <input style={s.input} placeholder="Tulis jenis sampah..."
                          onChange={e => setForm({ ...form, jenis: e.target.value })} />
                      </div>
                    )}

                    <label style={s.label}>Berat (kg)</label>
                    <div style={s.fieldWrap}>
                      <span style={s.fieldIcon}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg></span>
                      <input style={s.input} placeholder="0.0" type="number"
                        onChange={e => setForm({ ...form, berat: e.target.value })} />
                    </div>

                    <button onClick={() => addData("sampah", { jenis: form.jenis, berat: form.berat })} style={s.btn(GREEN)}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                      Kirim Data Sampah
                    </button>
                  </div>
                </div>

                {/* Layanan */}
                <div>
                  <div style={s.card}>
                    <div style={s.cardHeader(AMBER)}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={AMBER} strokeWidth="2" strokeLinecap="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                      <p style={s.cardTitle}>Request Pengangkutan</p>
                    </div>
                    <div style={s.cardBody}>
                      <p style={{ fontSize: 12, color: MUTED, marginTop: 0 }}>
                        Ajukan permintaan pengangkutan sampah ke petugas terdekat.
                      </p>
                      <button onClick={() => addData("pengangkutan", { status: "Menunggu" })} style={s.btn(AMBER)}>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                        Ajukan Pengangkutan
                      </button>
                    </div>
                  </div>

                  <div style={s.card}>
                    <div style={s.cardHeader(PURPLE)}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={PURPLE} strokeWidth="2" strokeLinecap="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
                      <p style={s.cardTitle}>Bayar Iuran</p>
                    </div>
                    <div style={s.cardBody}>
                      <p style={{ fontSize: 12, color: MUTED, marginTop: 0 }}>
                        Lakukan pembayaran iuran kebersihan bulanan Anda.
                      </p>
                      <button onClick={() => addData("pembayaran", { status: "sudah", tanggal: new Date() })} style={s.btn(PURPLE)}>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
                        Bayar Iuran Sekarang
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── RIWAYAT ── */}
            {tab === "riwayat" && (
              <div style={s.grid}>
                {/* Pengangkutan */}
                <div style={s.card}>
                  <div style={s.cardHeader(AMBER)}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={AMBER} strokeWidth="2" strokeLinecap="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                    <p style={s.cardTitle}>Riwayat Pengangkutan</p>
                  </div>
                  <div style={s.cardBody}>
                    {history.angkut.length === 0 && (
                      <p style={{ color: MUTED, fontSize: 13, textAlign: "center", padding: "1rem 0" }}>Belum ada riwayat</p>
                    )}
                    {history.angkut.map(a => (
                      <div key={a.id} style={s.historyItem}>
                        <span style={{ fontSize: 13, color: "#1e293b" }}>
                          {a.transporter_id ? "Ada Petugas" : "Menunggu Petugas"}
                        </span>
                        <span style={s.badgePill(
                          a.status === "selesai" ? "#15803d" : "#c2410c",
                          a.status === "selesai" ? "#dcfce7" : "#fff7ed",
                          a.status === "selesai" ? "#bbf7d0" : "#fed7aa",
                        )}>
                          {a.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pembayaran */}
                <div style={s.card}>
                  <div style={s.cardHeader(PURPLE)}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={PURPLE} strokeWidth="2" strokeLinecap="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
                    <p style={s.cardTitle}>Riwayat Pembayaran</p>
                  </div>
                  <div style={s.cardBody}>
                    {history.bayar.length === 0 && (
                      <p style={{ color: MUTED, fontSize: 13, textAlign: "center", padding: "1rem 0" }}>Belum ada riwayat</p>
                    )}
                    {history.bayar.map(b => (
                      <div key={b.id} style={s.historyItem}>
                        <span style={{ fontSize: 13, color: MUTED }}>
                          {new Date(b.tanggal).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                        </span>
                        <span style={s.badgePill(
                          b.status === "sudah" ? "#15803d" : "#1d4ed8",
                          b.status === "sudah" ? "#dcfce7" : "#eff6ff",
                          b.status === "sudah" ? "#bbf7d0" : "#bfdbfe",
                        )}>
                          {b.status === "sudah" ? "✓ Lunas" : "Belum"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </>
  );
}