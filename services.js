// ==========================================
// CURSOR GLOW EFFECT LOGIC
// (Handled globally by cursor.js)
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    // 1. Hero Text Reveal Lettery-by-letter
    const chars = document.querySelectorAll('.services-main-title .char');
    const heroSubtitle = document.querySelector('.services-subtitle');

    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    
    heroTl.to(chars, {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        scale: 1,
        duration: 1,
        stagger: 0.05
    })
    .to(heroSubtitle, {
        opacity: 1,
        y: 0,
        duration: 1.2
    }, "-=0.6");

    // 2. Initial Setup for Cards
    const cards = document.querySelectorAll('.prem-service-card');
    
    // 3. ScrollTrigger Reveal for Grid
    ScrollTrigger.batch(".prem-service-card", {
        start: "top 85%",
        onEnter: (elements) => {
            gsap.to(elements, {
                opacity: 1,
                y: 0,
                scale: 1,
                stagger: 0.1,
                duration: 1,
                ease: "back.out(1.2)",
                overwrite: true
            });
        },
        onLeaveBack: (elements) => {
            gsap.set(elements, { opacity: 0, y: 50, scale: 0.95, overwrite: true });
        }
    });

    // 4. 3D Hover Tilt Effect (Only on desktop/fine pointers to prevent mobile lags)
    if (window.matchMedia("(pointer: fine)").matches) {
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const mouseX = e.clientX;
                const mouseY = e.clientY;
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const distX = mouseX - centerX;
                const distY = mouseY - centerY;
                const rotateX = -1 * (distY / (rect.height / 2)) * 8; 
                const rotateY = (distX / (rect.width / 2)) * 8;

                gsap.to(card, {
                    rotationX: rotateX,
                    rotationY: rotateY,
                    transformPerspective: 1000,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });
            
            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    rotationX: 0,
                    rotationY: 0,
                    duration: 0.6,
                    ease: "power2.out"
                });
            });
        });
    }

    // 5. Floating Particles Effect specific to Services section
    const bgContainer = document.querySelector(".services-bg-effects");
    if(bgContainer) {
        for(let i=0; i<30; i++) {
            let particle = document.createElement("div");
            particle.style.position = "absolute";
            particle.style.width = Math.random() * 4 + 1 + "px";
            particle.style.height = particle.style.width;
            particle.style.background = "#00AEEF";
            particle.style.borderRadius = "50%";
            particle.style.boxShadow = "0 0 10px #00AEEF, 0 0 20px #00AEEF";
            particle.style.opacity = Math.random() * 0.5 + 0.1;
            
            let startX = Math.random() * 100;
            let startY = Math.random() * 100;
            
            particle.style.left = startX + "%";
            particle.style.top = startY + "%";
            
            bgContainer.appendChild(particle);
            
            gsap.to(particle, {
                y: "-=" + (Math.random() * 200 + 100),
                x: "+=" + (Math.random() * 100 - 50),
                opacity: 0,
                duration: Math.random() * 10 + 5,
                repeat: -1,
                ease: "none",
                delay: Math.random() * -10
            });
        }
    }
});
