// ==========================================
// CURSOR GLOW EFFECT LOGIC
// (Handled globally by cursor.js)
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);
    
    // 1. Opening Cinematic
    const chars = document.querySelectorAll(".intro-minds-title .char");
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ceoSection = document.getElementById('ceo-intro-section');

    // ── Immediate Setup to Avoid Layout Flash ──
    if (ceoSection && !prefersReducedMotion) {
        // Hide elements initially so they don't flash before cinematic concludes
        gsap.set(ceoSection, { opacity: 0 });
        gsap.set('#ceo-executive-badge', { opacity: 0, y: -20, scale: 0.8, filter: 'blur(10px)' });
        gsap.set('#ceo-spotlight-left', { opacity: 0, scale: 0.5 });
        gsap.set('#ceo-spotlight-right', { opacity: 0, scale: 0.5 });
        gsap.set('#ceo-horizon-flare', { opacity: 0, scaleX: 0 });
        gsap.set('#ceo-anamorphic-beam', { opacity: 0, scaleX: 0, transformOrigin: 'left center' });
        gsap.set('#ceo-lens-flash', { opacity: 0, scaleX: 0 });
        gsap.set('#ceo-flash-shine', { opacity: 0, scale: 0.5 });
        gsap.set('.ceo-orbital-ring', { opacity: 0, scale: 0.5 });
        gsap.set('#ceo-shockwave-ring', { opacity: 0, scale: 0.3 });
        gsap.set('.ceo-geo', { opacity: 0, scale: 0.3, y: 40 });
        gsap.set('#ceo-eyebrow', { opacity: 0, y: 22, filter: 'blur(8px)' });
        gsap.set('#ceo-intro-heading', {
            opacity: 0,
            y: 30,
            filter: 'blur(10px)',
            clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)'
        });

        const ceoImg = document.getElementById('ceo-portrait-img');
        if (ceoImg) {
            gsap.set(ceoImg, { opacity: 0, scale: 0.85, y: 30, filter: 'blur(12px)' });
        }

        gsap.set('#ceo-name-wrap', {
            opacity: 0,
            y: 30,
            filter: 'blur(6px)',
            clipPath: 'polygon(0 100%, 100% 100%, 100% 105%, 0% 105%)'
        });
        gsap.set('.ceo-name-char', {
            opacity: 0,
            y: 50,
            rotationX: -110,
            filter: 'blur(15px)',
            transformOrigin: '50% 100%'
        });

        gsap.set('#ceo-designation', { opacity: 0, y: 18, filter: 'blur(6px)' });
        gsap.set('#ceo-detail-divider', { scaleX: 0, opacity: 0, transformOrigin: 'left center' });

        // Split bio paragraph into words for staggered luxury transition
        document.querySelectorAll('#ceo-bio p').forEach(para => {
            para.setAttribute('aria-label', para.textContent);
            const words = para.textContent.trim().split(' ');
            para.textContent = '';
            words.forEach((word, i) => {
                const span = document.createElement('span');
                span.className = 'ceo-bio-word';
                span.textContent = word;
                span.setAttribute('aria-hidden', 'true');
                para.appendChild(span);
                if (i < words.length - 1) {
                    para.appendChild(document.createTextNode(' '));
                }
            });
        });
        gsap.set('.ceo-bio-word', { opacity: 0, y: 12, filter: 'blur(4px)' });

        // Set initial state of portrait halos & rings & wrapper
        gsap.set('#ceo-portrait-wrapper', { opacity: 0, scale: 0.85, rotationY: -20, rotationX: 12 });
        gsap.set('.ceo-ring-outer', { scale: 0.7, opacity: 0, rotation: -180 });
        gsap.set('.ceo-ring-inner', { scale: 0.75, opacity: 0, rotation: 180 });
    }

    // Hold the mascot dance for 2 seconds, then animate to left
    // We assume the CSS animation finishes its 2s dance in parallel.
    setTimeout(() => {
        const w = window.innerWidth;
        const isMobile = w < 768;
        
        let mascotShiftX = 0;
        let mascotShiftY = 0;
        let textShiftX = 0;
        let textShiftY = 0;

        if (isMobile) {
            mascotShiftY = -120;
            textShiftY = 110;
        } else {
            // Desk/Laptop/Tablet: calculate responsive shifts to prevent window edge cuts
            const maxShift = Math.min(w * 0.22, 280); 
            mascotShiftX = -maxShift + "px";
            textShiftX = (maxShift * 0.85) + "px";
        }
        
        const cinematiqTl = gsap.timeline();
        
        // Slide Mascot
        cinematiqTl.to(".mascot-container", {
            x: mascotShiftX,
            y: mascotShiftY,
            ease: "power4.inOut",
            duration: 1.5
        }, 0);
        
        // Fade in intro text block
        cinematiqTl.to(".intro-text-block", {
            opacity: 1,
            x: textShiftX,
            y: textShiftY,
            ease: "power3.out",
            duration: 1.5
        }, 0.5);
        
        // Stagger text reveal
        cinematiqTl.to(chars, {
            opacity: 1,
            filter: "blur(0px)",
            scale: 1,
            backgroundPosition: "-100% 0", // Sweep silver shine
            stagger: 0.05,
            duration: 1,
            ease: "power2.out"
        }, 0.5);
        
        // Subtitle fade
        cinematiqTl.to(".intro-minds-subtitle", {
            opacity: 1,
            y: 0,
            duration: 1
        }, 1.2);
        
        // Hold for drama (2.5 seconds)
        // Then Dissolve everything
        cinematiqTl.to(["#intro-cinematic"], {
            opacity: 0,
            filter: "blur(20px)",
            scale: 1.05,
            duration: 1.5,
            ease: "power2.inOut",
            delay: 2.5,
            onStart: () => {
                // Initialize ScrollTriggers and CEO animations concurrently with cinematic fade-out
                initializeMainAnimations();
            }
        });

        // Hide intro wrapper entirely
        cinematiqTl.set("#intro-cinematic", { display: "none" });

        // Reveal the Team Section rising from fog
        cinematiqTl.to(".team-section", {
            opacity: 1,
            y: 0,
            duration: 2,
            ease: "power4.out"
        }, "-=1");

    }, 2000); // 2 second dance delay


    // ── Main Page ScrollTrigger & Reveal Initializer ──
    function initializeMainAnimations() {
        const cards = gsap.utils.toArray('.prem-team-card');
        
        // Reveal standard team cards as scrolled into view
        ScrollTrigger.batch(cards, {
            start: "top 90%",
            onEnter: elements => {
                gsap.fromTo(elements, 
                    { opacity: 0, y: 40, filter: "blur(8px)" },
                    { 
                        opacity: 1, 
                        y: 0, 
                        filter: "blur(0px)",
                        stagger: 0.12, 
                        duration: 1.2, 
                        ease: "power3.out",
                        overwrite: true
                    }
                );
            },
            onLeaveBack: elements => {
                gsap.to(elements, { opacity: 0, y: 40, filter: "blur(8px)", overwrite: true });
            }
        });

        // Setup CEO Section Luxury Animations
        if (ceoSection) {
            // Particle Canvas Initialization
            const canvas = document.getElementById('ceo-particles-canvas');
            if (canvas && !prefersReducedMotion) {
                const ctx = canvas.getContext('2d');
                const particleCount = window.innerWidth < 768 ? 30 : 65;
                let particles = [];

                function resizeCanvas() {
                    canvas.width = ceoSection.offsetWidth;
                    canvas.height = ceoSection.offsetHeight;
                }
                window.addEventListener('resize', resizeCanvas);
                resizeCanvas();

                for (let i = 0; i < particleCount; i++) {
                    particles.push({
                        x: Math.random() * canvas.width,
                        y: Math.random() * canvas.height,
                        radius: Math.random() * 1.8 + 0.4,
                        dx: (Math.random() - 0.5) * 0.35,
                        dy: (Math.random() - 0.5) * 0.35,
                        opacity: Math.random() * 0.5 + 0.1
                    });
                }

                (function animateParticles() {
                    requestAnimationFrame(animateParticles);
                    ctx.clearRect(0, 0, canvas.width, canvas.height);
                    particles.forEach(p => {
                        ctx.beginPath();
                        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                        ctx.fillStyle = `rgba(0, 242, 254, ${p.opacity})`;
                        ctx.fill();
                        p.x += p.dx;
                        p.y += p.dy;
                        if (p.x < 0) p.x = canvas.width;
                        if (p.x > canvas.width) p.x = 0;
                        if (p.y < 0) p.y = canvas.height;
                        if (p.y > canvas.height) p.y = 0;
                    });
                })();
            }

            if (prefersReducedMotion) {
                // Instantly show everything if options are configured to reduce motion
                gsap.set([
                    ceoSection, '#ceo-eyebrow', '#ceo-intro-heading',
                    '#ceo-designation', '#ceo-detail-divider', '#ceo-bio p',
                    '.ceo-name-char', '#ceo-anamorphic-beam', '#ceo-shockwave-ring', '.ceo-geo',
                    '#ceo-executive-badge', '.ceo-spotlight-beam', '.ceo-orbital-ring'
                ], { opacity: 1, clearProps: 'all' });
                const ceoImgFast = document.getElementById('ceo-portrait-img');
                if (ceoImgFast) gsap.set(ceoImgFast, { opacity: 1, clearProps: 'all' });
            } else {
                const easing = 'cubic-bezier(0.16, 1, 0.3, 1)'; // Luxury Vercel/Linear cubic ease out

                const ceoMasterTl = gsap.timeline({
                    scrollTrigger: {
                        trigger: ceoSection,
                        start: 'top 75%',
                        toggleActions: 'play none none none',
                        once: true
                    },
                    defaults: {
                        ease: easing,
                        overwrite: 'auto'
                    }
                });

                // 1. Background layer transition & Atmospheric Spotlights
                ceoMasterTl.to(ceoSection, {
                    opacity: 1,
                    duration: 0.8
                });

                ceoMasterTl.to(['#ceo-spotlight-left', '#ceo-spotlight-right'], {
                    opacity: 1,
                    scale: 1,
                    duration: 1.4,
                    stagger: 0.15,
                    ease: 'power3.out'
                }, '-=0.6');

                // 2. Horizon flare line sweep & Anamorphic laser streak
                ceoMasterTl.to('#ceo-horizon-flare', {
                    opacity: 1,
                    scaleX: 1,
                    duration: 0.9,
                    ease: 'power4.inOut'
                }, '-=1.0');

                ceoMasterTl.to('#ceo-horizon-flare', {
                    opacity: 0,
                    duration: 0.4,
                    ease: 'power2.in'
                }, '-=0.2');

                ceoMasterTl.to('#ceo-anamorphic-beam', {
                    opacity: 1,
                    scaleX: 1,
                    duration: 1.1,
                    ease: 'power4.inOut'
                }, '-=0.7');

                ceoMasterTl.to('#ceo-anamorphic-beam', {
                    opacity: 0,
                    duration: 0.5,
                    ease: 'power2.in'
                }, '-=0.2');

                // 3. Luxury Executive Crown Badge drop-in
                ceoMasterTl.to('#ceo-executive-badge', {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    filter: 'blur(0px)',
                    duration: 1.0,
                    ease: 'back.out(1.8)',
                    clearProps: 'all'
                }, '-=0.9');

                // 4. Shockwave energy ring expansion burst
                ceoMasterTl.to('#ceo-shockwave-ring', {
                    opacity: 0.85,
                    scale: 1.6,
                    duration: 0.9,
                    ease: 'power3.out'
                }, '-=0.8');

                ceoMasterTl.to('#ceo-shockwave-ring', {
                    opacity: 0,
                    scale: 2.4,
                    duration: 0.7,
                    ease: 'power2.in'
                }, '-=0.4');

                // 5. Eyebrow caption ignition
                ceoMasterTl.to('#ceo-eyebrow', {
                    opacity: 1, 
                    y: 0, 
                    filter: 'blur(0px)',
                    duration: 0.8,
                    clearProps: 'all'
                }, '-=1.0');

                // 6. Heading reveal (laser line sweep)
                ceoMasterTl.to('#ceo-intro-heading', {
                    opacity: 1,
                    y: 0,
                    filter: 'blur(0px)',
                    clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)',
                    duration: 1.0,
                    clearProps: 'all'
                }, '-=0.7');

                // 7. High-Luminance Camera Flash Line & Flash Shine Burst
                ceoMasterTl.to('#ceo-lens-flash', {
                    opacity: 1,
                    scaleX: 1,
                    duration: 0.6,
                    ease: 'power4.inOut'
                }, '-=0.8');

                ceoMasterTl.to('#ceo-flash-shine', {
                    opacity: 1,
                    scale: 1.2,
                    duration: 0.4,
                    ease: 'power2.out'
                }, '-=0.5');

                ceoMasterTl.to('#ceo-flash-shine', {
                    opacity: 0,
                    duration: 0.6,
                    ease: 'power2.in'
                }, '-=0.1');

                ceoMasterTl.to('#ceo-lens-flash', {
                    opacity: 0,
                    duration: 0.4,
                    ease: 'power2.in'
                }, '-=0.4');

                // 8. Portrait wrapper 3D entrance & un-tilt
                ceoMasterTl.to('#ceo-portrait-wrapper', {
                    opacity: 1,
                    scale: 1,
                    rotationY: 0,
                    rotationX: 0,
                    duration: 1.3,
                    ease: 'power4.out',
                    clearProps: 'opacity,scale'
                }, '-=1.1');

                // 9. Rotating silver & cyan rings counter-spin into place
                ceoMasterTl.to('.ceo-ring-outer', {
                    opacity: 0.4,
                    scale: 1,
                    rotation: 0,
                    duration: 1.4,
                    ease: 'power3.out',
                    clearProps: 'all'
                }, '-=1.2');

                ceoMasterTl.to('.ceo-ring-inner', {
                    opacity: 1,
                    scale: 1,
                    rotation: 0,
                    duration: 1.4,
                    ease: 'power3.out',
                    clearProps: 'all'
                }, '-=1.3');

                ceoMasterTl.to('.ceo-orbital-ring', {
                    opacity: 1,
                    scale: 1,
                    stagger: 0.1,
                    duration: 1.2,
                    ease: 'power3.out',
                    clearProps: 'all'
                }, '-=1.2');

                // 10. Floating 3D Geometric glass elements pop in
                ceoMasterTl.to('.ceo-geo', {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    stagger: 0.1,
                    duration: 1.0,
                    ease: 'back.out(1.8)',
                    clearProps: 'all'
                }, '-=1.1');

                // 11. Portrait photo reveal (unblur, fade, scale matching CSS defaults)
                const ceoImg = document.getElementById('ceo-portrait-img');
                if (ceoImg) {
                    ceoMasterTl.to(ceoImg, {
                        opacity: 1,
                        scale: 1,
                        y: 0,
                        filter: 'blur(0px)',
                        duration: 1.2,
                        ease: 'power3.out',
                        clearProps: 'all'
                    }, '-=1.2');
                }

                // 12. CEO Name Container & 3D Character Cascade ("P-r-a-v-i-n")
                ceoMasterTl.to('#ceo-name-wrap', {
                    opacity: 1,
                    y: 0,
                    filter: 'blur(0px)',
                    clipPath: 'polygon(0 0, 100% 0, 100% 105%, 0% 105%)',
                    duration: 0.4,
                    clearProps: 'all'
                }, '-=0.8');

                ceoMasterTl.to('.ceo-name-char', {
                    opacity: 1,
                    y: 0,
                    rotationX: 0,
                    filter: 'blur(0px)',
                    stagger: 0.08,
                    duration: 1.1,
                    ease: 'back.out(2.0)',
                    clearProps: 'all'
                }, '-=0.6');

                // 13. Designation & Subtitle Expansion
                ceoMasterTl.to('#ceo-designation', {
                    opacity: 1, 
                    y: 0, 
                    filter: 'blur(0px)',
                    duration: 0.8,
                    clearProps: 'all'
                }, '-=0.6');

                // 14. Detail Divider line sweep
                ceoMasterTl.to('#ceo-detail-divider', {
                    scaleX: 1, 
                    opacity: 1,
                    duration: 0.9,
                    ease: 'power3.inOut',
                    clearProps: 'all'
                }, '-=0.6');

                // 15. Staggered Bio Text word-by-word reveal
                ceoMasterTl.to('.ceo-bio-word', {
                    opacity: 1,
                    y: 0,
                    filter: 'blur(0px)',
                    stagger: {
                        each: 0.012,
                        ease: 'none'
                    },
                    duration: 0.5,
                    ease: 'power2.out',
                    clearProps: 'all'
                }, '-=0.5');

                // ── Scroll Parallax on Portrait Wrapper ──
                const portraitWrapper = document.getElementById('ceo-portrait-wrapper');
                if (portraitWrapper) {
                    gsap.fromTo(portraitWrapper,
                        { y: 30 },
                        {
                            y: -30,
                            ease: 'none',
                            scrollTrigger: {
                                trigger: ceoSection,
                                start: 'top bottom',
                                end: 'bottom top',
                                scrub: 1.5
                            }
                        }
                    );
                }
            }
        }
    }


    // 3. Magnetic Hover & 3D Tilt for Team Cards & CEO Spotlight (Only fine pointers)
    if (window.matchMedia("(pointer: fine)").matches) {
        const cards = gsap.utils.toArray('.prem-team-card');

        // Standard cards hover
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left - rect.width/2);
                const y = (e.clientY - rect.top - rect.height/2);
                
                const rotateX = (-y / (rect.height/2)) * 8;
                const rotateY = (x / (rect.width/2)) * 8;
                
                gsap.to(card, {
                    rotationX: rotateX,
                    rotationY: rotateY,
                    transformPerspective: 1200,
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

        // CEO Spotlight Interactive Hover & Dynamic Lighting
        const ceoWrapper = document.getElementById("ceo-portrait-wrapper");
        const ceoIntro = document.getElementById("ceo-intro-section");
        const cursorLight = document.getElementById("ceo-cursor-light");

        if (ceoIntro) {
            ceoIntro.addEventListener("mousemove", (e) => {
                const rect = ceoIntro.getBoundingClientRect();
                const relX = e.clientX - rect.left;
                const relY = e.clientY - rect.top;

                // Move custom electric blue cursor light
                if (cursorLight) {
                    gsap.to(cursorLight, {
                        left: relX,
                        top: relY,
                        opacity: 1,
                        duration: 0.4,
                        ease: "power2.out"
                    });
                }

                // Parallax depth calculation
                const x = (e.clientX / window.innerWidth - 0.5) * 15;
                const y = (e.clientY / window.innerHeight - 0.5) * 15;
                
                // Tilt the portrait wrapper
                if (ceoWrapper) {
                    gsap.to(ceoWrapper, {
                        rotationY: x,
                        rotationX: -y,
                        transformPerspective: 1000,
                        ease: "power2.out",
                        duration: 0.5
                    });
                }

                // Dynamic reverse tilt on the actual portrait to increase 3D look
                const ceoPortraitImg = document.getElementById("ceo-portrait-img");
                if (ceoPortraitImg) {
                    gsap.to(ceoPortraitImg, {
                        x: x * 0.8,
                        y: -y * 0.8,
                        duration: 0.5,
                        ease: "power2.out"
                    });
                }

                // Dynamic reverse tilt on portrait halos
                gsap.to(".ceo-halo", {
                    x: x * -1.5,
                    y: -y * -1.5,
                    duration: 0.6,
                    ease: "power2.out"
                });

                // Geometric accents floating parallax
                gsap.to(".ceo-geo", {
                    x: x * 2.2,
                    y: y * 2.2,
                    duration: 0.7,
                    ease: "power2.out"
                });
                
                // Shift background mesh orbs for parallax depth
                gsap.to(".ceo-mesh-orb", {
                    x: x * -6,
                    y: y * -6,
                    duration: 1,
                    ease: "power2.out"
                });
            });

            // CEO Portrait Flash Shine on hover
            if (ceoWrapper) {
                ceoWrapper.addEventListener("mouseenter", () => {
                    const flashShine = document.getElementById("ceo-flash-shine");
                    if (flashShine) {
                        gsap.fromTo(flashShine,
                            { opacity: 0.8, scale: 0.6 },
                            { opacity: 0, scale: 1.4, duration: 0.7, ease: "power2.out" }
                        );
                    }
                });
            }
            
            ceoIntro.addEventListener("mouseleave", () => {
                // Fade out cursor lighting
                if (cursorLight) {
                    gsap.to(cursorLight, {
                        opacity: 0,
                        duration: 0.8
                    });
                }

                // Reset standard components
                if (ceoWrapper) {
                    gsap.to(ceoWrapper, {
                        rotationY: 0,
                        rotationX: 0,
                        ease: "power2.out",
                        duration: 0.8
                    });
                }

                const ceoPortraitImg = document.getElementById("ceo-portrait-img");
                if (ceoPortraitImg) {
                    gsap.to(ceoPortraitImg, {
                        x: 0,
                        y: 0,
                        duration: 0.8,
                        ease: "power2.out"
                    });
                }

                gsap.to(".ceo-halo", {
                    x: 0,
                    y: 0,
                    duration: 0.8,
                    ease: "power2.out"
                });

                gsap.to(".ceo-geo", {
                    x: 0,
                    y: 0,
                    duration: 0.8,
                    ease: "power2.out"
                });
                
                gsap.to(".ceo-mesh-orb", {
                    x: 0,
                    y: 0,
                    duration: 1,
                    ease: "power2.out"
                });
            });
        }
    }
});
