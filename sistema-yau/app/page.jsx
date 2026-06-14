"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const handleConsultarEstado = () => {
    const id = prompt("Por favor, ingrese su Código de Seguimiento (ID del trámite):");
    if (id && id.trim() !== "") {
      router.push(`/tramite/estado/${id.trim()}`);
    }
  };

  return (
    <div className="flex-column flex-center gap-lg" style={{ minHeight: "80vh", textAlign: "center" }}>
      
      <div className="glass-panel" style={{ maxWidth: "800px", marginTop: "2rem" }}>
        <h1 className="gradient-text" style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>
          Municipalidad Provincial de Yau
        </h1>
        <h2 style={{ fontSize: "1.5rem", fontWeight: "500", opacity: 0.9 }}>
          Sistema Automatizado de Trámites con IA
        </h2>
        
        <p style={{ fontSize: "1.1rem", marginTop: "1.5rem", maxWidth: "600px", margin: "1.5rem auto" }}>
          Bienvenidos al nuevo portal ciudadano. Nuestro sistema integrado con 
          <strong> Machine Learning</strong> asegura que tus trámites se procesen
          de forma rápida, transparente y priorizando los casos más críticos.
        </p>

        <div className="flex-center gap-md" style={{ marginTop: "2.5rem", flexWrap: "wrap" }}>
          <Link href="/tramite/nuevo" className="btn btn-primary">
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
            Ingresar Nuevo Trámite
          </Link>
          
          <button onClick={handleConsultarEstado} className="btn btn-secondary">
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            Consultar Estado
          </button>
        </div>
      </div>

      {/* Admin Link for Demo Purposes */}
      <div style={{ marginTop: "auto", padding: "2rem", opacity: 0.7 }}>
        <p>¿Eres funcionario de la municipalidad?</p>
        <Link href="/admin/dashboard" style={{ color: "var(--primary-color)", fontWeight: "600", textDecoration: "none" }}>
          Acceder al Dashboard Inteligente &rarr;
        </Link>
      </div>

    </div>
  );
}
