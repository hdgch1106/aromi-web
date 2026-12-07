# Aromi Web

Perfiles públicos de [Aromi](https://play.google.com/store/apps/details?id=com.hugogrados.aromiapp), una app de perfumes.

## Qué hace

- `/u/[nickname]`: muestra el perfil público y una vista previa de su colección.
- Renderizado en el servidor: los datos llegan con la página.
- Responde 404 si el perfil no existe o es privado.

## Stack

Next.js (App Router), React y TypeScript. Consume la API de Aromi, hecha con NestJS.

## Ejecutar

```bash
npm install
npm run dev
```

Luego abre `http://localhost:3000/u/<nickname>`.

## Estado

En desarrollo.
