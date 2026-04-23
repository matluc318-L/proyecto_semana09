"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { UserPlus } from "lucide-react"
import { PageContainer } from "@/components/layout/page-container"
import { BackLink } from "@/components/ui/back-link"
import { VisitaForm } from "@/components/forms/visita-form"

export default function RegistroPage() {
  return (
    <main className="min-h-screen bg-background">
      <PageContainer maxWidth="2xl">
        <BackLink />

        <Card className="border-border shadow-lg">
          <CardHeader className="bg-primary text-primary-foreground rounded-t-lg">
            <CardTitle className="flex items-center gap-2 text-2xl">
              <UserPlus className="h-6 w-6" />
              Registro de Visitante
            </CardTitle>
            <CardDescription className="text-primary-foreground/80">
              Complete los siguientes datos para registrar su visita
            </CardDescription>
          </CardHeader>
          
          <CardContent className="pt-6">
            <VisitaForm />
          </CardContent>
        </Card>
      </PageContainer>
    </main>
  )
}
