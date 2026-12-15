import type { Metadata } from "next"
import type React from "react"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  path: "/landing-masterclass-tattoo",
  title: "Masterclass gratuita para organizar tus citas | Inkup",
  description:
    "Masterclass gratuita para tatuadores: organiza tus citas paso a paso y pasa menos tiempo respondiendo mensajes.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
