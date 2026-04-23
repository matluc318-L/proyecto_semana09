import Link from "next/link"
import { ArrowLeft } from "lucide-react"

interface BackLinkProps {
  href?: string
  label?: string
}

export function BackLink({ href = "/inicio", label = "Volver al inicio" }: BackLinkProps) {
  return (
    <Link 
      href={href} 
      className="inline-flex items-center text-primary hover:underline mb-6"
    >
      <ArrowLeft className="h-4 w-4 mr-2" />
      {label}
    </Link>
  )
}
