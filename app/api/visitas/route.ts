import { NextRequest, NextResponse } from "next/server"
import { insertarVisita, generarCodigoVisita, obtenerTodasLasVisitas } from "@/lib/db"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const { dni, celular, nombres, apellidos, motivo, tipo_persona, nombre_persona, grado, seccion } = body
    
    // Validar campos obligatorios
    if (!dni || !celular || !nombres || !apellidos || !motivo || !tipo_persona || !nombre_persona) {
      return NextResponse.json(
        { error: "Todos los campos obligatorios deben ser completados" },
        { status: 400 }
      )
    }
    
    // Generar código único y fecha/hora
    const codigo = generarCodigoVisita()
    const ahora = new Date()
    const fecha_entrada = ahora.toLocaleDateString("es-PE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    })
    const hora_entrada = ahora.toLocaleTimeString("es-PE", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    })
    
    const nuevaVisita = insertarVisita({
      codigo,
      dni,
      celular,
      nombres,
      apellidos,
      motivo,
      tipo_persona,
      nombre_persona,
      grado: grado || "",
      seccion: seccion || "",
      fecha_entrada,
      hora_entrada
    })
    
    return NextResponse.json(nuevaVisita, { status: 201 })
  } catch (error) {
    console.error("Error al registrar visita:", error)
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const visitas = obtenerTodasLasVisitas()
    return NextResponse.json(visitas)
  } catch (error) {
    console.error("Error al obtener visitas:", error)
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    )
  }
}
