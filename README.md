# Emi · Control Center

Panel web de Emi, el asistente de WhatsApp para consultorios de psicología. Desde aquí cada terapeuta:

- revisa su agenda y registra asistencias y pagos,
- da de alta su consultorio con el onboarding (identidad, servicios, reglas de agenda, calendarios),
- configura al asistente y sus políticas de cita en **Ajustes**,
- activa el protocolo de emergencia o retoma conversaciones pendientes.

Es una SPA (PWA instalable) que lee y escribe en Supabase y dispara workflows de n8n por webhook para las acciones que mandan mensajes.

## Stack

Vite · React 18 · TypeScript · Tailwind CSS · shadcn/ui · TanStack Query · Supabase JS · Vitest. Se despliega en Vercel.

## Cómo correrlo

Requiere Node.js 18+ y npm (el repo usa `package-lock.json`; es lo que usa Vercel también).

```sh
npm install
cp .env.example .env   # y llena los valores
npm run dev            # http://localhost:8080
```

Otros scripts:

| Script | Qué hace |
| --- | --- |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Sirve el build localmente |
| `npm run lint` | ESLint |
| `npm test` | Pruebas con Vitest |

## Variables de entorno

Todas son de Vite (`VITE_*`), así que terminan en el bundle del navegador: no pongas aquí secretos de servidor. En Vercel se configuran en *Project Settings → Environment Variables*. `.env.example` tiene la lista con ejemplos.

| Variable | Uso |
| --- | --- |
| `VITE_SUPABASE_URL` | URL del proyecto de Supabase |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Llave pública (anon) de Supabase |
| `VITE_CALENDAR_SERVICE_EMAIL` | Cuenta de Google que escribe en los calendarios; se muestra en el onboarding |
| `VITE_N8N_WEBHOOK_COBRANZA_V2` | Asistencias (stack V2): recordatorio de adeudo |
| `VITE_N8N_WEBHOOK_ASISTENCIAS` | Asistencias (stack V1): respaldo a Bitácora |
| `VITE_N8N_WEBHOOK_ASISTENCIA` | Asistencias (stack V1): evento de asistencia |
| `VITE_N8N_WEBHOOK_COBRANZA` | Asistencias (stack V1): cobranza con pago confirmado |
| `VITE_N8N_WEBHOOK_RETOMAR` | Botón "Retomar conversaciones" |
| `VITE_N8N_WEBHOOK_EMERGENCIA_V2` | Protocolo de emergencia V2 (cancela citas y avisa a pacientes) |
| `VITE_N8N_WEBHOOK_EMERGENCIA_V2_PREVIEW` | Opcional. Vista previa del protocolo V2; si falta, se deriva de la anterior cambiando `/emergencia-v2` por `/emergencia-v2-preview` |
| `VITE_N8N_WEBHOOK_EMERGENCIA_V1` | Protocolo de emergencia V1 (stack legacy) |

Las URLs de n8n solo deben venir de estas variables, nunca escritas en el código. Si una variable de webhook falta, la acción correspondiente se omite o muestra un error, según el caso.

## Estructura

```
src/
  pages/            pantallas (Agenda, Asistencias, Pagos, Ajustes, Onboarding…)
  components/       componentes de la app; ui/ son los de shadcn
  integrations/     cliente y tipos de Supabase
  lib/, hooks/      lógica compartida
supabase/           config y migraciones
public/             manifest, service worker e íconos de la PWA
```
