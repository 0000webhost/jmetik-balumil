# Jmetik Balumil

Sitio web oficial de Jmetik Balumil – Grupo de Tejedoras de Larráinzar, Chiapas.

## Stack

- React 19 + TypeScript
- TanStack Start + Vite
- Cloudflare Workers (hosting)
- Supabase (base de datos, autenticación y almacenamiento)
- Mercado Pago (pagos)
- Resend (correo electrónico)

## Desarrollo local

Requisitos: Node.js 22.12 o superior y Bun.

```bash
bun install
bun run dev
```

## Compilación y despliegue

```bash
bun run build
bun run preview
bun run deploy
```

`bun run deploy` compila y publica en Cloudflare Workers mediante Wrangler.

## Variables de entorno

Copia `.env.example` a `.env` para desarrollo local y completa los valores. En producción, configura las variables y secretos en Cloudflare Workers. Nunca subas `.env`, `.dev.vars` ni claves privadas a GitHub.

Las claves públicas de Supabase (`VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY`) se utilizan en el navegador. Las claves secretas, Mercado Pago, Resend y `SUPABASE_SECRET_KEY` son exclusivamente del servidor.
