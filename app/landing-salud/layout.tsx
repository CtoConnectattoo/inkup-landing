import type { Metadata } from "next"
import type React from "react"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  path: "/landing-salud",
  title: "Cierra más citas con menos ruido | Inkup",
  description:
    "Inkup recoge las consultas completas a cualquier hora y te las manda a tu WhatsApp, con los datos que necesitas para responder.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
