import { $, htmlClassList } from '/config.js';

// dark mode
export function DarkMode(active){
    const toggleTheme = $('#toggle-theme');

    if (!active){
        toggleTheme.style.display = 'none';
        return;
    }
    
    const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (isDarkMode) {
        htmlClassList.add('dark');
        $('.toggle-theme-icon').classList.add('toggle-theme-icon-dark');
    }

    toggleTheme.addEventListener('click', () => {
        htmlClassList.toggle('dark');
        $('.toggle-theme-icon').classList.toggle('toggle-theme-icon-dark');
    });
}
