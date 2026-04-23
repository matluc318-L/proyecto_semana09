import { NextRequest, NextResponse } from "next/server"
import { obtenerVisitaPorCodigo } from "@/lib/db"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ codigo: string }> }
) {
  try {
    const { codigo } = await params
    const visita = obtenerVisitaPorCodigo(codigo)
    
    if (!visita) {
      return NextResponse.json(
        { error: "Visita no encontrada" },
        { status: 404 }
      )
    }
    
    return NextResponse.json(visita)
  } catch (error) {
    console.error("Error al buscar visita:", error)
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    )
  }
}
