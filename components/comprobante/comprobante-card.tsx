import { forwardRef } from "react"
import { DatosSection } from "./datos-section"
import { QRSection } from "./qr-section"
import type { Visita } from "@/types/visita"

interface ComprobanteCardProps {
  visita: Visita
  qrDataUrl: string
}

export const ComprobanteCard = forwardRef<HTMLDivElement, ComprobanteCardProps>(
  function ComprobanteCard({ visita, qrDataUrl }, ref) {
    const datosVisitante = [
      { label: "Nombres", value: visita.nombres },
      { label: "Apellidos", value: visita.apellidos },
      { label: "DNI", value: visita.dni },
      { label: "Celular", value: visita.celular }
    ]

    const datosVisita = [
      { label: "Motivo", value: visita.motivo },
      { label: "Visita a", value: visita.nombre_persona },
      { label: "Tipo", value: visita.tipo_persona },
      { 
        label: "Grado/Seccion", 
        value: visita.grado ? `${visita.grado} ${visita.seccion ? `"${visita.seccion}"` : ""}` : null 
      }
    ]

    return (
      <div ref={ref} className="bg-card rounded-lg shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-primary text-primary-foreground py-6 px-6 text-center">
          <h1 className="text-2xl font-bold mb-1">COMPROBANTE DE VISITA</h1>
          <p className="text-primary-foreground/80">Institucion Educativa</p>
        </div>

        <div className="p-6">
          {/* Codigo de visita */}
          <div className="text-center mb-6 pb-6 border-b border-border">
            <p className="text-sm text-muted-foreground mb-1">Codigo de Visita</p>
            <p className="text-2xl font-bold text-primary tracking-wider">{visita.codigo}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <DatosSection title="Datos del Visitante" items={datosVisitante} />
            <DatosSection title="Datos de la Visita" items={datosVisita} />
          </div>

          {/* Fecha y Hora */}
          <div className="mt-6 pt-6 border-t border-border">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-secondary rounded-lg py-3">
                <p className="text-xs text-muted-foreground mb-1">Fecha de Entrada</p>
                <p className="font-semibold text-foreground">{visita.fecha_entrada}</p>
              </div>
              <div className="bg-secondary rounded-lg py-3">
                <p className="text-xs text-muted-foreground mb-1">Hora de Entrada</p>
                <p className="font-semibold text-foreground">{visita.hora_entrada}</p>
              </div>
            </div>
          </div>

          <QRSection qrDataUrl={qrDataUrl} />
        </div>

        {/* Footer */}
        <div className="bg-secondary px-6 py-4 text-center">
          <p className="text-xs text-muted-foreground">
            Este documento es un comprobante oficial de su visita.
            Por favor, conservelo durante su estancia en la institucion.
          </p>
        </div>
      </div>
    )
  }
)
