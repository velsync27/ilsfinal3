// ==========================================================================
// ILS Collectives About Page Javascript (3D Cinematic Universe - Final Refined Edition)
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Initialize the active cinematic 3D modules
    initHeroSphere();
    initTransformationCorridor();
    initTestimonialsDrift();
});

// Helper: Create high-performance radial glowing canvas texture programmatically
function createGlowTexture(colorStr, size = 64) {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const center = size / 2;
    const grad = ctx.createRadialGradient(center, center, 0, center, center, center);
    grad.addColorStop(0, colorStr);
    grad.addColorStop(0.2, colorStr);
    grad.addColorStop(0.5, 'rgba(0, 212, 255, 0.3)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(center, center, center, 0, Math.PI * 2);
    ctx.fill();
    return new THREE.CanvasTexture(canvas);
}

// Helper: Check if device is low-performance (mobile / small screen)
function isLowPerformanceDevice() {
    return window.innerWidth <= 768 || (navigator.userAgent.match(/Android/i) || navigator.userAgent.match(/webOS/i) || navigator.userAgent.match(/iPhone/i) || navigator.userAgent.match(/iPad/i) || navigator.userAgent.match(/iPod/i));
}

// ==========================================================================
// 1. About Hero: 3D Holographic Energy Sphere & Scroll Fragmentation
// ==========================================================================
function initHeroSphere() {
    const container = document.getElementById('hero-sphere-canvas');
    if (!container) return;

    const width = container.offsetWidth;
    const height = container.offsetHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 240;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Dynamic Lighting for rich Chrome specular highlights
    const ambientLight = new THREE.AmbientLight(0x051020, 1.6);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.5);
    dirLight1.position.set(100, 150, 50);
    scene.add(dirLight1);

    const pointLight = new THREE.PointLight(0x00d4ff, 4, 300);
    pointLight.position.set(0, 0, 80);
    scene.add(pointLight);

    // Swirling Particle Swarm
    const isMobile = isLowPerformanceDevice();
    const particleCount = isMobile ? 600 : 2500;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const originalPositions = new Float32Array(particleCount * 3);
    const noiseOffsets = new Float32Array(particleCount);

    const radius = 75;
    for (let i = 0; i < particleCount; i++) {
        const u = Math.random();
        const v = Math.random();
        const theta = u * 2.0 * Math.PI;
        const phi = Math.acos(2.0 * v - 1.0);

        const x = radius * Math.sin(phi) * Math.cos(theta);
        const y = radius * Math.sin(phi) * Math.sin(theta);
        const z = radius * Math.cos(phi);

        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;

        originalPositions[i * 3] = x;
        originalPositions[i * 3 + 1] = y;
        originalPositions[i * 3 + 2] = z;

        noiseOffsets[i] = Math.random() * 100;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const texture = createGlowTexture('rgba(0, 212, 255, 1)', 64);

    const material = new THREE.PointsMaterial({
        color: 0x00d4ff,
        size: isMobile ? 2.5 : 3.8,
        transparent: true,
        blending: THREE.AdditiveBlending,
        map: texture,
        depthWrite: false
    });

    const spherePoints = new THREE.Points(geometry, material);
    scene.add(spherePoints);

    // Core solid glowing wireframe sphere mesh
    const coreGeo = new THREE.SphereGeometry(38, 32, 32);
    const coreMat = new THREE.MeshBasicMaterial({
        color: 0x003355,
        wireframe: true,
        transparent: true,
        opacity: 0.2,
        blending: THREE.AdditiveBlending
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    scene.add(coreMesh);

    // Orbiting Chrome particles (specular octahedrons)
    const chromeGroup = new THREE.Group();
    scene.add(chromeGroup);

    const chromeCount = isMobile ? 5 : 18;
    const chromeMeshes = [];
    const chromeMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 1.0,
        roughness: 0.08,
        emissive: 0x002244,
        flatShading: true
    });

    for (let i = 0; i < chromeCount; i++) {
        const size = Math.random() * 5 + 3;
        const geom = new THREE.OctahedronGeometry(size);
        const mesh = new THREE.Mesh(geom, chromeMat);

        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(Math.random() * 2 - 1);
        const dist = Math.random() * 40 + 95;

        mesh.position.set(
            dist * Math.sin(phi) * Math.cos(theta),
            dist * Math.sin(phi) * Math.sin(theta),
            dist * Math.cos(phi)
        );

        mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
        chromeGroup.add(mesh);
        chromeMeshes.push({
            mesh: mesh,
            speedX: (Math.random() - 0.5) * 0.015,
            speedY: (Math.random() - 0.5) * 0.015,
            angle: Math.random() * Math.PI * 2,
            orbitSpeed: 0.2 + Math.random() * 0.3,
            radius: dist
        });
    }

    // Orbiting rings
    const ringGeo1 = new THREE.RingGeometry(88, 89, 64);
    const ringMat1 = new THREE.MeshBasicMaterial({
        color: 0x00d4ff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.25,
        blending: THREE.AdditiveBlending
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    scene.add(ring1);

    const ringGeo2 = new THREE.RingGeometry(95, 95.8, 64);
    const ringMat2 = new THREE.MeshBasicMaterial({
        color: 0xa0aab2,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.15,
        blending: THREE.AdditiveBlending
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.y = Math.PI / 4;
    scene.add(ring2);

    // Mouse movement interaction
    let mouseX = 0, mouseY = 0;
    let targetX = 0, targetY = 0;

    window.addEventListener('mousemove', (e) => {
        targetX = (e.clientX - window.innerWidth / 2) * 0.06;
        targetY = (e.clientY - window.innerHeight / 2) * 0.06;
    });

    // Scroll trigger fragmentation timeline
    let fragmentProgress = { value: 0 };
    gsap.to(fragmentProgress, {
        value: 1.0,
        scrollTrigger: {
            trigger: "#about-hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // Animation Loop
    let time = 0;
    let frameId;

    function animate() {
        frameId = requestAnimationFrame(animate);
        time += 0.006;

        mouseX += (targetX - mouseX) * 0.05;
        mouseY += (targetY - mouseY) * 0.05;

        spherePoints.rotation.y = time * 0.3 + mouseX * 0.002;
        spherePoints.rotation.x = time * 0.15 + mouseY * 0.002;
        chromeGroup.rotation.y = -time * 0.2;
        chromeGroup.rotation.x = mouseY * 0.001;

        coreMesh.rotation.y = -time * 0.4;
        ring1.rotation.z = time * 0.15;
        ring2.rotation.z = -time * 0.25;

        // Orbiting chrome shapes
        chromeMeshes.forEach(item => {
            item.mesh.rotation.x += item.speedX;
            item.mesh.rotation.y += item.speedY;
            item.angle += 0.002 * item.orbitSpeed;
            item.mesh.position.x = Math.cos(item.angle) * item.radius;
            item.mesh.position.z = Math.sin(item.angle) * item.radius;
        });

        // Fragmentation transformation on scroll
        const posAttr = geometry.attributes.position;
        const pArr = posAttr.array;
        const frag = fragmentProgress.value;

        for (let i = 0; i < particleCount; i++) {
            const ox = originalPositions[i * 3];
            const oy = originalPositions[i * 3 + 1];
            const oz = originalPositions[i * 3 + 2];

            const length = Math.sqrt(ox * ox + oy * oy + oz * oz);
            const dx = ox / length;
            const dy = oy / length;
            const dz = oz / length;

            const explodeDistance = frag * 420;
            const swirl = Math.sin(time + noiseOffsets[i]) * 4;

            // Stream downward seamlessly into transformation corridor
            pArr[i * 3] = ox + dx * explodeDistance + Math.sin(time + i) * swirl;
            pArr[i * 3 + 1] = oy + dy * explodeDistance - (frag * 220) + Math.cos(time + i) * swirl;
            pArr[i * 3 + 2] = oz + dz * explodeDistance + Math.cos(time * 0.5 + i) * swirl;
        }
        posAttr.needsUpdate = true;

        // Fade sphere out on scroll
        material.opacity = Math.max(0, 1.0 - frag * 1.4);
        coreMat.opacity = Math.max(0, 0.2 - frag * 1.5);
        ringMat1.opacity = Math.max(0, 0.25 - frag * 1.6);
        ringMat2.opacity = Math.max(0, 0.15 - frag * 1.6);
        chromeMat.opacity = Math.max(0, 1.0 - frag * 1.5);

        renderer.render(scene, camera);
    }

    animate();

    ScrollTrigger.create({
        trigger: "#about-hero",
        start: "top top",
        end: "bottom top",
        onLeave: () => cancelAnimationFrame(frameId),
        onEnterBack: () => {
            cancelAnimationFrame(frameId);
            animate();
        }
    });

    window.addEventListener('resize', () => {
        const w = container.offsetWidth;
        const h = container.offsetHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    });
}

// ==========================================================================
// 5. Before / After: Ultra 3D Digital Transformation Corridor (Visual Centerpiece)
// ==========================================================================
function initTransformationCorridor() {
    const section = document.getElementById('about-transformation');
    const stickyWrapper = document.querySelector('.corridor-sticky-wrapper');
    const afterSide = document.querySelector('.right-after');
    const divider = document.querySelector('.corridor-divider');
    const container3d = document.getElementById('corridor-3d-canvas');

    if (!section || !stickyWrapper || !afterSide || !divider || !container3d) return;

    // Split slide reveal via clip-path
    gsap.timeline({
        scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            pin: true
        }
    })
    .to(afterSide, {
        clipPath: "inset(0 0 0 0%)",
        ease: "none"
    }, 0)
    .to(divider, {
        left: "0%",
        ease: "none"
    }, 0);

    // Build real 3D depth grid tunnel/shattered corridor inside Three.js
    const width = container3d.offsetWidth;
    const height = container3d.offsetHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(65, width / height, 0.1, 1000);
    camera.position.set(0, 0, 150);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container3d.appendChild(renderer.domElement);

    // Dynamic Corridor Lighting
    const flickerRedLight = new THREE.PointLight(0xff3333, 4, 300);
    flickerRedLight.position.set(-60, 0, 50);
    scene.add(flickerRedLight);

    const blueLight = new THREE.PointLight(0x00d4ff, 6, 300);
    blueLight.position.set(60, 0, 50);
    scene.add(blueLight);

    const goldLight = new THREE.PointLight(0xffaa00, 3, 200);
    goldLight.position.set(40, 20, -50);
    scene.add(goldLight);

    const ambientLight = new THREE.AmbientLight(0x081022, 1.5);
    scene.add(ambientLight);

    // BEFORE Side: low-poly broken floating shards group
    const beforeShardsGroup = new THREE.Group();
    scene.add(beforeShardsGroup);

    const shardCount = 35;
    const shards = [];
    const shardMat = new THREE.MeshStandardMaterial({
        color: 0x3a3c42,
        metalness: 0.95,
        roughness: 0.45,
        flatShading: true,
        side: THREE.DoubleSide
    });

    for (let i = 0; i < shardCount; i++) {
        // Random low-poly shattered shapes
        const shardGeo = i % 2 === 0 
            ? new THREE.ConeGeometry(Math.random() * 5 + 3, Math.random() * 8 + 4, 4)
            : new THREE.TetrahedronGeometry(Math.random() * 6 + 2);
        
        const mesh = new THREE.Mesh(shardGeo, shardMat);
        
        // Distribute left hemisphere in space
        mesh.position.set(
            Math.random() * -65 - 15,
            (Math.random() - 0.5) * 90,
            (Math.random() - 0.5) * 160
        );

        mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
        beforeShardsGroup.add(mesh);
        shards.push({
            mesh: mesh,
            rotSpeedX: (Math.random() - 0.5) * 0.015,
            rotSpeedY: (Math.random() - 0.5) * 0.015,
            originX: mesh.position.x,
            originY: mesh.position.y,
            originZ: mesh.position.z,
            burstAngle: Math.random() * Math.PI * 2
        });
    }

    // BEFORE Side: 3D dynamic glitching wires
    const glitchGroup = new THREE.Group();
    scene.add(glitchGroup);

    const wireCount = 5;
    const wires = [];
    const wireMat = new THREE.LineBasicMaterial({
        color: 0xff3333,
        transparent: true,
        opacity: 0.2
    });

    for (let w = 0; w < wireCount; w++) {
        const points = [];
        const yOffset = (w - 2) * 18;
        
        for (let s = 0; s < 12; s++) {
            points.push(new THREE.Vector3(
                -90 + s * 8,
                yOffset + (Math.random() - 0.5) * 8,
                (Math.random() - 0.5) * 40
            ));
        }
        
        const path = new THREE.CatmullRomCurve3(points);
        const geo = new THREE.BufferGeometry().setFromPoints(path.getPoints(50));
        const line = new THREE.Line(geo, wireMat);
        glitchGroup.add(line);
        wires.push({
            line: line,
            originalPoints: points,
            yOffset: yOffset
        });
    }

    // AFTER Side: Glowing spline visualizer highways and infinite grid floor
    const afterGroup = new THREE.Group();
    scene.add(afterGroup);

    // Glowing network splines
    const isMobile = isLowPerformanceDevice();
    const lineCount = isMobile ? 6 : 28;
    const segments = 45;
    const tunnelGeo = new THREE.BufferGeometry();
    const tunnelPositions = [];

    for (let l = 0; l < lineCount; l++) {
        const radius = Math.random() * 26 + 18;
        const angle = (l / lineCount) * Math.PI * 2;
        
        for (let s = 0; s < segments; s++) {
            const z = (s / segments) * 320 - 160;
            const waveX = Math.sin(s * 0.2) * 3;
            const x = Math.cos(angle) * radius + waveX + 38; // offset right side
            const y = Math.sin(angle) * radius + Math.cos(s * 0.25) * 3;

            tunnelPositions.push(x, y, z);
        }
    }
    tunnelGeo.setAttribute('position', new THREE.Float32BufferAttribute(tunnelPositions, 3));
    const tunnelMat = new THREE.LineBasicMaterial({
        color: 0x00d4ff,
        transparent: true,
        opacity: 0.32,
        blending: THREE.AdditiveBlending
    });
    const tunnelLines = new THREE.LineSegments(tunnelGeo, tunnelMat);
    afterGroup.add(tunnelLines);

    // Interactive high-tech floating chrome shapes
    const afterChromeGroup = new THREE.Group();
    afterGroup.add(afterChromeGroup);
    const afterChromes = [];

    const specChromeMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 1.0,
        roughness: 0.05,
        emissive: 0x002b44
    });

    for (let i = 0; i < (isMobile ? 3 : 8); i++) {
        const geom = new THREE.OctahedronGeometry(Math.random() * 3 + 2);
        const mesh = new THREE.Mesh(geom, specChromeMat);
        mesh.position.set(
            Math.random() * 40 + 20,
            (Math.random() - 0.5) * 60,
            (Math.random() - 0.5) * 100
        );
        afterChromeGroup.add(mesh);
        afterChromes.push({
            mesh: mesh,
            rotSpeed: (Math.random() - 0.5) * 0.015
        });
    }

    // Infinite responsive scrolling grid floor
    const gridHelper = new THREE.GridHelper(300, 25, 0x00d4ff, 0x002b44);
    gridHelper.position.set(38, -35, 0);
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.22;
    afterGroup.add(gridHelper);

    // Glowing growth spline curve
    const curvePoints = [];
    for (let i = 0; i < 11; i++) {
        curvePoints.push(new THREE.Vector3(
            i * 12 + 20,
            Math.pow(i, 1.8) * 0.65 - 20,
            (Math.random() - 0.5) * 15
        ));
    }
    const spline = new THREE.CatmullRomCurve3(curvePoints);
    const splineGeo = new THREE.TubeGeometry(spline, 64, 1.3, 8, false);
    const splineMesh = new THREE.Mesh(splineGeo, new THREE.MeshStandardMaterial({
        color: 0x00d4ff,
        metalness: 1.0,
        roughness: 0.04,
        emissive: 0x003b66
    }));
    afterGroup.add(splineMesh);

    // Scroll trigger animation control mapping
    let scrollVal = { value: 0 };
    gsap.to(scrollVal, {
        value: 1.0,
        scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: true
        }
    });

    // Mouse tilt parallax setup
    let mouseX = 0, mouseY = 0;
    let targetX = 0, targetY = 0;

    window.addEventListener('mousemove', (e) => {
        targetX = (e.clientX - window.innerWidth / 2) * 0.04;
        targetY = (e.clientY - window.innerHeight / 2) * 0.04;
    });

    let time = 0;
    let frameId;

    function animate() {
        frameId = requestAnimationFrame(animate);
        time += 0.0075;

        const scroll = scrollVal.value;

        // Smooth mouse parallax translation
        mouseX += (targetX - mouseX) * 0.05;
        mouseY += (targetY - mouseY) * 0.05;

        // Drive camera into depth tunnel on scroll + tilt parallax
        camera.position.z = 150 - (scroll * 130);
        camera.position.x = Math.sin(time * 0.5) * 1.5 + (mouseX * 0.12);
        camera.position.y = (mouseY * 0.12);
        camera.lookAt(0, 0, 0);

        // 1. BEFORE Shards update: burst apart and disintegrate
        shards.forEach(shard => {
            shard.mesh.rotation.x += shard.rotSpeedX;
            shard.mesh.rotation.y += shard.rotSpeedY;

            const explodeAmt = scroll * 180;
            shard.mesh.position.x = shard.originX - explodeAmt * 1.5;
            shard.mesh.position.y = shard.originY + Math.sin(shard.burstAngle) * explodeAmt;
            shard.mesh.position.z = shard.originZ + Math.cos(shard.burstAngle) * explodeAmt;

            const scale = Math.max(0, 1.0 - scroll * 1.35);
            shard.mesh.scale.set(scale, scale, scale);
        });

        // BEFORE dynamic glitching wires positions
        wires.forEach(wire => {
            const positions = wire.line.geometry.attributes.position.array;
            const points = wire.originalPoints;
            const count = positions.length / 3;
            
            for (let i = 0; i < count; i++) {
                const step = i / count;
                const jitter = (Math.random() - 0.5) * (Math.random() > 0.94 ? 6 : 0.6);
                positions[i * 3 + 1] = wire.yOffset + Math.sin(time * 6 + step * 10) * 3 + jitter;
            }
            wire.line.geometry.attributes.position.needsUpdate = true;
            wire.line.material.opacity = (Math.random() > 0.85 ? 0.35 : 0.08) * Math.max(0, 1.0 - scroll * 1.5);
        });

        // 2. AFTER visualizer elements updates
        tunnelLines.rotation.z = time * 0.05;
        
        // Scroll grid floor backwards representing locomotion travel
        gridHelper.position.z = (time * 25) % 12;

        afterChromes.forEach(item => {
            item.mesh.rotation.x += item.rotSpeed;
            item.mesh.rotation.y += item.rotSpeed;
        });

        splineMesh.rotation.y = Math.sin(time * 0.25) * 0.06;

        // Light intensities
        flickerRedLight.intensity = (4 + Math.sin(time * 12) * 1.5) * Math.max(0, 1.0 - scroll * 1.5);
        blueLight.intensity = 5 + Math.cos(time * 4) * 2;
        goldLight.intensity = 3 + Math.sin(time * 2.5) * 1;

        renderer.render(scene, camera);
    }

    animate();

    ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        onLeave: () => cancelAnimationFrame(frameId),
        onEnterBack: () => {
            cancelAnimationFrame(frameId);
            animate();
        }
    });

    window.addEventListener('resize', () => {
        const w = container3d.offsetWidth;
        const h = container3d.offsetHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    });
}

// ==========================================================================
// 6. Testimonials: Drift space, Parallax hover card tilt & HUD Cycle cycle controls
// ==========================================================================
function initTestimonialsDrift() {
    const container = document.querySelector('.holographic-panels-container');
    const panels = document.querySelectorAll('.holo-memory-panel');
    const backdrop = document.querySelector('.holo-panel-overlay');
    const prevBtn = document.getElementById('prev-testimonial-btn');
    const nextBtn = document.getElementById('next-testimonial-btn');

    if (!container || panels.length === 0 || !backdrop) return;

    // Drifting vectors structure
    const driftData = [];
    panels.forEach((panel, i) => {
        driftData.push({
            el: panel,
            angleX: Math.random() * Math.PI * 2,
            angleY: Math.random() * Math.PI * 2,
            speedX: 0.0025 + Math.random() * 0.003,
            speedY: 0.0025 + Math.random() * 0.003,
            amplitudeX: 16 + Math.random() * 15,
            amplitudeY: 16 + Math.random() * 15,
            baseTop: i === 0 ? 5 : (i === 1 ? 35 : 15),
            baseLeft: i === 0 ? 5 : (i === 1 ? 58 : 32)
        });

        // A. Holographic dynamic frequency sinus visualizer on canvas
        const canvas = panel.querySelector('.panel-visualizer-canvas');
        if (canvas) {
            initPanelVisualizer(canvas, panel);
        }

        // B. Active Parallax Hover Tilt Card effect
        if (window.innerWidth > 768) {
            panel.addEventListener('mousemove', (e) => {
                if (panel.classList.contains('active-panel')) return; // skip if zoomed

                const rect = panel.getBoundingClientRect();
                const px = (e.clientX - rect.left) / rect.width - 0.5; // range -0.5 to 0.5
                const py = (e.clientY - rect.top) / rect.height - 0.5;

                // Tilt card on standard coordinate vectors
                gsap.to(panel, {
                    rotationY: px * 22,
                    rotationX: -py * 22,
                    transformPerspective: 1000,
                    z: 15,
                    duration: 0.4,
                    ease: "power2.out",
                    overwrite: "auto"
                });
            });

            panel.addEventListener('mouseleave', () => {
                if (panel.classList.contains('active-panel')) return;
                
                // Return to baseline drift
                gsap.to(panel, {
                    rotationY: 0,
                    rotationX: 0,
                    z: 0,
                    duration: 0.6,
                    ease: "power2.out",
                    overwrite: "auto"
                });
            });
        }
    });

    let running = true;
    function updateDrift() {
        if (!running) return;

        driftData.forEach(data => {
            if (data.el.classList.contains('active-panel')) return;

            data.angleX += data.speedX;
            data.angleY += data.speedY;

            const tx = Math.sin(data.angleX) * data.amplitudeX;
            const ty = Math.cos(data.angleY) * data.amplitudeY;
            
            // Drift micro rotations
            const rx = Math.sin(data.angleX * 0.65) * 5;
            const ry = Math.cos(data.angleY * 0.65) * 5;

            if (window.innerWidth > 768) {
                // If hovered, don't override the hover tilt GSAP animations
                const activeHover = data.el.matches(':hover');
                if (!activeHover) {
                    data.el.style.transform = `translate3d(${tx}px, ${ty}px, 0px) rotateX(${rx}deg) rotateY(${ry}deg)`;
                }
            } else {
                data.el.style.transform = 'none';
            }
        });

        requestAnimationFrame(updateDrift);
    }

    updateDrift();

    // Zoom/Focus index tracker
    let focusedIndex = -1;

    function zoomPanel(index) {
        if (index < 0 || index >= panels.length) return;

        // Reset current active if any
        closeZoomedPanel(false);

        focusedIndex = index;
        const panel = panels[focusedIndex];

        container.classList.add('panel-opened');
        panel.classList.add('active-panel');
        document.querySelector('.testimonials-ui-wrapper').classList.add('overlay-active');

        // Cinematic zoom center animation via GSAP
        gsap.fromTo(panel, 
            { scale: 0.85, opacity: 0, y: "-40%", x: "-50%" },
            {
                scale: 1,
                opacity: 1,
                x: "-50%",
                y: "-50%",
                duration: 0.6,
                ease: "power3.out",
                onStart: () => {
                    panel.style.transform = 'translate(-50%, -50%) scale(1)';
                }
            }
        );

        // Auto play high-tech visualizer stream
        const video = panel.querySelector('.panel-video-feed');
        if (video) {
            video.src = "https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-screens-and-server-racks-31904-large.mp4";
            video.style.opacity = '0.7';
            video.load();
            const playPromise = video.play();
            if (playPromise !== undefined) {
                playPromise.catch(err => console.log("Autoplay paused:", err));
            }
        }
    }

    function closeZoomedPanel(clearContainerState = true) {
        const active = document.querySelector('.active-panel');
        if (active) {
            active.classList.remove('active-panel');
            
            // Glide old card back into background
            gsap.to(active, {
                x: 0, y: 0, scale: 1, rotationX: 0, rotationY: 0,
                duration: 0.5,
                ease: "power2.out",
                onComplete: () => {
                    active.style.transform = 'none';
                }
            });

            const video = active.querySelector('.panel-video-feed');
            if (video) {
                video.pause();
                video.style.opacity = '0';
                video.src = "";
            }
        }

        if (clearContainerState) {
            focusedIndex = -1;
            container.classList.remove('panel-opened');
            document.querySelector('.testimonials-ui-wrapper').classList.remove('overlay-active');
        }
    }

    // Panel click focus triggers
    panels.forEach((panel, idx) => {
        panel.addEventListener('click', (e) => {
            if (panel.classList.contains('active-panel')) {
                closeZoomedPanel();
                return;
            }
            zoomPanel(idx);
        });
    });

    backdrop.addEventListener('click', () => closeZoomedPanel());

    // C. HUD Navigation controls Previous / Next cycle loops
    if (prevBtn && nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            let nextIdx = focusedIndex + 1;
            if (nextIdx >= panels.length) nextIdx = 0; // wrap loop
            zoomPanel(nextIdx);
        });

        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            let prevIdx = focusedIndex - 1;
            if (prevIdx < 0) prevIdx = panels.length - 1; // wrap loop
            zoomPanel(prevIdx);
        });
    }

    // Ambient floating backdrop particles
    initTestimonialBackgroundParticles();
}

// Submodule: Interactive panel diagnostic frequency waves
function initPanelVisualizer(canvas, panel) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    window.addEventListener('resize', () => {
        if (canvas.offsetWidth > 0) {
            width = canvas.width = canvas.offsetWidth;
            height = canvas.height = canvas.offsetHeight;
        }
    });

    let time = 0;
    function renderWave() {
        time += 0.015;
        ctx.clearRect(0, 0, width, height);

        const isActive = panel.classList.contains('active-panel');

        // Dynamic multi-frequency waves
        ctx.strokeStyle = isActive ? 'rgba(0, 212, 255, 0.45)' : 'rgba(0, 212, 255, 0.16)';
        ctx.lineWidth = 1.5;

        // Wave 1
        ctx.beginPath();
        for (let x = 0; x < width; x++) {
            const y = height / 2 + Math.sin(x * 0.035 + time * 1.6) * (isActive ? 32 : 16) * Math.sin(x * 0.005);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Wave 2
        ctx.strokeStyle = isActive ? 'rgba(0, 212, 255, 0.25)' : 'rgba(0, 212, 255, 0.08)';
        ctx.beginPath();
        for (let x = 0; x < width; x++) {
            const y = height / 2 + Math.cos(x * 0.025 - time * 2.2) * (isActive ? 22 : 11) * Math.sin(x * 0.008);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        if (isActive) {
            ctx.fillStyle = 'rgba(0, 212, 255, 0.06)';
            const barY = Math.sin(time * 0.8) * height / 2 + height / 2;
            ctx.fillRect(0, barY, width, 2);

            // Digital computer code graphics
            ctx.fillStyle = 'rgba(0, 212, 255, 0.35)';
            ctx.font = '7px Courier New';
            ctx.fillText("HOLO STAGE LOCK: ACTIVE", 12, 16);
            ctx.fillText("DIAGNOSTIC: " + (Math.sin(time * 5.2) * 8 + 36).toFixed(1) + " dB", 12, 26);
            ctx.fillText("SYS SCANNING RANGE: OK", 12, 36);
        }

        requestAnimationFrame(renderWave);
    }
    renderWave();
}

// Submodule: Drifting background 3D particles in testimonial section
function initTestimonialBackgroundParticles() {
    const container = document.getElementById('testimonials-3d-canvas');
    if (!container) return;

    const w = container.offsetWidth;
    const h = container.offsetHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 1000);
    camera.position.z = 250;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const isMobile = isLowPerformanceDevice();
    const particleCount = isMobile ? 80 : 380;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 500;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 500;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 500;

        velocities[i * 3] = (Math.random() - 0.5) * 0.15;
        velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.15;
        velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.15;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const texture = createGlowTexture('rgba(0, 212, 255, 0.8)', 32);
    const material = new THREE.PointsMaterial({
        color: 0x00d4ff,
        size: 2.2,
        transparent: true,
        opacity: 0.35,
        map: texture,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    let frameId;
    function animate() {
        frameId = requestAnimationFrame(animate);

        const posAttr = geometry.attributes.position;
        const pArr = posAttr.array;

        for (let i = 0; i < particleCount; i++) {
            pArr[i * 3] += velocities[i * 3];
            pArr[i * 3 + 1] += velocities[i * 3 + 1];
            pArr[i * 3 + 2] += velocities[i * 3 + 2];

            if (pArr[i * 3] < -250 || pArr[i * 3] > 250) velocities[i * 3] *= -1;
            if (pArr[i * 3 + 1] < -250 || pArr[i * 3 + 1] > 250) velocities[i * 3 + 1] *= -1;
            if (pArr[i * 3 + 2] < -250 || pArr[i * 3 + 2] > 250) velocities[i * 3 + 2] *= -1;
        }
        posAttr.needsUpdate = true;

        points.rotation.y += 0.0006;
        points.rotation.x += 0.0003;

        renderer.render(scene, camera);
    }

    animate();

    ScrollTrigger.create({
        trigger: "#about-testimonials",
        start: "top bottom",
        end: "bottom top",
        onLeave: () => cancelAnimationFrame(frameId),
        onEnterBack: () => {
            cancelAnimationFrame(frameId);
            animate();
        }
    });

    window.addEventListener('resize', () => {
        const width = container.offsetWidth;
        const height = container.offsetHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    });
}
