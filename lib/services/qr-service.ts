// Servicio para generacion de codigos QR

import QRCode from "qrcode"
import { QR_CONFIG } from "@/lib/constants"
import type { Visita } from "@/types/visita"

export interface QRContent {
  codigo: string
  visitante: string
  dni: string
  motivo: string
  fecha: string
  hora: string
}

export function buildQRContent(visita: Visita): QRContent {
  return {
    codigo: visita.codigo,
    visitante: `${visita.nombres} ${visita.apellidos}`,
    dni: visita.dni,
    motivo: visita.motivo,
    fecha: visita.fecha_entrada,
    hora: visita.hora_entrada
  }
}

export async function generateQRDataUrl(content: QRContent): Promise<string> {
  const qrString = JSON.stringify(content)
  return QRCode.toDataURL(qrString, QR_CONFIG)
}

export function downloadQRImage(dataUrl: string, filename: string): void {
  const link = document.createElement("a")
  link.href = dataUrl
  link.download = filename
  link.click()
}
