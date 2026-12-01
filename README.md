
# Jmetik Balumil

Sitio web oficial de **Jmetik Balumil – Grupo de Tejedoras de Larráinzar, Chiapas, México**.

Una plataforma digital dedicada a compartir, promover y comercializar el trabajo artesanal de las mujeres tejedoras de Larráinzar, preservando la tradición textil y acercando sus creaciones a clientes nacionales e internacionales.

## Tecnologías utilizadas

- **Frontend:** React 19 y TypeScript.
- **Framework:** TanStack Start.
- **Herramienta de desarrollo:** Vite.
- **Hosting y despliegue:** Cloudflare Workers.
- **Base de datos:** Supabase.
- **Autenticación:** Supabase Auth.
- **Almacenamiento de imágenes:** Supabase Storage.
- **Pagos:** Mercado Pago.
- **Correo electrónico:** Resend.

## Requisitos para desarrollo local

Antes de comenzar, asegúrate de tener instalado:

- Node.js 22.12 o superior.
- Bun.

### Instalación

Clona el repositorio e instala las dependencias:

```bash
bun install
```

Inicia el servidor de desarrollo:

```bash
bun run dev
```

## Compilación y despliegue

Para generar la compilación de producción:

```bash
bun run build
```

Para visualizar la versión de producción localmente:

```bash
bun run preview
```

Para desplegar el proyecto en Cloudflare Workers:

```bash
bun run deploy
```

El comando de despliegue ejecuta la compilación y publica la aplicación mediante Wrangler.

## Variables de entorno

Para el entorno local, copia el archivo `.env.example` y crea un archivo `.env` con los valores correspondientes.

En producción, configura las variables y secretos necesarios directamente en Cloudflare Workers.

### Variables públicas

Estas variables pueden utilizarse desde el navegador:

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
```

### Variables privadas

Las siguientes credenciales deben permanecer exclusivamente en el servidor:

```env
SUPABASE_URL=
SUPABASE_SECRET_KEY=
MERCADO_PAGO_ACCESS_TOKEN=
RESEND_API_KEY=
```

**Seguridad:** Nunca publiques archivos `.env`, `.dev.vars` ni credenciales privadas en GitHub. No expongas claves secretas en el código del navegador.

## Estructura del proyecto

El proyecto utiliza una arquitectura basada en React, TypeScript y TanStack Start, con integración de servicios externos para base de datos, almacenamiento, pagos y correo electrónico.

## Despliegue en Cloudflare

El proyecto está preparado para utilizar Cloudflare Workers como plataforma de alojamiento y Wrangler como herramienta de despliegue.

La rama de trabajo para la migración a Cloudflare es:

```text
cloudflare-migration
```

La rama principal `main` se conserva de forma independiente.

---

**Jmetik Balumil**  
Hecho a mano en San Andrés Larráinzar, Chiapas, México.
