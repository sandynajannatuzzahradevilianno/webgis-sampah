import { useState } from "react";
import { supabase } from "../lib/supabase";
import { Link, useNavigate } from "react-router-dom";

const styles = {
  wrapper: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem",
    background: "#EBF4FF",
    fontFamily: "'Poppins', sans-serif",
  },
  container: {
    display: "flex",
    width: "100%",
    maxWidth: 820,
    borderRadius: 24,
    overflow: "hidden",
    boxShadow: "0 20px 60px rgba(13,59,110,0.18)",
  },
  // --- LEFT PANEL ---
  leftPanel: {
    width: "42%",
    background: "#0D3B6E",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "2.5rem 1.8rem",
    position: "relative",
    overflow: "hidden",
    flexShrink: 0,
  },
  brandIcon: {
    width: 56, height: 56,
    background: "rgba(255,255,255,0.15)",
    borderRadius: 16,
    display: "flex", alignItems: "center", justifyContent: "center",
    margin: "0 auto 1rem",
    border: "1px solid rgba(255,255,255,0.2)",
  },
  brandTitle: {
    fontFamily: "'Nunito', sans-serif",
    fontSize: 20, fontWeight: 800,
    color: "#ffffff",
    textAlign: "center",
    margin: "0 0 0.3rem",
  },
  brandSub: {
    fontSize: 12,
    color: "rgba(255,255,255,0.6)",
    textAlign: "center",
    margin: "0 0 2rem",
  },
  stepList: { width: "100%" },
  stepItem: {
    display: "flex", alignItems: "flex-start", gap: 10,
    marginBottom: 14,
  },
  stepNum: {
    width: 28, height: 28,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.15)",
    border: "1px solid rgba(255,255,255,0.2)",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 11, fontWeight: 700, color: "#fff",
    flexShrink: 0, marginTop: 1,
  },
  stepLabel: { fontSize: 12, fontWeight: 600, color: "#fff", margin: "0 0 2px" },
  stepDesc: { fontSize: 11, color: "rgba(255,255,255,0.55)", margin: 0 },
  // --- RIGHT PANEL ---
  rightPanel: {
    flex: 1,
    background: "#ffffff",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "2rem 2rem",
  },
  formTitle: {
    fontFamily: "'Nunito', sans-serif",
    fontSize: 22, fontWeight: 800,
    color: "#0D3B6E", margin: "0 0 0.2rem",
  },
  formSub: { fontSize: 13, color: "#6B8AAA", margin: "0 0 1.4rem" },
  fieldGroup: { marginBottom: "0.85rem" },
  label: {
    display: "block", fontSize: 11.5, fontWeight: 600,
    color: "#0D3B6E", marginBottom: 5, letterSpacing: "0.04em",
  },
  fieldWrap: { position: "relative", display: "flex", alignItems: "center" },
  fieldIcon: {
    position: "absolute", left: 13, color: "#5B9BD5",
    display: "flex", alignItems: "center", pointerEvents: "none",
  },
  input: {
    width: "100%", padding: "11px 13px 11px 40px",
    borderRadius: 12, border: "1.5px solid #D1E4F5",
    background: "#F4F9FF", fontFamily: "'Poppins', sans-serif",
    fontSize: 13.5, color: "#0D3B6E", outline: "none", boxSizing: "border-box",
    transition: "border-color 0.2s",
  },
  roleGrid: {
    display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 7,
    marginBottom: "0.85rem",
  },
  roleBtn: {
    padding: "9px 6px", borderRadius: 10,
    border: "1.5px solid #D1E4F5", background: "#F4F9FF",
    fontFamily: "'Poppins', sans-serif", fontSize: 11.5,
    color: "#6B8AAA", cursor: "pointer", textAlign: "center",
    transition: "all 0.15s",
  },
  roleBtnActive: {
    borderColor: "#0D3B6E", background: "#EBF4FF",
    color: "#0D3B6E", fontWeight: 600,
  },
  roleIcon: { fontSize: 16, marginBottom: 3 },
  button: {
    width: "100%", padding: "13px", border: "none", borderRadius: 12,
    background: "#0D3B6E", color: "#fff",
    fontFamily: "'Nunito', sans-serif", fontSize: 15, fontWeight: 800,
    cursor: "pointer", marginTop: "0.5rem", letterSpacing: "0.02em",
    transition: "opacity 0.15s",
  },
  buttonDisabled: { opacity: 0.6, cursor: "not-allowed" },
  errorMsg: {
    marginTop: 10, background: "#FFF0F0",
    border: "1px solid #FFCDD0", color: "#C0392B",
    borderRadius: 10, padding: "8px 12px", fontSize: 12.5,
    display: "flex", alignItems: "center", gap: 6,
  },
  divider: {
    display: "flex", alignItems: "center", gap: 8,
    margin: "1rem 0 0.8rem", fontSize: 11.5, color: "#A8C4DC",
  },
  dividerLine: { flex: 1, height: 1, background: "#D1E4F5" },
  loginWrap: { textAlign: "center", fontSize: 12.5, color: "#6B8AAA" },
  loginLink: {
    color: "#0D3B6E", fontWeight: 700, textDecoration: "none",
    borderBottom: "1.5px solid rgba(13,59,110,0.25)",
  },
};

const roles = [
  { value: "warga", label: "Warga", icon: "🏘️" },
  { value: "transporter", label: "Transporter", icon: "🚛" },
  { value: "admin", label: "Admin", icon: "🛡️" },
];

const steps = [
  { label: "Isi data diri", desc: "Nama, email, dan password kamu" },
  { label: "Pilih peran", desc: "Warga, Transporter, atau Admin" },
  { label: "Akun siap digunakan", desc: "Masuk dan nikmati semua fitur" },
];

export default function Register() {
  const [form, setForm] = useState({ nama: "", email: "", password: "", role: "warga" });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    if (!form.nama || !form.email || !form.password) {
      setErrorMsg("Semua field wajib diisi");
      return;
    }
    setErrorMsg("");
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({ email: form.email, password: form.password });
      if (error) { setErrorMsg(error.message); return; }

      const { error: pError } = await supabase.from("profiles").insert([
        { id: data.user.id, nama: form.nama, role: form.role },
      ]);
      if (pError) { setErrorMsg("Gagal simpan profil"); return; }

      navigate("/login");
    } catch (err) {
      setErrorMsg(err.message || "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=Poppins:wght@400;500;600&display=swap" rel="stylesheet" />

      <div style={styles.wrapper}>
        <div style={styles.container}>

          {/* LEFT — biru laut */}
          <div style={styles.leftPanel}>
            <div style={styles.brandIcon}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22" fill="none" stroke="white" strokeWidth="1.5"/>
              </svg>
            </div>
            <p style={styles.brandTitle}>MyApp</p>
            <p style={styles.brandSub}>Daftar dan mulai sekarang</p>

            <div style={styles.stepList}>
              {steps.map((s, i) => (
                <div key={i} style={styles.stepItem}>
                  <div style={styles.stepNum}>{i + 1}</div>
                  <div>
                    <p style={styles.stepLabel}>{s.label}</p>
                    <p style={styles.stepDesc}>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Wave decoration */}
            <svg style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}
              viewBox="0 0 260 40" preserveAspectRatio="none" height="40">
              <path d="M0,25 Q65,5 130,25 T260,25 L260,40 L0,40 Z" fill="rgba(255,255,255,0.06)"/>
              <path d="M0,32 Q65,15 130,32 T260,32 L260,40 L0,40 Z" fill="rgba(255,255,255,0.05)"/>
            </svg>
          </div>

          {/* RIGHT — putih */}
          <div style={styles.rightPanel}>
            <h2 style={styles.formTitle}>Buat Akun Baru</h2>
            <p style={styles.formSub}>Lengkapi data di bawah untuk mendaftar</p>

            {/* Nama */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Nama Lengkap</label>
              <div style={styles.fieldWrap}>
                <span style={styles.fieldIcon}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                </span>
                <input value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })}
                  placeholder="Nama lengkap kamu" type="text" style={styles.input} />
              </div>
            </div>

            {/* Email */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Email</label>
              <div style={styles.fieldWrap}>
                <span style={styles.fieldIcon}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </span>
                <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="email@contoh.com" type="email" style={styles.input} />
              </div>
            </div>

            {/* Password */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Password</label>
              <div style={styles.fieldWrap}>
                <span style={styles.fieldIcon}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                </span>
                <input value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Min. 8 karakter" type="password" style={styles.input} />
              </div>
            </div>

            {/* Role selector */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Peran Akun</label>
              <div style={styles.roleGrid}>
                {roles.map((r) => (
                  <button key={r.value} onClick={() => setForm({ ...form, role: r.value })}
                    style={{ ...styles.roleBtn, ...(form.role === r.value ? styles.roleBtnActive : {}) }}>
                    <div style={styles.roleIcon}>{r.icon}</div>
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handleRegister} disabled={loading}
              style={{ ...styles.button, ...(loading ? styles.buttonDisabled : {}) }}>
              {loading ? "Mendaftarkan..." : "Daftar Sekarang →"}
            </button>

            {errorMsg && (
              <div style={styles.errorMsg}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                {errorMsg}
              </div>
            )}

            <div style={styles.divider}>
              <div style={styles.dividerLine} /> atau <div style={styles.dividerLine} />
            </div>

            <p style={{ ...styles.loginWrap, margin: 0 }}>
              Sudah punya akun?{" "}
              <Link to="/login" style={styles.loginLink}>Masuk di sini</Link>
            </p>
          </div>

        </div>
      </div>
    </>
  );
}