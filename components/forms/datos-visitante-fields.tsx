import { Input } from "@/components/ui/input"
import { FormField } from "./form-field"
import { FormSection } from "./form-section"
import type { VisitaFormData, FormErrors } from "@/types/visita"

interface DatosVisitanteFieldsProps {
  formData: VisitaFormData
  errors: FormErrors
  onChange: (field: keyof VisitaFormData, value: string) => void
}

export function DatosVisitanteFields({ formData, errors, onChange }: DatosVisitanteFieldsProps) {
  return (
    <FormSection title="Datos del Visitante">
      <div className="grid sm:grid-cols-2 gap-4">
        <FormField id="dni" label="DNI" required error={errors.dni}>
          <Input
            id="dni"
            type="text"
            maxLength={8}
            placeholder="12345678"
            value={formData.dni}
            onChange={(e) => onChange("dni", e.target.value)}
            className={errors.dni ? "border-destructive" : ""}
          />
        </FormField>

        <FormField id="celular" label="Celular" required error={errors.celular}>
          <Input
            id="celular"
            type="tel"
            maxLength={9}
            placeholder="987654321"
            value={formData.celular}
            onChange={(e) => onChange("celular", e.target.value)}
            className={errors.celular ? "border-destructive" : ""}
          />
        </FormField>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <FormField id="nombres" label="Nombres" required error={errors.nombres}>
          <Input
            id="nombres"
            type="text"
            placeholder="Juan Carlos"
            value={formData.nombres}
            onChange={(e) => onChange("nombres", e.target.value)}
            className={errors.nombres ? "border-destructive" : ""}
          />
        </FormField>

        <FormField id="apellidos" label="Apellidos" required error={errors.apellidos}>
          <Input
            id="apellidos"
            type="text"
            placeholder="Perez Garcia"
            value={formData.apellidos}
            onChange={(e) => onChange("apellidos", e.target.value)}
            className={errors.apellidos ? "border-destructive" : ""}
          />
        </FormField>
      </div>
    </FormSection>
  )
}
