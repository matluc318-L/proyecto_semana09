"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Shield } from "lucide-react"

interface HeaderProps {
  showHistorial?: boolean
}

export function Header({ showHistorial = true }: HeaderProps) {
  return (
    <header className="bg-primary text-primary-foreground py-4 px-6 shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/inicio" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
          <Shield className="h-8 w-8" />
          <span className="text-xl font-semibold">Control de Visitas</span>
        </Link>
        {showHistorial && (
          <nav>
            <Link href="/historial">
              <Button variant="secondary" size="sm">
                Ver Historial
              </Button>
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
