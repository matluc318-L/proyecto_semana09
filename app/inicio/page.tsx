"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { FeatureCard } from "@/components/home/feature-card"
import { ClipboardList, QrCode, UserPlus, Shield } from "lucide-react"

const FEATURES = [
  {
    icon: ClipboardList,
    title: "Registro Rapido",
    description: "Formulario simple y rapido para registrar los datos del visitante y el motivo de la visita."
  },
  {
    icon: QrCode,
    title: "Comprobante con QR",
    description: "Genera automaticamente un comprobante con codigo QR unico para cada visita registrada."
  },
  {
    icon: Shield,
    title: "Control Seguro",
    description: "Mantiene un historial completo de todas las visitas para mayor seguridad institucional."
  }
]

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Registro de Visitas a la Institucion Educativa
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Sistema digital para el control y registro de visitantes. 
            Al completar el registro, se genera automaticamente un comprobante 
            con codigo QR para verificacion rapida y segura.
          </p>
          
          <Link href="/registro">
            <Button size="lg" className="text-lg px-8 py-6 h-auto">
              <UserPlus className="mr-2 h-5 w-5" />
              Registrar Nueva Visita
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-card py-16 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-semibold text-center text-card-foreground mb-10">
            Caracteristicas del Sistema
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {FEATURES.map((feature) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
