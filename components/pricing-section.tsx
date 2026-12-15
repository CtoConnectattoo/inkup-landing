"use client"

import * as React from "react"
import Link from "next/link"
import { Check } from "lucide-react"
import { usePathname } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { PricingToggle } from "./pricing-toggle"

export interface PricingTier {
  name: string
  monthlyPrice: number
  annualPrice: number
  oldMonthlyPrice?: number
  oldAnnualPrice?: number
  badgeText?: string
  features: string[]
  isPopular?: boolean
  isCustom?: boolean
  customPriceLabel?: string
  ctaHref?: string
  ctaLabel?: string
}

interface PricingSectionProps {
  excludePlans?: string[]
  title?: React.ReactNode
  subtitle?: string
  customTiers?: PricingTier[]
  defaultPeriod?: "monthly" | "annual"
  /** Texto bajo las tarjetas (condiciones de la prueba, etc.) */
  note?: React.ReactNode
  /** Etiqueta del título: h1 en /precios, h2 donde la página ya tiene su H1 */
  titleAs?: "h1" | "h2"
}

/* Planes tal y como existen hoy en hi.inkup.io (config/plans.ts de la app y catálogo seo/producto/funcionalidades.json). */
export const PLAN_TIERS: PricingTier[] = [
  {
    name: "Profesional",
    monthlyPrice: 29,
    annualPrice: 12,
    ctaLabel: "Empezar la prueba gratis",
    features: [
      "100 consultas al mes",
      "Hasta 5 asistentes",
      "Selectores con imágenes y 5 idiomas",
      "Panel de consultas con exportación",
      "Cancela cuando quieras",
    ],
  },
  {
    name: "Premium",
    monthlyPrice: 49,
    annualPrice: 19,
    isPopular: true,
    badgeText: "Más elegido",
    ctaLabel: "Empezar la prueba gratis",
    features: [
      "1.000 consultas al mes",
      "Hasta 10 asistentes",
      "Soporte prioritario",
      "Todo lo del plan Profesional",
    ],
  },
]

export function PricingSection({
  excludePlans = [],
  title,
  subtitle,
  customTiers,
  defaultPeriod = "annual",
  note,
  titleAs = "h2",
}: PricingSectionProps) {
  const TitleTag = titleAs
  const [isAnnual, setIsAnnual] = React.useState(defaultPeriod === "annual")
  const pathname = usePathname()

  const isLandingTattoo = pathname === "/landing-tattoo"
  const effectivePeriod = isLandingTattoo ? false : isAnnual

  const tiersToUse = customTiers || PLAN_TIERS
  const filteredTiers = tiersToUse.filter((tier) => !excludePlans.includes(tier.name))

  const getPaymentLink = (tier: string, isAnnual: boolean) => {
    if (pathname === "/") {
      // Updated signup URL to include /auth path
      return "https://hi.inkup.io/auth/signup"
    }

    if (pathname === "/landing-tattoo") {
      return "https://buy.stripe.com/8x29AU0gr32p0nU8n5bZe1k"
    }

    // Updated signup URL to include /auth path
    return "https://hi.inkup.io/auth/signup"
  }

  return (
    <section className="py-16 md:py-24">
      <div className="container px-4 mx-auto text-left">
        <div className="text-center space-y-8 mb-16">
          <TitleTag className="text-4xl md:text-5xl font-bold tracking-tight">
            {title || "Precios simples y transparentes"}
          </TitleTag>
          <p className="text-xl text-muted-foreground">{subtitle || "7 días de prueba · Hoy no pagas nada · Sin permanencia"}</p>
          <PricingToggle onPeriodChange={setIsAnnual} defaultValue={isAnnual} hideAnnual={isLandingTattoo} />
        </div>

        <div
          className={`grid gap-8 mx-auto ${
            filteredTiers.length === 1
              ? "md:grid-cols-1 justify-items-center max-w-md"
              : filteredTiers.length >= 3
                ? "md:grid-cols-2 lg:grid-cols-3 max-w-5xl"
                : "md:grid-cols-2 max-w-4xl"
          }`}
        >
          {filteredTiers.map((tier) => (
            <Card
              key={tier.name}
              className={`relative flex flex-col h-full bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border-gray-700/50 shadow-xl ${
                tier.isPopular ? "ring-2 ring-purple-600/50" : ""
              } ${filteredTiers.length === 1 ? "max-w-md w-full" : ""}`}
            >
              {tier.isPopular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-6 py-2 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-pink-600 rounded-full shadow-lg">
                  {tier.badgeText || "Popular"}
                </span>
              )}
              <CardHeader>
                <CardTitle className="text-xl text-white">{tier.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col space-y-6">
                <div className="space-y-2">
                  {tier.isCustom ? (
                    <div className="flex items-baseline">
                      <span className="text-4xl font-bold text-white">
                        {tier.customPriceLabel ?? "A medida"}
                      </span>
                    </div>
                  ) : (
                    <>
                      {(effectivePeriod ? tier.oldAnnualPrice : tier.oldMonthlyPrice) && (
                        <div className="flex items-baseline text-gray-500">
                          <span className="text-2xl font-bold line-through">
                            €{effectivePeriod ? tier.oldAnnualPrice : tier.oldMonthlyPrice}
                          </span>
                          <span className="ml-2 text-sm">/mes</span>
                        </div>
                      )}
                      <div className="flex items-baseline">
                        <span className="text-4xl font-bold text-white">€</span>
                        <span className="text-5xl font-bold text-white">
                          {effectivePeriod ? tier.annualPrice : tier.monthlyPrice}
                        </span>
                        <span className="ml-2 text-gray-300">/mes + IVA</span>
                      </div>
                      {effectivePeriod && <div className="text-xs text-gray-400">con pago anual</div>}
                      {(effectivePeriod ? tier.oldAnnualPrice : tier.oldMonthlyPrice) && (
                        <div className="text-emerald-400 font-semibold text-sm">
                          Ahorras €
                          {pathname === "/landing-tattoo" && effectivePeriod
                            ? "84"
                            : effectivePeriod
                              ? (tier.oldAnnualPrice || 0) - tier.annualPrice
                              : (tier.oldMonthlyPrice || 0) - tier.monthlyPrice}
                        </div>
                      )}
                    </>
                  )}
                </div>
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-r from-purple-600/20 to-pink-600/20 flex items-center justify-center mt-0.5">
                        <Check className="w-3 h-3 text-purple-400" strokeWidth={3} />
                      </div>
                      <span className="text-gray-300 leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className={`w-full font-semibold ${
                    tier.isPopular
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0"
                      : "bg-white text-gray-900 hover:bg-gray-100 border-0"
                  }`}
                  asChild
                >
                  {(() => {
                    const href = tier.ctaHref ?? getPaymentLink(tier.name, effectivePeriod)
                    const label = tier.ctaLabel ?? "Unirme ahora"
                    const isInternal = href.startsWith("/")
                    return isInternal ? (
                      <Link href={href}>{label}</Link>
                    ) : (
                      <a href={href} target="_blank" rel="noopener noreferrer">
                        {label}
                      </a>
                    )
                  })()}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        {note && <p className="mt-8 text-center text-sm text-muted-foreground max-w-2xl mx-auto">{note}</p>}
      </div>
    </section>
  )
}
