// Hook personalizado para el formulario de visitas

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import type { VisitaFormData, FormErrors } from "@/types/visita"
import { validateVisitaForm, isFormValid, sanitizeNumericInput } from "@/lib/validations"
import { crearVisita } from "@/lib/services/visitas-service"

const INITIAL_FORM_DATA: VisitaFormData = {
  dni: "",
  celular: "",
  nombres: "",
  apellidos: "",
  motivo: "",
  tipo_persona: "",
  nombre_persona: "",
  grado: "",
  seccion: ""
}

export function useVisitaForm() {
  const router = useRouter()
  const [formData, setFormData] = useState<VisitaFormData>(INITIAL_FORM_DATA)
  const [errors, setErrors] = useState<FormErrors>({})
  const [loading, setLoading] = useState(false)

  const handleChange = useCallback((field: keyof VisitaFormData, value: string) => {
    // Sanitizar campos numericos
    const sanitizedValue = field === "dni" || field === "celular" 
      ? sanitizeNumericInput(value) 
      : value

    setFormData(prev => ({ ...prev, [field]: sanitizedValue }))
    
    // Limpiar error del campo si existe
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }))
    }
  }, [errors])

  const validate = useCallback((): boolean => {
    const newErrors = validateVisitaForm(formData)
    setErrors(newErrors)
    return isFormValid(newErrors)
  }, [formData])

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validate()) return

    setLoading(true)

    const result = await crearVisita(formData)

    if (result.error) {
      setErrors({ submit: result.error })
      setLoading(false)
      return
    }

    if (result.data) {
      router.push(`/comprobante/${result.data.codigo}`)
    }
  }, [formData, validate, router])

  const resetForm = useCallback(() => {
    setFormData(INITIAL_FORM_DATA)
    setErrors({})
  }, [])

  return {
    formData,
    errors,
    loading,
    handleChange,
    handleSubmit,
    resetForm
  }
}
