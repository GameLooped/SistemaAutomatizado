import { NextResponse } from 'next/server';

// Almacenamiento en memoria para el prototipo
let tramites = [
  {
    id: "ejemplo1",
    nombre: "Juan Pérez",
    edad: 35,
    tipo: "Licencia de Construcción",
    tieneAdjuntos: true,
    prioridad: 55,
    estado: "En Proceso",
    fechaIngreso: new Date(Date.now() - 86400000).toISOString()
  }
];

// Función Helper "Motor ML Simulado": Calcula el Score de Prioridad
function calcularPrioridadML(tramite) {
  let score = 50; // Puntaje base

  // 1. Edad: Factor demográfico (Adultos mayores = Urgencia)
  if (parseInt(tramite.edad) >= 65) {
    score += 35;
  }
  
  // 2. Tipo de Trámite: Factor de impacto social/económico
  if (tramite.tipo === 'Salud / Subsidio') score += 40;
  if (tramite.tipo === 'Licencia Comercial') score += 15;

  // 3. Validación de Documentos "NLP/OCR"
  // Simular que el sistema detecta correctamente los adjuntos y valida consistencia
  if (tramite.tieneAdjuntos) {
    score += 10;
  } else {
    // Si la "IA" detecta que faltan documentos clave, baja la prioridad en la cola del revisor
    // o se marcaría para "Rechazo Automático"
    score -= 25; 
  }

  // Asegurar que el score esté entre 0 y 100
  return Math.min(Math.max(score, 0), 100);
}

export async function GET() {
  // Ordenar por prioridad DESCENDENTE (El corazón del Caso Práctico)
  const sorted = [...tramites].sort((a, b) => b.prioridad - a.prioridad);
  return NextResponse.json(sorted);
}

export async function POST(request) {
  try {
    const data = await request.json();
    
    // Ejecutar el motor de ML simulado
    const prioridadScore = calcularPrioridadML(data);
    
    const nuevoTramite = {
      id: Math.random().toString(36).substring(2, 9),
      ...data,
      prioridad: prioridadScore,
      estado: 'En Revisión Inteligente',
      fechaIngreso: new Date().toISOString(),
    };
    
    tramites.push(nuevoTramite);
    
    return NextResponse.json({ success: true, tramite: nuevoTramite });
  } catch (error) {
    return NextResponse.json({ error: 'Error procesando la solicitud' }, { status: 400 });
  }
}

export async function PATCH(request) {
  try {
    const { id, estado } = await request.json();
    const tramiteIndex = tramites.findIndex(t => t.id === id);
    
    if (tramiteIndex >= 0) {
      tramites[tramiteIndex].estado = estado;
      return NextResponse.json({ success: true, tramite: tramites[tramiteIndex] });
    } else {
      return NextResponse.json({ error: 'Trámite no encontrado' }, { status: 404 });
    }
  } catch (error) {
    return NextResponse.json({ error: 'Error actualizando trámite' }, { status: 400 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (id === 'all') {
      tramites.length = 0; // Vaciar array
      return NextResponse.json({ success: true, message: 'Todos los trámites borrados' });
    } else if (id) {
      const index = tramites.findIndex(t => t.id === id);
      if (index !== -1) {
        tramites.splice(index, 1);
        return NextResponse.json({ success: true, message: 'Trámite borrado' });
      }
      return NextResponse.json({ error: 'Trámite no encontrado' }, { status: 404 });
    }
    
    return NextResponse.json({ error: 'ID no proporcionado' }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: 'Error al borrar trámite' }, { status: 400 });
  }
}
