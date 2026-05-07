"use client";

import Link from "next/link";

interface AuthTabsProps {
  activeTab: "login" | "register";
}

export default function AuthTabs({ activeTab }: AuthTabsProps) {
  return (
    <div
      style={{
        display: "flex",
        position: "relative",
        borderBottom: "1.5px solid #e5e7eb",
        marginBottom: "28px",
        width: "100%",
      }}
    >
      <Link
        href="/login"
        style={{
          flex: 1,
          textAlign: "center",
          paddingBottom: "14px",
          fontSize: "18px",
          fontWeight: 600,
          color: activeTab === "login" ? "#111827" : "#9ca3af",
          textDecoration: "none",
          transition: "color 0.3s ease",
        }}
      >
        Masuk
      </Link>
      
      <Link
        href="/register"
        style={{
          flex: 1,
          textAlign: "center",
          paddingBottom: "14px",
          fontSize: "18px",
          fontWeight: 600,
          color: activeTab === "register" ? "#111827" : "#9ca3af",
          textDecoration: "none",
          transition: "color 0.3s ease",
        }}
      >
        Daftar
      </Link>

      {/* Animated Sliding Indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "-1.5px", // menimpa border abu-abu
          left: 0,
          width: "50%",
          height: "2.5px",
          backgroundColor: "#f97316", // warna orange
          transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: activeTab === "login" ? "translateX(0%)" : "translateX(100%)",
        }}
      />
    </div>
  );
}