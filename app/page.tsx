"use client"

import { useEffect, useState } from "react"
import { QRCodeCanvas } from "qrcode.react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { QR_CONFIG } from "@/lib/constants"
import { School, QrCode, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function QRAccessPage() {
  const [qrUrl, setQrUrl] = useState("")

  useEffect(() => {
    // Genera la URL completa hacia /inicio
    const baseUrl = window.location.origin
    setQrUrl(`${baseUrl}/inicio`)
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex flex-col items-center justify-center p-6">
      <div className="max-w-lg w-full text-center">
        {/* Logo/Icon */}
        <div className="mb-6 flex justify-center">
          <div className="bg-primary/10 p-4 rounded-full">
            <School className="h-12 w-12 text-primary" />
          </div>
        </div>

        {/* Titulo */}
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2 text-balance">
          Bienvenido
        </h1>
        <p className="text-muted-foreground mb-8 text-lg">
          Escanea el codigo QR para acceder al sistema de registro de visitas
        </p>

        {/* QR Card */}
        <Card className="mb-8 shadow-xl border-2">
          <CardContent className="p-8 flex flex-col items-center">
            <div className="mb-4 flex items-center gap-2 text-primary">
              <QrCode className="h-5 w-5" />
              <span className="font-medium">Codigo de Acceso</span>
            </div>
            
            {qrUrl ? (
              <div className="bg-white p-4 rounded-xl shadow-inner">
                <QRCodeCanvas
                  value={qrUrl}
                  size={QR_CONFIG.width + 50}
                  level="H"
                  marginSize={QR_CONFIG.margin}
                  fgColor={QR_CONFIG.color.dark}
                  bgColor={QR_CONFIG.color.light}
                />
              </div>
            ) : (
              <div className="w-[250px] h-[250px] bg-muted animate-pulse rounded-xl" />
            )}

            <p className="mt-4 text-sm text-muted-foreground text-center max-w-xs">
              Apunta la camara de tu celular al codigo QR para ingresar al sistema
            </p>
          </CardContent>
        </Card>

        {/* Instrucciones */}
        <div className="bg-card rounded-lg p-4 mb-6 border">
          <h3 className="font-semibold text-card-foreground mb-2">Instrucciones:</h3>
          <ol className="text-sm text-muted-foreground text-left space-y-1">
            <li>1. Abre la camara de tu celular</li>
            <li>2. Apunta al codigo QR</li>
            <li>3. Toca la notificacion para abrir el enlace</li>
            <li>4. Completa el formulario de registro</li>
          </ol>
        </div>

        {/* Link directo alternativo */}
        <div className="pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground mb-3">
            O si prefieres, accede directamente:
          </p>
          <Link href="/inicio">
            <Button variant="outline" className="gap-2">
              Ir al Sistema de Registro
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 text-center text-sm text-muted-foreground">
        <p>Sistema de Registro de Visitas</p>
        <p>Institucion Educativa</p>
      </footer>
    </main>
  )
}
