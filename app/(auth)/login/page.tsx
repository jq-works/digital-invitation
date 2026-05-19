"use client";

import { useState } from "react";
import Link from "next/link";
import AuthLayout from "@/components/ui/AuthLayout";
import AuthCard from "@/components/ui/AuthCard";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import GoogleButton from "@/components/ui/GoogleButton";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const errs: typeof errors = {};
    if (!email) errs.email = "Email wajib diisi";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errs.email = "Format email tidak valid";
    if (!password) errs.password = "Kata sandi wajib diisi";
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
    // TODO: handle login logic
  };

  return (
    <AuthLayout>
      <AuthCard activeTab="login">
        <div className="flex flex-col gap-4">

          {/* Email */}
          <Input
            label="Email"
            type="email"
            placeholder="contoh@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            autoComplete="email"
          />

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-gray-600">
                Kata Sandi
              </label>
              <Link
                href="/lupa-kata-sandi"
                className="text-xs font-medium text-orange-500 hover:text-orange-600 transition-colors duration-150"
              >
                Lupa Kata Sandi?
              </Link>
            </div>
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Masukkan kata sandi"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              autoComplete="current-password"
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
          </div>

          {/* Submit */}
          <Button size="lg" loading={loading} onClick={handleSubmit}>
            Masuk
          </Button>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-100" />
            <span className="text-xs text-gray-400 whitespace-nowrap">
              Atau Masuk dengan Google
            </span>
            <div className="flex-1 h-px bg-gray-100" />
          </div>

          {/* Google */}
          <GoogleButton />

          {/* Register link */}
          <p className="text-center text-sm text-gray-500">
            Belum Memiliki Akun?{" "}
            <Link
              href="/register"
              className="font-semibold text-orange-500 hover:text-orange-600 transition-colors duration-150"
            >
              Daftar
            </Link>
          </p>
        </div>
      </AuthCard>
    </AuthLayout>
  );
}