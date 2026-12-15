import type { Metadata } from "next"
import type React from "react"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  path: "/embajador/matias-noble",
  title: "Inkup x Matías Noble | Beneficio para su academia",
  description:
    "La herramienta que usan en Noble Art para recibir las consultas de clientes, con un beneficio exclusivo para los alumnos de Matías Noble.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
