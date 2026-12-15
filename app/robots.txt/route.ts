import { NextResponse } from "next/server"

const ROBOTS_CONTENT = `# inkup.io · Content Signals (https://contentsignals.org)
# search: sí · respuestas de asistentes de IA con nuestro contenido: sí · entrenar modelos: no
User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /
Sitemap: https://inkup.io/sitemap.xml
`

export async function GET() {
  return new NextResponse(ROBOTS_CONTENT, {
    headers: {
      "Content-Type": "text/plain",
    },
  })
}
