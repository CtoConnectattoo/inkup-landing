import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"
import { Header } from "@/components/header"
import { ResourcesSection } from "@/components/resources-section"
import { Footer } from "@/components/footer"

export const metadata: Metadata = pageMetadata({
  path: "/recursos",
  title: "Recursos para tatuadores y estudios | Inkup",
  description:
    "Guías, newsletter y formación gratuita para tatuadores y estudios que quieren pasar menos tiempo contestando mensajes y recibir consultas completas.",
})

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-16">
        <ResourcesSection />
        <Footer />
      </main>
    </div>
  )
}
