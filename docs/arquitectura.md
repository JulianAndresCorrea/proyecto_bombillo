# 🏗️ Arquitectura del Proyecto Bombillo

## Visión General

El Proyecto Bombillo es una aplicación web de una sola página (SPA) que implementa un sistema de control de bombilla con tema dinámico día/noche. La arquitectura está diseñada para ser simple, mantenible y educativa.

## Diagrama de Arquitectura

```
┌─────────────────────────────────────────────────────┐
│                    Navegador Web                     │
│                                                      │
│  ┌──────────────────────────────────────────────┐  │
│  │              DOM (Interface)                  │  │
│  │  - Bombilla                                  │  │
│  │  - Botones (Encender/Apagar)                 │  │
│  │  - Botón Tema (Día/Noche)                    │  │
│  └──────────────────────────────────────────────┘  │
│                       ↑                              │
│                    Escucha                           │
│                       ↓                              │
│  ┌──────────────────────────────────────────────┐  │
│  │          JavaScript (Logic Layer)             │  │
│  │  - Event Listeners                            │  │
│  │  - State Management                           │  │
│  │  - Theme Management                           │  │
│  └──────────────────────────────────────────────┘  │
│                       ↓                              │
│  ┌──────────────────────────────────────────────┐  │
│  │          CSS (Presentation Layer)             │  │
│  │  - Estilos Responsive                         │  │
│  │  - Variables CSS (Temas)                      │  │
│  │  - Animaciones                                │  │
│  └──────────────────────────────────────────────┘  │
│                       ↓                              │
│  ┌──────────────────────────────────────────────┐  │
│  │      LocalStorage (State Persistence)        │  │
│  │  - Tema seleccionado                          │  │
│  └──────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
```

## Componentes Principales

### 1. HTML (index.html)
**Responsabilidad**: Definir la estructura semántica de la página

**Elementos principales:**
- `<header>`: Encabezado con botón de tema
- `<main>`: Contenedor principal de la bombilla
- `<button class="bulb">`: Elemento visual de la bombilla
- `<div class="controls">`: Contenedor de botones de control
- Scripts y referencias a CSS

### 2. CSS (styles.css)
**Responsabilidad**: Estilizar y animar los componentes

**Secciones:**
- **Variables CSS**: Colores, tamaños y espaciados (permite cambios dinámicos)
- **Estilos Base**: Reset y estilos generales
- **Componentes**: Estilos para bombilla, botones, tema
- **Animaciones**: Transiciones suaves
- **Media Queries**: Responsividad (Mobile, Tablet, Desktop)
- **Temas**: Día/Noche con variables CSS

### 3. JavaScript (script.js)
**Responsabilidad**: Lógica de interacción y estado

**Funciones principales:**
- `initializePage()`: Inicialización de la aplicación
- `toggleBulb()`: Cambiar estado de la bombilla
- `turnOn()`: Encender bombilla
- `turnOff()`: Apagar bombilla
- `toggleTheme()`: Cambiar tema día/noche
- `saveTheme()`: Guardar preferencia de tema
- `loadTheme()`: Cargar preferencia guardada

## Flujo de Datos

### Encendido/Apagado de Bombilla

```
Usuario hace click en botón
         ↓
Event Listener dispara
         ↓
Función toggleBulb() se ejecuta
         ↓
Cambia variable de estado (bulbState)
         ↓
Actualiza clase CSS del elemento
         ↓
CSS aplica estilos correspondientes
         ↓
Visual de bombilla cambia
```

### Cambio de Tema

```
Usuario hace click en botón tema
         ↓
toggleTheme() se ejecuta
         ↓
Alterna isDarkMode (true/false)
         ↓
Aplica clase .dark-mode al <html>
         ↓
CSS variables cambian por media query
         ↓
LocalStorage guarda preferencia
         ↓
Próxima visita carga tema guardado
```

## Estructura de Estados

### Estado Global de la Aplicación

```javascript
// Estado de la bombilla
let bulbState = false; // false = apagada, true = encendida

// Estado del tema
let isDarkMode = false; // false = día, true = noche
```

## Variables CSS (Temas)

### Tema Día
```css
--bg-color: #f0f0f0;
--text-color: #333;
--bulb-on-color: #FFD700;
--bulb-glow: rgba(255, 215, 0, 0.6);
--button-bg: #4CAF50;
```

### Tema Noche
```css
--bg-color: #1a1a1a;
--text-color: #e0e0e0;
--bulb-on-color: #FFA500;
--bulb-glow: rgba(255, 165, 0, 0.8);
--button-bg: #2E7D32;
```

## Responsividad

### Breakpoints

| Dispositivo | Min Width | Max Width | Objetivo |
|---|---|---|---|
| Mobile | 320px | 767px | Phones y pequeños tablets |
| Tablet | 768px | 1024px | Tablets y laptops pequeñas |
| Desktop | 1025px | ∞ | Escritorios y pantallas grandes |

### Adaptaciones por Breakpoint

**Mobile:**
- Bombilla más pequeña
- Botones apilados verticalmente
- Espaciado reducido
- Fuentes más pequeñas

**Tablet:**
- Bombilla tamaño intermedio
- Botones lado a lado
- Espaciado moderado
- Fuentes medianas

**Desktop:**
- Bombilla grande
- Botones con espaciado
- Interfaz expandida
- Fuentes grandes

## Patrones de Diseño Utilizados

### 1. Patrón MVC Simplificado
- **Model**: Variables de estado (bulbState, isDarkMode)
- **View**: HTML y CSS (presentación)
- **Controller**: JavaScript (funciones de control)

### 2. Patrón Observer
- Los eventos del usuario disparan observadores (event listeners)
- Estos actualizan el estado y la vista

### 3. Patrón Singleton
- Una única instancia de la aplicación
- Estado global compartido

## Seguridad

### Consideraciones
- ✅ No hay entrada de usuario (no hay riesgo de inyección)
- ✅ No hay backend (no hay vulnerabilidades de servidor)
- ✅ LocalStorage es seguro para datos no sensibles
- ✅ Código ejecuta solo en el navegador del usuario

## Performance

### Optimizaciones
- **CSS Grid/Flexbox**: Layout sin JavaScript
- **Variables CSS**: Cambios de tema sin repaint completo
- **Transiciones CSS**: Animaciones costo-efectivo
- **Event Delegation**: Manejo eficiente de eventos
- **LocalStorage**: Carga rápida de preferencias

### Métricas
- **TTI (Time to Interactive)**: < 100ms
- **FCP (First Contentful Paint)**: < 500ms
- **Animaciones**: 60 FPS

## Escalabilidad Futura

Si el proyecto creciera, se podría:

1. **Agregar más componentes:**
   - Múltiples bombillas
   - Controles de brillo
   - Cronómetros

2. **Mejorar la arquitectura:**
   - Web Components
   - Módulos ES6
   - State Management (Redux-like)

3. **Agregar funcionalidades:**
   - Backend para persistencia
   - Sincronización entre dispositivos
   - Controles por voz

## Diagrama de Secuencia: Encendido de Bombilla

```
Usuario     HTML      JavaScript     DOM       CSS
   |          |            |          |          |
   |---click--|            |          |          |
   |          |--onclick---|          |          |
   |          |            |--update state       |
   |          |            |          |          |
   |          |            |--add class|        |
   |          |            |          |--apply styles
   |          |            |          |          |
   |          |<-----------|<---------|<--------|
   |<---------|            |          |          |
   |    ⚡    |            |          |          |
```

## Archivos del Proyecto

```
index.html
├── DOCTYPE: HTML5
├── <head>
│   ├── Meta charset y viewport
│   ├── Título
│   └── Link a styles.css
├── <body>
│   ├── <header> - Contenedor de tema
│   ├── <main> - Bombilla y controles
│   └── <script> src="script.js"
└── Estructura semántica

styles.css
├── Variables CSS (:root)
├── Reset y estilos base
├── Componentes
├── Animaciones (@keyframes)
├── Media Queries
└── Tema oscuro (.dark-mode)

script.js
├── Declaración de variables
├── Funciones de lógica
├── Event listeners
└── Inicialización
```

---

**Última actualización:** 6 de Febrero, 2026
