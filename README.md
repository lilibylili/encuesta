# Encuesta de la clase · Laboratorios 1 y 2 (React 19 + Vite)

**Universidad de las Fuerzas Armadas ESPE**  
**Asignatura:** Programación Integrativa de Componentes Web  
**Unidad:** Unidad 2 · React (Segundo Parcial)  
**Estudiante:** Liliana Elizabeth Averos Fonseca  
**Docente:** Ing. Paulo Cesar Galarza Sanchez  

---

## Descripción del Proyecto

Este repositorio desarrolla de forma incremental la aplicación **Encuesta de la clase** con **React 19** y **Vite**, siguiendo los capítulos y secciones del libro guía *React sin magia*:

- **Laboratorio 1 (`02-08` a `03-07`):** Descomposición en componentes puros en `src/components/`, datos en `src/data/questions.js`, paso unidireccional de datos por `props`, composición con `children` y accesibilidad semántica (WAI-ARIA).
- **Laboratorio 2 — Avance 2 (`03-08` a `03-13`):** Interactividad con manejo de eventos (`onChange` y `onClick`), estado centralizado en su dueño (`App.jsx`) mediante `useState`, actualización inmutable con spread, flujo unidireccional de datos (`checked`, `value` y `onAnswer`), cálculo derivado del progreso anunciado con `aria-live="polite"` y reutilización real de `Panel` mediante `useId`.

### Pantallas implementadas
1. **Registro (`RegisterForm`)**: Formulario para la captura de nombre, correo institucional (con pista vinculada por `aria-describedby`) y carrera.
2. **Preguntas (`QuestionCard`)**: Presentación accesible de preguntas de opción única (`ChoiceOption`) y texto abierto (`TextAnswer`) inyectadas como `children`, con inputs controlados y botón **«Borrar mis respuestas»** (deshabilitado cuando no hay respuestas registradas).
3. **Administración (`AdminQuestionForm`)**: Formulario estructurado para el futuro registro de nuevas preguntas (título, tipo, opciones y obligatoriedad).

### Funcionalidades incorporadas en el Laboratorio 2
- **Eventos (`03-08`):** Cada `ChoiceOption` y `TextAnswer` notifica cambios mediante `onChange`; el botón `<button type="button">` **«Borrar mis respuestas»** reinicia el estado mediante `onClick` (pasando las referencias de los manejadores sin paréntesis en el JSX).
- **Estado y dato derivado (`03-09`):** `answers` vive en `App.jsx` con `useState({})` y se actualiza sin mutar el objeto previo (`setAnswers((prev) => ({ ...prev, [questionId]: value }))`). El total de preguntas respondidas (`answeredCount`) se calcula en cada render a partir de `answers` (excluyendo respuestas vacías o solo espacios) y se muestra en `Header` dentro de `<p aria-live="polite">Respondiste N de 3 preguntas</p>`.
- **Flujo unidireccional de datos (`03-10`):** El estado baja desde `App` por `props` (`checked` en `ChoiceOption`, `value` en `TextAnswer`, `answered` y `total` en `Header`) y los eventos suben con `onAnswer(questionId, value)`.
- **Contenedor reutilizable (`03-11`):** `Panel` recibe únicamente `{ title, children }` y genera su propio identificador accesible único con `useId()`, vinculando cada `<section>` con su `<h2>` mediante `aria-labelledby`.

> [!NOTE]
> Siguiendo el alcance pedagógico del Laboratorio 2 (secciones `03-08` a `03-13`), todavía no se emplean rutas (`react-router`), `Array.map()`, `useEffect` ni persistencia en `/admin`. Las tres preguntas y sus opciones se instancian explícitamente en `App.jsx` para mantener la consola libre de errores y avisos de `key`.

---

## Cómo ejecutar el proyecto localmente

### Prerrequisitos
- **Node.js**: versión 20 LTS o 22 LTS instalada.
- **npm**: gestor de paquetes de Node.js.

### Pasos de ejecución
1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/lilibylili/encuesta.git
   cd encuesta
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Ejecutar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   Abre tu navegador en la URL indicada por Vite (habitualmente `http://localhost:5173/`).

4. **Validar calidad de código y compilación:**
   ```bash
   npm run lint
   npm run build
   ```

---

## Estructura del Proyecto

```text
encuesta/
├── public/
├── src/
│   ├── components/
│   │   ├── AdminQuestionForm.jsx   # Formulario accesible de administración de preguntas
│   │   ├── ChoiceOption.jsx        # Radio button controlado (checked, onAnswer) con htmlFor / id
│   │   ├── Footer.jsx              # Pie de página con créditos institucionales
│   │   ├── Header.jsx              # Encabezado semántico con progreso (aria-live="polite")
│   │   ├── Panel.jsx               # Contenedor reutilizable con useId, title y children
│   │   ├── QuestionCard.jsx        # Tarjeta accesible (fieldset/legend) con children
│   │   ├── RegisterForm.jsx        # Formulario de registro inicial con pista accesible
│   │   └── TextAnswer.jsx          # Campo textarea controlado (value, onAnswer) accesible
│   ├── data/
│   │   └── questions.js            # Arreglo canónico inmutable con las 3 preguntas de prueba
│   ├── App.jsx                     # Dueño único del estado answers y composición de las 3 pantallas
│   ├── index.css                   # Estilos base limpios, accesibles y estado visual :disabled
│   └── main.jsx                    # Punto de entrada de React con StrictMode y createRoot
├── .gitignore
├── .oxlintrc.json
├── index.html                      # HTML5 con lang="es", favicon vacío y title semántico
├── package.json
├── README.md
└── vite.config.js
```

---

## Semántica y Accesibilidad (WAI-ARIA)

1. **Estructura semántica:** Se emplean etiquetas estructurales nativas (`<header>`, `<main>`, `<section>`, `<fieldset>`, `<legend>`, `<footer>`).
2. **Formularios accesibles:** Todos los controles (`<input>`, `<select>`, `<textarea>`) cuentan con una etiqueta `<label>` asociada inequívocamente mediante `htmlFor` e `id`.
3. **Regiones dinámicas y descripciones (`aria-live`, `aria-describedby`, `aria-labelledby`):**
   - El encabezado anuncia de forma accesible el progreso mediante `aria-live="polite"`.
   - Cada `<section className="panel">` obtiene un nombre accesible único mediante `useId()` y `aria-labelledby`.
   - El campo de correo institucional (`#register-email`) está vinculado a su instrucción (`#email-hint`), y cada `<fieldset className="question-card">` a su contador de pregunta (`#question-${id}-progress`).
4. **Consola limpia:** 0 errores y 0 advertencias al ejecutar `npm run dev`, `npm run lint` y `npm run build`.

---

## Declaración de Uso de Inteligencia Artificial

De conformidad con las normas de integridad académica de la cátedra:

- **Herramienta utilizada:** Google Gemini.
- **Qué se solicitó:**
  - Apoyo para revisar la alineación de los cambios con la rúbrica oficial de Moodle.
  - Revisión de redacción y ortografía del archivo `README.md`.
  - Lista de verificación final (lint, build, consola y accesibilidad) antes de subir los commits a GitHub.
- **Trabajo y validación realizados por la estudiante:**
  - Implementación y pruebas de los eventos (`onChange`, `onClick`), estado `answers` en `App.jsx`, flujo unidireccional de `props`, `Panel` reutilizable con `useId` e inspección en DevTools (Elements, Accessibility y React Developer Tools).
