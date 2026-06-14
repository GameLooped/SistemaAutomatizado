"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminDashboard() {
  const [tramites, setTramites] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTramites = async () => {
    try {
      const res = await fetch("/api/tramites");
      const data = await res.json();
      setTramites(data);
    } catch (error) {
      console.error("Error fetching tramites:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTramites();
    
    // Auto-refresh every 5 seconds to simulate real-time
    const interval = setInterval(fetchTramites, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleRevisar = async (id, estadoActual) => {
    if (estadoActual.includes("Aprobado")) return; // Ya está aprobado
    
    try {
      await fetch("/api/tramites", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, estado: "Aprobado (Finalizado)" })
      });
      fetchTramites(); // Refrescar la lista
    } catch (error) {
      console.error("Error al actualizar", error);
    }
  };

  const handleBorrarTodos = async () => {
    if (!confirm("¿Seguro que deseas borrar todos los trámites de prueba?")) return;
    try {
      await fetch("/api/tramites?id=all", { method: "DELETE" });
      fetchTramites();
    } catch (error) {
      console.error("Error al borrar todo", error);
    }
  };

  const handleBorrar = async (id) => {
    if (!confirm("¿Deseas eliminar este trámite de la lista?")) return;
    try {
      await fetch(`/api/tramites?id=${id}`, { method: "DELETE" });
      fetchTramites();
    } catch (error) {
      console.error("Error al borrar", error);
    }
  };

  const getBadgeClass = (score) => {
    if (score >= 80) return "badge-critical";
    if (score >= 60) return "badge-warning";
    if (score >= 40) return "badge-success";
    return "badge-normal";
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 className="gradient-text">Dashboard Inteligente (Funcionario)</h1>
          <p>La Inteligencia Artificial ha ordenado la cola de trabajo priorizando los casos críticos y urgentes.</p>
        </div>
        
        <div className="flex-center gap-md">
          <button onClick={handleBorrarTodos} className="btn" style={{ background: "rgba(239, 68, 68, 0.2)", color: "#fca5a5", border: "1px solid rgba(239, 68, 68, 0.4)", fontSize: "0.85rem" }}>
            Borrar Todo
          </button>
          <Link href="/" className="btn btn-secondary" style={{ fontSize: "0.9rem" }}>
            &larr; Portal Ciudadano
          </Link>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: "1.5rem" }}>
        <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
           <div className="badge badge-critical">Crítico (80-100)</div>
           <div className="badge badge-warning">Atención Rápida (60-79)</div>
           <div className="badge badge-success">Estándar (40-59)</div>
           <div className="badge badge-normal">Baja Prioridad (0-39)</div>
        </div>

        {loading ? (
          <p style={{ textAlign: "center", padding: "3rem" }}>Cargando datos desde el motor de IA...</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Prioridad (IA)</th>
                  <th>ID Trámite</th>
                  <th>Ciudadano</th>
                  <th>Edad</th>
                  <th>Tipo</th>
                  <th>Estado</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {tramites.map((tramite, index) => (
                  <tr key={tramite.id} style={{ opacity: index === 0 && !tramite.estado.includes("Aprobado") ? 1 : 0.75 }}>
                    <td>
                      <div className="flex-column gap-sm" style={{ alignItems: "flex-start" }}>
                        <span className={`badge ${getBadgeClass(tramite.prioridad)}`} style={{ fontSize: "1.1rem" }}>
                          Score: {tramite.prioridad}
                        </span>
                        {index === 0 && !tramite.estado.includes("Aprobado") && <span style={{ fontSize: "0.75rem", color: "var(--accent-critical)", fontWeight: "bold" }}>Siguiente en ser atendido &uarr;</span>}
                      </div>
                    </td>
                    <td style={{ fontFamily: "monospace", color: "var(--text-secondary)" }}>#{tramite.id}</td>
                    <td style={{ fontWeight: "500" }}>{tramite.nombre}</td>
                    <td>{tramite.edad} años</td>
                    <td>{tramite.tipo} {tramite.tieneAdjuntos && "📎"}</td>
                    <td>
                      <span style={{ 
                        fontSize: "0.85rem", 
                        background: tramite.estado.includes("Aprobado") ? "rgba(32, 201, 151, 0.2)" : "rgba(255,255,255,0.1)", 
                        color: tramite.estado.includes("Aprobado") ? "var(--accent-success)" : "inherit",
                        padding: "4px 8px", borderRadius: "4px", fontWeight: "600" 
                      }}>
                        {tramite.estado}
                      </span>
                    </td>
                    <td>
                      <div className="flex-center gap-sm" style={{ justifyContent: "flex-start" }}>
                        <button 
                          onClick={() => handleRevisar(tramite.id, tramite.estado)}
                          className={tramite.estado.includes("Aprobado") ? "btn btn-secondary" : "btn btn-primary"} 
                          style={{ padding: "0.5rem 1rem", fontSize: "0.85rem" }}
                          disabled={tramite.estado.includes("Aprobado")}
                        >
                          {tramite.estado.includes("Aprobado") ? "Revisado ✓" : "Revisar"}
                        </button>
                        <button 
                          onClick={() => handleBorrar(tramite.id)}
                          className="btn btn-secondary" 
                          style={{ padding: "0.4rem 0.6rem", fontSize: "0.85rem", border: "1px solid rgba(239, 68, 68, 0.4)", color: "#fca5a5" }}
                          title="Eliminar trámite"
                        >
                          ✕
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {tramites.length === 0 && (
                  <tr>
                    <td colSpan="7" style={{ textAlign: "center", padding: "3rem" }}>
                      No hay trámites en la cola de trabajo.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
