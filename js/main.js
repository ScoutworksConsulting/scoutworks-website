gsap.registerPlugin(ScrollTrigger);
const motionPreference = gsap.matchMedia();

motionPreference.add("(prefers-reduced-motion: no-preference)", () => {

// Large gear
gsap.to(".gear-large .gear", {

    rotation: 90,
    x: 120,
    ease: "none",

    scrollTrigger: {
        trigger: ".gear-section",
        start: "top bottom",
        end: "bottom top",
        scrub: 1
    }

});


// Medium gear
gsap.to(".gear-medium .gear", {
    rotation: -140,
    ease: "none",
    scrollTrigger: {
        trigger: ".gear-section",
        start: "top bottom",
        end: "bottom top",
        scrub: 1
    }
});


// Small gear
gsap.to(".gear-small .gear", {

    rotation: 220,
    y: -100,

    scrollTrigger: {
        trigger: ".gear-section",
        start: "top bottom",
        end: "bottom top",
        scrub: 1
    }

});

// First graphic plate: gear drifts left as it rotates
gsap.to(".plate-gear:not(.plate-gear-left) .gear", {
    rotation: 80,
    x: -35,
    ease: "none",
    scrollTrigger: {
        trigger: ".graphic-section",
        start: "top bottom",
        end: "bottom top",
        scrub: 1
    }
});

// Second graphic plate: gear drifts right as it rotates
gsap.to(".plate-gear-left .gear", {
    rotation: -100,
    x: 35,
    ease: "none",
    scrollTrigger: {
        trigger: ".graphic-section-dark",
        start: "top bottom",
        end: "bottom top",
        scrub: 1
    }
});

// Plate titles move more slowly than the gears
gsap.to(".graphic-section .plate-title", {
    y: -18,
    ease: "none",
    scrollTrigger: {
        trigger: ".graphic-section",
        start: "top bottom",
        end: "bottom top",
        scrub: 1
    }
});

gsap.to(".graphic-section-dark .plate-title", {
    y: 18,
    ease: "none",
    scrollTrigger: {
        trigger: ".graphic-section-dark",
        start: "top bottom",
        end: "bottom top",
        scrub: 1
    }
});
});
/* Header appearance on scroll */
const siteHeader = document.querySelector(".site-header");

if (siteHeader) {
    const updateHeader = () => {
        siteHeader.classList.toggle("is-scrolled", window.scrollY > 40);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
}