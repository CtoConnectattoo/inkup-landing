# Limpieza SEO del blog · noviembre 2026

Por qué: el blog tenía 138 posts escritos para «negocios de servicios». 116 traían el 2 % de los clics en 16 meses (Search Console, 14 nov 2026) y Google ya tenía 36 «rastreados, sin indexar». Inkup es solo para tatuaje desde el 8 nov 2026. Diagnóstico completo en la base de conocimiento (`inkup/marketing/diagnostico-seo-geo-2026-11.md`).

## Qué se hizo

- **Retirados (410)** en `middleware.ts`: 26 plantillas de otros sectores, `/alternativas`, `/alternativas/manychat` y `/alternativas/landbot`.
- **Fusionados (308 permanentes)** en `next.config.mjs`: 90 posts genéricos y 7 URLs que se enlazaban sin existir (soft 404), hacia 7 guías pilar. También `/asistente-whatsapp` → `/`, `/soluciones/captacion-clientes` → `/soluciones/artistas-independientes` y `/soluciones/gestion-consultas` → `/soluciones/software-para-estudios-de-tatuaje`.
- **Blog**: 22 posts. Los enlaces internos apuntan al destino final, sin barra final. Un post inexistente devuelve 404 real.

## Redirecciones por guía pilar

### /blog/como-cualificar-consultas-en-tatuajes (22)

- /blog/como-cualificar-consultas-en-estetica
- /blog/como-cualificar-consultas-por-instagram
- /blog/como-cualificar-consultas-por-whatsapp
- /blog/como-explicar-por-que-pides-datos
- /blog/como-filtrar-curiosos-sin-ser-borde
- /blog/como-guardar-datos-cliente-sin-crm
- /blog/como-priorizar-consultas-urgentes-vs-curiosos
- /blog/como-reducir-idas-y-vueltas-en-whatsapp
- /blog/como-usar-whatsapp-para-cerrar-no-para-recoger-info
- /blog/cuantas-preguntas-pedir-cliente
- /blog/dm-no-es-para-cualificar
- /blog/errores-al-centralizar-consultas
- /blog/errores-al-cualificar-clientes
- /blog/matriz-filtro-intencion-requisitos-presupuesto
- /blog/plantilla-cualificar-clientes-servicios
- /blog/plantilla-cualificar-por-instagram
- /blog/plantilla-cualificar-por-whatsapp
- /blog/plantilla-filtrar-curiosos
- /blog/plantilla-pedir-presupuesto-orientativo
- /blog/preguntas-para-filtrar-clientes-plantillas
- /blog/que-datos-pedir-antes-de-dar-precio
- /blog/que-preguntar-para-presupuesto-servicios

### /blog/plantillas-respuestas-rapidas-whatsapp-business (18)

- /blog/auto-respuesta-instagram-que-convierte
- /blog/automatizar-instagram-sin-sonar-robot
- /blog/centralizar-consultas-con-plantillas-de-respuesta
- /blog/como-crear-biblioteca-faq-operativas
- /blog/como-crear-proceso-atencion-para-autonomo
- /blog/como-escribir-mensajes-automaticos-que-convierten
- /blog/como-evitar-menu-infinito-en-respuestas
- /blog/como-mantener-tono-humano-en-automatizacion
- /blog/como-medir-cuanto-tiempo-pierdes-en-faq
- /blog/como-responder-mas-rapido-sin-equipo
- /blog/ejemplos-flujos-faq-por-sector
- /blog/los-chatbots-espantan-clientes
- /blog/mensaje-bienvenida-whatsapp-que-filtra
- /blog/por-que-pierdes-clientes-por-responder-tarde
- /blog/que-hacer-si-no-te-da-la-vida-para-contestar
- /blog/reducir-preguntas-repetidas-atencion
- /blog/respuestas-rapidas-whatsapp-setup
- /blog/scripts-responder-dm-instagram

### /blog/como-evitar-reservas-fantasma (16)

- /blog/agenda-manual-vs-semi-automatizada
- /blog/agendar-cita-de-manera-automatica
- /blog/agendar-citas-sin-mensajes
- /blog/como-confirmar-cita-por-whatsapp-sin-20-mensajes
- /blog/como-gestionar-cambios-cancelaciones
- /blog/como-organizar-agenda-si-eres-solo-una-persona
- /blog/como-responder-a-tenes-hueco
- /blog/como-responder-a-tienes-cita-hoy
- /blog/como-separar-consultas-info-vs-cita
- /blog/como-usar-instagram-stories-para-reservas
- /blog/datos-minimos-para-agendar-cita
- /blog/faq-ubicacion-horario-pasos-reserva
- /blog/flujo-ideal-reserva-negocio-local
- /blog/link-en-bio-para-reservas-vs-presupuestos
- /blog/plantilla-pedir-fecha-preferida
- /blog/que-preguntar-antes-de-dar-hueco

### /blog/como-pasar-de-instagram-a-whatsapp-con-contexto (15)

- /blog/centralizar-consultas-con-formulario-vs-chat
- /blog/centralizar-consultas-instagram-whatsapp
- /blog/centralizar-consultas-para-equipo-pequeno
- /blog/centralizar-consultas-sin-perder-estilo-marca
- /blog/centralizar-instagram-whatsapp-sin-crm
- /blog/como-centralizar-sin-integraciones
- /blog/como-gestionar-picos-mensajes-fines-semana
- /blog/como-organizar-mensajes-clientes-sin-crm
- /blog/como-pasar-de-comentario-a-consulta
- /blog/errores-atencion-cliente-negocio-local
- /blog/gestion-consultas-clientes
- /blog/instagram-dm-a-whatsapp-mensaje-preparado
- /blog/no-necesito-crm-solo-orden
- /blog/que-significa-centralizar-consultas
- /blog/texto-boton-whatsapp-que-convierte

### /blog/link-en-bio-que-convierte-a-whatsapp (13)

- /blog/centralizar-consultas-con-link-en-bio
- /blog/centralizar-consultas-google-business-profile
- /blog/como-configurar-instagram-para-que-deriven-al-link
- /blog/como-reducir-abandono-en-link-en-bio
- /blog/como-reducir-opciones-en-link-en-bio
- /blog/como-usar-stories-para-llevar-al-link
- /blog/errores-link-en-bio-negocios-servicios
- /blog/flujo-dm-link-whatsapp
- /blog/link-en-bio-para-atencion-clientes
- /blog/link-en-bio-para-google-business-profile
- /blog/linktree-vs-link-para-filtrar-consultas
- /blog/que-poner-en-bio-para-evitar-dms-inutiles
- /blog/unico-link-para-todos-tus-canales

### /blog/automatizar-whatsapp-sin-api (10)

- /blog/atender-clientes-sin-perder-mensajes
- /blog/automatizacion-consultas-ia
- /blog/automatizar-mensajes-instagram-negocio
- /blog/automatizar-whatsapp
- /blog/automatizar-whatsapp-negocio-local
- /blog/automatizar-whatsapp-respetando-legalidad
- /blog/como-medir-si-tu-automatizacion-en-instagram-funciona
- /blog/errores-automatizar-instagram-dm
- /blog/errores-automatizar-whatsapp
- /blog/whatsapp-business-vs-api-cuando

### /blog/como-responder-a-hola-info (2)

- /blog/como-elegir-canal-final-whatsapp-email
- /blog/sintomas-caos-mensajes-clientes

### / (1)

- /blog/para-quien-no-es-inkup

## Retirados (410)

- /blog/plantilla-cualificacion-abogado
- /blog/plantilla-cualificacion-belleza
- /blog/plantilla-cualificacion-carpinteria
- /blog/plantilla-cualificacion-clinicas
- /blog/plantilla-cualificacion-coche-taller
- /blog/plantilla-cualificacion-dentista-clinica
- /blog/plantilla-cualificacion-electricista-fontanero
- /blog/plantilla-cualificacion-entrenador-personal
- /blog/plantilla-cualificacion-eventos
- /blog/plantilla-cualificacion-formacion
- /blog/plantilla-cualificacion-fotografia
- /blog/plantilla-cualificacion-inmobiliaria
- /blog/plantilla-cualificacion-jardineria
- /blog/plantilla-cualificacion-laser-depilacion
- /blog/plantilla-cualificacion-limpieza-facial-tratamientos
- /blog/plantilla-cualificacion-limpieza-hogar
- /blog/plantilla-cualificacion-manicura-pedicura
- /blog/plantilla-cualificacion-masajes
- /blog/plantilla-cualificacion-nutricion
- /blog/plantilla-cualificacion-peluqueria
- /blog/plantilla-cualificacion-psicologia
- /blog/plantilla-cualificacion-reformas
- /blog/plantilla-cualificacion-servicios-digitales
- /blog/plantilla-cualificacion-servicios-domicilio
- /blog/plantilla-cualificacion-servicios-mascotas
- /blog/plantilla-cualificacion-veterinaria
- /alternativas
- /alternativas/manychat
- /alternativas/landbot

## Pendiente

- Reescribir las 7 guías pilar para tatuadores, con lo útil de los posts que absorben (fase 2).
- Tras el despliegue: enviar el sitemap en Search Console y validar «Rastreada, sin indexar» y «Página con redirección».
- Actualizar las URLs de `seo/keywords.json` que apuntan a páginas retiradas (cuando se fusione el PR #179, que también toca ese archivo).

## Fusiones de diciembre 2026 (plan página a página)

Cuatro posts que competían con su guía pilar pasan a 308. El blog queda en 18 posts.

- /blog/plantillas-whatsapp-por-intencion → /blog/plantillas-respuestas-rapidas-whatsapp-business
- /blog/whatsapp-business-respuestas-rapidas-vs-asistente → /blog/plantillas-respuestas-rapidas-whatsapp-business
- /blog/automatizar-recogida-datos-whatsapp-negocios-locales → /blog/automatizar-whatsapp-sin-api
- /blog/preguntas-minimas-para-cualificar-clientes → /blog/como-cualificar-consultas-en-tatuajes
