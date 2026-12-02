# Vocabia

[![CI](https://github.com/SulimanHB/Vocabia/actions/workflows/ci.yml/badge.svg)](https://github.com/SulimanHB/Vocabia/actions/workflows/ci.yml)

**[Probar la demo →](https://vocabia-eta.vercel.app)** (sin registro; tus cambios solo existen en tu navegador)

**Un diccionario personal para guardar palabras y practicar idiomas.** Organiza vocabulario por pareja de idiomas y colecciones, añade contexto a cada tarjeta y repásalo con ejercicios escritos, de escucha y de pronunciación.

> **Estado:** beta funcional, con [demo pública](https://vocabia-eta.vercel.app) que funciona entera en el navegador del visitante. El tutor con IA y la creación de tarjetas por voz quedan para una etapa futura.

## Índice

- [Una mirada a la aplicación](#una-mirada-a-la-aplicación)
- [Recorrido en un minuto](#recorrido-en-un-minuto)
- [Qué puedes hacer](#qué-puedes-hacer)
- [Probar la demo en tu equipo](#probar-la-demo-en-tu-equipo)
- [Instalar para desarrollar](#instalar-para-desarrollar)
- [Herramientas y decisiones](#herramientas-y-decisiones)
- [Seguridad](#seguridad)
- [Comprobaciones](#comprobaciones)
- [Estado y límites](#estado-y-límites)

## Una mirada a la aplicación

### Diccionario

Elige la pareja de idiomas, explora las tarjetas y usa los filtros por tipo o colección. Cada tarjeta puede incluir traducción, ejemplos, notas y formas verbales.

![Vista del diccionario de Vocabia con idiomas, colecciones, filtros y tarjetas de ejemplo](docs/screenshots/diccionario.png)

### Estudio

Practica las palabras de la pareja y la colección seleccionadas. Puedes escribir la respuesta, escuchar y elegir una opción, o hablar y comprobar lo reconocido por el navegador.

![Vista de estudio de Vocabia con selección de idiomas, colecciones y tipos de ejercicio](docs/screenshots/estudio.png)

### Tema oscuro

Un interruptor con sol y luna en la cabecera cambia entre tema claro y oscuro. Si no lo tocas, la aplicación sigue el tema del sistema.

![Diccionario de Vocabia en tema oscuro, con el interruptor de tema en la cabecera](docs/screenshots/tema-oscuro.png)

Las capturas muestran la **demo local** en escritorio. La interfaz también se adapta a móvil.

## Recorrido en un minuto

1. En **Diccionario**, mira el idioma de referencia en el botón con bandera de la cabecera y elige otra bandera para estudiar otro idioma. Si cambias la interfaz a inglés, verás las tarjetas de inglés a español.
2. Pulsa **Ver una tarjeta** o baja hasta **Mi colección**. Lee un ejemplo y prueba **Escuchar** o el botón del caracol, que lee la palabra despacio.
3. Filtra por **Verbos** o entra en una colección como **A1**. Pulsa **Añadir palabra** si quieres crear una tarjeta de prueba.
4. Entra en **Estudio** desde la cabecera y pulsa **Repasar hoy (N)**. Marca alguna palabra con **Me costó**: al final de la ronda, el resumen te ofrece repasar solo las difíciles.
5. Prueba el interruptor de sol y luna para cambiar entre tema claro y oscuro.

En la demo, los cambios son temporales. Puedes experimentar sin alterar las tarjetas de otro visitante.

## Qué puedes hacer

- Crear, editar, borrar y buscar palabras o expresiones con traducción, idiomas, tipo, notas y uno o más ejemplos.
- Filtrar por pareja de idiomas, tipo de palabra y colecciones personalizadas.
- Guardar formas de verbos en inglés y escucharlas desde la tarjeta cuando estén disponibles. Cada palabra se puede escuchar también a velocidad lenta.
- Importar y exportar colecciones en JSON. Antes de importar, puedes revisar qué entrará.
- Detectar tarjetas coincidentes y preparar una fusión de ejemplos, notas y formas verbales con vista previa y opción de deshacer.
- Repasar cada día solo lo que toca (**repetición espaciada**): «La sabía» aplaza la palabra 1, 3 y luego 7 días; «Me costó» la trae de vuelta mañana.
- Practicar con ejercicios escritos, de escucha, de pronunciación (con audio de la respuesta antes de hablar) y de dictado de frases. Si una traducción tiene varias opciones («averiguar / entender»), vale cualquiera de ellas. Al terminar, el resumen cuenta las palabras que sabías y las que te costaron, y ofrece repasar las difíciles. El progreso de estudio pertenece a la sesión local; no se incluye en las colecciones exportadas.
- Leer el libro de **Gramática** inglesa (/gramatica): un capítulo por tema (tiempos verbales, pronombres, preposiciones…) con tablas inglés → español, ejemplos en audio y un test de los 50 verbos irregulares más usados.
- Usar la aplicación en tema claro u oscuro, con teclado y con lector de pantalla.

La interfaz está disponible en español, inglés, francés, alemán, italiano, portugués y japonés.

## Probar la demo en tu equipo

Descarga el proyecto desde [GitHub](https://github.com/SulimanHB/Vocabia) con **Code → Download ZIP** y descomprímelo, o clónalo con Git:

```powershell
git clone https://github.com/SulimanHB/Vocabia.git
cd Vocabia
```

Necesitas **Node.js 22.12 o posterior** y npm. Desde la carpeta del proyecto:

```powershell
npm ci
npm run build:demo
npm run start:demo
```

Abre [http://localhost:3001](http://localhost:3001). La demo incluye **60 tarjetas ficticias y 120 frases de ejemplo**: 20 tarjetas de español a inglés, las mismas 20 de inglés a español (para quien use la interfaz en inglés) y cuatro de español a cada uno de los otros cinco idiomas de estudio. También trae las colecciones **A1**, **A2** y **Viajes**.

La demo **no necesita servidor**: la misma API de la aplicación se ejecuta en tu navegador contra una base PGlite propia, en memoria. Nadie más ve tus cambios y desaparecen al recargar la página. **Usa solo datos de prueba**: esta demo no tiene cuentas ni almacenamiento permanente. La primera visita descarga unos megas (la base de datos en WebAssembly); después quedan en la caché del navegador.

### Publicar la demo

Como es un sitio estático, se puede alojar gratis y no se satura aunque entren muchas personas a la vez: cada visitante usa la memoria de su propio navegador. El archivo [vercel.json](vercel.json) ya define la compilación (`npm run build:demo`), la carpeta publicada (`frontend/dist`) y las cabeceras de seguridad (Content-Security-Policy, `nosniff`, `Referrer-Policy`). En Vercel basta con importar el repositorio. Las importaciones tienen en la demo un tamaño máximo menor que en local para no bloquear el navegador.

## Instalar para desarrollar

Con las dependencias instaladas mediante `npm ci`, ejecuta:

```powershell
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173). Este comando inicia el frontend y la API juntos. En este modo, los datos se guardan en `backend/data/`, carpeta excluida de Git. Puedes empezar añadiendo tu primera palabra desde **Diccionario**.

Si prefieres conectar un servidor PostgreSQL, copia la configuración de [backend/.env.example](backend/.env.example) a un archivo local `backend/.env` y ajusta la conexión. Nunca incluyas ese archivo ni contraseñas en un commit.

## Herramientas y decisiones

```text
Navegador (React)  →  API (Express)  →  Base de datos (PGlite o PostgreSQL)
```

La **API** es la parte del servidor que recibe peticiones del navegador: por ejemplo, pedir la lista de palabras o guardar una tarjeta. Esta separación permite que la interfaz y los datos evolucionen por separado.

| Herramienta | Para qué se usa | Por qué se eligió |
| --- | --- | --- |
| React | Construir la interfaz con componentes reutilizables. | Una tarjeta, un filtro o un formulario pueden tener su propia lógica y reutilizarse. |
| TypeScript | Dar tipos al frontend y al backend. | Ayuda a detectar errores como pasar un idioma donde se esperaba un identificador. |
| Vite | Servir y compilar el frontend. | Ofrece un arranque rápido y una configuración pequeña para esta aplicación React. |
| Node.js y Express | Exponer la API HTTP. | Permiten mantener el servidor en TypeScript y definir rutas sencillas para las palabras y colecciones. |
| Zod | Validar los datos recibidos por la API. | Una tarjeta incorrecta se rechaza antes de llegar a la base de datos. |
| PGlite / PostgreSQL | Guardar palabras, ejemplos y colecciones. | PGlite facilita el desarrollo local sin instalar un servidor; PostgreSQL permite usar un servidor de base de datos cuando haga falta. |
| Vitest, Testing Library y Supertest | Probar lógica, interfaz y rutas de la API. | Comprueban comportamientos reales, como crear una tarjeta o mostrar el resultado de un ejercicio. |
| ESLint y Git | Revisar el código y registrar sus cambios. | Ayudan a mantener el proyecto y a explicar su evolución en el repositorio. |

La lógica de la API (validación con Zod y consultas SQL) está escrita una sola vez como una lista de rutas sin dependencias de Express: el servidor local la monta en Express y la demo la ejecuta en el navegador.

La estructura principal es `frontend/` para la interfaz, `backend/` para la API y los datos, y `docs/` para las capturas y el historial. Las decisiones y etapas anteriores están en la [guía de desarrollo](docs/historial-desarrollo.md).

## Seguridad

- La API solo acepta escrituras con `Content-Type: application/json`, lo que bloquea las peticiones simples que otra web podría lanzar contra la app local (CSRF).
- En local, la API responde solo a `localhost` y `127.0.0.1`, para evitar ataques de *DNS rebinding*.
- Zod valida en el servidor todos los datos y los identificadores antes de llegar a la base de datos, y las consultas SQL son parametrizadas.

## Comprobaciones

```powershell
npm test
npm run lint
npm run typecheck
npm run build
```

GitHub Actions ejecuta estas mismas comprobaciones (y la compilación de la demo) en cada push; el resultado aparece en la insignia **CI** del principio.

`npm test` ejecuta las pruebas del frontend y del backend. `lint` revisa reglas de código, `typecheck` comprueba los tipos sin generar archivos y `build` verifica que ambas partes compilan. Como comprobación opcional, `npm run test:postgres` usa Docker y un PostgreSQL temporal; no toca los datos de `backend/data/`. `npm run test:e2e` abre la demo en Chromium con Playwright y recorre los flujos principales (la primera vez: `npx playwright install chromium`).

## Estado y límites

- La demo pública está en [vocabia-eta.vercel.app](https://vocabia-eta.vercel.app). La primera visita descarga unos 4 MB comprimidos; en móviles antiguos puede tardar más en arrancar.
- La demo publicada cuenta visitas con Vercel Web Analytics, que no usa cookies; en local no se carga.
- No hay cuentas ni sincronización entre dispositivos. La demo se reinicia y el modo de desarrollo guarda los datos en el equipo.
- La voz depende de las funciones y voces disponibles en cada navegador; el reconocimiento de pronunciación puede fallar incluso cuando la palabra se diga bien, y algunas voces ignoran la velocidad lenta.
- El tema oscuro usa la función CSS `light-dark()`, disponible desde 2024 en Chrome, Edge, Firefox y Safari.
- El tutor con IA y el dictado para crear tarjetas son ideas posteriores a esta beta.

[Ver el repositorio en GitHub](https://github.com/SulimanHB/Vocabia)
