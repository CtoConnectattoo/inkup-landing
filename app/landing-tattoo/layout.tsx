import type { Metadata } from "next"
import type React from "react"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  path: "/landing-tattoo",
  title: "Oferta para alumnos del entrenamiento | Inkup",
  description:
    "Oferta exclusiva de Inkup para alumnos del entrenamiento para tatuadores: recibe consultas completas en tu WhatsApp con un enlace.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
