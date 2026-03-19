import { useState } from "react";

const AUTH_KEY = "lingua-auth";

export function isAuthenticated() {
  return window.localStorage.getItem(AUTH_KEY) === "1";
}

export function logout() {
  window.localStorage.removeItem(AUTH_KEY);
}

export default function LoginScreen({ t, isMobile, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [focused, setFocused] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    window.localStorage.setItem(AUTH_KEY, "1");
    onLogin();
  };

  const inputStyle = (field) => ({
    width: "100%",
    padding: "12px 16px",
    fontSize: 14,
    fontFamily: "var(--font-body)",
    background: focused === field ? t.bg : t.surface2,
    border: `1px solid ${focused === field ? t.accent + "80" : t.border}`,
    borderRadius: 8,
    color: t.text,
    outline: "none",
    transition:
      "border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease",
    boxShadow: focused === field ? `0 0 0 3px ${t.accent}15` : "none",
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        background: t.bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: isMobile ? "24px 20px" : 32,
        transition: "background 0.4s ease",
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          marginBottom: 40,
          animation: "fadeUp 0.5s ease forwards",
          opacity: 0,
        }}
      >
        <img
          src="/expertise-logo.png"
          alt="Expertise"
          style={{
            width: 200,
            objectFit: "contain",
            filter: `drop-shadow(0 4px 16px ${t.accent}30)`,
          }}
        />
      </div>

      {/* Card */}
      <form
        style={{
          background: t.surface,
          border: `1px solid ${t.border}`,
          borderRadius: 12,
          boxShadow: t.shadow,
          padding: isMobile ? "28px 24px 32px" : "36px 32px 40px",
          width: "100%",
          maxWidth: 380,
          animation: "fadeUp 0.5s ease 0.08s forwards",
          opacity: 0,
        }}
        onSubmit={handleSubmit}
      >
        <div style={{ marginBottom: 28, textAlign: "center" }}>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: isMobile ? 24 : 28,
              fontWeight: 400,
              color: t.text,
              marginBottom: 8,
              lineHeight: 1.2,
            }}
          >
            Welcome back
          </h1>
          <p style={{ fontSize: 13, color: t.textDim, lineHeight: 1.5 }}>
            Sign in to continue your practice
          </p>
        </div>

        {/* Email */}
        <div style={{ marginBottom: 16 }}>
          <label
            style={{
              fontSize: 10,
              color: focused === "email" ? t.accent : t.textDim,
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.12em",
              marginBottom: 8,
              display: "block",
              transition: "color 0.2s ease",
            }}
          >
            EMAIL
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            onFocus={() => setFocused("email")}
            onBlur={() => setFocused(null)}
            placeholder="you@example.com"
            style={inputStyle("email")}
            autoComplete="email"
          />
        </div>

        {/* Password */}
        <div style={{ marginBottom: 8 }}>
          <label
            style={{
              fontSize: 10,
              color: focused === "password" ? t.accent : t.textDim,
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.12em",
              marginBottom: 8,
              display: "block",
              transition: "color 0.2s ease",
            }}
          >
            PASSWORD
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            onFocus={() => setFocused("password")}
            onBlur={() => setFocused(null)}
            placeholder="Enter your password"
            style={inputStyle("password")}
            autoComplete="current-password"
          />
        </div>

        {/* Forgot link */}
        <div style={{ textAlign: "right", marginBottom: 24 }}>
          <button
            type="button"
            style={{
              background: "none",
              border: "none",
              color: t.textDim,
              fontSize: 11,
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.04em",
              cursor: "pointer",
              padding: "2px 0",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = t.accent)}
            onMouseLeave={(e) => (e.currentTarget.style.color = t.textDim)}
          >
            Forgot password?
          </button>
        </div>

        {/* Error */}
        {error && (
          <div
            style={{
              fontSize: 12,
              color: t.accent,
              background: `${t.accent}10`,
              border: `1px solid ${t.accent}25`,
              borderRadius: 8,
              padding: "10px 14px",
              marginBottom: 16,
              textAlign: "center",
              fontWeight: 500,
              animation: "fadeUp 0.25s ease forwards",
            }}
          >
            {error}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "13px 20px",
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: "0.04em",
            background: t.accent,
            color: "#fff",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
            transition: "opacity 0.2s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          Sign in
        </button>
      </form>

      {/* Footer hint */}
      <p
        style={{
          marginTop: 28,
          fontSize: 11,
          color: t.textDim,
          fontFamily: "var(--font-mono)",
          letterSpacing: "0.04em",
          opacity: 0.6,
          animation: "fadeUp 0.5s ease 0.16s forwards",
          opacity: 0,
        }}
      >
        B1 Intermediate Course
      </p>
    </div>
  );
}
