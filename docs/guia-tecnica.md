# 📚 Guía Técnica - Proyecto Bombillo

## Para Desarrolladores y Estudiantes

Esta guía está diseñada para ayudarte a entender cómo funciona el Proyecto Bombillo. Si eres nuevo en desarrollo web, esta guía te llevará paso a paso a través del código.

---

## Tabla de Contenidos

1. [Conceptos Fundamentales](#conceptos-fundamentales)
2. [Estructura del Proyecto](#estructura-del-proyecto)
3. [Explicación del HTML](#explicación-del-html)
4. [Explicación del CSS](#explicación-del-css)
5. [Explicación del JavaScript](#explicación-del-javascript)
6. [Cómo Funciona: El Flujo Completo](#cómo-funciona-el-flujo-completo)
7. [Troubleshooting](#troubleshooting)
8. [Recursos de Aprendizaje](#recursos-de-aprendizaje)

---

## Conceptos Fundamentales

### ¿Qué necesito saber?

Antes de leer esta guía, debes conocer:
- **HTML básico**: Etiquetas, atributos, estructura
- **CSS básico**: Selectores, propiedades, Box Model
- **JavaScript básico**: Variables, funciones, eventos

### Los Tres Pilares del Desarrollo Web

```
┌─────────────────────────────────────────┐
│   HTML (Estructura - El esqueleto)      │
│   =========                             │
│   Define QUÉ elementos hay              │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│   CSS (Presentación - La apariencia)    │
│   ======                                │
│   Define CÓMO se ven los elementos      │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│  JavaScript (Comportamiento - La lógica)│
│  ============                           │
│  Define QUÉ se hace cuando ocurre algo  │
└─────────────────────────────────────────┘
```

---

## Estructura del Proyecto

```
Proyecto_Bombillo/
│
├── index.html          ← Estructura de la página
│
├── styles.css          ← Estilos visuales
│
├── script.js           ← Lógica e interacción
│
└── docs/               ← Documentación
    ├── README.md
    ├── requerimientos.md
    ├── arquitectura.md
    ├── plan-de-implementacion.md
    └── guia-tecnica.md (este archivo)
```

### ¿Para qué sirve cada archivo?

| Archivo | Lenguaje | Propósito |
|---------|----------|----------|
| `index.html` | HTML | Estructura semántica de la página |
| `styles.css` | CSS | Estilos, colores, animaciones, responsividad |
| `script.js` | JavaScript | Interactividad, manejo de eventos, estado |

---

## Explicación del HTML

### Estructura Básica

El HTML es la estructura de la página. Piénsalo como el esqueleto de un robot:

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <!-- Información sobre la página (no se ve) -->
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bombillo - Control Interactivo</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <!-- Contenido visible de la página -->
    
    <!-- Header con botón de tema -->
    <header class="header">
        <button id="themeToggle" class="theme-btn">☀️</button>
    </header>
    
    <!-- Contenido principal -->
    <main class="main-container">
        <div class="bulb-container">
            <!-- La bombilla -->
            <button class="bulb" id="bulbElement"></button>
        </div>
        
        <!-- Botones de control -->
        <div class="controls">
            <button id="btnEncender" class="btn btn-on">Encender</button>
            <button id="btnApagar" class="btn btn-off">Apagar</button>
        </div>
    </main>
    
    <!-- Script JavaScript -->
    <script src="script.js"></script>
</body>
</html>
```

### Elementos Clave

#### 1. `<header class="header">`
```html
<header class="header">
    <button id="themeToggle" class="theme-btn">☀️</button>
</header>
```
- **Propósito**: Contiene el botón para cambiar tema
- **Ubicación**: Esquina superior derecha
- **Contenido**: Botón con icono de sol (☀️) para día / luna 🌙 para noche

#### 2. `<main class="main-container">`
```html
<main class="main-container">
    <!-- Contenido principal de la página -->
</main>
```
- **Propósito**: Contenedor principal del contenido
- **Significado semántico**: Le dice al navegador que este es el contenido principal

#### 3. `<div class="bulb-container">`
```html
<div class="bulb-container">
    <button class="bulb" id="bulbElement"></button>
</div>
```
- **Propósito**: Centra la bombilla visualmente
- **Nota**: La bombilla es un botón (semánticamente correcto)
- **ID importante**: `bulbElement` es usado en JavaScript

#### 4. `<div class="controls">`
```html
<div class="controls">
    <button id="btnEncender" class="btn btn-on">Encender</button>
    <button id="btnApagar" class="btn btn-off">Apagar</button>
</div>
```
- **Propósito**: Contenedor de botones de control
- **IDs importantes**: 
  - `btnEncender` → JavaScript lo busca para "encender"
  - `btnApagar` → JavaScript lo busca para "apagar"

### IDs y Clases: Lo Importante

Los **IDs** y **clases** son identificadores que usamos para:
- Estilizar con CSS
- Seleccionar con JavaScript
- Aplicar lógica con JavaScript

```html
<!-- ID: único en la página, usado en JavaScript -->
<button id="btnEncender" class="btn btn-on">Encender</button>
                ↓                    ↓
            ID único          Clase reutilizable
```

---

## Explicación del CSS

### ¿Qué hace el CSS?

El CSS determina cómo se VE todo. Colores, tamaños, posiciones, animaciones, todo.

### Variables CSS: La Magia ✨

Las variables CSS permiten cambiar un valor en un lugar y que afecte todo:

```css
:root {
    /* Colores para tema día */
    --bg-color: #f0f0f0;          /* Color de fondo */
    --text-color: #333;            /* Color de texto */
    --bulb-on-color: #FFD700;      /* Color bombilla encendida */
    --bulb-off-color: #cccccc;     /* Color bombilla apagada */
    --button-bg: #4CAF50;          /* Color fondo botones */
}

/* Cuando está en modo oscuro */
html.dark-mode {
    --bg-color: #1a1a1a;
    --text-color: #e0e0e0;
    --bulb-on-color: #FFA500;
    --button-bg: #2E7D32;
}
```

**¿Por qué es útil?** Cambiar un solo variable y todo se adapta. Pruébalo:

```css
/* Antes */
--bulb-on-color: #FFD700;      /* Amarillo */

/* Después */
--bulb-on-color: #FF0000;      /* Rojo */
```

La bombilla cambia de color en todas partes automáticamente.

### Estructura del CSS

```css
/* 1. VARIABLES - Definir colores, tamaños */
:root { --variable: valor; }

/* 2. RESET - Limpiar estilos por defecto */
* { margin: 0; padding: 0; }

/* 3. ESTILOS BASE - Cuerpo, texto, etc. */
body { background: var(--bg-color); }

/* 4. COMPONENTES - Bombilla, botones */
.bulb { /* estilos de bombilla */ }
.btn { /* estilos de botones */ }

/* 5. ESTADOS - Cuando algo está activo/inactivo */
.bulb.on { /* bombilla encendida */ }
.bulb.off { /* bombilla apagada */ }

/* 6. ANIMACIONES - Movimientos fluidos */
@keyframes glow { /* animación brillo */ }

/* 7. MEDIA QUERIES - Responsividad */
@media (max-width: 767px) { /* Mobile */ }
@media (min-width: 768px) { /* Tablet */ }
@media (min-width: 1025px) { /* Desktop */ }
```

### La Bombilla: Explicación Detallada

```css
.bulb {
    width: 150px;                    /* Ancho */
    height: 150px;                   /* Alto */
    border-radius: 50%;              /* Hace un círculo */
    background: var(--bulb-off-color); /* Color: apagada */
    border: 3px solid #333;          /* Borde */
    cursor: pointer;                 /* Cursor como mano */
    transition: all 0.3s ease;       /* Transición suave */
    box-shadow: 0 0 20px rgba(0,0,0,0.2); /* Sombra */
}

/* Cuando la bombilla está ENCENDIDA */
.bulb.on {
    background: var(--bulb-on-color); /* Cambiar color */
    box-shadow: 0 0 40px var(--bulb-glow); /* Brillo más grande */
    animation: glow 1.5s ease-in-out infinite; /* Animación */
}

/* Cuando la bombilla está APAGADA */
.bulb.off {
    background: var(--bulb-off-color);
    box-shadow: 0 0 0 rgba(0,0,0,0.1);
}
```

**¿Cómo funciona el cambio?**

```javascript
// JavaScript agrega una clase CSS:
bulbElement.classList.add('on');   // Añade clase "on"
bulbElement.classList.remove('off'); // Remueve clase "off"

// CSS automáticamente aplica los estilos de .bulb.on
// El navegador cambia el color, la sombra, la animación
```

### Animación: El Efecto Brillo

```css
@keyframes glow {
    0%, 100% {
        box-shadow: 0 0 40px var(--bulb-glow);
    }
    50% {
        box-shadow: 0 0 60px var(--bulb-glow);
    }
}
```

Esto crea un efecto de "parpadeo" suave. La sombra crece y se reduce constantemente.

### Media Queries: Responsividad

Los media queries adaptan el diseño a diferentes tamaños:

```css
/* Desktop (pantallas grandes) */
@media (min-width: 1025px) {
    .bulb {
        width: 200px;
        height: 200px;
    }
    .btn {
        font-size: 18px;
        padding: 15px 40px;
    }
}

/* Tablet (pantallas medianas) */
@media (min-width: 768px) and (max-width: 1024px) {
    .bulb {
        width: 130px;
        height: 130px;
    }
}

/* Mobile (pantallas pequeñas) */
@media (max-width: 767px) {
    .bulb {
        width: 100px;
        height: 100px;
    }
}
```

---

## Explicación del JavaScript

### ¿Qué es JavaScript?

JavaScript es el "cerebro" de la página. Le dice al HTML qué hacer cuando algo ocurre.

```
Usuario hace clic en botón
            ↓
JavaScript lo detecta
            ↓
JavaScript ejecuta una función
            ↓
La función modifica el HTML/CSS
            ↓
La página cambia
```

### Conceptos Clave

#### 1. Variables: Guardadores de Información

```javascript
// Variable que guarda si la bombilla está encendida o no
let bulbState = false;  // false = apagada, true = encendida

// Variable que guarda si es tema oscuro o no
let isDarkMode = false; // false = día, true = noche
```

#### 2. Seleccionar Elementos del DOM

El DOM es el árbol de elementos HTML. Usamos JavaScript para seleccionarlos:

```javascript
// Seleccionar por ID
const bulbElement = document.getElementById('bulbElement');
const btnEncender = document.getElementById('btnEncender');

// Seleccionar por clase
const buttons = document.querySelectorAll('.btn');

// Seleccionar el elemento HTML (para agregar clase dark-mode)
const htmlElement = document.documentElement;
```

#### 3. Event Listeners: Escuchar Eventos

Un evento es algo que sucede, como un clic. Los event listeners "escuchan" estos eventos:

```javascript
// Cuando se hace clic en "Encender"
btnEncender.addEventListener('click', function() {
    turnOn();  // Ejecutar función para encender
});

// Cuando se hace clic en "Apagar"
btnApagar.addEventListener('click', function() {
    turnOff(); // Ejecutar función para apagar
});

// Cuando se hace clic en el botón de tema
themeToggle.addEventListener('click', function() {
    toggleTheme(); // Cambiar tema
});
```

#### 4. Funciones: Bloques de Código Reutilizable

```javascript
/**
 * Encender la bombilla
 */
function turnOn() {
    bulbState = true;  // Actualizar estado
    
    bulbElement.classList.remove('off');  // Remover clase "off"
    bulbElement.classList.add('on');      // Agregar clase "on"
    
    // CSS automáticamente aplica los estilos
}

/**
 * Apagar la bombilla
 */
function turnOff() {
    bulbState = false; // Actualizar estado
    
    bulbElement.classList.remove('on');   // Remover clase "on"
    bulbElement.classList.add('off');     // Agregar clase "off"
    
    // CSS automáticamente aplica los estilos
}
```

#### 5. Manipular Clases CSS

```javascript
// Agregar una clase
element.classList.add('clase');

// Remover una clase
element.classList.remove('clase');

// Toggle (si tiene clase, la remueve; si no, la agrega)
element.classList.toggle('clase');

// Verificar si tiene una clase
if (element.classList.contains('on')) {
    console.log('La bombilla está encendida');
}
```

### Tema Día/Noche: Cómo Funciona

```javascript
/**
 * Cambiar entre tema día y noche
 */
function toggleTheme() {
    // Cambiar la variable de estado
    isDarkMode = !isDarkMode;  // Invertir: true → false, false → true
    
    // Aplicar el tema
    applyTheme();
    
    // Guardar la preferencia
    saveTheme();
}

/**
 * Aplicar el tema al HTML
 */
function applyTheme() {
    const htmlElement = document.documentElement;
    
    if (isDarkMode) {
        htmlElement.classList.add('dark-mode'); // Agregar clase dark-mode
        updateThemeButton('🌙');                  // Cambiar icono a luna
    } else {
        htmlElement.classList.remove('dark-mode'); // Remover clase dark-mode
        updateThemeButton('☀️');                   // Cambiar icono a sol
    }
}

/**
 * Guardar tema en localStorage
 */
function saveTheme() {
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
}

/**
 * Cargar tema guardado
 */
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark') {
        isDarkMode = true;
    } else {
        isDarkMode = false;
    }
    
    applyTheme();
}
```

### LocalStorage: Guardar Preferencias

```javascript
// Guardar algo
localStorage.setItem('clave', 'valor');

// Recuperar algo
const valor = localStorage.getItem('clave');

// Ejemplo: Guardar preferencia de tema
localStorage.setItem('theme', 'dark');

// Al recargar, recuperar:
const tema = localStorage.getItem('theme');  // 'dark'
```

### Inicialización: El Inicio de Todo

```javascript
/**
 * Inicializar la aplicación cuando carga la página
 */
function initializePage() {
    // 1. Cargar preferencia de tema guardada
    loadTheme();
    
    // 2. Seleccionar elementos del DOM
    const btnEncender = document.getElementById('btnEncender');
    const btnApagar = document.getElementById('btnApagar');
    const themeToggle = document.getElementById('themeToggle');
    
    // 3. Agregar event listeners
    btnEncender.addEventListener('click', turnOn);
    btnApagar.addEventListener('click', turnOff);
    themeToggle.addEventListener('click', toggleTheme);
}

// Ejecutar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', initializePage);
```

---

## Cómo Funciona: El Flujo Completo

### 1. Usuario carga la página

```
1. Navegador carga index.html
                ↓
2. Navegador carga styles.css (estilos)
                ↓
3. Navegador carga script.js (JavaScript)
                ↓
4. JavaScript ejecuta initializePage()
                ↓
5. Carga tema guardado
                ↓
6. Agrega event listeners a los botones
                ↓
7. Página lista para interacción
```

### 2. Usuario hace clic en "Encender"

```
Usuario clic en botón "Encender"
        ↓
Event listener detecta el clic
        ↓
Ejecuta función turnOn()
        ↓
bulbState = true
        ↓
Agregar clase 'on' a bombilla
        ↓
Remover clase 'off' de bombilla
        ↓
CSS aplica estilos de .bulb.on
        ↓
Bombilla se ve amarilla/naranja con brillo
        ↓
Animación de glow se inicia
```

### 3. Usuario hace clic en "Apagar"

```
Usuario clic en botón "Apagar"
        ↓
Event listener detecta el clic
        ↓
Ejecuta función turnOff()
        ↓
bulbState = false
        ↓
Agregar clase 'off' a bombilla
        ↓
Remover clase 'on' de bombilla
        ↓
CSS aplica estilos de .bulb.off
        ↓
Bombilla vuelve a color gris/opaco
        ↓
Sin animación
```

### 4. Usuario clic en botón de tema

```
Usuario clic en ☀️/🌙
        ↓
Event listener detecta el clic
        ↓
Ejecuta toggleTheme()
        ↓
isDarkMode se invierte (true ↔ false)
        ↓
Ejecuta applyTheme()
        ↓
Si isDarkMode es true:
    - Agregar clase 'dark-mode' a <html>
    - Cambiar icono a 🌙
Si isDarkMode es false:
    - Remover clase 'dark-mode' de <html>
    - Cambiar icono a ☀️
        ↓
CSS variable --bg-color cambia
CSS variable --text-color cambia
Todo se ve diferente inmediatamente
        ↓
Ejecuta saveTheme()
        ↓
Guardar preferencia en localStorage
```

---

## Troubleshooting

### Problema: La bombilla no responde a los clics

**Posible causa:** Event listeners no están configurados

**Solución:**
```javascript
// Verificar en la consola
console.log('btnEncender:', document.getElementById('btnEncender'));
console.log('bulbElement:', document.getElementById('bulbElement'));
```

### Problema: Los cambios de CSS no se ven

**Posible causa:** Las clases CSS no están siendo agregadas correctamente

**Solución:**
```javascript
// Inspeccionar en la consola
btnEncender.addEventListener('click', function() {
    console.log('Clic detectado');
    turnOn();
    console.log('Clases de bombilla:', bulbElement.className);
});
```

### Problema: El tema no se guarda

**Posible causa:** localStorage está deshabilitado

**Solución:**
```javascript
// Verificar si localStorage está disponible
if (typeof(Storage) !== "undefined") {
    localStorage.setItem('theme', 'dark');
} else {
    console.log('localStorage no disponible');
}
```

### Problema: Responsividad no funciona

**Posible causa:** Meta viewport no está configurado

**Solución (en HTML):**
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

---

## Recursos de Aprendizaje

### 📖 Material Recomendado para Aprender

- **HTML:**
  - [MDN: Learn HTML](https://developer.mozilla.org/es/docs/Learn/HTML)
  - [W3Schools: HTML Guide](https://www.w3schools.com/html/)

- **CSS:**
  - [MDN: Learn CSS](https://developer.mozilla.org/es/docs/Learn/CSS)
  - [MDN: Flexbox](https://developer.mozilla.org/es/docs/Learn/CSS/CSS_layout/Flexbox)
  - [MDN: Grid](https://developer.mozilla.org/es/docs/Learn/CSS/CSS_layout/Grids)
  - [MDN: Media Queries](https://developer.mozilla.org/es/docs/Web/CSS/Media_Queries)

- **JavaScript:**
  - [MDN: Learn JavaScript](https://developer.mozilla.org/es/docs/Learn/JavaScript)
  - [JavaScript.info](https://javascript.info/)

  - [DOM API](https://developer.mozilla.org/es/docs/Web/API/Document_Object_Model)

### 🛠️ Herramientas Útiles

- **Navegadores con DevTools:**
  - Chrome DevTools: F12 o Ctrl+Shift+I
  - Firefox DevTools: F12
  - Safari DevTools: Cmd+Option+I

- **Editores de Código:**
  - Visual Studio Code
  - Sublime Text
  - Atom

### 💡 Ejercicios para Practicar

1. **Modificar colores**: Cambia los colores en las variables CSS
2. **Agregar estados**: Añade un estado "parpadeando"
3. **Nueva funcionalidad**: Agrega un botón "Parpadear"
4. **Respuestas:** Intenta implementar un botón "Alternar" que haga toggle

### 📝 JSDoc: Documentación de Código

JSDoc es un formato estándar para documentar funciones:

```javascript
/**
 * Descripción corta de la función
 * 
 * Descripción más detallada si es necesaria.
 * Puede ocupar varias líneas.
 * 
 * @param {type} paramName - Descripción del parámetro
 * @returns {type} Descripción del valor de retorno
 * @throws {ErrorType} Descripción de posibles errores
 * 
 * @example
 * // Ejemplo de uso:
 * miFunc(5);
 */
function miFunc(param) {
    // Código aquí
}
```

### 🎓 Conceptos Avanzados (Para Futuro)

- Web Components
- Frameworks (React, Vue, Angular)
- TypeScript
- Testing (Jest, Cypress)
- Performance Optimization
- Accesibilidad (A11y)

---

## Resumen

El Proyecto Bombillo demuestra:

✅ **HTML semántico:** Estructura clara y significativa  
✅ **CSS moderno:** Variables, flexbox, animations, media queries  
✅ **JavaScript funcional:** Event listeners, DOM manipulation, localStorage  
✅ **Documentación:** Todos los conceptos explicados claramente  
✅ **Buenas prácticas:** Código limpio, documentado, mantenible  

---

**Última actualización:** 6 de Febrero, 2026  
**Versión:** v1.0.0  
**Nivel:** Principiante a Intermedio
