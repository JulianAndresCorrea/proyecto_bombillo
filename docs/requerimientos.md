# 📋 Requerimientos del Proyecto Bombillo

## Requerimientos Funcionales

### RF-001: Visualización de la Bombilla
- **Descripción**: El sitio web debe mostrar una bombilla centrada en la página
- **Criterios de aceptación**:
  - La bombilla debe estar visualmente centrada en el viewport
  - Debe ser representada de forma clara y atractiva
  - El estado de encendido/apagado debe ser evidente visualmente

### RF-002: Control de Encendido
- **Descripción**: La bombilla debe poder encenderse mediante un botón
- **Criterios de aceptación**:
  - Debe existir un botón con el texto "Encender"
  - Al presionar el botón, la bombilla debe cambiar su estado a encendida
  - El cambio debe ser visual e inmediato
  - Debe haber una animación suave del cambio

### RF-003: Control de Apagado
- **Descripción**: La bombilla debe poder apagarse mediante un botón
- **Criterios de aceptación**:
  - Debe existir un botón con el texto "Apagar"
  - Al presionar el botón, la bombilla debe cambiar su estado a apagada
  - El cambio debe ser visual e inmediato
  - Debe haber una animación suave del cambio

### RF-004: Botones de Control
- **Descripción**: Existirán dos botones para controlar el estado de la bombilla
- **Criterios de aceptación**:
  - Botón 1: Etiqueta "Encender"
  - Botón 2: Etiqueta "Apagar"
  - Ambos botones deben ser claramente identificables
  - Los botones deben ser accesibles y fáciles de usar

### RF-005: Cambio de Tema Día/Noche
- **Descripción**: Debe existir un botón para cambiar entre tema día y tema noche
- **Criterios de aceptación**:
  - Botón ubicado en la esquina superior derecha
  - Cambio visual inmediato cuando se presiona
  - Los estilos se adaptan correctamente en ambos temas
  - Debe haber un icono visual representativo (☀️/🌙)

### RF-006: Persistencia de Tema (Opcional)
- **Descripción**: El tema seleccionado debe guardarse en la sesión del usuario
- **Criterios de aceptación**:
  - El tema debe persistir al recargar la página
  - Se utiliza localStorage para el almacenamiento

## Requerimientos No Funcionales

### RNF-001: Responsividad - Mobile
- **Descripción**: La aplicación debe funcionar perfectamente en dispositivos móviles
- **Criterios de aceptación**:
  - Resolución mínima: 320px
  - Resolución máxima: 767px
  - Todos los elementos deben ser visibles y usables
  - Sin scroll horizontal innecesario

### RNF-002: Responsividad - Tablet
- **Descripción**: La aplicación debe funcionar perfectamente en tablets
- **Criterios de aceptación**:
  - Resolución mínima: 768px
  - Resolución máxima: 1024px
  - Interfaz optimizada para este tamaño
  - Tamaño de botones apropiado

### RNF-003: Responsividad - Desktop
- **Descripción**: La aplicación debe funcionar perfectamente en pantallas de escritorio
- **Criterios de aceptación**:
  - Resolución mínima: 1025px
  - Interfaz optimizada para pantallas grandes
  - Buena distribución del espacio
  - Experiencia visual mejorada

### RNF-004: Estética y Diseño
- **Descripción**: La interfaz debe tener colores amigables y estilo de caricatura
- **Criterios de aceptacion**:
  - Paleta de colores alegres y accesibles
  - Bordes redondeados y formas suavizadas
  - Diseño infantil/amigable pero profesional
  - Animaciones fluidas y atractivas

### RNF-005: Calidad del Código
- **Descripción**: El código debe seguir buenas prácticas de desarrollo
- **Criterios de aceptación**:
  - Código limpio y legible
  - Nombres de variables y funciones descriptivos
  - Indentación correcta y consistente
  - Separación de responsabilidades

### RNF-006: Documentación
- **Descripción**: Todo el código debe estar documentado
- **Criterios de aceptación**:
  - Comentarios en secciones complejas
  - JSDoc para funciones y métodos
  - Documentación lista para nuevos desarrolladores
  - Guía técnica accesible

### RNF-007: Performance
- **Descripción**: La aplicación debe tener buen rendimiento
- **Criterios de aceptación**:
  - Carga rápida (< 1 segundo)
  - Animaciones fluidas (60 FPS)
  - Uso mínimo de memoria
  - Sin flickering o problemas visuales

### RNF-008: Compatibilidad
- **Descripción**: Debe funcionar en navegadores modernos
- **Criterios de aceptación**:
  - Chrome/Edge (últimas versiones)
  - Firefox (últimas versiones)
  - Safari (últimas versiones)
  - Soporte para mobile browsers

## Requerimientos Técnicos

### RT-001: Tecnologías
- **HTML5**: Semántica y estructura
- **CSS3**: Estilos, grid, flexbox, media queries
- **JavaScript Vanilla**: Sin frameworks ni librerías externas
- **Sin dependencias**: Proyecto completamente independiente

### RT-002: Estructura de Archivos
- Separación clara entre HTML, CSS y JavaScript
- Un archivo HTML principal (index.html)
- Un archivo CSS principal (styles.css)
- Un archivo JavaScript principal (script.js)

### RT-003: Estándares de Código
- Usar comillas simples en JavaScript
- Usar const/let en lugar de var
- Funciones arrow cuando apropiado
- Naming en camelCase para variables y funciones

## Matriz de Trazabilidad

| ID | Requerimiento | Prioridad | Estado |
|---|---|---|---|
| RF-001 | Visualización de bombilla | Alta | Implementado |
| RF-002 | Control de encendido | Alta | Implementado |
| RF-003 | Control de apagado | Alta | Implementado |
| RF-004 | Botones de control | Alta | Implementado |
| RF-005 | Cambio tema día/noche | Media | Implementado |
| RF-006 | Persistencia de tema | Baja | Implementado |
| RNF-001 | Responsividad Mobile | Alta | Implementado |
| RNF-002 | Responsividad Tablet | Alta | Implementado |
| RNF-003 | Responsividad Desktop | Alta | Implementado |
| RNF-004 | Estética caricatura | Media | Implementado |
| RNF-005 | Calidad de código | Alta | Implementado |
| RNF-006 | Documentación | Alta | Implementado |
| RNF-007 | Performance | Alta | Implementado |
| RNF-008 | Compatibilidad | Media | Implementado |

---

**Última actualización:** 6 de Febrero, 2026
