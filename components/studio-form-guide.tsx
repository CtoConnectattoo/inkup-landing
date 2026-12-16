import Link from "next/link"

// Bloque de texto de /soluciones/software-para-estudios-de-tatuaje.
// Datos de producto: los mismos que components/studio-faq-data.ts (skill inkup-producto).
export function StudioFormGuide() {
  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
          Qué hace un programa para estudios de tatuaje (y qué no)
        </h2>
        <p className="text-lg text-gray-700 mb-6">
          Un software o programa de gestión para un estudio de tatuaje puede cubrir cosas distintas: la agenda, la
          caja o la primera consulta. Inkup se ocupa de la primera consulta, que es donde un estudio pierde más
          tiempo: el «hola, ¿precio?» sin idea, zona ni tamaño.
        </p>
        <h3 className="text-xl font-semibold text-black mb-3">Qué hace</h3>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
          <li>
            Pregunta al cliente el servicio, el estilo, la zona, el tamaño, las referencias y cuándo quiere venir,
            con botones e imágenes.
          </li>
          <li>Abre el WhatsApp del estudio con el mensaje ya escrito con esos datos.</li>
          <li>
            Guarda cada consulta en un panel, con filtros por estado (pendiente, respondida, cliente), servicio y
            fecha, y exporta la lista de clientes.
          </li>
          <li>Admite varios asistentes por cuenta: hasta 5 en el plan Profesional y hasta 10 en el Premium.</li>
          <li>Funciona con WhatsApp personal o WhatsApp Business, sin la API de WhatsApp.</li>
        </ul>
        <h3 className="text-xl font-semibold text-black mb-3">Qué no hace</h3>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
          <li>No sustituye a tu agenda: el cliente indica cuándo le viene bien y tú cierras la cita como siempre.</li>
          <li>No es un bot ni contesta por ti: el presupuesto y la conversación los lleva el estudio.</li>
        </ul>
        <h3 className="text-xl font-semibold text-black mb-3">Guías para el WhatsApp del estudio</h3>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>
            <Link className="text-purple-700 underline" href="/blog/como-cualificar-consultas-en-tatuajes">
              Cómo dar presupuesto o cotizar un tatuaje
            </Link>
          </li>
          <li>
            <Link className="text-purple-700 underline" href="/blog/plantillas-respuestas-rapidas-whatsapp-business">
              Respuestas rápidas en WhatsApp Business para tatuadores
            </Link>
          </li>
          <li>
            <Link className="text-purple-700 underline" href="/blog/etiquetas-whatsapp-para-organizar">
              Cómo poner etiquetas en WhatsApp Business
            </Link>
          </li>
          <li>
            <Link className="text-purple-700 underline" href="/blog/como-evitar-reservas-fantasma">
              Cómo evitar que el cliente no se presente a la cita
            </Link>
          </li>
        </ul>
      </div>
    </section>
  )
}
