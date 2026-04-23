import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { FormField } from "./form-field"
import { FormSection } from "./form-section"
import { MOTIVOS_VISITA, TIPOS_PERSONA, GRADOS, SECCIONES } from "@/lib/constants"
import type { VisitaFormData, FormErrors } from "@/types/visita"

interface DatosVisitaFieldsProps {
  formData: VisitaFormData
  errors: FormErrors
  onChange: (field: keyof VisitaFormData, value: string) => void
}

export function DatosVisitaFields({ formData, errors, onChange }: DatosVisitaFieldsProps) {
  return (
    <FormSection title="Datos de la Visita">
      <FormField id="motivo" label="Motivo de la visita" required error={errors.motivo}>
        <Select value={formData.motivo} onValueChange={(value) => onChange("motivo", value)}>
          <SelectTrigger className={errors.motivo ? "border-destructive" : ""}>
            <SelectValue placeholder="Seleccione el motivo" />
          </SelectTrigger>
          <SelectContent>
            {MOTIVOS_VISITA.map(motivo => (
              <SelectItem key={motivo} value={motivo}>{motivo}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FormField>

      <div className="grid sm:grid-cols-2 gap-4">
        <FormField id="tipo_persona" label="Tipo de persona a visitar" required error={errors.tipo_persona}>
          <Select value={formData.tipo_persona} onValueChange={(value) => onChange("tipo_persona", value)}>
            <SelectTrigger className={errors.tipo_persona ? "border-destructive" : ""}>
              <SelectValue placeholder="Seleccione el tipo" />
            </SelectTrigger>
            <SelectContent>
              {TIPOS_PERSONA.map(tipo => (
                <SelectItem key={tipo} value={tipo}>{tipo}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>

        <FormField id="nombre_persona" label="Nombre de la persona" required error={errors.nombre_persona}>
          <Input
            id="nombre_persona"
            type="text"
            placeholder="Ej: Diego Martinez"
            value={formData.nombre_persona}
            onChange={(e) => onChange("nombre_persona", e.target.value)}
            className={errors.nombre_persona ? "border-destructive" : ""}
          />
        </FormField>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <FormField id="grado" label="Grado (opcional)">
          <Select value={formData.grado} onValueChange={(value) => onChange("grado", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccione el grado" />
            </SelectTrigger>
            <SelectContent>
              {GRADOS.map(grado => (
                <SelectItem key={grado} value={grado}>{grado}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>

        <FormField id="seccion" label="Seccion (opcional)">
          <Select value={formData.seccion} onValueChange={(value) => onChange("seccion", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccione la seccion" />
            </SelectTrigger>
            <SelectContent>
              {SECCIONES.map(seccion => (
                <SelectItem key={seccion} value={seccion}>{seccion}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>
      </div>

      {formData.motivo === "Otro" && (
        <FormField id="motivo_otro" label="Especifique el motivo">
          <Textarea
            id="motivo_otro"
            placeholder="Describa el motivo de su visita..."
            rows={3}
          />
        </FormField>
      )}
    </FormSection>
  )
}
