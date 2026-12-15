import type { Metadata } from "next"

export const SITE_URL = "https://inkup.io"

// Imagen para compartir por defecto (la misma que usan /blog y /soluciones).
export const OG_IMAGE = {
  url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/inkup%20logo%20png-59Er5aqpOGAQMr6kvchos4u9fWUp00.png",
  width: 1200,
  height: 630,
  alt: "Inkup",
}

type PageMetaInput = {
  path: string
  title: string
  description: string
}

// Metadatos mínimos de una página: title, description, canonical absoluto y Open Graph con imagen.
export function pageMetadata({ path, title, description }: PageMetaInput): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Inkup",
      locale: "es_ES",
      type: "website",
      images: [OG_IMAGE],
    },
  }
}
