// ==========================================
// CURSOR GLOW EFFECT LOGIC
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    initCustomCursor();
});

function initCustomCursor() {
    const cursorGlow = document.querySelector(".cursor-glow");
    
    // Ensure both glow and plane elements are ready in HTML/DOM
    let cursorPlane = document.querySelector(".cursor-plane");
    if (!cursorPlane && !window.matchMedia("(pointer: coarse)").matches) {
        cursorPlane = document.createElement("div");
        cursorPlane.className = "cursor-plane";
        cursorPlane.innerHTML = '<i class="fa-solid fa-plane"></i>';
        document.body.appendChild(cursorPlane);
    }

    // Touch device detection (Coarse pointer) - disable custom cursor to prevent lag/hangs
    if (window.matchMedia("(pointer: coarse)").matches) {
        if (cursorGlow) cursorGlow.style.display = "none";
        if (cursorPlane) cursorPlane.style.display = "none";
        document.body.style.cursor = "auto";
        return;
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let angle = 45; // default degree offset for fa-plane icon

    // Mouse movement tracker
    document.addEventListener("mousemove", (e) => {
        const dx = e.clientX - mouseX;
        const dy = e.clientY - mouseY;

        // Angle calculations for aerodynamic rotation of the aviation icon
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
            angle = Math.atan2(dy, dx) * (180 / Math.PI) + 45;
        }

        mouseX = e.clientX;
        mouseY = e.clientY;
    }, { passive: true });

    // GSAP quickTo handlers for frame-rate synchronized movement (very performant)
    if (cursorGlow) {
        gsap.set(cursorGlow, { xPercent: -50, yPercent: -50 });
    }
    
    const glowXTo = cursorGlow ? gsap.quickTo(cursorGlow, "x", { duration: 0.8, ease: "power3" }) : null;
    const glowYTo = cursorGlow ? gsap.quickTo(cursorGlow, "y", { duration: 0.8, ease: "power3" }) : null;

    const planeXTo = cursorPlane ? gsap.quickTo(cursorPlane, "x", { duration: 0.1, ease: "power3" }) : null;
    const planeYTo = cursorPlane ? gsap.quickTo(cursorPlane, "y", { duration: 0.1, ease: "power3" }) : null;

    // Use GSAP's ticker to draw smooth updates synchronizing with display refresh rate
    gsap.ticker.add(() => {
        if (glowXTo) glowXTo(mouseX);
        if (glowYTo) glowYTo(mouseY);
        if (planeXTo) planeXTo(mouseX);
        if (planeYTo) planeYTo(mouseY);
        
        if (cursorPlane) {
            gsap.set(cursorPlane, { rotation: angle });
        }
    });

    // Hover indicators for all active links and elements
    const updateInteractives = () => {
        const interactiveElements = document.querySelectorAll(
            "a, button, input, textarea, select, .prem-team-card, .career-card, .prem-service-card"
        );
        interactiveElements.forEach(el => {
            // Remove previous to avoid multiple bindings
            el.removeEventListener("mouseenter", handleEnter);
            el.removeEventListener("mouseleave", handleLeave);
            
            el.addEventListener("mouseenter", handleEnter);
            el.addEventListener("mouseleave", handleLeave);
        });
    };

    function handleEnter() {
        if (cursorGlow) cursorGlow.classList.add("active");
        if (cursorPlane) cursorPlane.classList.add("active");
    }

    function handleLeave() {
        if (cursorGlow) cursorGlow.classList.remove("active");
        if (cursorPlane) cursorPlane.classList.remove("active");
    }

    // Run first scan
    updateInteractives();

    // Re-scan when DOM changes to guarantee matching dynamic components
    const observer = new MutationObserver(updateInteractives);
    observer.observe(document.body, { childList: true, subtree: true });
}
