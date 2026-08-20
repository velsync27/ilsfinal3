const fs = require('fs');
const path = require('path');

const footerHTML = `
    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-brand">
                    <div class="footer-logo-row">
                        <img src="ils_collectives_logo.png" alt="ILS Collectives" class="ils-logo-footer">
                        <div class="brand-wrapper">
                            <a href="index.html" class="logo">ILS <span>Collectives</span></a>
                            <span class="brand-subtitle">A Unit of EV Groups</span>
                        </div>
                        <img src="EV_Groups_logo.png" alt="EV Groups" class="ils-logo-footer">
                    </div>
                    <p class="footer-desc"> Designing digital success stories.</p>
                    <div class="social-links">
                        <a href="https://www.instagram.com/ilscollectives_/" target="_blank" class="social-icon magnetic-btn"><i class="fa-brands fa-instagram"></i></a>
                        <a href="https://linkedin.com" target="_blank" class="social-icon magnetic-btn"><i class="fa-brands fa-linkedin-in"></i></a>
                        <a href="https://youtube.com" target="_blank" class="social-icon magnetic-btn"><i class="fa-brands fa-youtube"></i></a>
                        <a href="https://www.threads.com/@ilscollectives_?igshid=NTc4MTIwNjQ2YQ%3D%3D" target="_blank" class="social-icon magnetic-btn"><i class="fa-brands fa-threads"></i></a>
                        <a href="https://facebook.com" target="_blank" class="social-icon magnetic-btn"><i class="fa-brands fa-facebook-f"></i></a>
                        <a href="https://wa.me/7708422420" target="_blank" class="social-icon magnetic-btn"><i class="fa-brands fa-whatsapp"></i></a>
                    </div>
                </div>
                <div class="footer-links">
                    <h4>Direct Links</h4>
                    <a href="index.html">Home</a>
                    <a href="about.html">About</a>
                    <a href="services.html">Services</a>
                    <a href="team.html">Team</a>
                    <a href="portfolio.html">Portfolio</a>
                    <a href="careers.html">Careers</a>
                    <a href="contactus.html">Contact Us</a>
                </div>
                <div class="footer-locations">
                    <h4>Available In</h4>
                    <ul>
                        <li><a href="contactus.html">Pondicherry</a></li>
                        <li><a href="contactus.html">Coimbatore</a></li>
                        <li><a href="contactus.html">Chennai</a></li>
                        <li><a href="contactus.html">Bangalore</a></li>
                        <li><a href="contactus.html">Kerala</a></li>
                    </ul>
                </div>
                <div class="footer-contact">
                    <h4>Contact</h4>
                    <a href="mailto:support@ilscollectives.com" class="email-link">support@ilscollectives.com</a>
                    <p><a href="tel:+917708422420" style="color: inherit; text-decoration: none;">+91 7708422420</a></p>
                    <p><a href="tel:+917904530400" style="color: inherit; text-decoration: none;">+91 7904530400</a></p>
                    <p style="color: var(--text-silver); margin-top: 0.8rem;"><a href="https://www.google.com/maps?q=No:+45+1+st+floor,+3rd+cross+st,+Venkata+Nagar,+Puducherry-+605011" target="_blank" style="color: inherit; text-decoration: none;">Address: No: 45 1 st floor, 3rd cross st, Venkata Nagar, Puducherry- 605011</a></p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 ILS Collectives. All rights reserved.</p>
            </div>
        </div>
    </footer>
    
    <!-- WhatsApp Floating Button -->
    <a href="https://wa.me/917708422420?text=Hello!%20I%20would%20like%20to%20know%20more%20about%20your%20services." target="_blank" class="whatsapp-float">
        <i class="fa-brands fa-whatsapp"></i>
    </a>
`;

const getBoilerplate = (title, icon, desc, featuresHTML) => `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} | ILS Collectives</title>
    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="cursor.css">
    <link rel="stylesheet" href="service-detail.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <link rel="icon" href="ils_collectives_logo.png" type="image/png">
</head>
<body class="service-detail-page">
    <div class="cursor-glow"></div>
    <div class="detail-bg-effects">
        <div class="amb-glow"></div>
        <div class="amb-glow"></div>
    </div>

    <!-- Navbar -->
    <nav class="navbar">
        <div class="nav-container">
            <div class="brand-wrapper">
                <img src="ils_collectives_logo.png" alt="ILS Collectives" class="nav-logo">
                <div class="brand-text">
                    <a href="index.html" class="logo">ILS <span>Collectives</span></a>
                    <span class="brand-subtitle">A UNIT OF EV GROUPS</span>
                </div>
            </div>
            <div class="nav-links">
                <a href="index.html" class="nav-link">Home</a>
                <a href="about.html" class="nav-link">About</a>
                <a href="services.html" class="nav-link">Services</a>
                <a href="team.html" class="nav-link">Team</a>
                <a href="portfolio.html" class="nav-link">Portfolio</a>
                <a href="careers.html" class="nav-link">Careers</a>
                <a href="contactus.html" class="nav-link">Contact Us</a>
            </div>
            <div class="mobile-menu-btn"><i class="fa-solid fa-bars"></i></div>
        </div>
    </nav>
    
    <!-- Mobile Menu -->
    <div class="mobile-nav">
        <div class="close-menu"><i class="fa-solid fa-xmark"></i></div>
        <a href="index.html" class="mobile-link">Home</a>
        <a href="about.html" class="mobile-link">About</a>
        <a href="services.html" class="mobile-link">Services</a>
        <a href="team.html" class="mobile-link">Team</a>
        <a href="portfolio.html" class="mobile-link">Portfolio</a>
        <a href="careers.html" class="mobile-link">Careers</a>
        <a href="contactus.html" class="mobile-link">Contact Us</a>
    </div>

    <!-- Hero -->
    <section class="service-hero">
        <i class="${icon} service-hero-icon"></i>
        <h1 class="service-title">${title}</h1>
        <p class="service-description">${desc}</p>
    </section>

    <!-- Content -->
    <section class="service-content-section">
        <div class="features-grid">
            ${featuresHTML}
        </div>
    </section>

    ${footerHTML}

    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>
    <script src="script.js"></script>
    <script src="cursor.js"></script>
    <script src="service-detail.js"></script>
</body>
</html>`;

function makeFeature(icon, title, text) {
    return `
            <div class="feature-item">
                <i class="${icon} feature-icon"></i>
                <h3 class="feature-title">${title}</h3>
                <p class="feature-text">${text}</p>
            </div>`;
}

const services = [
    {
        filename: 'service-branding.html',
        title: 'Branding Partner',
        icon: 'fa-solid fa-fingerprint',
        desc: 'Craft memorable brand identities with modern visuals that create lasting impressions and build customer trust.',
        features: [
            { icon: 'fa-solid fa-pen-nib', title: 'Logo Design', text: 'Stunning logos representing your brand identity correctly and powerfully.' },
            { icon: 'fa-solid fa-palette', title: 'Color Palette', text: 'Curated color schemes strictly according to consumer behavior.' },
            { icon: 'fa-solid fa-copyright', title: 'Brand Guidelines', text: 'Detailed documentation to maintain brand consistency globally.' }
        ]
    },
    {
        filename: 'service-pr.html',
        title: 'Public Relations',
        icon: 'fa-solid fa-bullhorn',
        desc: 'Strategic communication efforts that build and maintain a positive public image for your brand or personal profile.',
        features: [
            { icon: 'fa-solid fa-newspaper', title: 'Media Coverage', text: 'Ensure impactful mentions in the most prestigious media outlets.' },
            { icon: 'fa-solid fa-handshake', title: 'Crisis Management', text: 'Strategies to navigate reputational challenges elegantly.' },
            { icon: 'fa-solid fa-users', title: 'Community Relations', text: 'Foster deep relationships directly with your core audience.' }
        ]
    },
    {
        filename: 'service-video.html',
        title: 'Video Production',
        icon: 'fa-solid fa-video',
        desc: 'High-quality promotional videos, commercials, reels, and cinematic brand films that captivate audiences.',
        features: [
            { icon: 'fa-solid fa-film', title: 'Cinematic Aesthetics', text: 'Utilizamos industry-leading RED and ARRI cameras.' },
            { icon: 'fa-solid fa-scissors', title: 'Post-Production', text: 'World-class editing and color grading services.' },
            { icon: 'fa-solid fa-plane-departure', title: 'Drone Footage', text: 'Stunning aerial coverage showcasing events or facilities in full grandeur.' }
        ]
    },
    {
        filename: 'service-photography.html',
        title: 'Photography',
        icon: 'fa-solid fa-camera',
        desc: 'Professional photography services tailored to showcase your products, team, and events in the best light.',
        features: [
            { icon: 'fa-solid fa-box-open', title: 'Product Photography', text: 'Highlight intricate details for better e-commerce conversions.' },
            { icon: 'fa-solid fa-calendar-days', title: 'Event Coverage', text: 'Capturing unforgettable moments naturally and elegantly.' },
            { icon: 'fa-solid fa-user-tie', title: 'Corporate Portraits', text: 'Professional headshots emphasizing trust and leadership.' }
        ]
    },
    {
        filename: 'service-production.html',
        title: 'Production',
        icon: 'fa-solid fa-clapperboard',
        desc: 'End-to-end production services managing every creative detail from conceptualization to final delivery.',
        features: [
            { icon: 'fa-solid fa-lightbulb', title: 'Concept Creation', text: 'We develop unique, story-driven production concepts.' },
            { icon: 'fa-solid fa-users-gear', title: 'Crew Management', text: 'Sourcing and directing top-tier production professionals.' },
            { icon: 'fa-solid fa-location-dot', title: 'Location Scouting', text: 'Finding beautiful, cinematic venues across the globe.' }
        ]
    },
    {
        filename: 'service-seo.html',
        title: 'SEO Strategy',
        icon: 'fa-solid fa-magnifying-glass-chart',
        desc: 'Increase online visibility through modern SEO strategies that generate sustainable organic traffic.',
        features: [
            { icon: 'fa-solid fa-chart-bar', title: 'Keyword Research', text: 'Target high-conversion keywords directly in your niche.' },
            { icon: 'fa-solid fa-file-code', title: 'On-Page SEO', text: 'Technical website optimization adhering to strict guidelines.' },
            { icon: 'fa-solid fa-link', title: 'Link Building', text: 'Building authority utilizing high domain authority backlinks.' }
        ]
    },
    {
        filename: 'service-web.html',
        title: 'Web Development',
        icon: 'fa-solid fa-code',
        desc: 'Responsive, high-performance websites designed for exceptional user experience and business growth.',
        features: [
            { icon: 'fa-solid fa-laptop-code', title: 'Frontend Excellence', text: 'Engaging, fast, and visually spectacular UI/UX implementations.' },
            { icon: 'fa-solid fa-server', title: 'Backend Power', text: 'Scalable and robust architectures for complex applications.' },
            { icon: 'fa-solid fa-cart-shopping', title: 'E-Commerce', text: 'Conversion-optimized custom shops utilizing Stripe/Paypal.' }
        ]
    },
    {
        filename: 'service-app.html',
        title: 'App Development',
        icon: 'fa-solid fa-mobile-screen-button',
        desc: 'Custom mobile applications built with robust architecture to provide seamless interactive experiences.',
        features: [
            { icon: 'fa-brands fa-apple', title: 'iOS Development', text: 'Native premium iPhone/iPad applications using Swift.' },
            { icon: 'fa-brands fa-android', title: 'Android Development', text: 'Reliable and extensive applications using Kotlin.' },
            { icon: 'fa-solid fa-layer-group', title: 'Cross-Platform', text: 'Efficient development deployed globally using React Native or Flutter.' }
        ]
    },
    {
        filename: 'service-marketing.html',
        title: 'Digital Marketing',
        icon: 'fa-solid fa-chart-line',
        desc: 'Data-driven advertising campaigns optimized for reach, conversions, and measurable ROI.',
        features: [
            { icon: 'fa-solid fa-hashtag', title: 'Social Media', text: 'Viral strategies and steady audience building across major platforms.' },
            { icon: 'fa-solid fa-rectangle-ad', title: 'PPC Advertising', text: 'High ROI Google Ads and Meta Ads campaigns.' },
            { icon: 'fa-solid fa-envelope-open-text', title: 'Email Marketing', text: 'Effective funnels designed logically to convert.' }
        ]
    }
];

services.forEach(s => {
    const featuresHTML = s.features.map(f => makeFeature(f.icon, f.title, f.text)).join('');
    const html = getBoilerplate(s.title, s.icon, s.desc, featuresHTML);
    fs.writeFileSync(path.join(__dirname, s.filename), html);
    console.log(`Created ${s.filename}`);
});
