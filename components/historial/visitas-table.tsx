import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Eye } from "lucide-react"
import type { Visita } from "@/types/visita"

interface VisitasTableProps {
  visitas: Visita[]
}

export function VisitasTable({ visitas }: VisitasTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <Table>
        <TableHeader>
          <TableRow className="bg-secondary">
            <TableHead className="font-semibold">Codigo</TableHead>
            <TableHead className="font-semibold">Visitante</TableHead>
            <TableHead className="font-semibold">DNI</TableHead>
            <TableHead className="font-semibold">Motivo</TableHead>
            <TableHead className="font-semibold">Persona Visitada</TableHead>
            <TableHead className="font-semibold">Fecha</TableHead>
            <TableHead className="font-semibold">Hora</TableHead>
            <TableHead className="font-semibold text-center">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {visitas.map((visita) => (
            <TableRow key={visita.id} className="hover:bg-muted/50">
              <TableCell className="font-mono text-sm font-medium text-primary">
                {visita.codigo}
              </TableCell>
              <TableCell>
                {visita.nombres} {visita.apellidos}
              </TableCell>
              <TableCell className="font-mono">{visita.dni}</TableCell>
              <TableCell>{visita.motivo}</TableCell>
              <TableCell>
                {visita.nombre_persona}
                <span className="text-muted-foreground text-xs block">
                  ({visita.tipo_persona})
                </span>
              </TableCell>
              <TableCell>{visita.fecha_entrada}</TableCell>
              <TableCell>{visita.hora_entrada}</TableCell>
              <TableCell className="text-center">
                <Link href={`/comprobante/${visita.codigo}`}>
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4 mr-1" />
                    Ver
                  </Button>
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
