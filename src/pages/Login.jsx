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
  // --- LEFT PANEL (biru laut) ---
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
  featureList: { width: "100%" },
  featureItem: {
    display: "flex", alignItems: "center", gap: 10,
    marginBottom: 12,
  },
  featureDot: {
    width: 32, height: 32,
    borderRadius: 10,
    background: "rgba(255,255,255,0.12)",
    display: "flex", alignItems: "center", justifyContent: "center",
    flexShrink: 0,
    border: "1px solid rgba(255,255,255,0.15)",
  },
  featureText: {
    fontSize: 12,
    color: "rgba(255,255,255,0.8)",
    lineHeight: 1.4,
  },
  // --- RIGHT PANEL (putih) ---
  rightPanel: {
    flex: 1,
    background: "#ffffff",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "2.2rem 2rem",
  },
  formTitle: {
    fontFamily: "'Nunito', sans-serif",
    fontSize: 22, fontWeight: 800,
    color: "#0D3B6E",
    margin: "0 0 0.2rem",
  },
  formSub: {
    fontSize: 13,
    color: "#6B8AAA",
    margin: "0 0 1.6rem",
  },
  badgeRow: { display: "flex", gap: 6, marginBottom: "1.4rem" },
  badge: {
    display: "flex", alignItems: "center", gap: 4,
    background: "#EBF4FF",
    border: "1px solid #C2D9F0",
    borderRadius: 20,
    padding: "4px 9px",
    fontSize: 10.5,
    color: "#1A5C9E",
  },
  fieldGroup: { marginBottom: "1rem" },
  label: {
    display: "block",
    fontSize: 11.5, fontWeight: 600,
    color: "#0D3B6E",
    marginBottom: 5,
    letterSpacing: "0.04em",
  },
  fieldWrap: { position: "relative", display: "flex", alignItems: "center" },
  fieldIcon: {
    position: "absolute", left: 13,
    color: "#5B9BD5",
    display: "flex", alignItems: "center",
    pointerEvents: "none",
  },
  input: {
    width: "100%",
    padding: "11px 13px 11px 40px",
    borderRadius: 12,
    border: "1.5px solid #D1E4F5",
    background: "#F4F9FF",
    fontFamily: "'Poppins', sans-serif",
    fontSize: 13.5,
    color: "#0D3B6E",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  },
  forgotWrap: { textAlign: "right", marginTop: -4, marginBottom: 4 },
  forgotLink: {
    fontSize: 11.5,
    color: "#1A6DB5",
    textDecoration: "none",
    borderBottom: "1px solid rgba(26,109,181,0.3)",
  },
  button: {
    width: "100%",
    padding: "13px",
    border: "none",
    borderRadius: 12,
    background: "#0D3B6E",
    color: "#fff",
    fontFamily: "'Nunito', sans-serif",
    fontSize: 15, fontWeight: 800,
    cursor: "pointer",
    marginTop: "0.3rem",
    letterSpacing: "0.02em",
    transition: "background 0.2s, transform 0.15s",
  },
  buttonDisabled: { opacity: 0.6, cursor: "not-allowed" },
  errorMsg: {
    marginTop: 10,
    background: "#FFF0F0",
    border: "1px solid #FFCDD0",
    color: "#C0392B",
    borderRadius: 10,
    padding: "8px 12px",
    fontSize: 12.5,
    display: "flex", alignItems: "center", gap: 6,
  },
  divider: {
    display: "flex", alignItems: "center", gap: 8,
    margin: "1.1rem 0",
    fontSize: 11.5, color: "#A8C4DC",
  },
  dividerLine: { flex: 1, height: 1, background: "#D1E4F5" },
  registerWrap: { textAlign: "center", fontSize: 12.5, color: "#6B8AAA" },
  registerLink: {
    color: "#0D3B6E", fontWeight: 700,
    textDecoration: "none",
    borderBottom: "1.5px solid rgba(13,59,110,0.25)",
  },
};

const features = [
  {
    text: "Keamanan data berlapis enkripsi SSL",
    icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  },
  {
    text: "Akses kapan saja, 24 jam penuh",
    icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  },
  {
    text: "Ribuan pengguna aktif setiap hari",
    icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  },
];

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    setErrorMsg("");
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) { setErrorMsg(error.message || "Login gagal"); return; }
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setErrorMsg(err.message || "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => e.key === "Enter" && login();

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
            <p style={styles.brandSub}>Platform manajemen terpadu</p>

            <div style={styles.featureList}>
              {features.map((f, i) => (
                <div key={i} style={styles.featureItem}>
                  <div style={styles.featureDot}>{f.icon}</div>
                  <p style={{ ...styles.featureText, margin: 0 }}>{f.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — putih */}
          <div style={styles.rightPanel}>
            <h2 style={styles.formTitle}>Masuk Akun</h2>
            <p style={styles.formSub}>Selamat datang kembali!</p>

            <div style={styles.badgeRow}>
              <span style={styles.badge}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                Aman
              </span>
              <span style={styles.badge}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                Terverifikasi
              </span>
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
                <input value={email} onChange={(e) => setEmail(e.target.value)} onKeyDown={handleKey}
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
                <input value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={handleKey}
                  placeholder="••••••••" type="password" style={styles.input} />
              </div>
            </div>

            <div style={styles.forgotWrap}>
              <Link to="/forgot-password" style={styles.forgotLink}>Lupa password?</Link>
            </div>

            <button onClick={login} disabled={loading}
              style={{ ...styles.button, ...(loading ? styles.buttonDisabled : {}) }}>
              {loading ? "Memproses..." : "Masuk Sekarang →"}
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

            <p style={{ ...styles.registerWrap, margin: 0 }}>
              Belum punya akun?{" "}
              <Link to="/register" style={styles.registerLink}>Daftar di sini</Link>
            </p>
          </div>

        </div>
      </div>
    </>
  );
}