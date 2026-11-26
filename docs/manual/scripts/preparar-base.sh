#!/usr/bin/env bash
# Deja la base LOCAL de desarrollo lista para cargar los datos del manual (tarea 4.6): borra el esquema, migra,
# carga solo los criterios (sin la semilla de empresas reales) y crea el administrador de demostración.
# Después: levantar la API con TRUST_PROXY_HOPS=1 y correr cargar-datos.mjs (ver su encabezado).
set -euo pipefail
cd "$(dirname "$0")/../../../../mbaapohara-backend"
grep -qE '^NODE_ENV *= *production' .env 2>/dev/null && { echo "No se corre con NODE_ENV=production"; exit 1; }
npx ts-node -r tsconfig-paths/register src/shared/infrastructure/database/scripts/reset-schema.ts
npm run -s migration:run > /dev/null
npm run -s seed:criteria
echo 'Demo-Manual-2026!' | npm run -s admin:create -- admin@demo.mbaapohara.test
