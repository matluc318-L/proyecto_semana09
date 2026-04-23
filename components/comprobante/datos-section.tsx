interface DatosSectionProps {
  title: string
  items: { label: string; value: string | null | undefined }[]
}

export function DatosSection({ title, items }: DatosSectionProps) {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-foreground border-b border-border pb-2">
        {title}
      </h3>
      <div className="space-y-3 text-sm">
        {items.map(({ label, value }) => 
          value ? (
            <div key={label} className="flex justify-between">
              <span className="text-muted-foreground">{label}:</span>
              <span className="font-medium text-foreground">{value}</span>
            </div>
          ) : null
        )}
      </div>
    </div>
  )
}
