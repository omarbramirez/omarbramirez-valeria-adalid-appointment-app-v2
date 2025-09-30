How To Use The Google Calendar API with NodeJS: A Step-by-Step Guide => https://www.youtube.com/watch?v=zrLf4KMs71E


♦ La librería googleapis (y en particular google.auth.OAuth2) depende de módulos nativos de Node.js (`net`, `http`, `etc`). En Next.js 13+ (y en tu caso 15.5.4), el bundler (Webpack o Turbopack) intenta empaquetar ese código también para el cliente (browser). El navegador no tiene `net`, `http` ni `https`, por lo que falla la compilación.

♦ Con `await import()` evitas que Next.js intente resolver net en el cliente.

```js
// src/app/utils/testing.js

export async function testing() {
  // Import dinámico: solo se carga en el servidor
  const { google } = await import("googleapis");
  const { OAuth2 } = google.auth;
}
```

**APIs locales (serverless routes)** => Esto es clave cuando quieres usar librerías que dependen de Node.js (como `googleapis`), o cuando necesitas tener un backend ligero sin montar Express, NestJS u otro framework separado. En Next.js 13+ (App Router), las rutas de API se crean dentro de la carpeta app/api. Básicamente, cada archivo en app/api/.../route.js expone un handler para HTTP verbs (GET, POST, etc.).

```js
// src/app/api/hello/route.js
export async function GET() {
  return Response.json({ message: "Hola desde Next.js API 🚀" });
}
//Ahora, si levantas tu proyecto (npm run dev) y abres en el navegador: http://localhost:3000/api/hello
```

- No expones secretos (API keys, OAuth tokens) al cliente.
- Mantiene la separación clara:
    - Frontend (cliente) → solo consume endpoints.
    - Backend (servidor) → maneja autenticación, OAuth, API keys, llamadas a servicios externos (googleapis).
- Si mañana quieres migrar esas rutas a Express/Nest u otro microservicio, ya están diseñadas como endpoints REST.
- Integración natural con Next.js y con Vercel (deployment serverless).