# Habit Tracker

Aplicación de seguimiento de hábitos con autenticación, calendario y estadísticas. Código abierto bajo la [licencia MIT](LICENSE).

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## Características

- Cuentas con Supabase Auth (email / contraseña)
- Crear, editar y archivar hábitos (frecuencia diaria, semanal o personalizada)
- Marcar completados por día y ver rachas
- Panel de estadísticas con gráficos (Recharts)

## Requisitos

- Node.js 20+
- Un proyecto en [Supabase](https://supabase.com) (gratis en el plan hobby)

## Configuración local

1. Clona el repositorio e instala dependencias:

   ```bash
   npm install
   ```

2. Copia el ejemplo de variables de entorno y rellénalo con los valores de **Project Settings → API** en el dashboard de Supabase:

   ```bash
   cp .env.local.example .env.local
   ```

3. Aplica el esquema de base de datos (SQL Editor en el dashboard, CLI o `psql`). Los pasos detallados están en [`supabase/README.md`](supabase/README.md).

4. Arranca el servidor de desarrollo:

   ```bash
   npm run dev
   ```

   Abre [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando        | Descripción              |
| -------------- | ------------------------ |
| `npm run dev`  | Servidor de desarrollo   |
| `npm run build`| Compilación de producción|
| `npm run start`| Servidor de producción   |
| `npm run lint` | ESLint                   |

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router)
- [Supabase](https://supabase.com/) (Auth + PostgreSQL)
- [Tailwind CSS](https://tailwindcss.com/) 4
- Componentes estilo shadcn/ui (Radix)
- [Recharts](https://recharts.org/) para gráficos

## Contribuir

Las pautas están en [CONTRIBUTING.md](CONTRIBUTING.md).

## Seguridad

Para informar vulnerabilidades de forma privada, consulta [SECURITY.md](SECURITY.md). **No subas** archivos `.env` ni claves de servicio al repositorio.

## Licencia

MIT — ver [LICENSE](LICENSE).
