import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin( SplitText, ScrollTrigger);


document.addEventListener("DOMContentLoaded", () => {

    let lenis;

    function initLenis() {
        lenis = new Lenis();

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        /* sync lenis with scrolltrigger */
        lenis.on("scroll", ScrollTrigger.update);
    }

    initLenis();


    /* ---------------- GRID COLLAPSE ANIMATION ---------------- */

    const columns = gsap.utils.toArray(".grid-shapes .item");

    gsap.to(columns, {
        scaleY: 0,
        ease: "none",
        stagger: {
            amount: 0.5,
            from: "center"
        },
        scrollTrigger: {
            trigger: ".footer-video_wrap",
            start: "top 20%",
            end: "bottom 20%",   // longer = smoother
            scrub: 1.5       // smoother scrub
        }
    });

    const split = new SplitText(".text-wrap h1", { type: "lines" });

    gsap.from(split.lines, {
        y: 80,
        opacity: 0,
        stagger: 0.1,
        duration: 1.2,
        ease: "power3.out"
    });


    /* ---------------- HR LINE ANIMATION ---------------- */

    gsap.to(".border", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
            trigger: ".footer-line",
            start: "top 70%",
            end: "top 30%",      // gives scroll distance
            scrub: 1.5         // makes it reversible
        }
    });


    /* ---------------- SIDE BORDER ANIMATION ---------------- */

    gsap.to(".border-l, .border-r", {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
            trigger: ".footer-cta_wrap",
            start: "top 80%",
            end: "top 30%",
            scrub: 1.5
        }
    });

    /* ---------------- PERFECT SVG CURVE ANIMATION ---------------- */

    const letters = gsap.utils.toArray(".logo-svg .js-l");
    const centerIndex = Math.floor(letters.length / 2);
    const maxOffset = 360; // curve height

    letters.forEach((letter, i) => {

        const distance = Math.abs(i - centerIndex);
        const curve = (distance * distance) / (centerIndex * centerIndex);
        const offset = curve * maxOffset;

        gsap.fromTo(
            letter,
            {
                y: offset
            },
            {
                y: 0,
                ease: "none",
                scrollTrigger: {
                    trigger: ".svg-container",
                    start: "top 70%",
                    end: "top 30%",
                    scrub: 1.5
                }
            }
        );

    });
});