# Directrices del Proyecto: Portafolio Web (Angular)

Este proyecto es un portafolio profesional como desarrollador Full Stack, construido con Angular moderno y Tailwind CSS. Sigue estas reglas estrictamente al generar o modificar código.

---

## 1. Reglas Generales de Angular (Sintaxis Moderna)

* **Control Flow:** Usa la nueva sintaxis de control de flujo nativa (`@if`, `@for`, `@switch`) en lugar de las directivas antiguas (`*ngIf`, `*ngFor`).
* **Estado y Reactividad:** Prioriza el uso de **Signals** (`signal()`, `computed()`, `effect()`) para el manejo de estado en lugar de `RxJS` tradicional cuando sea posible.
* **Componentes Standalone:** Todos los componentes, directivas y pipes deben ser **`standalone: true`**. No uses NgModules a menos que sea estrictamente necesario.
* **Inyección de Dependencias:** Utiliza la función `inject()` para la inyección de dependencias en lugar de instanciarlas en el constructor.
* **Inputs y Outputs:** Utiliza las nuevas funciones `input()`, `input.required()`, y `output()` en lugar de los decoradores `@Input()` y `@Output()`.

---

## 2. Estilos y Diseño (Tailwind CSS)

* **Tailwind Nativo:** Aplica estilos directamente en el HTML del componente utilizando clases utilitarias de Tailwind CSS.
* **Diseño Responsivo:** Diseña pensando primero en móviles (*Mobile-First*) utilizando los prefijos `sm:`, `md:`, `lg:`, `xl:`.
* **Modo Oscuro:** Prepara los componentes para soportar modo oscuro si es necesario mediante la clase `dark:`.
* **No CSS Propietario Innecesario:** Evita escribir CSS personalizado en los archivos `.scss` / `.css` si se puede lograr con clases utilitarias de Tailwind.

---

## 3. Arquitectura del Portafolio

* **Estructura de Carpetas:**
  * `src/app/components/`: Componentes reutilizables (Navbar, Footer, ProjectCard, Button, etc.).
  * `src/app/pages/`: Páginas o vistas principales si aplica (Home, About, Projects, Contact).
  * `src/app/services/`: Servicios para la lógica de negocio o carga de datos (por ejemplo, cargar la lista de proyectos desde un archivo JSON).
  * `src/app/interfaces/`: Definiciones de tipos e interfaces TypeScript.

* **SSG y Rendimiento:**
  * Mantén el código compatible con Server-Side Rendering / Static Site Generation.
  * Evita acceder directamente al objeto `window` o `document` sin verificar primero si el código se está ejecutando en el navegador (`isPlatformBrowser`).

---

## 4. Idioma y Tono del Código

* **Nombres en Código:** Utiliza nombres en **inglés** para variables, funciones, componentes e interfaces (ej: `projectList`, `getFeaturedProjects()`).
* **Contenido Visual:** El texto y contenido visible del portafolio que verá el usuario debe estar en **español** (a menos que se especifique un portafolio bilingüe).