"use client";

interface SubmitButtonProps {
  label: string;
  loading?: boolean;
}

export default function SubmitButton({ label, loading = false }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={loading}
      style={{
        width: "100%",
        backgroundColor: "#f97316",
        color: "#ffffff",
        fontWeight: 600,
        borderRadius: "6px",
        padding: "11px 0",
        fontSize: "14px",
        border: "none",
        cursor: loading ? "not-allowed" : "pointer",
        opacity: loading ? 0.75 : 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        letterSpacing: "0.01em",
        transition: "background-color 0.15s, opacity 0.15s",
      }}
      onMouseEnter={(e) => {
        if (!loading) e.currentTarget.style.backgroundColor = "#ea6c0a";
      }}
      onMouseLeave={(e) => {
        if (!loading) e.currentTarget.style.backgroundColor = "#f97316";
      }}
    >
      {loading ? (
        <>
          <svg
            style={{ animation: "spin 0.7s linear infinite", width: 15, height: 15 }}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
            <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3" strokeOpacity="0.3" />
            <path fill="white" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
          Memproses...
        </>
      ) : (
        label
      )}
    </button>
  );
}