import { $ } from '/config.js';

// accesibility button
export function AccesibilityButton(active) {
    const openBtn = $('#open-dialog');

    if (!active){
        openBtn.style.display = 'none';
        return;
    }
}