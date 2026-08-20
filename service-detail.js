document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    // Hero animations
    const tl = gsap.timeline();
    tl.from(".service-hero-icon", { y: -50, opacity: 0, duration: 1.2, ease: "back.out(1.7)" })
      .from(".service-title", { y: 30, opacity: 0, duration: 1, ease: "power3.out" }, "-=0.8")
      .from(".service-description", { y: 20, opacity: 0, duration: 1, ease: "power3.out" }, "-=0.6");
      
    // Features stagger
    gsap.from(".feature-item", {
        scrollTrigger: {
            trigger: ".features-grid",
            start: "top 85%"
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
    });
});
