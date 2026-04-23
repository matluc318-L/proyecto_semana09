interface ComprobanteHeaderProps {
  codigo: string
}

export function ComprobanteHeader({ codigo }: ComprobanteHeaderProps) {
  return (
    <>
      <div className="bg-primary text-primary-foreground py-6 px-6 text-center">
        <h1 className="text-2xl font-bold mb-1">COMPROBANTE DE VISITA</h1>
        <p className="text-primary-foreground/80">Institucion Educativa</p>
      </div>

      <div className="p-6">
        <div className="text-center mb-6 pb-6 border-b border-border">
          <p className="text-sm text-muted-foreground mb-1">Codigo de Visita</p>
          <p className="text-2xl font-bold text-primary tracking-wider">{codigo}</p>
        </div>
      </div>
    </>
  )
}
