// Hook personalizado para el comprobante de visita

import { useEffect, useState, useRef } from "react"
import { useReactToPrint } from "react-to-print"
import type { Visita } from "@/types/visita"
import { obtenerVisita } from "@/lib/services/visitas-service"
import { buildQRContent, generateQRDataUrl, downloadQRImage } from "@/lib/services/qr-service"

interface UseComprobanteReturn {
  visita: Visita | null
  qrDataUrl: string
  loading: boolean
  error: string
  printRef: React.RefObject<HTMLDivElement | null>
  handlePrint: () => void
  handleDownloadQR: () => void
}

export function useComprobante(codigo: string): UseComprobanteReturn {
  const [visita, setVisita] = useState<Visita | null>(null)
  const [qrDataUrl, setQrDataUrl] = useState<string>("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const printRef = useRef<HTMLDivElement>(null)

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `Comprobante-${codigo}`,
  })

  useEffect(() => {
    const fetchData = async () => {
      const result = await obtenerVisita(codigo)

      if (result.error) {
        setError(result.error)
        setLoading(false)
        return
      }

      if (result.data) {
        setVisita(result.data)

        // Generar QR
        const qrContent = buildQRContent(result.data)
        const qrUrl = await generateQRDataUrl(qrContent)
        setQrDataUrl(qrUrl)
      }

      setLoading(false)
    }

    if (codigo) {
      fetchData()
    }
  }, [codigo])

  const handleDownloadQR = () => {
    if (qrDataUrl) {
      downloadQRImage(qrDataUrl, `QR-${codigo}.png`)
    }
  }

  return {
    visita,
    qrDataUrl,
    loading,
    error,
    printRef,
    handlePrint: () => handlePrint(),
    handleDownloadQR
  }
}
