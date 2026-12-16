import type { Metadata } from "next"
import Link from "next/link"
import { pageMetadata } from "@/lib/seo"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import FaqSectionBlog from "@/components/faq-section-blog"
import { WhatsAppLinkGenerator } from "@/components/whatsapp-link-generator"

const CANONICAL_URL = "https://inkup.io/generador-link-whatsapp"

export const metadata: Metadata = pageMetadata({
  path: "/generador-link-whatsapp",
  title: "Crear link de WhatsApp gratis: generador con mensaje | Inkup",
  description:
    "Crea tu link de WhatsApp gratis en 10 segundos: pon tu número, elige el mensaje y copia el enlace wa.me. Con plantilla de consulta para tatuadores.",
})

const FAQ_ITEMS = [
  {
    question: "¿Cómo se crea un link de WhatsApp?",
    answer:
      "Escribe wa.me/ seguido de tu número con el prefijo de país, sin el «+», sin espacios y sin ceros delante. Por ejemplo, wa.me/34600000000. El generador de esta página lo monta por ti y añade el mensaje si quieres.",
  },
  {
    question: "¿El link de WhatsApp es gratis?",
    answer:
      "Sí. El formato wa.me es de WhatsApp y no tiene coste. Este generador también es gratis y no pide registro.",
  },
  {
    question: "¿Cómo añado un mensaje al link de WhatsApp?",
    answer:
      "Después del número se añade ?text= y el mensaje codificado (los espacios pasan a ser %20 y los saltos de línea %0A). El generador lo codifica solo: tú escribes el mensaje normal.",
  },
  {
    question: "¿Funciona con WhatsApp Business?",
    answer: "Sí. El link funciona igual con WhatsApp y con WhatsApp Business, en Android, iPhone y WhatsApp Web.",
  },
  {
    question: "¿Cómo se escribe un número de Argentina o de México?",
    answer:
      "Argentina: 54, luego 9, el código de área sin el 0 y el número sin el 15 (por ejemplo, wa.me/5491100000000). México: 52 y los 10 dígitos del número. El generador añade el 9 de Argentina si falta.",
  },
  {
    question: "¿El cliente puede borrar el mensaje?",
    answer:
      "Sí. El mensaje aparece escrito, pero el cliente puede cambiarlo o borrarlo antes de enviar. Si necesitas que los datos lleguen siempre, usa un formulario que haga las preguntas antes de abrir WhatsApp.",
  },
]

function StructuredData() {
  const app = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Generador de link de WhatsApp",
    url: CANONICAL_URL,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: "es-ES",
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    publisher: { "@type": "Organization", name: "Inkup", url: "https://inkup.io" },
  }
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  }
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: "https://inkup.io" },
      { "@type": "ListItem", position: 2, name: "Generador de link de WhatsApp", item: CANONICAL_URL },
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
    </>
  )
}

export default function GeneradorLinkWhatsAppPage() {
  return (
    <div className="min-h-screen bg-white">
      <StructuredData />
      <Header />
      <main className="pt-16">
        <section className="container mx-auto px-4 py-10 md:py-14">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Generador de link de WhatsApp gratis
            </h1>
            <p className="text-lg text-gray-700 mb-8">
              Pon tu número, elige el mensaje y copia tu enlace wa.me. Sirve para la bio de Instagram, las Stories,
              tu ficha de Google o un QR en el estudio.
            </p>
            <WhatsAppLinkGenerator />
          </div>
        </section>

        <section className="container mx-auto px-4 pb-16">
          <div className="max-w-3xl mx-auto space-y-10 text-gray-700 leading-relaxed">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Cómo crear un link de WhatsApp paso a paso</h2>
              <ol className="list-decimal pl-5 space-y-2">
                <li>
                  <strong>Elige tu país y escribe tu número.</strong> Sin el «+», sin espacios y sin ceros delante: el
                  generador los quita.
                </li>
                <li>
                  <strong>Elige el mensaje.</strong> Es el texto que el cliente verá ya escrito al abrir el chat.
                  Puedes usar una plantilla o escribir el tuyo.
                </li>
                <li>
                  <strong>Copia el link y pruébalo.</strong> Ábrelo desde otro móvil y mira qué mensaje te llega.
                </li>
                <li>
                  <strong>Pégalo donde te encuentran.</strong> En Instagram: Editar perfil → Enlaces → Añadir enlace
                  externo.
                </li>
              </ol>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Qué formato tiene un link de WhatsApp</h2>
              <p className="mb-3">
                El enlace es <strong>wa.me/</strong> y tu número con prefijo de país. Para España:{" "}
                <code>https://wa.me/34600000000</code>.
              </p>
              <p>
                Para que el chat se abra con un mensaje escrito se añade <strong>?text=</strong> y el mensaje
                codificado: <code>https://wa.me/34600000000?text=Hola%2C%20quiero%20un%20tatuaje</code>. Los espacios
                son %20 y los saltos de línea, %0A.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Link de WhatsApp para tatuadores: qué mensaje poner
              </h2>
              <p className="mb-3">
                Un wa.me a secas te trae «hola» y «¿precio?». Para dar presupuesto necesitas la idea, la zona, las
                medidas en cm, el estilo y referencias. La plantilla «Consulta de tatuaje» deja esas líneas escritas
                para que el cliente las rellene.
              </p>
              <p className="mb-3">
                El límite del wa.me es que el cliente puede borrar el texto y no puede adjuntar fotos desde el link.
                Si quieres que la consulta llegue siempre completa, Inkup te da un link con preguntas: el cliente elige
                estilo, zona y tamaño, sube referencias y al terminar se abre tu WhatsApp con todo escrito. Inkup no
                contesta por ti ni pone precios.
              </p>
              <p>
                <a
                  href="https://hi.inkup.io/auth/signup"
                  className="font-semibold text-gray-900 underline underline-offset-4"
                >
                  Crea tu link con preguntas: 7 días de prueba
                </a>
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Dónde poner tu link de WhatsApp</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  En la bio de Instagram y en el botón de contacto. Guía:{" "}
                  <Link href="/blog/link-en-bio-que-convierte-a-whatsapp" className="underline underline-offset-4">
                    link de WhatsApp en la bio de Instagram
                  </Link>
                  .
                </li>
                <li>En el sticker de enlace de las Stories y en tu ficha de Google.</li>
                <li>En un QR en el estudio o en las tarjetas de cuidados.</li>
                <li>
                  Si prefieres un formulario antes del chat:{" "}
                  <Link href="/como-hacer-un-formulario-en-whatsapp" className="underline underline-offset-4">
                    cómo hacer un formulario en WhatsApp
                  </Link>
                  .
                </li>
                <li>
                  Para saber qué pedir antes de dar precio:{" "}
                  <Link href="/blog/como-cualificar-consultas-en-tatuajes" className="underline underline-offset-4">
                    cómo cotizar un tatuaje
                  </Link>
                  .
                </li>
              </ul>
            </div>
          </div>
        </section>

        <FaqSectionBlog items={FAQ_ITEMS} />
        <Footer />
      </main>
    </div>
  )
}
