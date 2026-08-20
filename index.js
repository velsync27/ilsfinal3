// ==========================================================================
// Initialization & Smooth Scroll (Lenis)
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    let lenis;
    try {
        lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
            infinite: false,
        });

        lenis.on('scroll', ScrollTrigger.update);

        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
    } catch (e) {
        console.warn("Lenis smooth scroll failed to initialize:", e);
    }

    const modules = [
        { name: "initHeroParallax", fn: initHeroParallax },
        { name: "initCanvasBackground", fn: initCanvasBackground },
        { name: "initNavbar", fn: initNavbar },
        { name: "initMagneticButtons", fn: initMagneticButtons },
        { name: "initCarousels", fn: initCarousels },
        { name: "initAnimations", fn: initAnimations },
        { name: "initCustomDropdown", fn: initCustomDropdown },
        { name: "initContactForm", fn: initContactForm },
        { name: "initChatbot", fn: initChatbot },
        { name: "initPremiumFuturisticSections", fn: initPremiumFuturisticSections }
    ];

    modules.forEach(mod => {
        try {
            mod.fn();
        } catch (err) {
            console.error(`Error initializing module ${mod.name}:`, err);
        }
    });
});

// ==========================================================================
// Hero Parallax Tilt
// ==========================================================================
function initHeroParallax() {
    // Parallax Tilt for Hero Content
    document.addEventListener('mousemove', (e) => {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;
            const deltaX = (e.clientX - centerX) / centerX;
            const deltaY = (e.clientY - centerY) / centerY;
            
            gsap.to(heroContent, {
                rotationY: deltaX * 12, // Subtle tilt
                rotationX: -deltaY * 12,
                transformPerspective: 1000,
                duration: 1.5,
                ease: "power2.out"
            });
        }
    });
}

// ==========================================================================
// Abstract Canvas Background
// ==========================================================================
function initCanvasBackground() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let width, height;
    let particles = [];
    
    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }
    
    window.addEventListener('resize', resize);
    resize();
    
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 3 + 1;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.color = `rgba(0, 212, 255, ${Math.random() * 0.15})`;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x > width) this.x = 0;
            if (this.x < 0) this.x = width;
            if (this.y > height) this.y = 0;
            if (this.y < 0) this.y = height;
        }
        
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    for (let i = 0; i < 100; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        // Draw deep gradient background
        let gradient = ctx.createRadialGradient(width/2, height/2, 0, width/2, height/2, height);
        gradient.addColorStop(0, '#0a101b');
        gradient.addColorStop(1, '#05070a');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
        
        // Add faint glowing floating orbs
        ctx.fillStyle = 'rgba(0, 212, 255, 0.03)';
        ctx.beginPath();
        ctx.arc(Math.sin(Date.now() / 5000) * 200 + width / 4, Math.cos(Date.now() / 4000) * 200 + height / 4, 300, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.beginPath();
        ctx.arc(Math.cos(Date.now() / 6000) * 300 + width * 0.75, Math.sin(Date.now() / 5000) * 300 + height * 0.75, 400, 0, Math.PI * 2);
        ctx.fill();

        // Subtle gold reflection
        ctx.fillStyle = 'rgba(212, 175, 55, 0.02)';
        ctx.beginPath();
        ctx.arc(Math.sin(Date.now() / 7000) * 200 + width * 0.5, Math.cos(Date.now() / 6000) * 100 + height * 0.8, 400, 0, Math.PI * 2);
        ctx.fill();

        // Subtle fire reflection
        ctx.fillStyle = 'rgba(255, 90, 0, 0.015)';
        ctx.beginPath();
        ctx.arc(Math.cos(Date.now() / 4500) * 150 + width * 0.2, Math.sin(Date.now() / 5500) * 250 + height * 0.6, 350, 0, Math.PI * 2);
        ctx.fill();

        particles.forEach(p => {
            p.update();
            p.draw();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// ==========================================================================
// Navbar Logic
// ==========================================================================
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const closeBtn = document.querySelector('.close-menu');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    mobileBtn.addEventListener('click', () => {
        mobileNav.classList.add('open');
    });

    closeBtn.addEventListener('click', () => {
        mobileNav.classList.remove('open');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('open');
        });
    });
}

// ==========================================================================
// Magnetic Buttons
// ==========================================================================
function initMagneticButtons() {
    const magnets = document.querySelectorAll('.magnetic-btn');
    
    if (window.matchMedia("(pointer: coarse)").matches) return; // Skip for touch
    
    magnets.forEach((magnet) => {
        magnet.addEventListener('mousemove', function(e) {
            const position = magnet.getBoundingClientRect();
            const x = e.clientX - position.left - position.width / 2;
            const y = e.clientY - position.top - position.height / 2;
            
            gsap.to(magnet, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.5,
                ease: "power3.out"
            });
        });
        
        magnet.addEventListener('mouseleave', function() {
            gsap.to(magnet, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: "power3.out"
            });
        });
    });
}

// ==========================================================================
// Carousels (Team & Testimonials)
// ==========================================================================
function initCarousels() {
    // Team Carousel
    const teamTrack = document.querySelector('.team-track');
    const teamCards = document.querySelectorAll('.team-card');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (teamTrack && teamCards.length > 0) {
        let currentIndex = 0;
        
        function updateTeamCarousel() {
            const cardWidth = teamCards[0].offsetWidth;
            const gap = 32; // 2rem
            const containerWidth = document.querySelector('.team-carousel').offsetWidth;
            
            // Calculate translation to center the current card
            const offset = (containerWidth / 2) - (cardWidth / 2) - (currentIndex * (cardWidth + gap));
            
            teamTrack.style.transform = `translateX(${offset}px)`;
            
            teamCards.forEach((card, index) => {
                if (index === currentIndex) {
                    card.classList.add('center-card');
                    card.style.opacity = '1';
                } else {
                    card.classList.remove('center-card');
                    card.style.opacity = '0.5';
                }
            });
        }
        
        nextBtn.addEventListener('click', () => {
            if (currentIndex < teamCards.length - 1) {
                currentIndex++;
                updateTeamCarousel();
            }
        });
        
        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateTeamCarousel();
            }
        });
        
        window.addEventListener('resize', updateTeamCarousel);
        // Initial call after small delay for rendering constraints
        setTimeout(updateTeamCarousel, 100); 
    }
    
    // Testimonial Carousel
    const track = document.querySelector('.testimonial-track');
    const slides = document.querySelectorAll('.testimonial-card');
    const dotsContainer = document.querySelector('.testimonial-dots');
    
    if (track && slides.length > 0) {
        let currentSlide = 0;
        
        // Create dots
        slides.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        });
        
        const dots = document.querySelectorAll('.dot');
        
        function goToSlide(n) {
            currentSlide = n;
            track.style.transform = `translateX(-${currentSlide * 100}%)`;
            
            dots.forEach(dot => dot.classList.remove('active'));
            dots[currentSlide].classList.add('active');
        }
        
        // Auto play
        setInterval(() => {
            let next = (currentSlide + 1) % slides.length;
            goToSlide(next);
        }, 5000);
    }
    
    // Portfolio Arrows
    const portfolioShowcase = document.querySelector('.portfolio-showcase');
    const portPrev = document.querySelector('.prev-pf');
    const portNext = document.querySelector('.next-pf');
    
    if (portfolioShowcase && portPrev && portNext) {
        portNext.addEventListener('click', () => {
            portfolioShowcase.scrollBy({ left: 400, behavior: 'smooth' });
        });
        portPrev.addEventListener('click', () => {
            portfolioShowcase.scrollBy({ left: -400, behavior: 'smooth' });
        });
    }
}

// ==========================================================================
// GSAP Animations
// ==========================================================================
function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    // Hero Animations
    const tl = gsap.timeline({ delay: 0.2 });
    const word1 = document.querySelector('.hero-title .word-1');
    const word2 = document.querySelector('.hero-title .word-2');
    const word3 = document.querySelector('.hero-title .word-3');
    const word4 = document.querySelector('.hero-title .word-4');

    if (word1 && word2 && word3 && word4) {
        gsap.set('.hero-title', { y: 0, opacity: 1 }); // ensure container is visible
        
        tl.fromTo(word1, { x: -300, opacity: 0 }, { x: 0, opacity: 1, duration: 1.5, ease: "power4.out" })
          .fromTo(word2, { x: 300, opacity: 0 }, { x: 0, opacity: 1, duration: 1.5, ease: "power4.out" }, "-=0.5")
          .fromTo(word3, { x: -300, opacity: 0 }, { x: 0, opacity: 1, duration: 1.5, ease: "power4.out" }, "-=0.5")
          .fromTo(word4, { x: 300, opacity: 0 }, { 
              x: 0, 
              opacity: 1, 
              duration: 1.5, 
              ease: "power4.out",
              onComplete: () => {
                  document.querySelector('.hero-title').classList.add('glow-pulse');
                  document.querySelectorAll('.hero-title .word').forEach(w => w.classList.add('ready-hover'));
                  gsap.to('.light-streak', {
                      left: '200%',
                      opacity: 1,
                      duration: 1.5,
                      ease: "power2.inOut"
                  });
              }
          }, "-=0.5")
          .to('.hero-subtext', {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: "power3.out"
          }, "-=1.0")
          .fromTo('.hero .cta-btn', {
              y: 20,
              opacity: 0
          }, {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power3.out"
          }, "-=0.8");
    } else {
        tl.to('.hero-title', {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power4.out",
            delay: 0.2
        })
        .to('.hero-subtext', {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out"
        }, "-=0.8")
        .fromTo('.hero .cta-btn', {
            y: 20,
            opacity: 0
        }, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out"
        }, "-=0.6");
    }

    // Scroll block reveals
    const reveals = document.querySelectorAll('.block-reveal');
    reveals.forEach((el) => {
        gsap.fromTo(el, {
            y: 60,
            opacity: 0,
            scale: 0.98
        }, {
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: "power2.out"
        });
    });

    // Number Counters (Stats)
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        
        ScrollTrigger.create({
            trigger: stat,
            start: "top 80%",
            onEnter: () => {
                gsap.to(stat, {
                    innerHTML: target,
                    duration: 2,
                    ease: "power2.out",
                    snap: { innerHTML: 1 },
                    onUpdate: function() {
                        stat.innerHTML = Math.round(stat.innerHTML);
                    }
                });
            },
            once: true
        });
    });
    
    // Services Glass Cards Anti-Gravity
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        gsap.to(card, {
            y: "-=15",
            duration: 2 + Math.random(),
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: index * 0.2
        });
    });
}

// ==========================================================================
// Custom Dropdown Logic
// ==========================================================================
function initCustomDropdown() {
    const trigger = document.querySelector('.custom-select-trigger');
    const optionsPanel = document.querySelector('.custom-select-options');
    const options = document.querySelectorAll('.custom-option');
    const realSelect = document.getElementById('service');
    const triggerText = document.querySelector('.trigger-text');
    
    if (!trigger || !optionsPanel || !realSelect) return;

    // Toggle Dropdown
    trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        optionsPanel.classList.toggle('open');
    });

    // Select Option
    options.forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            const value = option.getAttribute('data-value');
            const text = option.textContent;
            
            // Update Real Select
            realSelect.value = value;
            
            // Update Custom Trigger UI
            triggerText.textContent = text;
            triggerText.style.color = 'var(--text-white)';
            
            // Update Active State
            options.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');

            // Close Dropdown
            optionsPanel.classList.remove('open');
            
            // Trigger change event if needed by other logic
            realSelect.dispatchEvent(new Event('change'));
        });
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
        if (!trigger.contains(e.target) && !optionsPanel.contains(e.target)) {
            optionsPanel.classList.remove('open');
        }
    });
}

// ==========================================================================
// Contact Form Submission
// ==========================================================================
function initContactForm() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent page reload
        
        const submitBtn = form.querySelector('.submit-btn');
        if (submitBtn) {
            submitBtn.innerHTML = 'Sent Successfully <i class="fa-solid fa-check" style="margin-left: 8px;"></i><div class="btn-glow"></div>';
            
            // Disable button to prevent multiple submissions
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.8';
            submitBtn.style.cursor = 'default';
        }
    });
}

function sendMessage() {
    let input = document.getElementById("chatInput");
    let msg = input.value;

    if (msg === "") return;

    let chatBody = document.getElementById("chatBody");

    // user message
    chatBody.innerHTML += `<div class="user-msg">${msg}</div>`;

    // simple bot reply
    let reply = "Sorry, I didn't understand.";

    if (msg.toLowerCase().includes("hello")) {
        reply = "Hello! 👋";
    } else if (msg.toLowerCase().includes("service")) {
        reply = "We provide web development & design.";
    } else if (msg.toLowerCase().includes("contact")) {
        reply = "You can contact us through the form.";
    }

    chatBody.innerHTML += `<div class="bot-msg">${reply}</div>`;

    input.value = "";
    chatBody.scrollTop = chatBody.scrollHeight;
}

// ==========================================================================
// Chatbot Logic
// ==========================================================================
function initChatbot() {
    const toggleBtn = document.querySelector('.chatbot-toggle');
    const closeBtn = document.querySelector('.chatbot-close');
    const chatWindow = document.querySelector('.chatbot-window');
    const chatBody = document.querySelector('.chatbot-body');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('chat-send');
    
    if (!toggleBtn || !chatWindow) return;

    toggleBtn.addEventListener('click', () => {
        chatWindow.classList.add('active');
    });

    closeBtn.addEventListener('click', () => {
        chatWindow.classList.remove('active');
    });

    const services = [
        "Branding",
        "Video Production", 
        "PR", 
        "Photography", 
        "Website/App Dev", 
        "SEO",
        "Talk to Human"
    ];

    function addBotMessage(text, options = []) {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'chat-msg bot-msg';
        msgDiv.innerHTML = `<p>${text}</p>`;
        chatBody.appendChild(msgDiv);
        
        if (options.length > 0) {
            const optsDiv = document.createElement('div');
            optsDiv.className = 'chat-options';
            options.forEach(opt => {
                const btn = document.createElement('button');
                btn.className = 'chat-option-btn';
                btn.textContent = opt;
                btn.addEventListener('click', () => handleOptionSelect(opt, optsDiv));
                optsDiv.appendChild(btn);
            });
            chatBody.appendChild(optsDiv);
        }
        
        scrollToBottom();
    }

    function addUserMessage(text) {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'chat-msg user-msg';
        msgDiv.innerHTML = `<p>${text}</p>`;
        chatBody.appendChild(msgDiv);
        scrollToBottom();
    }

    function scrollToBottom() {
        chatBody.scrollTo({
            top: chatBody.scrollHeight,
            behavior: 'smooth'
        });
    }

    let chatState = 'initial';
    let leadData = { service: '', name: '', email: '', phone: '', requirement: '' };

    const initialOptionsDiv = document.createElement('div');
    initialOptionsDiv.className = 'chat-options';
    services.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'chat-option-btn';
        btn.textContent = opt;
        btn.addEventListener('click', () => handleOptionSelect(opt, initialOptionsDiv));
        initialOptionsDiv.appendChild(btn);
    });
    chatBody.appendChild(initialOptionsDiv);

    function handleOptionSelect(option, optionsContainer) {
        optionsContainer.style.display = 'none';
        addUserMessage(option);
        
        if (option === "Talk to Human") {
            setTimeout(() => {
                addBotMessage("Please connect with us directly on WhatsApp(+91 7904530400) or Email at support@ilscollectives.com.");
                chatState = 'ended';
            }, 600);
            return;
        }

        leadData.service = option;
        chatState = 'ask_name';
        
        setTimeout(() => {
            addBotMessage(`Great! You're interested in ${option}. To help you better, what's your name?`);
            chatInput.disabled = false;
            sendBtn.disabled = false;
            chatInput.focus();
        }, 600);
    }

    function handleUserInput() {
        const text = chatInput.value.trim();
        if (!text) return;

        addUserMessage(text);
        chatInput.value = '';

        setTimeout(() => {
            if (chatState === 'ask_name') {
                leadData.name = text;
                chatState = 'ask_email';
                addBotMessage(`Nice to meet you, ${leadData.name}! What's your email address?`);
            } else if (chatState === 'ask_email') {
                leadData.email = text;
                chatState = 'ask_phone';
                addBotMessage("Got it. Can we have your phone number?");
            } else if (chatState === 'ask_phone') {
                leadData.phone = text;
                chatState = 'ask_requirement';
                addBotMessage("Thanks! Briefly describe your requirement or project details.");
            } else if (chatState === 'ask_requirement') {
                leadData.requirement = text;
                chatState = 'ended';
                chatInput.disabled = true;
                sendBtn.disabled = true;
                
                addBotMessage("Thank you! Our team has received your details and will get back to you shortly. Have a great day!");
            }
        }, 600);
    }

    sendBtn.addEventListener('click', handleUserInput);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleUserInput();
        }
    });
}

// ==========================================================================
// Premium Futuristic Sections (What Sets Us Apart & Industries We Serve)
// ==========================================================================
function initPremiumFuturisticSections() {
    const submodules = [
        { name: "initWSASection",               fn: initWSASection },
        { name: "initTitleParticles",            fn: initTitleParticles },
        { name: "initOrbitalLayout",             fn: initOrbitalLayout },
        { name: "initCinematicSectors",          fn: initCinematicSectors },
        { name: "initPremiumScrollAnimations",   fn: initPremiumScrollAnimations },
        { name: "initCtaRipple",                 fn: initCtaRipple }
    ];
    
    submodules.forEach(sub => {
        try {
            sub.fn();
        } catch (e) {
            console.error(`Error initializing sub-module ${sub.name}:`, e);
        }
    });
}

// ==========================================================================
// NEW: WSA Section — Premium Holistic Futuristic Showcase
// ==========================================================================
function initWSASection() {
    // 1. Background Interactive Energy Particle Canvas & Connections Mesh
    const canvas = document.getElementById('wsa-particles');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        
        setTimeout(() => {
            let section = canvas.closest('.premium-wsa-section');
            let height = canvas.height = section ? section.offsetHeight : window.innerHeight;
            
            const isMobile = window.innerWidth < 768;
            const particleCount = isMobile ? 35 : 75;
            let particles = [];
            let mouse = { x: -1000, y: -1000, active: false };

            if (!window.matchMedia('(pointer: coarse)').matches && section) {
                section.addEventListener('mousemove', (e) => {
                    const rect = section.getBoundingClientRect();
                    mouse.x = e.clientX - rect.left;
                    mouse.y = e.clientY - rect.top;
                    mouse.active = true;
                });
                section.addEventListener('mouseleave', () => {
                    mouse.active = false;
                });
            }
            
            for (let i = 0; i < particleCount; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: -(Math.random() * 0.7 + 0.3), // Energetic upward drift
                    size: Math.random() * 2.2 + 0.6,
                    alpha: Math.random() * 0.6 + 0.2,
                    pulse: Math.random() * Math.PI * 2
                });
            }
            
            function animateParticles() {
                const rect = canvas.getBoundingClientRect();
                if (rect.bottom < 0 || rect.top > window.innerHeight) {
                    requestAnimationFrame(animateParticles);
                    return;
                }
                
                ctx.clearRect(0, 0, width, height);

                // Draw energetic connection lines between close particles
                for (let i = 0; i < particles.length; i++) {
                    for (let j = i + 1; j < particles.length; j++) {
                        const dx = particles[i].x - particles[j].x;
                        const dy = particles[i].y - particles[j].y;
                        const dist = Math.sqrt(dx * dx + dy * dy);
                        const maxDist = isMobile ? 80 : 120;

                        if (dist < maxDist) {
                            const lineAlpha = (1 - dist / maxDist) * 0.22;
                            ctx.beginPath();
                            ctx.moveTo(particles[i].x, particles[i].y);
                            ctx.lineTo(particles[j].x, particles[j].y);
                            ctx.strokeStyle = `rgba(0, 212, 255, ${lineAlpha})`;
                            ctx.lineWidth = 0.8;
                            ctx.stroke();
                        }
                    }
                }
                
                particles.forEach(p => {
                    p.x += p.vx;
                    p.y += p.vy;
                    p.pulse += 0.03;

                    // Mouse interaction on desktop
                    if (mouse.active) {
                        const mdx = p.x - mouse.x;
                        const mdy = p.y - mouse.y;
                        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
                        if (mdist < 140) {
                            const force = (140 - mdist) / 140;
                            p.x += (mdx / mdist) * force * 3;
                            p.y += (mdy / mdist) * force * 3;
                        }
                    }
                    
                    // Reset at bottom when moved out top
                    if (p.y < -10) {
                        p.y = height + 10;
                        p.x = Math.random() * width;
                    }
                    if (p.x < -10) p.x = width + 10;
                    if (p.x > width + 10) p.x = -10;

                    const currentAlpha = p.alpha + Math.sin(p.pulse) * 0.15;
                    ctx.fillStyle = `rgba(0, 212, 255, ${Math.max(0.1, Math.min(1, currentAlpha))})`;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                    ctx.fill();

                    // Bright particle halo blur
                    ctx.shadowBlur = 8;
                    ctx.shadowColor = 'rgba(0, 212, 255, 0.8)';
                });

                ctx.shadowBlur = 0;
                requestAnimationFrame(animateParticles);
            }
            animateParticles();
            
            window.addEventListener('resize', () => {
                width = canvas.width = window.innerWidth;
                height = canvas.height = section ? section.offsetHeight : window.innerHeight;
            });
        }, 100);
    }

    // 2. GSAP Master Cinematic Timeline & ScrollTrigger
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        const wsaSection = document.getElementById('why-us');

        if (wsaSection) {
            // Master Reveal Timeline
            const wsaTl = gsap.timeline({
                scrollTrigger: {
                    trigger: wsaSection,
                    start: 'top 75%',
                    toggleActions: 'play none none none',
                    once: true
                }
            });

            // A. Spotlight Beams flare up
            wsaTl.to(['.wsa-spotlight-left', '.wsa-spotlight-right'], {
                opacity: 1,
                scale: 1,
                duration: 1.4,
                stagger: 0.15,
                ease: 'power3.out'
            });

            // B. Horizon flare line sweep
            wsaTl.to('.wsa-horizon-flare', {
                opacity: 1,
                scaleX: 1,
                duration: 1.0,
                ease: 'power4.inOut'
            }, '-=1.0');

            wsaTl.to('.wsa-horizon-flare', {
                opacity: 0,
                duration: 0.5,
                ease: 'power2.in'
            }, '-=0.3');

            // C. Title Area Reveal
            wsaTl.fromTo('.wsa-eyebrow-box', 
                { opacity: 0, y: -20, scale: 0.85, filter: 'blur(8px)' },
                { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.8, ease: 'back.out(1.7)' },
                '-=0.8'
            );

            wsaTl.fromTo('.wsa-title-silver',
                { opacity: 0, y: 30, filter: 'blur(10px)' },
                { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out' },
                '-=0.6'
            );

            wsaTl.fromTo('.wsa-title-blue',
                { opacity: 0, y: 35, scale: 0.9, filter: 'blur(12px)' },
                { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 1.0, ease: 'power4.out' },
                '-=0.7'
            );

            wsaTl.fromTo('.wsa-main-desc',
                { opacity: 0, y: 20, filter: 'blur(6px)' },
                { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8, ease: 'power3.out' },
                '-=0.6'
            );

            // D. Floating Cards Staggered 3D Cascade
            const cards = document.querySelectorAll('.wsa-holo-card');
            wsaTl.fromTo(cards, 
                { 
                    opacity: 0, 
                    y: 90, 
                    scale: 0.88, 
                    rotationX: 15,
                    filter: 'blur(10px)'
                }, 
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    rotationX: 0,
                    filter: 'blur(0px)',
                    stagger: 0.12,
                    duration: 1.2,
                    ease: 'power3.out',
                    clearProps: 'filter'
                },
                '-=0.6'
            );

            // 3D Tilt for Cards (Desktop only)
            if (!window.matchMedia('(pointer: coarse)').matches) {
                cards.forEach(card => {
                    card.addEventListener('mousemove', (e) => {
                        const rect = card.getBoundingClientRect();
                        const cx = rect.left + rect.width / 2;
                        const cy = rect.top + rect.height / 2;
                        const dx = (e.clientX - cx) / (rect.width / 2);
                        const dy = (e.clientY - cy) / (rect.height / 2);
                        
                        gsap.to(card, {
                            rotateY: dx * 10,
                            rotateX: -dy * 10,
                            scale: 1.03,
                            duration: 0.35,
                            ease: "power2.out",
                            overwrite: "auto"
                        });
                    });
                    
                    card.addEventListener('mouseleave', () => {
                        gsap.to(card, {
                            rotateY: 0,
                            rotateX: 0,
                            scale: 1,
                            duration: 0.7,
                            ease: "power3.out",
                            overwrite: "auto"
                        });
                    });
                });
            }
        }
    }
}

// Stubs for removed functions to prevent errors
function initTitleParticles() {}
function initOrbitalLayout() {}




function initCinematicSectors() {
    const section = document.getElementById('industries-serve');
    const container = document.querySelector('.industries-sectors-container');
    const sectors = document.querySelectorAll('.industry-sector-node');
    const canvas = document.getElementById('industries-connections-canvas');
    if (!section || !container || sectors.length === 0 || !canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    let px = 0;
    let py = 0;
    let targetPx = 0;
    let targetPy = 0;
    let time = 0;
    
    function resize() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }
    
    window.addEventListener('resize', resize);
    resize();
    
    section.addEventListener('mousemove', (e) => {
        const bounds = section.getBoundingClientRect();
        const mx = ((e.clientX - bounds.left) / bounds.width - 0.5) * 2;
        const my = ((e.clientY - bounds.top) / bounds.height - 0.5) * 2;
        targetPx = mx * 20;
        targetPy = my * 20;
    });
    
    section.addEventListener('mouseleave', () => {
        targetPx = 0;
        targetPy = 0;
    });
    
    let pathways = [];
    const connections = [
        { from: 0, to: 1 },
        { from: 1, to: 2 },
        { from: 2, to: 3 },
        { from: 3, to: 4 },
        { from: 4, to: 5 },
        { from: 5, to: 6 },
        { from: 6, to: 0 },
        { from: 0, to: 3 },
        { from: 1, to: 6 },
        { from: 2, to: 5 }
    ];
    
    connections.forEach(conn => {
        pathways.push({
            from: conn.from,
            to: conn.to,
            particles: [
                { progress: Math.random(), speed: 0.003 + Math.random() * 0.003 },
                { progress: Math.random(), speed: 0.003 + Math.random() * 0.003 }
            ]
        });
    });
    
    function animate() {
        time++;
        
        px += (targetPx - px) * 0.06;
        py += (targetPy - py) * 0.06;
        
        const sectorPositions = [];
        
        sectors.forEach((sec, i) => {
            const depth = -12 + (i * 4);
            
            const floatX = Math.sin(time * 0.012 + i * 2.5) * 8;
            const floatY = Math.cos(time * 0.015 + i * 1.8) * 10;
            
            const finalDx = px * (depth / 10) + floatX;
            const finalDy = py * (depth / 10) + floatY;
            
            if (window.innerWidth <= 1024) {
                sec.style.transform = 'none';
            } else {
                sec.style.transform = `translate3d(${finalDx}px, ${finalDy}px, ${depth * 2.5}px)`;
            }
            
            const rect = sec.getBoundingClientRect();
            const canvasRect = canvas.getBoundingClientRect();
            const cx = rect.left - canvasRect.left + rect.width / 2;
            const cy = rect.top - canvasRect.top + rect.height / 2;
            
            sectorPositions.push({ x: cx, y: cy });
        });
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        if (window.innerWidth <= 1024) {
            requestAnimationFrame(animate);
            return;
        }
        
        ctx.shadowBlur = 8;
        ctx.shadowColor = 'rgba(0, 212, 255, 0.3)';
        ctx.lineWidth = 1;
        
        pathways.forEach(path => {
            const start = sectorPositions[path.from];
            const end = sectorPositions[path.to];
            if (!start || !end) return;
            
            const cpX = (start.x + end.x) / 2 + Math.sin(time * 0.005 + path.from) * 30;
            const cpY = (start.y + end.y) / 2 + Math.cos(time * 0.005 + path.to) * 30;
            
            ctx.beginPath();
            ctx.moveTo(start.x, start.y);
            ctx.quadraticCurveTo(cpX, cpY, end.x, end.y);
            ctx.strokeStyle = 'rgba(0, 212, 255, 0.1)';
            ctx.stroke();
            
            ctx.fillStyle = 'rgba(0, 212, 255, 0.8)';
            ctx.shadowBlur = 12;
            ctx.shadowColor = 'rgba(0, 212, 255, 0.9)';
            
            path.particles.forEach(p => {
                p.progress += p.speed;
                if (p.progress >= 1) p.progress = 0;
                
                const tVal = p.progress;
                const sx = (1 - tVal) * (1 - tVal) * start.x + 2 * (1 - tVal) * tVal * cpX + tVal * tVal * end.x;
                const sy = (1 - tVal) * (1 - tVal) * start.y + 2 * (1 - tVal) * tVal * cpY + tVal * tVal * end.y;
                
                ctx.beginPath();
                ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
                ctx.fill();
            });
        });
        
        ctx.shadowBlur = 0;
        
        requestAnimationFrame(animate);
    }
    
    setTimeout(() => {
        resize();
        animate();
    }, 500);
}

function initPremiumScrollAnimations() {
    try {
        gsap.registerPlugin(ScrollTrigger);
        
        const setsUsApart = document.getElementById('why-us');
        if (setsUsApart) {
            gsap.fromTo(setsUsApart, 
                { opacity: 0, scale: 0.85, filter: 'blur(15px)' },
                { 
                    scrollTrigger: {
                        trigger: setsUsApart,
                        start: 'top 85%',
                        end: 'top 35%',
                        scrub: 1,
                        toggleActions: 'play none none reverse'
                    },
                    opacity: 1,
                    scale: 1,
                    filter: 'blur(0px)',
                    ease: 'power2.out'
                }
            );
            
            gsap.fromTo('.orbital-card',
                { opacity: 0, scale: 0.6, translateZ: -300 },
                {
                    scrollTrigger: {
                        trigger: setsUsApart,
                        start: 'top 85%',
                        end: 'bottom 15%',
                        toggleActions: 'play reverse play reverse'
                    },
                    opacity: 1,
                    scale: 1,
                    translateZ: 0,
                    stagger: 0.08,
                    duration: 1.2,
                    ease: 'power3.out'
                }
            );
        }
        
        const industriesServe = document.getElementById('industries-serve');
        if (industriesServe) {
            gsap.fromTo(industriesServe,
                { opacity: 0, scale: 0.85, filter: 'blur(15px)' },
                {
                    scrollTrigger: {
                        trigger: industriesServe,
                        start: 'top 85%',
                        end: 'top 35%',
                        scrub: 1,
                        toggleActions: 'play none none reverse'
                    },
                    opacity: 1,
                    scale: 1,
                    filter: 'blur(0px)',
                    ease: 'power2.out'
                }
            );
            
            gsap.fromTo('.industry-sector-node',
                { opacity: 0, scale: 0.7, y: 120, filter: 'blur(8px)' },
                {
                    scrollTrigger: {
                        trigger: industriesServe,
                        start: 'top 85%',
                        end: 'bottom 15%',
                        toggleActions: 'play reverse play reverse'
                    },
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    filter: 'blur(0px)',
                    stagger: 0.08,
                    duration: 1.2,
                    ease: 'power3.out'
                }
            );
        }
    } catch (e) {
        console.error("ScrollTrigger animations failing: ", e);
    }
}

function initCtaRipple() {
    const ctaBtn = document.querySelector('.apart-cta-btn');
    if (!ctaBtn) return;
    
    ctaBtn.addEventListener('click', (e) => {
        const ripple = ctaBtn.querySelector('.btn-ripple-effect');
        if (ripple) {
            const rect = ctaBtn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            ripple.style.transform = 'translate(-50%, -50%) scale(2.8)';
            ripple.style.opacity = '1';
            
            setTimeout(() => {
                ripple.style.transform = 'translate(-50%, -50%) scale(0)';
                ripple.style.opacity = '0';
            }, 600);
        }
    });
}

// ===============================
// ENQUIRY FORM → GOOGLE SHEETS
// ===============================

const enquiryForm = document.getElementById("enquiryForm");

if (enquiryForm) {
    enquiryForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();
        const service = document.getElementById("service").value;
        const message = document.getElementById("message").value.trim();

        const submitButton = enquiryForm.querySelector('button[type="submit"]');

        submitButton.disabled = true;
        submitButton.innerText = "Sending...";

        try {
            const response = await fetch(
                "https://script.google.com/macros/s/AKfycbxbnYtdBlb7bOsBlbPO9NtQxvv0cyam90M9hALPmak04P7mVBziR9c5nUdG5EGp77nQAA/exec",
                {
                    method: "POST",
                    body: new URLSearchParams({
                        name: name,
                        phone: phone,
                        email: email,
                        service: service,
                        message: message
                    })
                }
            );

            const result = await response.text();

            if (result === "success") {
                alert("Thank you! Your enquiry has been submitted successfully.");
                enquiryForm.reset();

                const triggerText = document.querySelector(".trigger-text");
                if (triggerText) {
                    triggerText.textContent = "Select a Service";
                }
            } else {
                alert("Something went wrong. Please try again.");
            }

        } catch (error) {
            console.error("Form submission error:", error);
            alert("Unable to submit your enquiry. Please try again.");
        }

        submitButton.disabled = false;
        submitButton.innerText = "Send Message";
    });
}