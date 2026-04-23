// Base de datos en memoria para desarrollo
// Para produccion, usa Supabase, Neon o similar

import type { Visita, VisitaCreateInput } from "@/types/visita"

// Almacenamiento en memoria (persiste mientras el servidor este activo)
const visitas: Map<string, Visita> = new Map()
let nextId = 1

export function insertarVisita(input: VisitaCreateInput): Visita {
  const nuevaVisita: Visita = {
    ...input,
    id: nextId++,
    created_at: new Date().toISOString()
  }
  
  visitas.set(input.codigo, nuevaVisita)
  return nuevaVisita
}

export function obtenerVisitaPorCodigo(codigo: string): Visita | undefined {
  return visitas.get(codigo)
}

export function obtenerTodasLasVisitas(): Visita[] {
  return Array.from(visitas.values()).sort((a, b) => 
    new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  )
}

export function generarCodigoVisita(): string {
  const fecha = new Date()
  const fechaStr = fecha.toISOString().split("T")[0].replace(/-/g, "")
  const random = Math.floor(1000 + Math.random() * 9000)
  return `V-${fechaStr}-${random}`
}

export function formatearFechaActual(): { fecha: string; hora: string } {
  const now = new Date()
  return {
    fecha: now.toLocaleDateString("es-PE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    }),
    hora: now.toLocaleTimeString("es-PE", {
      hour: "2-digit",
      minute: "2-digit"
    })
  }
}
