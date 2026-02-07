/* ================================================================
   PROYECTO BOMBILLO - JAVASCRIPT
   ================================================================
   
   Archivo principal de lógica y interactividad.
   
   Funcionalidades:
   - Control de encendido/apagado de bombilla
   - Gestión de tema día/noche
   - Persistencia de preferencias en localStorage
   - Event listeners y manejo de eventos
   - Actualización visual de UI
   
   Creado: 6 de Febrero, 2026
   Versión: 1.0.0
   
   ================================================================ */

// ================================================================
// SECCIÓN 1: VARIABLES GLOBALES (STATE)
// ================================================================

/**
 * Estado de la bombilla
 * @type {boolean}
 * @description
 * - true: bombilla encendida
 * - false: bombilla apagada
 */
let bulbState = false;

/**
 * Estado del tema
 * @type {boolean}
 * @description
 * - true: modo oscuro (noche)
 * - false: modo claro (día)
 */
let isDarkMode = false;

/**
 * Elemento DOM de la bombilla
 * @type {HTMLElement|null}
 */
let bulbElement = null;

/**
 * Botón para encender
 * @type {HTMLElement|null}
 */
let btnEncender = null;

/**
 * Botón para apagar
 * @type {HTMLElement|null}
 */
let btnApagar = null;

/**
 * Botón para cambiar tema
 * @type {HTMLElement|null}
 */
let themeToggle = null;

/**
 * Texto que muestra el estado
 * @type {HTMLElement|null}
 */
let statusText = null;

// ================================================================
// SECCIÓN 2: FUNCIONES DE BOMBILLA
// ================================================================

/**
 * Encender la bombilla
 * 
 * Actualiza el estado de la bombilla a "encendida" y refleja
 * el cambio en la interfaz eliminando la clase 'off' y agregando
 * la clase 'on'.
 * 
 * @function turnOn
 * @returns {void}
 * 
 * @example
 * // Encender la bombilla
 * turnOn();
 * // Resultado: La bombilla se ve amarilla/naranja con brillo
 */
function turnOn() {
    // Actualizar variable de estado
    bulbState = true;

    // Remover clase off y agregar clase on
    bulbElement.classList.remove('off');
    bulbElement.classList.add('on');

    // Actualizar texto de estado
    updateStatusText();
}

/**
 * Apagar la bombilla
 * 
 * Actualiza el estado de la bombilla a "apagada" y refleja
 * el cambio en la interfaz eliminando la clase 'on' y agregando
 * la clase 'off'.
 * 
 * @function turnOff
 * @returns {void}
 * 
 * @example
 * // Apagar la bombilla
 * turnOff();
 * // Resultado: La bombilla se ve gris sin brillo
 */
function turnOff() {
    // Actualizar variable de estado
    bulbState = false;

    // Remover clase on y agregar clase off
    bulbElement.classList.remove('on');
    bulbElement.classList.add('off');

    // Actualizar texto de estado
    updateStatusText();
}

/**
 * Alternar el estado de la bombilla
 * 
 * Si la bombilla está apagada, la enciende.
 * Si la bombilla está encendida, la apaga.
 * 
 * @function toggleBulb
 * @returns {void}
 * 
 * @example
 * // Alternar bombilla
 * toggleBulb();
 * // Si estaba apagada, se enciende. Si estaba encendida, se apaga.
 */
function toggleBulb() {
    if (bulbState) {
        turnOff();
    } else {
        turnOn();
    }
}

/**
 * Actualizar el texto que muestra el estado
 * 
 * Cambia el contenido del elemento statusText para mostrar
 * si la bombilla está encendida o apagada, y aplica la clase
 * CSS correspondiente.
 * 
 * @function updateStatusText
 * @returns {void}
 * 
 * @private
 */
function updateStatusText() {
    if (bulbState) {
        statusText.textContent = '¡Bombilla Encendida! 💡';
        statusText.classList.remove('off');
        statusText.classList.add('on');
    } else {
        statusText.textContent = 'Bombilla Apagada 🌑';
        statusText.classList.remove('on');
        statusText.classList.add('off');
    }
}

// ================================================================
// SECCIÓN 3: FUNCIONES DE TEMA DÍA/NOCHE
// ================================================================

/**
 * Cambiar entre tema día y noche
 * 
 * Invierte el estado del modo oscuro y aplica los cambios
 * visuales corresponden. También guarda la preferencia en
 * localStorage.
 * 
 * @function toggleTheme
 * @returns {void}
 * 
 * @example
 * // Cambiar de tema
 * toggleTheme();
 * // Si era día, cambia a noche. Si era noche, cambia a día.
 */
function toggleTheme() {
    // Invertir estado: true → false, false → true
    isDarkMode = !isDarkMode;

    // Aplicar el tema
    applyTheme();

    // Guardar preferencia
    saveTheme();
}

/**
 * Aplicar el tema seleccionado
 * 
 * Agrega o remueve la clase 'dark-mode' en el elemento html
 * y actualiza el icono del botón de tema.
 * 
 * Las variables CSS dentro de la clase dark-mode se encargan
 * de cambiar automáticamente los colores y estilos.
 * 
 * @function applyTheme
 * @returns {void}
 * 
 * @private
 */
function applyTheme() {
    const htmlElement = document.documentElement;

    if (isDarkMode) {
        // Modo oscuro
        htmlElement.classList.add('dark-mode');
        updateThemeButton('🌙');
    } else {
        // Modo claro
        htmlElement.classList.remove('dark-mode');
        updateThemeButton('☀️');
    }
}

/**
 * Actualizar el icono del botón de tema
 * 
 * Cambia el contenido del botón de tema al icono especificado.
 * 
 * @function updateThemeButton
 * @param {string} icon - El icono a mostrar ('☀️' o '🌙')
 * @returns {void}
 * 
 * @private
 * 
 * @example
 * // Cambiar a icono de luna
 * updateThemeButton('🌙');
 */
function updateThemeButton(icon) {
    themeToggle.textContent = icon;
}

/**
 * Guardar la preferencia de tema en localStorage
 * 
 * Guarda la preferencia actual de tema para que se mantenga
 * cuando el usuario recargue la página.
 * 
 * @function saveTheme
 * @returns {void}
 * 
 * @private
 */
function saveTheme() {
    // Guardar como 'dark' o 'light'
    const themeValue = isDarkMode ? 'dark' : 'light';
    localStorage.setItem('theme', themeValue);
}

/**
 * Cargar la preferencia de tema desde localStorage
 * 
 * Lee la preferencia de tema guardada en localStorage
 * y la aplica. Si no hay preferencia guardada, usa la
 * preferencia del sistema operativo si está disponible.
 * 
 * @function loadTheme
 * @returns {void}
 * 
 * @private
 */
function loadTheme() {
    // Intentar cargar tema guardado
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'dark') {
        isDarkMode = true;
    } else if (savedTheme === 'light') {
        isDarkMode = false;
    } else {
        // Si no hay preferencia guardada, usar preferencia del sistema
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        isDarkMode = prefersDark;
    }

    // Aplicar el tema cargado
    applyTheme();
}

// ================================================================
// SECCIÓN 4: INICIALIZACIÓN
// ================================================================

/**
 * Inicializar la página
 * 
 * Esta función se ejecuta cuando el DOM está completamente cargado.
 * 
 * Realiza las siguientes tareas:
 * 1. Selecciona todos los elementos del DOM necesarios
 * 2. Carga la preferencia de tema guardada
 * 3. Establece el estado inicial de la bombilla
 * 4. Agrega los event listeners a los botones
 * 5. Actualiza el mensaje de estado
 * 
 * @function initializePage
 * @returns {void}
 * 
 * @example
 * // Esta función se ejecuta automáticamente cuando la página carga
 * // No es necesario llamarla manualmente
 */
function initializePage() {
    // ========================================
    // Paso 1: Seleccionar elementos del DOM
    // ========================================
    
    bulbElement = document.getElementById('bulbElement');
    btnEncender = document.getElementById('btnEncender');
    btnApagar = document.getElementById('btnApagar');
    themeToggle = document.getElementById('themeToggle');
    statusText = document.getElementById('statusText');

    // ========================================
    // Paso 2: Validar que todos existan
    // ========================================
    
    if (!bulbElement || !btnEncender || !btnApagar || !themeToggle || !statusText) {
        console.error('Error: No se encontraron algunos elementos del DOM');
        return;
    }

    // ========================================
    // Paso 3: Cargar tema guardado
    // ========================================
    
    loadTheme();

    // ========================================
    // Paso 4: Establecer estado inicial
    // ========================================
    
    // La bombilla inicia apagada
    bulbState = false;
    bulbElement.classList.add('off');

    // ========================================
    // Paso 5: Agregar event listeners
    // ========================================
    
    // Escuchar clic en botón Encender
    btnEncender.addEventListener('click', function() {
        turnOn();
    });

    // Escuchar clic en botón Apagar
    btnApagar.addEventListener('click', function() {
        turnOff();
    });

    // Escuchar clic en botón de tema
    themeToggle.addEventListener('click', function() {
        toggleTheme();
    });

    // Escuchar clic directo en la bombilla (también la puede controlar)
    bulbElement.addEventListener('click', function() {
        toggleBulb();
    });

    // ========================================
    // Paso 6: Actualizar estado inicial
    // ========================================
    
    updateStatusText();

    // ========================================
    // Paso 7: Log de inicialización (para debugging)
    // ========================================
    
    console.log('✓ Aplicación Bombillo inicializada correctamente');
    console.log('  - Tema actual:', isDarkMode ? 'Oscuro' : 'Claro');
    console.log('  - Estado bombilla:', bulbState ? 'Encendida' : 'Apagada');
}

// ================================================================
// SECCIÓN 5: EVENT LISTENERS DE CARGA
// ================================================================

/**
 * Escuchar evento DOMContentLoaded
 * 
 * Ejecutar la función initializePage cuando el DOM esté
 * completamente cargado. Esto asegura que todos los elementos
 * HTML estén disponibles antes de hacer referencia a ellos.
 */
document.addEventListener('DOMContentLoaded', initializePage);

// ================================================================
// SECCIÓN 6: FUNCIONES AUXILIARES (Bonus)
// ================================================================

/**
 * Restablecer el estado de la aplicación
 * 
 * Reinicia la bombilla a su estado inicial (apagada) y
 * restablece el tema a su valor guardado.
 * 
 * @function resetApplication
 * @returns {void}
 * 
 * @example
 * // Restablecer la aplicación
 * resetApplication();
 */
function resetApplication() {
    // Apagar la bombilla
    turnOff();

    // Recargar tema
    loadTheme();

    console.log('✓ Aplicación restablecida');
}

/**
 * Obtener el estado actual
 * 
 * Retorna un objeto con el estado actual de la aplicación.
 * 
 * @function getApplicationState
 * @returns {Object} Objeto con estado actual
 * @returns {boolean} estado.bulbPower - Si la bombilla está encendida
 * @returns {boolean} estado.darkMode - Si está en modo oscuro
 * 
 * @example
 * // Obtener estado
 * const estado = getApplicationState();
 * console.log(estado);
 * // Resultado: { bulbPower: true, darkMode: false }
 */
function getApplicationState() {
    return {
        bulbPower: bulbState,
        darkMode: isDarkMode,
    };
}

/**
 * Escuchar cambios en preferencia de tema del sistema
 * 
 * Si el usuario cambia su preferencia de tema en el sistema operativo
 * y no tiene una preferencia guardada en localStorage, la aplicación
 * se adaptará automáticamente.
 */
const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
darkModeMediaQuery.addEventListener('change', function(e) {
    // Solo aplicar cambio si no hay preferencia guardada
    if (localStorage.getItem('theme') === null) {
        isDarkMode = e.matches;
        applyTheme();
    }
});

// ================================================================
// FIN DEL ARCHIVO JAVASCRIPT
// ================================================================
