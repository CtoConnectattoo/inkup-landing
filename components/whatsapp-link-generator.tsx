"use client"

import { useMemo, useState } from "react"

const COUNTRIES = [
  { code: "34", label: "España (+34)" },
  { code: "52", label: "México (+52)" },
  { code: "54", label: "Argentina (+54)" },
  { code: "57", label: "Colombia (+57)" },
  { code: "56", label: "Chile (+56)" },
  { code: "51", label: "Perú (+51)" },
  { code: "593", label: "Ecuador (+593)" },
  { code: "58", label: "Venezuela (+58)" },
  { code: "598", label: "Uruguay (+598)" },
  { code: "1", label: "Estados Unidos (+1)" },
]

const TEMPLATES = [
  {
    id: "tatuaje",
    label: "Consulta de tatuaje",
    text: "Hola, quiero un tatuaje.\nIdea: \nZona del cuerpo: \nMedidas en cm: \nEstilo: \nTe mando referencias ahora.",
  },
  {
    id: "cita",
    label: "Pedir cita",
    text: "Hola, quiero pedir cita.\nQué quiero hacerme: \nDías que me vienen bien: ",
  },
  {
    id: "vacio",
    label: "Sin mensaje",
    text: "",
  },
]

export function WhatsAppLinkGenerator() {
  const [country, setCountry] = useState("34")
  const [phone, setPhone] = useState("")
  const [message, setMessage] = useState(TEMPLATES[0].text)
  const [copied, setCopied] = useState(false)

  const digits = useMemo(() => {
    let local = phone.replace(/\D/g, "").replace(/^0+/, "")
    // Argentina: los móviles llevan un 9 después del 54 y no llevan el 15.
    if (country === "54" && local && !local.startsWith("9")) local = `9${local}`
    return local
  }, [phone, country])

  const link = useMemo(() => {
    if (digits.length < 6) return ""
    const base = `https://wa.me/${country}${digits}`
    const text = message.trim()
    return text ? `${base}?text=${encodeURIComponent(text)}` : base
  }, [country, digits, message])

  const copy = async () => {
    if (!link) return
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 md:p-8 shadow-sm text-left">
      <div className="grid gap-5 md:grid-cols-[220px_minmax(0,1fr)]">
        <div>
          <label htmlFor="wa-country" className="block text-sm font-medium text-gray-900 mb-2">
            País
          </label>
          <select
            id="wa-country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-gray-900"
          >
            {COUNTRIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="wa-phone" className="block text-sm font-medium text-gray-900 mb-2">
            Tu número de WhatsApp
          </label>
          <input
            id="wa-phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="600 000 000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-3 text-gray-900"
          />
        </div>
      </div>

      <div className="mt-5">
        <p className="text-sm font-medium text-gray-900 mb-2">Mensaje que verá escrito el cliente</p>
        <div className="flex flex-wrap gap-2 mb-3">
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setMessage(t.text)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                message === t.text
                  ? "border-gray-900 bg-gray-900 text-white"
                  : "border-gray-300 text-gray-700 hover:border-gray-900"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <textarea
          aria-label="Mensaje prellenado"
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-3 text-gray-900"
        />
      </div>

      <div className="mt-5 rounded-lg bg-gray-50 border border-gray-200 p-4">
        <p className="text-sm font-medium text-gray-900 mb-2">Tu link de WhatsApp</p>
        <p className="break-all text-sm text-gray-700 min-h-[1.5rem]" aria-live="polite">
          {link || "Escribe tu número para crear el link."}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={copy}
            disabled={!link}
            className="rounded-lg bg-gray-900 px-5 py-3 text-sm font-semibold text-white disabled:opacity-40"
          >
            {copied ? "Copiado" : "Copiar link"}
          </button>
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-900"
            >
              Probar en WhatsApp
            </a>
          )}
        </div>
      </div>

      <p className="mt-4 text-xs text-gray-500">
        El link se crea en tu navegador. No guardamos tu número ni tu mensaje.
      </p>
    </div>
  )
}
