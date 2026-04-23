// Servicio para comunicacion con la API de visitas

import type { Visita, VisitaFormData } from "@/types/visita"

const API_BASE = "/api/visitas"

export interface ApiResponse<T> {
  data?: T
  error?: string
}

export async function crearVisita(formData: VisitaFormData): Promise<ApiResponse<Visita>> {
  try {
    const response = await fetch(API_BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      return { error: errorData.error || "Error al registrar la visita" }
    }

    const data = await response.json()
    return { data }
  } catch {
    return { error: "Error de conexion. Intente nuevamente." }
  }
}

export async function obtenerVisita(codigo: string): Promise<ApiResponse<Visita>> {
  try {
    const response = await fetch(`${API_BASE}/${codigo}`)

    if (!response.ok) {
      return { error: "Visita no encontrada" }
    }

    const data = await response.json()
    return { data }
  } catch {
    return { error: "Error al cargar la visita" }
  }
}

export async function obtenerTodasVisitas(): Promise<ApiResponse<Visita[]>> {
  try {
    const response = await fetch(API_BASE)

    if (!response.ok) {
      return { error: "Error al cargar las visitas" }
    }

    const data = await response.json()
    return { data }
  } catch {
    return { error: "Error de conexion" }
  }
}
