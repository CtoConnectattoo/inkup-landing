# SEO y GEO de inkup.io

Un agente revisa cada semana cómo posiciona inkup.io en Google y en las respuestas de las IAs (AI Overview, AI Mode, ChatGPT, Perplexity) y propone cambios en **un PR** que revisa una persona. El motor y el playbook viven en el kit compartido [CtoConnectattoo/seo-geo-kit](https://github.com/CtoConnectattoo/seo-geo-kit); aquí solo están los datos y la configuración de Inkup.

## Reglas de Inkup (mandan sobre el playbook del kit)

- Datos de producto, precios («+ IVA», mensual o anual), cifras y testimonios: solo de la skill `inkup-producto` (fuente: la home de inkup.io). La página `/precios` está desactualizada y no es fuente.
- Tono: skill `inkup-tono-de-marca`. Identidad visual: `inkup-branding`.
- **Voz del cliente**: [`icp.md`](icp.md) (estudio de ICP del 14 nov 2026). Vocabulario por país (presupuesto/cotización, señal/seña/anticipo), qué buscan de verdad y el criterio «encaje con el ICP». Manda en títulos, H1, descriptions y preguntas GEO.
- Público principal: tatuadores, estudios de tatuaje y piercers. Otros sectores solo hablando del mecanismo, sin casos ni cifras inventadas.
- Nunca prometer que Inkup responde, cotiza o agenda por el profesional, ni que es un bot dentro de WhatsApp, ni API oficial de WhatsApp, ni más ventas o reservas, ni reembolsos, ni soporte 24/7, ni prueba sin tarjeta, ni planes Enterprise. La única cifra es «más de 3.300 profesionales en 15 países».
- Nada de Kalmaa: es otra línea con otro dominio. Las keywords que comparten («alternativa a manychat», «manychat», «automatizar mensajes instagram», «enlace whatsapp instagram», «link de whatsapp», «crear link de whatsapp») son de Kalmaa y en `keywords.json` quedan como `watch`: inkup.io no las empuja. Reparto del 14 nov 2026: inkup.io solo ataca la versión para tatuadores de «link de WhatsApp para Instagram» y «cómo poner WhatsApp en Instagram».

## Piezas

| Fichero | Qué es |
|---|---|
| `config.json` | Configuración del agente (dominio, Search Console, mercados, tope de Apify de 6 $/mes, receta de página, promesas prohibidas, rutas protegidas). Esquema en el kit. |
| `keywords.json` | Mapa keyword → URL con papel y volumen. |
| `geo-queries.json` | Preguntas GEO semanales. |
| `icp.md` | Voz del cliente para SEO y GEO (regla del proyecto, en `config.rules.files`). |
| `history/AAAA-MM-DD/` | Datos brutos de cada semana (los escribe el colector). |
| `reports/AAAA-MM-DD.md` | Informe semanal del agente. |

## Agente semanal (reglas que antes iban en el prompt de la rutina)

- Datos de producto, precios (siempre «+ IVA» y periodicidad), cifras y testimonios solo de la home de https://inkup.io; la página `/precios` está desactualizada y no es fuente.
- Nada de Kalmaa: no uses claims, keywords, código ni datos de kalmaa.io. Las keywords marcadas en `keywords.json` como compartidas con Kalmaa no se empujan hasta que una persona decida el reparto: déjalo como un bloque `seo-decision` con id `inkup-reparto-kalmaa`.
- Stack: Next.js 14. Compila con `npm ci && npm run build` (Node 20) y audita también en vivo con `--source live`.
- Google Drive, solo lectura: contexto de Inkup.

## Puerta (fusión automática)

`.github/workflows/seo-gate.yml` ejecuta la puerta del kit (`bin/gate.mjs`) en cada PR de una rama `seo/`: compila la base y el PR, audita los dos y deja un comentario fijo con lo que haría y el estado `seo-gate`. Está en **modo activo** desde el 15 dic 2026 (`SEO_GATE_MODE: activo`; para volver a sombra, cambia esa línea): fusiona `seo:datos` al pasar, `seo:tecnico` con Vercel en verde y `seo:contenido` 48 h después si nadie pone la etiqueta `seo:veto`; `seo:decision` nunca. Reglas completas en el README del kit.

## En local

Con el kit clonado junto a este repo:

```bash
node ../seo-geo-kit/bin/validate.mjs --project .
node ../seo-geo-kit/bin/collect.mjs  --project . --dry-run
node ../seo-geo-kit/bin/audit.mjs    --project . --source live
```

Credenciales (`GSC_SERVICE_ACCOUNT`, `APIFY_TOKEN`) solo en el entorno de la rutina o del shell; nunca en el repo.
