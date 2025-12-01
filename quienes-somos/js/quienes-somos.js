import { htmlClassList } from '/config.js';
import { SlipText } from "/function/animation/SlipText.js";

document.addEventListener("DOMContentLoaded", () => {
    const reduceMotion = htmlClassList.contains("reduce-motion");

    SlipText(false);
    if (!reduceMotion){
        SlipText(true);
    }
});