import React from "react";
import Image from "next/image";

export default function AuthGroupLayer({ children }: { children: React.ReactNode }) {
  return (
    // Struktur utama: Flexbox murni dengan inline style agar kebal dari bug Tailwind
    <main style={{ display: "flex", width: "100%", height: "100vh", overflow: "hidden", backgroundColor: "#ffffff" }}>
    
      <section 
        style={{ 
          width: "50%", 
          height: "100%", 
          backgroundColor: "#F8FAFC", 
          display: "flex", 
          flexDirection: "column", 
          alignItems: "center", 
          justifyContent: "center", 
          position: "relative", 
          padding: "3rem" 
        }}
      >
        <div style={{ position: "absolute", top: "2.5rem", left: "2.5rem", width: "12rem", height: "3rem", backgroundColor: "#e2e8f0", borderRadius: "0.375rem" }} />
        
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", width: "100%", height: "100%", maxHeight: "1000px" }}>
          <Image
            src="/auth.svg"
            alt="Illustration"
            width={450}
            height={450}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
            priority
            unoptimized
          />
        </div>
      </section>

      {/* KANAN: Form */}
      {/* Paksa lebar 50% mutlak dan overflow independen dengan inline style */}
      <section 
        style={{ 
          width: "50%", 
          height: "100%", 
          overflowY: "auto", 
          backgroundColor: "#ffffff", 
          padding: "4rem 1rem" 
        }}
      >
        <div style={{ width: "100%", maxWidth: "25rem", margin: "0 auto" }}>
          {children}
        </div>
      </section>
      
    </main>
  );
}
