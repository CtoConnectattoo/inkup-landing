import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"
import { Header } from "@/components/header"

export const metadata: Metadata = pageMetadata({
  path: "/politica-de-cookies",
  title: "Política de privacidad y cookies | Inkup",
  description:
    "Cómo trata Inkup tus datos personales y qué cookies usa inkup.io: responsable, finalidades, base legal, plazos y cómo ejercer tus derechos.",
})

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-24 pb-16 container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tighter mb-8">POLÍTICA DE PRIVACIDAD</h1>
          <p className="text-muted-foreground mb-2">Fecha de entrada en vigor: 23/02/24</p>
          <p className="text-muted-foreground mb-8">Última actualización: 29/12/26 (apartados 9 y 12)</p>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-4">1. RESPONSABLE DEL TRATAMIENTO</h2>
            <p className="mb-2">Empresa: Connectattoo S.L. ("Inkup")</p>
            <p className="mb-2">CIF: B05270608</p>
            <p className="mb-2">Domicilio: C/ Marie Curie, 8, 29590 Málaga (España)</p>
            <p className="mb-2">Email de contacto: info@inkup.io</p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-4">2. DATOS RECOPILADOS</h2>
            <p className="mb-4">Recopilamos datos personales que los usuarios nos proporcionan al registrarse, como:</p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Nombre y apellidos</li>
              <li>Correo electrónico</li>
              <li>Datos de facturación</li>
              <li>Datos sobre el uso de la plataforma</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-4">3. FINALIDAD DEL TRATAMIENTO</h2>
            <p className="mb-4">Los datos se tratarán para:</p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Proveer los servicios contratados</li>
              <li>Gestionar cuentas de usuario</li>
              <li>Comunicaciones y soporte</li>
              <li>Cumplimiento de obligaciones legales y fiscales</li>
              <li>Mejora del producto y análisis estadístico</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-4">4. BASE LEGAL</h2>
            <p className="mb-4">El tratamiento se basa en:</p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>La ejecución de un contrato</li>
              <li>El consentimiento del interesado</li>
              <li>El cumplimiento de obligaciones legales</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-4">5. ALOJAMIENTO Y ACCESO A LOS DATOS</h2>
            <p className="mb-4">
              Los datos se alojan en servidores de Siteground Europe, dentro del Espacio Económico Europeo.
            </p>
            <p className="mb-4">
              Solo el personal autorizado de Inkup y sus proveedores técnicos pueden acceder a los datos, y siempre bajo
              contrato de confidencialidad.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-4">6. CONSERVACIÓN DE LOS DATOS</h2>
            <p className="mb-4">
              Los datos se conservarán mientras el usuario tenga una cuenta activa. Tras la cancelación, se eliminarán
              pasados 30 días, salvo obligaciones legales que exijan su conservación.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-4">7. DERECHOS DE LOS USUARIOS</h2>
            <p className="mb-4">Los usuarios pueden ejercer los siguientes derechos:</p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Acceder a sus datos</li>
              <li>Rectificar datos inexactos</li>
              <li>Solicitar la supresión (derecho al olvido)</li>
              <li>Limitar u oponerse al tratamiento</li>
              <li>Solicitar la portabilidad</li>
            </ul>
            <p className="mb-4">Para ejercer estos derechos, contactar en: info@inkup.io</p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-4">8. SEGURIDAD</h2>
            <p className="mb-4">
              Aplicamos medidas técnicas y organizativas adecuadas para proteger los datos contra accesos no
              autorizados, alteración o pérdida accidental. Todos los empleados han firmado acuerdos de
              confidencialidad.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-4">9. TRANSFERENCIAS INTERNACIONALES</h2>
            <p className="mb-4">
              Algunos datos se tratan fuera del EEE. La aplicación hi.inkup.io se ejecuta en servidores de Vercel situados en
              Estados Unidos. Si conectas tu Google Calendar, consulta también el apartado 12.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-4">10. CAMBIOS EN LA POLÍTICA</h2>
            <p className="mb-4">
              Nos reservamos el derecho a modificar esta Política. Cualquier cambio será comunicado en el sitio web y
              por correo electrónico.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-4">11. AUTORIDAD DE CONTROL</h2>
            <p className="mb-4">
              En caso de considerar que sus derechos han sido vulnerados, puede presentar una reclamación ante la
              Agencia Española de Protección de Datos (www.aepd.es).
            </p>
          </section>

          <section id="google-calendar" className="mb-8 scroll-mt-24">
            <h2 className="text-xl font-bold mb-4">12. DATOS DE GOOGLE CALENDAR</h2>
            <p className="mb-4">
              Este apartado se aplica solo si conectas tu Google Calendar a la función «Recordatorios» de Inkup (hi.inkup.io), que está en beta y solo aparece en las cuentas en las que la activamos. Sirve para avisar por WhatsApp a tus clientes antes de su cita. Describe dónde se tratan estos datos y cuánto se conservan, en lugar de lo que indican con carácter general los apartados 5, 6 y 9.
            </p>
            <h3 className="font-semibold mb-2">A qué accedemos</h3>
            <p className="mb-4">
              Con tu permiso, y siempre en modo de solo lectura:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>La lista de tus calendarios: nombre, identificador, zona horaria y cuál es el principal. El identificador del principal suele ser tu dirección de Google.</li>
              <li>Las próximas citas de los calendarios que elijas: identificador, estado, título, descripción y fecha y hora de inicio.</li>
            </ul>
            <p className="mb-4">
              Inkup no crea, cambia ni borra nada en tu calendario.
            </p>
            <h3 className="font-semibold mb-2">Para qué los usamos</h3>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Mostrarte tus calendarios y tus próximas citas en la pantalla «Recordatorios».</li>
              <li>Buscar en el título y la descripción de la cita el teléfono de tu cliente.</li>
              <li>Calcular cuándo toca avisar y enviar el recordatorio si lo has activado.</li>
            </ul>
            <p className="mb-4">
              La función «Recordatorios» no usa estos datos para publicidad. Tampoco los utiliza para desarrollar, mejorar ni entrenar modelos de inteligencia artificial o aprendizaje automático.
            </p>
            <h3 className="font-semibold mb-2">Qué guardamos</h3>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>El permiso de conexión que nos da Google (token), cifrado; el identificador de tu calendario principal, los calendarios elegidos y su zona horaria.</li>
              <li>De cada recordatorio: identificadores del calendario y de la cita, fecha y hora, teléfono del destinatario y resultado del envío.</li>
              <li>De cada cita que corrijas en Inkup: sus identificadores, fecha y hora, el teléfono que escribas y si has marcado «No avisar».</li>
            </ul>
            <p className="mb-4">
              No guardamos en nuestra base de datos el título ni la descripción de las citas: los leemos de Google cada vez que hacen falta.
            </p>
            <h3 className="font-semibold mb-2">Con quién los compartimos</h3>
            <p className="mb-4">
              En esta función intervienen estos proveedores:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Supabase: aloja la base de datos, en Fráncfort (Alemania).</li>
              <li>Vercel: ejecuta la aplicación, en servidores de Estados Unidos.</li>
              <li>Kapso (Estados Unidos) y WhatsApp, de Meta: cuando se envía un recordatorio, reciben el teléfono del destinatario y el texto del recordatorio, con el día y la hora de la cita y el nombre y el teléfono de tu estudio, para entregar el mensaje.</li>
            </ul>
            <p className="mb-4">
              Por tanto, esta función implica tratar datos fuera del Espacio Económico Europeo. No enviamos a Kapso ni a WhatsApp el título ni la descripción de la cita.
            </p>
            <h3 className="font-semibold mb-2">Cuánto tiempo los conservamos y cómo eliminarlos</h3>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Un proceso automático borra de nuestra base de datos los registros de recordatorios y las correcciones cuando pasan 30 días desde la fecha de la cita. Este plazo no incluye las posibles copias de seguridad.</li>
              <li>Puedes desconectar Google cuando quieras en «Recordatorios», con «Desconectar el calendario». Al hacerlo borramos el token, el identificador de tu cuenta y los calendarios elegidos, dejan de enviarse recordatorios y pedimos a Google que retire el permiso. Los registros anteriores siguen el plazo de 30 días.</li>
              <li>También puedes retirar el permiso desde <a href="https://myaccount.google.com/connections" className="underline" target="_blank" rel="noreferrer">tu cuenta de Google</a>. En ese caso, el token que tenemos guardado no se borra automáticamente: puedes pedirnos que lo borremos, o volver a conectar el calendario y desconectarlo desde Inkup.</li>
              <li>Puedes solicitar que borremos antes estos datos, incluidas tus preferencias de recordatorios, en info@inkup.io, como se indica en el apartado 7.</li>
            </ul>
            <h3 className="font-semibold mb-2">Uso limitado</h3>
            <p className="mb-4">
              El uso que hace Inkup de la información recibida de las API de Google, y su transferencia a cualquier otra aplicación, se ajustarán a la <a href="https://developers.google.com/terms/api-services-user-data-policy" className="underline" target="_blank" rel="noreferrer">Política de Datos de Usuario de los Servicios de API de Google</a>, incluidos los <a href="https://developers.google.com/terms/api-services-user-data-policy#additional_requirements_for_specific_api_scopes" className="underline" target="_blank" rel="noreferrer">requisitos de Uso Limitado</a>.
            </p>
            <p className="mb-4" lang="en">
              Inkup's use and transfer to any other app of information received from Google APIs will adhere to the <a href="https://developers.google.com/terms/api-services-user-data-policy" className="underline" target="_blank" rel="noreferrer">Google API Services User Data Policy</a>, including the <a href="https://developers.google.com/terms/api-services-user-data-policy#additional_requirements_for_specific_api_scopes" className="underline" target="_blank" rel="noreferrer">Limited Use requirements</a>.
            </p>
          </section>
        </div>
      </main>
    </div>
  )
}
