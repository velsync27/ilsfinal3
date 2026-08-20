// ==========================================================================
// CURSOR GLOW COMMENT: The cursor glow and custom aeroplane cursor logic
// has been moved to its own dedicated file (cursor.js) to prevent lags/hangs
// and keep components modular.
// ==========================================================================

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
        { name: "initCanvasBackground", fn: initCanvasBackground },
        { name: "initNavbar", fn: initNavbar },
        { name: "initMagneticButtons", fn: initMagneticButtons },
        { name: "initGeneralAnimations", fn: initGeneralAnimations },
        { name: "initContactForm", fn: initContactForm },
        { name: "initChatbot", fn: initChatbot }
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
// Abstract Canvas Background (Smooth GPU Render particles)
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
    
    window.addEventListener('resize', resize, { passive: true });
    resize();
    
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2 + 0.5; // Avoid huge particles that cause rendering overhead
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = (Math.random() - 0.5) * 0.4;
            this.color = `rgba(0, 212, 255, ${Math.random() * 0.12})`;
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
    
    // Cap particle count at 60 on mobile to prevent slow rendering
    const maxParticles = window.innerWidth < 768 ? 40 : 80;
    for (let i = 0; i < maxParticles; i++) {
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
        ctx.fillStyle = 'rgba(0, 212, 255, 0.02)';
        ctx.beginPath();
        ctx.arc(Math.sin(Date.now() / 6000) * 150 + width / 4, Math.cos(Date.now() / 5000) * 150 + height / 4, 250, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.beginPath();
        ctx.arc(Math.cos(Date.now() / 7000) * 200 + width * 0.75, Math.sin(Date.now() / 6000) * 200 + height * 0.75, 300, 0, Math.PI * 2);
        ctx.fill();

        // Subtle gold reflection
        ctx.fillStyle = 'rgba(212, 175, 55, 0.015)';
        ctx.beginPath();
        ctx.arc(Math.sin(Date.now() / 8000) * 150 + width * 0.5, Math.cos(Date.now() / 7000) * 80 + height * 0.8, 300, 0, Math.PI * 2);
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
// Navbar Responsive Logic
// ==========================================================================
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const closeBtn = document.querySelector('.close-menu');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }, { passive: true });
    }

    if (mobileBtn && mobileNav) {
        mobileBtn.addEventListener('click', () => {
            mobileNav.classList.add('open');
        });
    }

    if (closeBtn && mobileNav) {
        closeBtn.addEventListener('click', () => {
            mobileNav.classList.remove('open');
        });
    }

    if (mobileLinks && mobileNav) {
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('open');
            });
        });
    }
}

// ==========================================================================
// Magnetic Hover Buttons (Disabled on mobile to save CPU cycles)
// ==========================================================================
function initMagneticButtons() {
    const magnets = document.querySelectorAll('.magnetic-btn');
    if (window.matchMedia("(pointer: coarse)").matches) return; // Skip for touch devices
    
    magnets.forEach((magnet) => {
        magnet.addEventListener('mousemove', function(e) {
            const position = magnet.getBoundingClientRect();
            const x = e.clientX - position.left - position.width / 2;
            const y = e.clientY - position.top - position.height / 2;
            
            gsap.to(magnet, {
                x: x * 0.25,
                y: y * 0.25,
                duration: 0.4,
                ease: "power2.out"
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
// General Scroll Reveal Animations
// ==========================================================================
function initGeneralAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    // Scroll block reveals for entry animations
    const reveals = document.querySelectorAll('.block-reveal');
    reveals.forEach((el) => {
        gsap.fromTo(el, {
            y: 40,
            opacity: 0,
            scale: 0.98
        }, {
            scrollTrigger: {
                trigger: el,
                start: "top 90%",
                toggleActions: "play none none reverse"
            },
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.0,
            ease: "power2.out"
        });
    });
}

// ==========================================================================
// Contact Form Submission (Standard handler)
// ==========================================================================
function initContactForm() {
    const mainForm = document.querySelector('.contact-form');
    const luxForm = document.querySelector('.lux-contact-form');
    
    const handler = (e, form) => {
        e.preventDefault();
        const submitBtn = form.querySelector('.submit-btn, .lux-submit-btn');
        if (submitBtn) {
            const originalHTML = submitBtn.innerHTML;
            submitBtn.innerHTML = 'Sent Successfully <i class="fa-solid fa-check" style="margin-left: 8px;"></i>';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.8';
            submitBtn.style.cursor = 'default';
        }
    };

    if (mainForm) {
        mainForm.addEventListener('submit', (e) => handler(e, mainForm));
    }
    if (luxForm) {
        luxForm.addEventListener('submit', (e) => handler(e, luxForm));
    }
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

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            chatWindow.classList.remove('active');
        });
    }

    const servicesList = [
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

    // Initial Options listing
    const initialOptionsDiv = document.createElement('div');
    initialOptionsDiv.className = 'chat-options';
    servicesList.forEach(opt => {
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
                addBotMessage("Please connect with us directly on WhatsApp (+91 7904530400) or email support@ilscollectives.com.");
                chatState = 'ended';
            }, 600);
            return;
        }

        leadData.service = option;
        chatState = 'ask_name';
        
        setTimeout(() => {
            addBotMessage(`Perfect! You're interested in ${option}. What's your name so we can address you properly?`);
            if (chatInput && sendBtn) {
                chatInput.disabled = false;
                sendBtn.disabled = false;
                chatInput.focus();
            }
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
                addBotMessage("Received. Can we get a contact phone number?");
            } else if (chatState === 'ask_phone') {
                leadData.phone = text;
                chatState = 'ask_requirement';
                addBotMessage("Great! Briefly describe what you need for this project.");
            } else if (chatState === 'ask_requirement') {
                leadData.requirement = text;
                chatState = 'ended';
                chatInput.disabled = true;
                sendBtn.disabled = true;
                addBotMessage("Thank you! We've received your inquiry details. An ILS expert will contact you shortly!");
            }
        }, 600);
    }

    if (sendBtn) {
        sendBtn.addEventListener('click', handleUserInput);
    }
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleUserInput();
            }
        });
    }
}
