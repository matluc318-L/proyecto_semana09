// Constantes del sistema de visitas

export const MOTIVOS_VISITA = [
  "Entrega de documentos",
  "Reunion con docente",
  "Consulta administrativa",
  "Recoger estudiante",
  "Matricula",
  "Tramite de certificados",
  "Otro"
] as const

export const TIPOS_PERSONA = [
  "Docente",
  "Director/a",
  "Subdirector/a",
  "Secretaria",
  "Personal administrativo",
  "Coordinador/a",
  "Otro"
] as const

export const GRADOS = ["1ro", "2do", "3ro", "4to", "5to", "6to"] as const

export const SECCIONES = ["A", "B", "C", "D", "E"] as const

export const QR_CONFIG = {
  width: 200,
  margin: 2,
  color: {
    dark: "#1a1a2e",
    light: "#ffffff"
  }
} as const

export const VALIDATION_RULES = {
  DNI_LENGTH: 8,
  CELULAR_MIN_LENGTH: 9
} as const

// Tipos derivados de las constantes
export type MotivoVisita = typeof MOTIVOS_VISITA[number]
export type TipoPersona = typeof TIPOS_PERSONA[number]
export type Grado = typeof GRADOS[number]
export type Seccion = typeof SECCIONES[number]
