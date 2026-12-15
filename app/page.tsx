import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"
import { LandingPage } from "@/components/home/landing-page"

// La home es un componente cliente: los metadatos (canonical y og:image) van aquí, en el servidor.
export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "Inkup - Consultas completas en tu WhatsApp",
  description:
    "Un enlace para artistas, estudios y piercers: tu cliente responde unas preguntas y se le abre WhatsApp contigo con el mensaje ya escrito.",
})

export default function Page() {
  return <LandingPage />
}
