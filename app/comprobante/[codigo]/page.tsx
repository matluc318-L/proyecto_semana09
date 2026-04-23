"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"
import { PageContainer } from "@/components/layout/page-container"
import { BackLink } from "@/components/ui/back-link"
import { LoadingState } from "@/components/ui/loading-state"
import { ComprobanteCard } from "@/components/comprobante/comprobante-card"
import { ComprobanteActions } from "@/components/comprobante/comprobante-actions"
import { useComprobante } from "@/hooks/use-comprobante"

export default function ComprobantePage() {
  const params = useParams()
  const codigo = params.codigo as string
  
  const {
    visita,
    qrDataUrl,
    loading,
    error,
    printRef,
    handlePrint,
    handleDownloadQR
  } = useComprobante(codigo)

  if (loading) {
    return <LoadingState message="Cargando comprobante..." fullScreen />
  }

  if (error || !visita) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center px-4">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 text-center">
            <p className="text-destructive mb-4">{error || "Visita no encontrada"}</p>
            <Link href="/inicio">
              <Button>Volver al inicio</Button>
            </Link>
          </CardContent>
        </Card>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <PageContainer maxWidth="2xl">
        {/* Success Banner */}
        <div className="bg-accent text-accent-foreground rounded-lg p-4 mb-6 flex items-center gap-3">
          <CheckCircle className="h-6 w-6 shrink-0" />
          <div>
            <p className="font-semibold">Visita registrada exitosamente</p>
            <p className="text-sm opacity-90">Se ha generado su comprobante con codigo QR</p>
          </div>
        </div>

        <ComprobanteCard
          ref={printRef}
          visita={visita}
          qrDataUrl={qrDataUrl}
        />

        <ComprobanteActions
          onPrint={handlePrint}
          onDownloadQR={handleDownloadQR}
        />

        <div className="mt-6 text-center print:hidden">
          <BackLink />
        </div>
      </PageContainer>
    </main>
  )
}
