import { $, htmlClassList } from '/config.js';

// Reduce motion
export function ReduceMotion(active){
    const toggleButton = $('#motion-toggle');

    if (!active){
        toggleButton.style.display = 'none';
        return;
    }

    document.addEventListener('DOMContentLoaded', () => {
    
        // Verifica preferencias guardadas o del sistema
        const savedPreference = localStorage.getItem('reduceMotion');
        const systemPrefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
        // Aplica preferencia inicial
        if (savedPreference === 'true' || (savedPreference === null && systemPrefersReduced)) {
        htmlClassList.add('reduce-motion');
        toggleButton.textContent = 'Activar animaciones';
        }
    
        // Evento del botón
        toggleButton.addEventListener('click', () => {
        htmlClassList.toggle('reduce-motion');
        const isReduced = htmlClassList.contains('reduce-motion');
        localStorage.setItem('reduceMotion', isReduced);
        toggleButton.textContent = isReduced ? 'Activar animaciones' : 'Reducir animaciones';
        });
    });
}