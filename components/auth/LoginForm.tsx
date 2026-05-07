"use client";

import { useState } from "react";
import Link from "next/link";
import AuthTabs from "./AuthTabs";
import InputField from "../ui/InputField";
import SubmitButton from "../ui/SubmitButton";
import GoogleButton from "../ui/GoogleButton";
import Divider from "./AuthDivider";

export default function LoginForm() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // TODO: replace with real auth logic
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <AuthTabs activeTab="login" />

      <InputField
        label="Email"
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
        required
        autoComplete="email"
      />

      <InputField
        label="Kata Sandi"
        type="password"
        name="password"
        value={form.password}
        onChange={handleChange}
        required
        autoComplete="current-password"
      />

      {/* Lupa kata sandi */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "-4px", marginBottom: "18px" }}>
        <Link
          href="/forgot-password"
          style={{ fontSize: "12px", color: "#6b7280", textDecoration: "none" }}
        >
          Lupa Kata Sandi?
        </Link>
      </div>

      <SubmitButton label="Masuk" loading={loading} />

      {/* Divider */}
      <p
        style={{
          textAlign: "center",
          fontSize: "12px",
          color: "#9ca3af",
          margin: "16px 0 10px",
        }}
      >
        Atau Masuk dengan Google
      </p>

      <GoogleButton onClick={() => console.log("Google login")} />

      {/* Link ke register */}
      <p style={{ textAlign: "center", fontSize: "12px", color: "#6b7280", marginTop: "16px" }}>
        Belum Memiliki Akun?{" "}
        <Link
          href="/register"
          style={{ color: "#f97316", fontWeight: 700, textDecoration: "none" }}
        >
          Daftar
        </Link>
      </p>
    </form>
  );
}