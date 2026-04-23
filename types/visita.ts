// Tipos base para el sistema de visitas

export interface Visita {
  id: number
  codigo: string
  dni: string
  celular: string
  nombres: string
  apellidos: string
  motivo: string
  tipo_persona: string
  nombre_persona: string
  grado: string
  seccion: string
  fecha_entrada: string
  hora_entrada: string
  created_at: string
}

export interface VisitaFormData {
  dni: string
  celular: string
  nombres: string
  apellidos: string
  motivo: string
  tipo_persona: string
  nombre_persona: string
  grado: string
  seccion: string
}

export interface VisitaCreateInput extends VisitaFormData {
  codigo: string
  fecha_entrada: string
  hora_entrada: string
}

export type FormErrors = Record<string, string>
