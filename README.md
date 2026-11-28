# Laboratorio 1 · La Encuesta con componentes, props y children

**Universidad de las Fuerzas Armadas ESPE**  
**Asignatura:** Programación Integrativa de Componentes Web  
**Unidad:** Unidad 2 · React (Segundo Parcial)  
**Estudiante:** Liliana Elizabeth Averos Fonseca  
**Docente:** Ing. C. P. M.  

---

## 📋 Descripción del Proyecto

Este repositorio contiene la implementación del **Laboratorio 1**, enfocado en la construcción de la interfaz de usuario de la **Encuesta de la clase** mediante React 19.3 y Vite, siguiendo estrictamente los principios de **Component-Driven Development (CDD)**, **composición con `children`**, **paso unidireccional de datos por `props`** y estándares de **accesibilidad web (WAI-ARIA)** según las secciones `02-08` a `03-07` del libro guía *React sin magia*.

La aplicación presenta tres pantallas principales apiladas secuencialmente dentro de contenedores genéricos:
1. **Registro (`RegisterForm`)**: Formulario para la captura de nombre, correo institucional y carrera del estudiante.
2. **Preguntas (`QuestionCard`)**: Presentación accesible de preguntas de selección única (`ChoiceOption`) y texto abierto (`TextAnswer`), desacopladas mediante la prop especial `children`.
3. **Administración (`AdminQuestionForm`)**: Formulario estructurado para la adición de nuevas preguntas con título, tipo, opciones y obligatoriedad.

> [!NOTE]
> Siguiendo el alcance pedagógico del Laboratorio 1 (hasta la sesión 4 / sección `03-07`), la aplicación no maneja estado (`useState`), eventos (`onClick`/`onChange`), `useEffect`, `useId` ni `Array.map()`. Las opciones e instancias de componentes se declaran explícitamente en `App.jsx`.

---

## 🚀 Cómo ejecutar el proyecto localmente

### Prerrequisitos
- **Node.js**: versión 20 LTS o 22 LTS instalada.
- **npm**: gestor de paquetes de Node.js.

### Pasos de ejecución
1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/lilianaelizabethaveros-ui/encuesta.git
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

## 📁 Estructura del Proyecto

```text
encuesta/
├── public/
├── src/
│   ├── components/
│   │   ├── AdminQuestionForm.jsx   # Formulario accesible de administración de preguntas
│   │   ├── ChoiceOption.jsx        # Opción tipo radio vinculada por htmlFor / id
│   │   ├── Footer.jsx              # Pie de página con créditos institucionales
│   │   ├── Header.jsx              # Encabezado semántico con h1 y subtítulo
│   │   ├── Panel.jsx               # Contenedor genérico reutilizable con children y aria-labelledby
│   │   ├── QuestionCard.jsx        # Tarjeta accesible (fieldset/legend) con children
│   │   ├── RegisterForm.jsx        # Formulario de registro inicial con pista accesible
│   │   └── TextAnswer.jsx          # Campo de texto libre (textarea) accesible
│   ├── data/
│   │   └── questions.js            # Arreglo canónico inmutable con las 3 preguntas de prueba
│   ├── App.jsx                     # Composición principal de las 3 pantallas mediante props y children
│   ├── index.css                   # Estilos base limpios, tipografía legible y diseño responsive
│   └── main.jsx                    # Punto de entrada de React con StrictMode y createRoot
├── .gitignore
├── .oxlintrc.json
├── index.html                      # HTML5 con lang="es" y title semántico
├── package.json
├── README.md
└── vite.config.js
```

---

## ♿ Semántica y Accesibilidad (WAI-ARIA)

1. **Estructura semántica:** Se emplean etiquetas estructurales nativas (`<header>`, `<main>`, `<section>`, `<article>`, `<fieldset>`, `<legend>`, `<footer>`).
2. **Formularios accesibles:** Todos los controles (`<input>`, `<select>`, `<textarea>`) cuentan con una etiqueta `<label>` asociada inequívocamente mediante `htmlFor` e `id`.
3. **Pistas contextuales (`aria-describedby`):**
   - El campo de correo institucional (`#register-email`) está asociado con su instrucción descriptiva (`#email-hint`).
   - Cada tarjeta de pregunta (`fieldset.question-card`) está asociada con su indicador de progreso (`#question-${id}-progress`).
4. **Nombre accesible de preguntas:** Cada `<fieldset>` deriva su nombre accesible directamente del `<legend>`, incluyendo el asterisco (` *`) para preguntas obligatorias mediante renderizado condicional con operador ternario.
5. **Consola limpia:** 0 errores y 0 advertencias de claves (`key`), ya que las instancias se componen explícitamente sin transformaciones `Array.map()`.

---

## 🤖 Declaración de Uso de Inteligencia Artificial

De conformidad con las normas de integridad académica de la cátedra:

- **Herramientas utilizadas:**
  - **Google Gemini / Antigravity**: Empleado como asistente para la scaffold inicial del proyecto Vite, la redacción de la estructura de componentes basada en la especificación del Laboratorio 1 y la automatización de la verificación cruzada de la rúbrica.
- **Qué se solicitó al asistente:**
  - Creación del proyecto limpio con Vite eliminando artefactos innecesarios.
  - Implementación modular de los 8 componentes en `src/components/` con nombres en PascalCase y `export default`.
  - Configuración estricta de rutas de importación relativas con `./` y coincidencia exacta de mayúsculas/minúsculas para compatibilidad en sistemas Unix/Linux.
- **Ajustes y validaciones manuales realizadas por el estudiante:**
  - Verificación manual en DevTools (inspección de accesibilidad: Name y Description de los campos de correo y fieldsets).
  - Eliminación de propiedades quemadas (`defaultValue`) en los formularios para garantizar campos interactivos limpios.
  - Comprobación de que ningún componente interno importe o muta `questions.js`, asegurando que el flujo de datos sea 100% dependiente de `props`.
  - Confirmación de 0 errores en consola durante la navegación y compilación con `npm run lint` y `npm run build`.
