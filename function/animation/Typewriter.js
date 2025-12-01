import { $ } from '/config.js'

const words = ["informa", "al servicio de la gente", "innovando para una ciudad mejor.", "donde la historia abraza el mar."];
let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;
const velocidadEscritura = 100;
const velocidadBorrado = 50;
const tiempoEntrePalabras = 1500;

export function Typewriter() {
  const textElement = $("#text");

  if (i < words.length) {
    if (!isDeleting && j <= words[i].length) {
      currentWord = words[i].substring(0, j++);
      textElement.textContent = currentWord;
      setTimeout(Typewriter, velocidadEscritura);
    } else if (isDeleting && j >= 0) {
      currentWord = words[i].substring(0, j--);
      textElement.textContent = currentWord;
      setTimeout(Typewriter, velocidadBorrado);
    } else if (!isDeleting) {
      isDeleting = true;
      setTimeout(Typewriter, tiempoEntrePalabras);
    } else {
      isDeleting = false;
      i = (i + 1) % words.length;
      setTimeout(Typewriter, 500);
    }
  }
}