"use client"

import { Button } from "@/components/ui/button"
import { Loader2, UserPlus } from "lucide-react"
import { DatosVisitanteFields } from "./datos-visitante-fields"
import { DatosVisitaFields } from "./datos-visita-fields"
import { useVisitaForm } from "@/hooks/use-visita-form"

export function VisitaForm() {
  const { formData, errors, loading, handleChange, handleSubmit } = useVisitaForm()

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <DatosVisitanteFields
        formData={formData}
        errors={errors}
        onChange={handleChange}
      />

      <DatosVisitaFields
        formData={formData}
        errors={errors}
        onChange={handleChange}
      />

      {errors.submit && (
        <p className="text-sm text-destructive text-center bg-destructive/10 py-2 rounded">
          {errors.submit}
        </p>
      )}

      <Button type="submit" className="w-full" size="lg" disabled={loading}>
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Registrando...
          </>
        ) : (
          <>
            <UserPlus className="mr-2 h-4 w-4" />
            Registrar Visita
          </>
        )}
      </Button>
    </form>
  )
}
