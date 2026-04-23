import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Printer, Download, UserPlus } from "lucide-react"

interface ComprobanteActionsProps {
  onPrint: () => void
  onDownloadQR: () => void
}

export function ComprobanteActions({ onPrint, onDownloadQR }: ComprobanteActionsProps) {
  return (
    <div className="mt-6 flex flex-wrap gap-3 justify-center print:hidden">
      <Button onClick={onPrint} size="lg">
        <Printer className="mr-2 h-4 w-4" />
        Imprimir Comprobante
      </Button>

      <Button onClick={onDownloadQR} variant="outline" size="lg">
        <Download className="mr-2 h-4 w-4" />
        Descargar QR
      </Button>

      <Link href="/registro">
        <Button variant="secondary" size="lg">
          <UserPlus className="mr-2 h-4 w-4" />
          Registrar Otra Visita
        </Button>
      </Link>
    </div>
  )
}
