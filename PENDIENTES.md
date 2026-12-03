# Datos pendientes de confirmar por Adelante

Todos están en `src/content/site.ts`, marcados con `// PENDIENTE`. En la página se muestran como "a confirmar" o con valores provisorios.

## Confirmados (alineados con el informe de Prácticas, Objetivo 3)
- CUIT 30-71649457-4 · fundada en 2016 · +300 familias · +120 voluntarios · 4 barrios
- Programas: Primero ABC 123 (apoyo escolar), Jornadas Recreativas (deportivas y recreativas con merienda), Adelante Futuro (talleres para adolescentes)
- Reparto de cada $100: 65 / 27 / 8 · SROI de Adelante Futuro 47,22:1
- Montos mensuales: $5.000, $10.000, $20.000 (más elegido) y $40.000

## Prioritarios
- [ ] **Número de personería jurídica** (hoy: "a confirmar")
- [ ] **Alias y CBU** para transferencia (hoy: "a confirmar")
- [ ] **Credenciales de Mercado Pago** de la cuenta de Adelante (prueba y producción) y clave secreta de webhooks
- [ ] **URL del informe de costos e impacto** (hoy se muestra "enlace a confirmar")
- [ ] **Costo por beneficiario** de cada programa, para sumar equivalencias concretas a cada monto (hoy el impacto se expresa solo con el reparto 65/27/8)
- [ ] **Verificar si Mercado Pago acepta tarjetas extranjeras** (la FAQ dice que la opción se está habilitando)
- [ ] **Cuenta de PayPal** para el botón "Doná desde el exterior" (está oculto: `donation.abroad.enabled = false`)

## Organización
- [ ] ¿La donación es deducible de Ganancias? (exención ARCA) → ajustar la FAQ
- [ ] E-mail de contacto (provisorio: contacto@adelante.org.ar)
- [ ] Aval de la cátedra para mostrar "Proyecto desarrollado con estudiantes de la FCEyS – UNMDP" (`trust.showUniversityCredit`)

## Donaciones
- [ ] Montos de donación única (provisorios: $10.000, $25.000, $50.000, $100.000)
- [ ] Monto mínimo de "Otro monto" (provisorio: $3.000)

## Contenido
- [ ] Detalle de cada programa: edades, frecuencia, temáticas y alcance (sin cantidades de beneficiarios no verificadas)
- [ ] 2–3 testimonios reales con nombre de pila, foto y autorización (hoy: "Testimonio a confirmar")
- [ ] Links a Términos y condiciones y Política de privacidad

## Imágenes
- [ ] Logo (`public/logo.png`)
- [ ] Foto principal (`public/hero.jpg`)
- [ ] Fotos de los programas (`public/programas/primero-abc-123.jpg`, `jornadas-recreativas.jpg`, `adelante-futuro.jpg`)
- [ ] Fotos de testimonios (`public/testimonios/*.jpg`)
- [ ] Imagen para compartir en WhatsApp (`public/og.jpg`)

## Medición
- [ ] ID del Meta Pixel (`NEXT_PUBLIC_META_PIXEL_ID`)
- [ ] ID de Google Tag Manager (`NEXT_PUBLIC_GTM_ID`)

## Operación
- [ ] Base de datos definitiva para guardar donaciones (hoy: JSON, se borra en Vercel)
- [ ] Quién recibe y procesa los pedidos de baja del formulario
