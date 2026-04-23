interface QRSectionProps {
  qrDataUrl: string
}

export function QRSection({ qrDataUrl }: QRSectionProps) {
  if (!qrDataUrl) return null

  return (
    <div className="mt-6 pt-6 border-t border-border text-center">
      <p className="text-sm text-muted-foreground mb-3">Codigo QR de Verificacion</p>
      <div className="inline-block bg-white p-3 rounded-lg shadow-sm">
        <img src={qrDataUrl} alt="Codigo QR de la visita" className="mx-auto" />
      </div>
      <p className="text-xs text-muted-foreground mt-3">
        Escanee este codigo para verificar la visita
      </p>
    </div>
  )
}
