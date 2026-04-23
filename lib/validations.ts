// Funciones de validacion del formulario

import { VALIDATION_RULES } from "./constants"
import type { VisitaFormData, FormErrors } from "@/types/visita"

export function validateVisitaForm(data: VisitaFormData): FormErrors {
  const errors: FormErrors = {}

  // Validar DNI
  if (!data.dni || data.dni.length !== VALIDATION_RULES.DNI_LENGTH) {
    errors.dni = `El DNI debe tener ${VALIDATION_RULES.DNI_LENGTH} digitos`
  }

  // Validar celular
  if (!data.celular || data.celular.length < VALIDATION_RULES.CELULAR_MIN_LENGTH) {
    errors.celular = "Ingrese un numero de celular valido"
  }

  // Validar nombres
  if (!data.nombres.trim()) {
    errors.nombres = "Los nombres son obligatorios"
  }

  // Validar apellidos
  if (!data.apellidos.trim()) {
    errors.apellidos = "Los apellidos son obligatorios"
  }

  // Validar motivo
  if (!data.motivo) {
    errors.motivo = "Seleccione el motivo de la visita"
  }

  // Validar tipo de persona
  if (!data.tipo_persona) {
    errors.tipo_persona = "Seleccione el tipo de persona"
  }

  // Validar nombre de la persona a visitar
  if (!data.nombre_persona.trim()) {
    errors.nombre_persona = "Ingrese el nombre de la persona a visitar"
  }

  return errors
}

export function isFormValid(errors: FormErrors): boolean {
  return Object.keys(errors).length === 0
}

export function sanitizeNumericInput(value: string): string {
  return value.replace(/\D/g, "")
}
