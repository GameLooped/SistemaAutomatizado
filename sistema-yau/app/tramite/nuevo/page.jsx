"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NuevoTramite() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nombre: "",
    edad: "",
    tipo: "Licencia de Construcción",
    tieneAdjuntos: false,
  });

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Enviar al Backend (donde está el motor de ML simulado)
      const res = await fetch("/api/tramites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      
      if (data.success) {
        // Simular un tiempo de carga mientras la "IA procesa"
        setTimeout(() => {
          router.push(`/tramite/estado/${data.tramite.id}`);
        }, 1500);
      }
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  return (
    <div className="flex-center" style={{ minHeight: "80vh" }}>
      <div className="glass-panel" style={{ width: "100%", maxWidth: "600px" }}>
        <div style={{ marginBottom: "2rem" }}>
          <Link href="/" style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: "0.9rem" }}>
            &larr; Volver al Inicio
          </Link>
          <h1 className="gradient-text" style={{ marginTop: "1rem" }}>Iniciar Nuevo Trámite</h1>
          <p>Complete los datos. Nuestro sistema de Inteligencia Artificial evaluará y priorizará su solicitud automáticamente.</p>
        </div>

        <form onSubmit={handleSubmit} className="flex-column gap-md">
          <div className="input-group">
            <label htmlFor="nombre">Nombre Completo</label>
            <input 
              type="text" 
              id="nombre" 
              name="nombre" 
              className="input-control" 
              placeholder="Ej. María Sánchez"
              value={formData.nombre}
              onChange={handleChange}
              required 
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "1rem" }}>
            <div className="input-group">
              <label htmlFor="edad">Edad</label>
              <input 
                type="number" 
                id="edad" 
                name="edad" 
                className="input-control" 
                placeholder="Ej. 68"
                value={formData.edad}
                onChange={handleChange}
                required 
              />
            </div>
            
            <div className="input-group">
              <label htmlFor="tipo">Tipo de Trámite</label>
              <select 
                id="tipo" 
                name="tipo" 
                className="input-control"
                value={formData.tipo}
                onChange={handleChange}
              >
                <option value="Licencia Comercial">Licencia Comercial</option>
                <option value="Licencia de Construcción">Licencia de Construcción</option>
                <option value="Salud / Subsidio">Apoyo Salud / Subsidio (Crítico)</option>
                <option value="Pago de Impuestos">Pago de Impuestos</option>
              </select>
            </div>
          </div>

          <div className="input-group" style={{ flexDirection: "row", alignItems: "center", background: "rgba(67, 97, 238, 0.05)", padding: "1rem", borderRadius: "8px", border: "1px dashed var(--primary-color)" }}>
            <input 
              type="checkbox" 
              id="tieneAdjuntos" 
              name="tieneAdjuntos" 
              style={{ width: "20px", height: "20px", accentColor: "var(--primary-color)" }}
              checked={formData.tieneAdjuntos}
              onChange={handleChange}
            />
            <label htmlFor="tieneAdjuntos" style={{ margin: 0, cursor: "pointer" }}>
              Adjuntar documentos (Simulado). <br/>
              <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)", fontWeight: "normal" }}>
                El algoritmo OCR validará estos documentos automáticamente.
              </span>
            </label>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "1rem" }} disabled={loading}>
            {loading ? "IA Analizando..." : "Enviar Solicitud"}
          </button>
        </form>
      </div>
    </div>
  );
}
