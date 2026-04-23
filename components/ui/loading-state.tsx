import { Loader2 } from "lucide-react"

interface LoadingStateProps {
  message?: string
  fullScreen?: boolean
}

export function LoadingState({ 
  message = "Cargando...", 
  fullScreen = false 
}: LoadingStateProps) {
  const containerClass = fullScreen 
    ? "min-h-screen flex items-center justify-center" 
    : "py-12"

  return (
    <div className={`${containerClass} bg-background`}>
      <div className="text-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
        <p className="text-muted-foreground">{message}</p>
      </div>
    </div>
  )
}
