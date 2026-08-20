// ==========================================
// CURSOR GLOW EFFECT LOGIC
// (Handled globally by cursor.js)
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    // Initial load animation for Scene 1
    const tlIntro = gsap.timeline();
    
    // Add blue particles container dynamically
    const s1 = document.querySelector('.scene-1');
    if (s1) {
        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'blue-particles-container intro-particles';
        s1.appendChild(particlesContainer);
        // A minimal basic particle implementation
        for (let i = 0; i < 40; i++) {
            const p = document.createElement('div');
            p.style.position = 'absolute';
            p.style.width = Math.random() * 4 + 2 + 'px';
            p.style.height = p.style.width;
            p.style.background = '#00AEEF';
            p.style.borderRadius = '50%';
            p.style.left = Math.random() * 100 + '%';
            p.style.top = Math.random() * 100 + '%';
            p.style.opacity = Math.random();
            p.style.boxShadow = '0 0 10px #00AEEF';
            particlesContainer.appendChild(p);
            
            gsap.to(p, {
                y: -100 - Math.random() * 100,
                x: (Math.random() - 0.5) * 100,
                opacity: 0,
                duration: 3 + Math.random() * 4,
                repeat: -1,
                ease: "none"
            });
        }
    }

    tlIntro.to('.reveal-title-1', {
        opacity: 1,
        y: 0,
        duration: 2,
        ease: "power3.out",
        delay: 0.5
    });

    // Scene 1 scrolling away (Dissolve effect)
    gsap.fromTo('.reveal-title-1', 
        { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
        {
            scrollTrigger: {
                trigger: '.scene-1',
                start: "top top",
                end: "bottom top",
                scrub: true,
                immediateRender: false
            },
            y: -100,
            opacity: 0,
            scale: 1.5,
            filter: "blur(10px)",
            ease: "none"
        }
    );

    // Scene 2 reveal
    const scene2 = gsap.timeline({
        scrollTrigger: {
            trigger: '.scene-2',
            start: "top center",
            end: "center center",
            scrub: 1
        }
    });

    scene2.to('.slide-out-text', { opacity: 1, y: 0, duration: 1 })
          .to('.slide-out-text', { x: -200, opacity: 0, filter: "blur(5px)", duration: 1 }, "+=0.5")
          .fromTo('.reveal-text-2', 
              { opacity: 0, x: 200, scale: 0.8 },
              { opacity: 1, x: 0, scale: 1, duration: 1.5, ease: "power2.out" }
          );

    gsap.to('.scene-2', {
        scrollTrigger: {
            trigger: '.scene-2',
            start: "bottom bottom",
            end: "bottom top",
            scrub: true
        },
        opacity: 0,
        scale: 1.2
    });

    // Categories Animations
    const categories = [
        { id: '#cat-seo', class: '.seo-metrics, .search-mockup' },
        { id: '#cat-web', class: '.proj-panel' },
        { id: '#cat-photo', class: '.proj-panel' },
        { id: '#cat-marketing', class: '.dash-panel' }
    ];

    categories.forEach(cat => {
        const section = document.querySelector(cat.id);
        if (!section) return;

        // Pin each category so it feels like a full screen chapter
        ScrollTrigger.create({
            trigger: section,
            start: "top top",
            end: "+=50%",
            pin: true,
            pinSpacing: true
        });

        const header = section.querySelector('.category-header h2');
        const para = section.querySelector('.category-header p');
        const visuals = section.querySelectorAll(cat.class);

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top 70%",
                end: "center center",
                scrub: 1
            }
        });

        tl.to(header, { opacity: 1, duration: 1, ease: 'none' })
          .fromTo(header, { y: 50 }, { y: 0, duration: 1 }, "<")
          .to(para, { opacity: 1, duration: 1 }, "-=0.5")
          .fromTo(para, { y: 30 }, { y: 0, duration: 1 }, "<");

        if (cat.id === '#cat-web') {
            tl.fromTo(visuals, 
                { y: 150, rotateX: 20, opacity: 0 },
                { y: 0, rotateX: 0, opacity: 1, duration: 1.5, stagger: 0.2, ease: "power3.out" },
                "-=0.5"
            );
        } else if (cat.id === '#cat-photo') {
            tl.fromTo(visuals, 
                { y: 100, scale: 0.8, opacity: 0 },
                { y: 0, scale: 1, opacity: 1, stagger: 0.1, duration: 1, ease: "back.out(1.2)" },
                "-=0.5"
            );
        } else if (cat.id === '#cat-marketing') {
            tl.to(visuals, { opacity: 1, rotateX: 0, duration: 1, ease: "power3.out" }, "-=0.5")
              .to('.stat-bar', { height: (i) => [120, 180, 150][i], duration: 1, stagger: 0.2, ease: "bounce.out" })
              .to('.social-flare', { opacity: 1, duration: 0.5, stagger: 0.2 });
        } else if (cat.id === '#cat-seo') {
            tl.to('.search-mockup', { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, "-=0.5")
              .to('.seo-metrics', { opacity: 1, duration: 1 })
              .fromTo('.seo-metric-circle', 
                { scale: 0, opacity: 0 },
                { scale: 1, opacity: 1, stagger: 0.2, duration: 1, ease: "back.out(1.5)" }
              )
              .to('.seo-ranking-results', { opacity: 1, duration: 0.8 })
              .fromTo('.seo-result-item',
                { x: -60, opacity: 0 },
                { x: 0, opacity: 1, stagger: 0.15, duration: 0.8, ease: "power3.out" }
              )
              .to('.seo-features-grid', { opacity: 1, duration: 0.8 })
              .fromTo('.seo-feature-card',
                { y: 40, scale: 0.9, opacity: 0 },
                { y: 0, scale: 1, opacity: 1, stagger: 0.12, duration: 0.8, ease: "back.out(1.3)" }
              );
        }

        // Exit animation (dissolve to particles)
        gsap.to(section, {
            scrollTrigger: {
                trigger: section,
                start: "bottom 80%",
                end: "bottom top",
                scrub: true,
                overwrite: "auto"
            },
            opacity: 0,
            scale: 0.9,
            filter: "blur(15px)"
        });
    });

    // Grand Portfolio Gallery
    const galleryTl = gsap.timeline({
        scrollTrigger: {
            trigger: '.grand-gallery',
            start: "top 80%",
            end: "top 20%",
            scrub: 1,
            overwrite: "auto"
        }
    });

    galleryTl.fromTo('.gallery-title', { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 1 });

    // Animate recent carousel into view on scroll
    const recentCarousel = document.getElementById('recent-carousel');
    if (recentCarousel) {
        gsap.fromTo(recentCarousel, { y: 80, opacity: 0 }, {
            scrollTrigger: {
                trigger: '#projects',
                start: "top 90%",
                end: "top 55%",
                scrub: 1,
                overwrite: "auto"
            },
            y: 0,
            opacity: 1
        });
    }

    // ── Carousel initialiser ──────────────────────────────────────────────
    // Each carousel scrolls the WHOLE ROW of cards together.
    // The dot at index N snaps the row so card N is at the left edge.
    // After a dot click autoplay pauses 4 s then resumes.
    initCarousel('web-carousel',    'web-dots',    3500);
    initCarousel('photo-carousel',  'photo-dots',  3500);
    initCarousel('recent-carousel', 'recent-dots', 3500);

    function initCarousel(wrapperId, dotsId, interval) {
        const wrapper  = document.getElementById(wrapperId);
        const dotsWrap = document.getElementById(dotsId);
        if (!wrapper || !dotsWrap) return;

        const track  = wrapper.querySelector('.carousel-track');
        const cards  = Array.from(track.querySelectorAll('.proj-panel'));
        const dots   = Array.from(dotsWrap.querySelectorAll('.carousel-dot'));
        const total  = dots.length;          // number of "pages" / dot positions

        // Make sure all panels are fully visible (overrides GSAP initial sets)
        gsap.set(cards, { opacity: 1, y: 0, scale: 1, clearProps: 'filter' });

        let current   = 0;
        let paused    = false;
        let timer     = null;
        let resumeTmr = null;

        // ── Core: calculate pixel offset for a given dot/card index ─────
        function getOffset(idx) {
            // Each card is the same flex-basis. We get the rendered width of
            // the first card + the gap, then multiply by idx.
            const card = cards[0];
            if (!card) return 0;
            const cardW = card.getBoundingClientRect().width;
            // Get gap from computed style on track
            const gap   = parseFloat(getComputedStyle(track).gap) || 32;
            return idx * (cardW + gap);
        }

        function goTo(idx) {
            // Clamp to valid range
            current = Math.max(0, Math.min(idx, total - 1));

            gsap.to(track, {
                x: -getOffset(current),
                duration: 0.75,
                ease: 'power2.inOut'
            });

            dots.forEach((d, i) => d.classList.toggle('active', i === current));
        }

        function next() { goTo((current + 1) % total); }

        function startAuto() {
            stopAuto();
            timer = setInterval(() => { if (!paused) next(); }, interval);
        }
        function stopAuto() { clearInterval(timer); timer = null; }

        // Dot click: snap immediately, pause, resume after 4 s
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const idx = parseInt(dot.getAttribute('data-idx'), 10);
                goTo(idx);
                paused = true;
                clearTimeout(resumeTmr);
                resumeTmr = setTimeout(() => { paused = false; }, 4000);
            });
        });

        // Hover pause
        wrapper.addEventListener('mouseenter', () => { paused = true; });
        wrapper.addEventListener('mouseleave', () => { paused = false; });

        // Touch swipe (mobile) — robust horizontal detection
        let tx = 0, ty = 0, swipeDir = null;

        wrapper.addEventListener('touchstart', e => {
            tx = e.touches[0].clientX;
            ty = e.touches[0].clientY;
            swipeDir = null;
            paused = true;
        }, { passive: true });

        wrapper.addEventListener('touchmove', e => {
            if (!e.touches.length) return;
            const dx = Math.abs(e.touches[0].clientX - tx);
            const dy = Math.abs(e.touches[0].clientY - ty);
            // Lock direction on first significant movement
            if (swipeDir === null && (dx > 5 || dy > 5)) {
                swipeDir = dx > dy ? 'horizontal' : 'vertical';
            }
            // If swiping horizontally, stop the page from scrolling
            if (swipeDir === 'horizontal') e.preventDefault();
        }, { passive: false });

        function handleSwipeEnd(endX) {
            const diff = tx - endX;
            if (swipeDir === 'horizontal' && Math.abs(diff) > 40) {
                goTo(diff > 0 ? current + 1 : current - 1);
            }
            swipeDir = null;
            clearTimeout(resumeTmr);
            resumeTmr = setTimeout(() => { paused = false; }, 4000);
        }

        wrapper.addEventListener('touchend',    e => handleSwipeEnd(e.changedTouches[0].clientX));
        wrapper.addEventListener('touchcancel', e => handleSwipeEnd(e.changedTouches[0].clientX));

        // Recalculate on resize (card widths change)
        window.addEventListener('resize', () => goTo(current));

        // Kick off
        startAuto();
    }

    // Powerful Ending
    const endTl = gsap.timeline({
        scrollTrigger: {
            trigger: '.portfolio-ending',
            start: "top 60%",
            end: "center center",
            scrub: 1
        }
    });

    endTl.to('.ending-headline', { y: 0, opacity: 1, duration: 1, ease: 'none' })
         .fromTo('.ending-headline', { y: 50 }, { y: 0, duration: 1 }, "<")
         .to('.ending-subtitle', { opacity: 1, y: 0, duration: 1 }, "-=0.5")
         .fromTo('.ending-subtitle', { y: 30 }, { y: 0, duration: 1 }, "<")
         .to('.portfolio-cta', { opacity: 1, y: 0, duration: 1, ease: "power3.out" });

});
