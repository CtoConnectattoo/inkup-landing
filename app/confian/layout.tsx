import type { Metadata } from "next"
import type React from "react"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  path: "/confian",
  title: "Tatuadores y estudios que confían en Inkup",
  description:
    "Inspírate con tatuadores, estudios y piercers que ya usan Inkup para recibir consultas completas en su WhatsApp y ahorrar horas cada semana.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
