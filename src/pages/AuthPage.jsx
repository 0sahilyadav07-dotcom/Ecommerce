import { useState } from "react";

export const AuthPage = () => {
  const [mode, setMode] = useState("login");

  return (
    <section className="section auth-page">
      <div className="container auth-container">
        <div className="auth-card">
          <div className="auth-toggle">
            <button
              className={`filter-btn ${mode === "login" ? "active-filter" : ""}`}
              onClick={() => setMode("login")}
            >
              Login
            </button>
            <button
              className={`filter-btn ${mode === "signup" ? "active-filter" : ""}`}
              onClick={() => setMode("signup")}
            >
              Sign Up
            </button>
          </div>

          <h1 className="page-title">
            {mode === "login" ? "Welcome Back" : "Create Account"}
          </h1>

          <div className="auth-form">
            {mode === "signup" && (
              <input type="text" placeholder="Full Name" className="search-input" />
            )}
            <input type="email" placeholder="Email Address" className="search-input" />
            <input type="password" placeholder="Password" className="search-input" />
            {mode === "signup" && (
              <input
                type="password"
                placeholder="Confirm Password"
                className="search-input"
              />
            )}

            <button className="hero-btn primary auth-submit-btn">
              {mode === "login" ? "Login" : "Create Account"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};