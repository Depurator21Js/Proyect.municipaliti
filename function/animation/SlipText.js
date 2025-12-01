export function SlipText(active) {

    if (active){
        gsap.registerPlugin(SplitText);
        gsap.registerPlugin(ScrollTrigger);

        const splitText = new SplitText(".header-h1, .header-h2", {
            type: 'words',
        });

        gsap.from(splitText.words, {
            duration: 1,
            y: 15,
            stagger: 0.1,
            autoAlpha: 0,
            filter: "blur(5px)",
        });

        const splitText2 = new SplitText(".section-quienes-somos-p , .qsomos-h2", {
            type: 'lines',
        });

        gsap.from(splitText2.lines, {
            duration: .8,
            y: 20,
            stagger: 0.3,
            autoAlpha: 0,
            filter: "blur(5px)",
            scrollTrigger: {
                start: "top top",
                end: "center 100px",
                scrub: true,
            }

        });
    return;
    }
}