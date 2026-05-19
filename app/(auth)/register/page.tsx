"use client";

import { useState } from "react";
import Link from "next/link";
import AuthLayout from "@/components/ui/AuthLayout";
import AuthCard from "@/components/ui/AuthCard";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import GoogleButton from "@/components/ui/GoogleButton";
import { Eye, EyeOff } from "lucide-react";

export default function RegisterPage() {
  const [form, setForm] = useState({
    nama: "",
    email: "",
    noHp: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<typeof form>>({});

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const errs: Partial<typeof form> = {};
    if (!form.nama.trim()) errs.nama = "Nama wajib diisi";
    if (!form.email) errs.email = "Email wajib diisi";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Format email tidak valid";
    if (!form.noHp) errs.noHp = "No. HP wajib diisi";
    else if (!/^(\+62|0)[0-9]{8,12}$/.test(form.noHp))
      errs.noHp = "Format nomor HP tidak valid";
    if (!form.password) errs.password = "Kata sandi wajib diisi";
    else if (form.password.length < 8)
      errs.password = "Minimal 8 karakter";
    return errs;
  };

  const handleSubmit = async () => {
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    // TODO: handle register logic
  };

  return (
    <AuthLayout>
      <AuthCard activeTab="register">
        <div className="flex flex-col gap-4">

          {/* Google */}
          <GoogleButton />

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-100" />
            <span className="text-xs text-gray-400">Atau</span>
            <div className="flex-1 h-px bg-gray-100" />
          </div>

          {/* Nama */}
          <Input
            label="Nama"
            type="text"
            placeholder="Nama lengkap kamu"
            value={form.nama}
            onChange={set("nama")}
            error={errors.nama}
            autoComplete="name"
          />

          {/* Email */}
          <Input
            label="Email"
            type="email"
            placeholder="contoh@email.com"
            value={form.email}
            onChange={set("email")}
            error={errors.email}
            autoComplete="email"
          />

          {/* No HP */}
          <Input
            label="No. Handphone"
            type="tel"
            placeholder="08xxxxxxxxxx"
            value={form.noHp}
            onChange={set("noHp")}
            error={errors.noHp}
            autoComplete="tel"
          />

          {/* Password */}
          <Input
            label="Kata Sandi"
            type={showPassword ? "text" : "password"}
            placeholder="Minimal 8 karakter"
            value={form.password}
            onChange={set("password")}
            error={errors.password}
            autoComplete="new-password"
            rightElement={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="cursor-pointer hover:text-gray-600 transition-colors duration-150"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            }
          />

          {/* ToS */}
          <p className="text-[11px] text-gray-400 leading-relaxed -mt-1">
            Dengan mendaftar, saya menyetujui{" "}
            <Link href="/syarat" className="text-orange-500 hover:underline font-medium">
              Syarat dan Ketentuan
            </Link>{" "}
            serta{" "}
            <Link href="/privasi" className="text-orange-500 hover:underline font-medium">
              Kebijakan Privasi
            </Link>
            .
          </p>

          {/* Submit */}
          <Button size="lg" loading={loading} onClick={handleSubmit}>
            Daftar Sekarang
          </Button>

          {/* Login link */}
          <p className="text-center text-sm text-gray-500">
            Sudah punya akun?{" "}
            <Link
              href="/login"
              className="font-semibold text-orange-500 hover:text-orange-600 transition-colors duration-150"
            >
              Masuk
            </Link>
          </p>
        </div>
      </AuthCard>
    </AuthLayout>
  );
}