import type React from "react"

interface MovieCardProps {
  children: React.ReactNode
}


export function MovieCard({children}: MovieCardProps) {
  <div>
    {children}
  </div>
}