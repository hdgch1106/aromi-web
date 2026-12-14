<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Reglas del proyecto aromi-web

Web pública de Aromi. Next.js (App Router), React y TypeScript.

## Antes de implementar
- Analizar la estructura existente y reutilizar antes de crear.
- Si el requerimiento es ambiguo, preguntar.

## Arquitectura (por funcionalidad)
- `src/app/`: solo rutas. Las páginas piden datos y componen; sin lógica de negocio.
- `src/features/<nombre>/`
  - `types.ts`: forma de los datos.
  - `api/`: llamadas HTTP. No conoce componentes ni navegación (devuelve `null`, no llama a `notFound()`).
  - `components/`: presentación.
  - `hooks/`: estado y lógica de componentes de cliente.
- `src/lib/`: utilidades y configuración compartidas.
- Una funcionalidad no importa archivos internos de otra; lo compartido sube a `lib/`.
- No crear capas vacías ni interfaces "por si acaso".

## Componentes
- De servidor por defecto. `"use client"` solo donde hay interacción y en la pieza más pequeña.
- No llamar APIs desde componentes de presentación.

## Restricciones
- No añadir dependencias sin autorización.
- No escribir URLs ni valores mágicos en los componentes; usar `lib/config.ts` o constantes.
- Sin `any`.

## Estilo
- Comentarios en español, explicando el porqué.
- Texto visible en español neutro (tú), sin voseo.
- Colores mediante las variables CSS de `globals.css`.

## Validación
`npm run lint`, `npm test` y `npm run build`.

## Git
- Ramas `feature/`, `bugfix/`, `hotfix/` o `docs/`; no trabajar directo en `main`.
- Commits: `tipo: descripcion`.
