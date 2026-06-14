"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function EstadoTramite() {
  const pathname = usePathname();
  const [tramiteId, setTramiteId] = useState("");
  
  useEffect(() => {
    // Extraer ID de la URL
    const segments = pathname.split("/");
    setTramiteId(segments[segments.length - 1]);
  }, [pathname]);

  return (
    <div className="flex-center" style={{ minHeight: "80vh" }}>
      <div className="glass-panel" style={{ width: "100%", maxWidth: "600px", textAlign: "center" }}>
        
        <div style={{ marginBottom: "2rem" }}>
          <div style={{ 
            width: "80px", height: "80px", borderRadius: "50%", 
            background: "rgba(32, 201, 151, 0.15)", margin: "0 auto 1.5rem",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "var(--accent-success)"
          }}>
            <svg width="40" height="40" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
          </div>
          
          <h1 className="gradient-text">¡Solicitud Registrada!</h1>
          <p style={{ fontSize: "1.1rem" }}>Su trámite ha sido ingresado al sistema exitosamente y está siendo analizado por la Inteligencia Artificial.</p>
        </div>

        <div style={{ background: "rgba(0,0,0,0.03)", padding: "1.5rem", borderRadius: "var(--radius-sm)", marginBottom: "2rem", border: "1px solid var(--glass-border)" }}>
          <p style={{ margin: 0, fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "1px" }}>Código de Seguimiento</p>
          <h2 style={{ margin: "0.5rem 0 0", fontFamily: "monospace", fontSize: "2rem", color: "var(--primary-color)" }}>
            {tramiteId || "Cargando..."}
          </h2>
        </div>

        <div style={{ textAlign: "left", marginBottom: "2rem" }}>
          <h3 style={{ fontSize: "1.1rem", marginBottom: "1rem" }}>Estado Actual:</h3>
          <div className="flex-center" style={{ justifyContent: "flex-start", gap: "1rem" }}>
             <span className="badge badge-normal" style={{ fontSize: "1rem", padding: "0.5rem 1rem" }}>
               En Revisión Inteligente
             </span>
             <p style={{ margin: 0, fontSize: "0.9rem" }}>Nuestros algoritmos están pre-evaluando los requisitos.</p>
          </div>
        </div>

        <div className="flex-center gap-md">
          <Link href="/" className="btn btn-secondary">
            Volver al Inicio
          </Link>
          <Link href="/admin/dashboard" className="btn btn-primary">
            Ver Vista del Funcionario
          </Link>
        </div>
      </div>
    </div>
  );
}
