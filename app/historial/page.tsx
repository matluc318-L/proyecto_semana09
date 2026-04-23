"use client"

import { useEffect, useState, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users } from "lucide-react"
import { PageContainer } from "@/components/layout/page-container"
import { BackLink } from "@/components/ui/back-link"
import { LoadingState } from "@/components/ui/loading-state"
import { EmptyState } from "@/components/ui/empty-state"
import { SearchInput } from "@/components/historial/search-input"
import { VisitasTable } from "@/components/historial/visitas-table"
import { obtenerTodasVisitas } from "@/lib/services/visitas-service"
import type { Visita } from "@/types/visita"

export default function HistorialPage() {
  const [visitas, setVisitas] = useState<Visita[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    const fetchVisitas = async () => {
      const result = await obtenerTodasVisitas()
      if (result.data) {
        setVisitas(result.data)
      }
      setLoading(false)
    }

    fetchVisitas()
  }, [])

  const filteredVisitas = useCallback(() => {
    const searchLower = searchTerm.toLowerCase()
    return visitas.filter(visita =>
      visita.codigo.toLowerCase().includes(searchLower) ||
      visita.dni.includes(searchTerm) ||
      visita.nombres.toLowerCase().includes(searchLower) ||
      visita.apellidos.toLowerCase().includes(searchLower) ||
      visita.nombre_persona.toLowerCase().includes(searchLower)
    )
  }, [visitas, searchTerm])

  const filtered = filteredVisitas()

  return (
    <main className="min-h-screen bg-background">
      <PageContainer maxWidth="6xl">
        <BackLink />

        <Card className="shadow-lg">
          <CardHeader className="bg-primary text-primary-foreground rounded-t-lg">
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Users className="h-6 w-6" />
              Historial de Visitas
            </CardTitle>
          </CardHeader>

          <CardContent className="pt-6">
            {loading ? (
              <LoadingState message="Cargando historial..." />
            ) : visitas.length === 0 ? (
              <EmptyState
                icon={Users}
                title="No hay visitas registradas"
                actionLabel="Registrar primera visita"
                actionHref="/registro"
              />
            ) : (
              <>
                <div className="mb-6">
                  <SearchInput
                    value={searchTerm}
                    onChange={setSearchTerm}
                    placeholder="Buscar por codigo, DNI, nombre..."
                  />
                </div>

                <p className="text-sm text-muted-foreground mb-4">
                  Mostrando {filtered.length} de {visitas.length} visitas
                </p>

                <VisitasTable visitas={filtered} />
              </>
            )}
          </CardContent>
        </Card>
      </PageContainer>
    </main>
  )
}
