# API de Traducción para Nightbot

## Descripción
API simple de traducción que utiliza MyMemory Translation API para traducir textos entre diferentes idiomas.

## Funcionalidad Principal
- Endpoint `/traducir` que acepta un parámetro `texto` para traducir
- Soporte para especificar idiomas de origen y destino con el formato `xx:yy texto`
- Por defecto traduce de inglés a español
- Endpoint `/health` para verificación de estado
- Endpoint `/` con información de uso

## Configuración
- Puerto: 5000 en desarrollo, configurable via variable de entorno PORT
- Deployment: Configurado para Autoscale en Replit (ideal para APIs con tráfico variable)

## Endpoints
- `GET /` - Información de la API
- `GET /health` - Estado de salud de la API
- `GET /traducir?texto=texto_a_traducir` - Traducción en-es por defecto
- `GET /traducir?texto=fr:en bonjour` - Traducción personalizada (francés a inglés)

## Mejoras Realizadas (07/11/2025)
- Agregado manejo robusto de errores con códigos HTTP apropiados
- Validación de respuestas de la API externa
- Logging de errores para debugging
- Endpoints de salud y raíz para mejor UX
- Configuración de deployment para Replit Autoscale

## Dependencias
- express: Framework web
- node-fetch: Cliente HTTP para llamadas a la API de traducción
