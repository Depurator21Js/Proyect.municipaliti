import { $ } from '/config.js'

export function toggleFont(active) {

    const btnDecrease = $('#decrease-font');
    const btnIncrease = $('#increase-font');
    const btnRestore = $('#restore-font');

    if (!active){
        btnDecrease.style.display = 'none';
        btnIncrease.style.display = 'none';
        btnRestore.style.display = 'none';
        return;
    }
    
    document.addEventListener('DOMContentLoaded', () => {
    let currentScale = 1;

    // Función para ajustar el tamaño
    function adjustFontSize(step) {
        currentScale = Math.min(Math.max(currentScale + step, 0.5), 2);
        document.documentElement.style.fontSize = 
        `clamp(${1 * currentScale}rem, ${1.5 * currentScale}vw + ${0.75 * currentScale}rem, ${1.25 * currentScale}rem)`;
        
        // Opcional: Guardar preferencia (localStorage)
        localStorage.setItem('fontScale', currentScale);
    }

    // Event listeners
    btnDecrease.addEventListener('click', () => adjustFontSize(-0.1));
    btnIncrease.addEventListener('click', () => adjustFontSize(0.1));
    btnRestore.addEventListener('click', () => { currentScale = 1; adjustFontSize(0); });

    // Cargar preferencia guardada al iniciar
    const savedScale = localStorage.getItem('fontScale');
    if (savedScale) {
        currentScale = parseFloat(savedScale);
        adjustFontSize(0); // Aplica el valor guardado sin cambiar la escala
    }
    });
}