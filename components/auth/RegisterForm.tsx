"use client";

import { useState } from "react";
import Link from "next/link";
import AuthTabs from "./AuthTabs";
import InputField from "../ui/InputField";
import SubmitButton from "../ui/SubmitButton";
import GoogleButton from "../ui/GoogleButton";
import Divider from "./AuthDivider";

export default function RegisterForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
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
      <AuthTabs activeTab="register" />

      <GoogleButton onClick={() => console.log("Google register")} />

      <Divider label="Atau" />

      <InputField
        label="Nama"
        type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
        required
        autoComplete="name"
      />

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
        label="No. Handphones"
        type="tel"
        name="phone"
        value={form.phone}
        onChange={handleChange}
        required
        autoComplete="tel"
      />

      <InputField
        label="Kata Sandi"
        type="password"
        name="password"
        value={form.password}
        onChange={handleChange}
        required
        autoComplete="new-password"
      />

      {/* Terms */}
      <p style={{ fontSize: "11px", color: "#9ca3af", marginBottom: "14px", lineHeight: 1.6 }}>
        Dengan mendaftar, saya menyetujui{" "}
        <Link href="/syarat" style={{ color: "#374151", textDecoration: "underline" }}>
          Syarat dan Ketentuan
        </Link>{" "}
        dan{" "}
        <Link href="/privasi" style={{ color: "#374151", textDecoration: "underline" }}>
          Kebijakan Privasi
        </Link>
        .
      </p>

      <SubmitButton label="Daftar Sekarang" loading={loading} />
    </form>
  );
}