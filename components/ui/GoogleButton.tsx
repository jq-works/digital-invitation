"use client";

import { FcGoogle } from "react-icons/fc";

interface GoogleButtonProps {
  onClick?: () => void;
}

export default function GoogleButton({ onClick }: GoogleButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px",
        border: "1px solid #d1d5db",
        borderRadius: "6px",
        padding: "10px 16px",
        fontSize: "14px",
        fontWeight: 500,
        color: "#374151",
        backgroundColor: "#ffffff",
        cursor: "pointer",
        transition: "background-color 0.15s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f9fafb")}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#ffffff")}
    >
      <FcGoogle size={20} />
      <span>Masuk dengan Google</span>
    </button>
  );
}