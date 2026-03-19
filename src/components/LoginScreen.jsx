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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    window.localStorage.setItem(AUTH_KEY, "1");
    onLogin();
  };

  const card = {
    background: t.surface,
    border: `1px solid ${t.border}`,
    borderRadius: 16,
    boxShadow: t.shadow,
    padding: isMobile ? "32px 24px" : "40px 36px",
    width: "100%",
    maxWidth: 400,
    animation: "fadeUp 0.5s ease forwards",
  };

  const label = {
    fontSize: 10,
    color: t.textDim,
    fontFamily: "var(--font-mono)",
    letterSpacing: "0.1em",
    marginBottom: 6,
    display: "block",
  };

  const input = {
    width: "100%",
    padding: "12px 14px",
    fontSize: 14,
    fontFamily: "var(--font-body)",
    background: t.surface2,
    border: `1px solid ${t.border}`,
    borderRadius: 10,
    color: t.text,
    outline: "none",
    transition: "border-color 0.2s ease",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: t.bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        transition: "background 0.4s ease",
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 32,
          animation: "fadeUp 0.5s ease forwards",
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: `linear-gradient(135deg, ${t.accent}, #F4845F)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
            fontWeight: 700,
            color: "#fff",
          }}
        >
          L
        </div>
        <div>
          <div
            style={{
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: t.text,
            }}
          >
            Lingua
          </div>
          <div
            style={{
              fontSize: 10,
              color: t.textDim,
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.06em",
            }}
          >
            ENGLISH LEARNING
          </div>
        </div>
      </div>

      {/* Card */}
      <form style={card} onSubmit={handleSubmit}>
        <div style={{ marginBottom: 24, textAlign: "center" }}>
          <h1
            style={{
              fontSize: isMobile ? 20 : 22,
              fontWeight: 600,
              letterSpacing: "-0.03em",
              color: t.text,
              marginBottom: 6,
            }}
          >
            Welcome back
          </h1>
          <p style={{ fontSize: 13, color: t.textDim }}>
            Sign in to continue your practice
          </p>
        </div>

        {/* Email */}
        <div style={{ marginBottom: 16 }}>
          <label style={label}>EMAIL</label>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            placeholder="you@example.com"
            style={input}
            autoComplete="email"
          />
        </div>

        {/* Password */}
        <div style={{ marginBottom: 8 }}>
          <label style={label}>PASSWORD</label>
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            placeholder="Your password"
            style={input}
            autoComplete="current-password"
          />
        </div>

        {/* Forgot link */}
        <div style={{ textAlign: "right", marginBottom: 20 }}>
          <button
            type="button"
            style={{
              background: "none",
              border: "none",
              color: t.accent,
              fontSize: 11,
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.04em",
              cursor: "pointer",
              padding: 0,
            }}
          >
            Forgot password?
          </button>
        </div>

        {/* Error */}
        {error && (
          <div
            style={{
              fontSize: 12,
              color: "#F08080",
              background: `${t.accent}15`,
              border: `1px solid ${t.accent}30`,
              borderRadius: 8,
              padding: "10px 14px",
              marginBottom: 16,
              textAlign: "center",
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
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: "0.02em",
            background: t.accent,
            color: "#fff",
            border: "none",
            borderRadius: 10,
            cursor: "pointer",
            boxShadow: t.shadow,
            transition: "opacity 0.2s ease",
          }}
        >
          Sign in
        </button>

      </form>
    </div>
  );
}
