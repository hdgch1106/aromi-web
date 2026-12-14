# Aromi Web

Página pública de perfiles de [Aromi](https://play.google.com/store/apps/details?id=com.hugogrados.aromiapp), una app de perfumes. Es la versión en React de la página que hoy genera el backend.

## Qué hace

- `/u/[nickname]`: muestra el perfil público con sus logros, su perfume favorito y una vista previa de la colección.
- Distintivo Premium y puesto en rachas.
- Respeta la colección privada y pide a los buscadores no indexar los perfiles.
- Botones para abrir el perfil en la app o descargarla.
- Vista previa al compartir el enlace (Open Graph).
- Pantallas de carga, error y perfil no disponible.

## Decisiones técnicas

- **Renderizado en el servidor:** los datos llegan con la página. Solo el botón de favorito es un componente de cliente.
- **Organización por funcionalidad:** `src/features/profile/` separa tipos, acceso a la API, lógica, hooks y componentes. Las reglas están en [AGENTS.md](AGENTS.md).
- **Favoritos:** se guardan en el navegador con `useSyncExternalStore`, no en la cuenta del usuario.

## Stack

Next.js (App Router), React, TypeScript, Vitest y Testing Library. Consume la API de Aromi, hecha con NestJS.

## Ejecutar

```bash
npm install
npm run dev
```

Abre `http://localhost:3000/u/<nickname>`. Para usar otra API, define la variable `API_URL`.

## Comprobar

```bash
npm run lint
npm test
npm run build
```

## Estado

En desarrollo, sin publicar. Faltan los idiomas (inglés y portugués) y la web principal.
