/**
 * Alex Chen - Computer Science & Design Portfolio
 * Interactive Page Controller (Animation & Emerald Edition)
 */

document.addEventListener('DOMContentLoaded', () => {
    initTypewriter();
    initMouseGlow();
    initCardLightingAnd3DTilt();
    initNavigation();
    initScrollReveal();
    initProjectsFilter();
    initDrawers();
    initContactForm();
});

/* ==========================================================================
   Typewriter Loop
   ========================================================================== */
function initTypewriter() {
    const target = document.getElementById('typewriter');
    if (!target) return;

    const phrases = [
        "Interactive User Experiences.",
        "WebGL Graphics Engines.",
        "Generative Creative Code.",
        "Robust Software Architectures."
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            target.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 40;
        } else {
            target.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 80;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typingSpeed = 1500;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 400;
        }

        setTimeout(type, typingSpeed);
    }

    type();
}

/* ==========================================================================
   Mouse-following Ambient Glow
   ========================================================================== */
function initMouseGlow() {
    const mouseGlow = document.getElementById('mouse-glow');
    if (!mouseGlow) return;

    window.addEventListener('mousemove', (e) => {
        mouseGlow.style.opacity = '1';
        mouseGlow.style.left = `${e.clientX}px`;
        mouseGlow.style.top = `${e.clientY}px`;
    });

    window.addEventListener('mouseleave', () => {
        mouseGlow.style.opacity = '0';
    });
}

/* ==========================================================================
   Card Local Coordinate Light Tracking & 3D Magnetic Parallax Tilt
   ========================================================================== */
function initCardLightingAnd3DTilt() {
    const cards = document.querySelectorAll('.glass-card.hover-tilt');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const width = rect.width;
            const height = rect.height;
            
            // Local mouse coordinates relative to card bounds
            const localX = e.clientX - rect.left;
            const localY = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${localX}px`);
            card.style.setProperty('--mouse-y', `${localY}px`);
            
            // 3D Parallax Tilt Math (-0.5 to 0.5 vector)
            const tiltX = (localY / height) - 0.5;
            const tiltY = (localX / width) - 0.5;
            
            // Limit tilt angle to max 7 degrees
            const rotateX = -(tiltX * 7).toFixed(2);
            const rotateY = (tiltY * 7).toFixed(2);
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
        });
        
        card.addEventListener('mouseleave', () => {
            // Smoothly reset transformations on cursor exit
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            card.style.setProperty('--mouse-x', `0px`);
            card.style.setProperty('--mouse-y', `0px`);
        });
    });
}

/* ==========================================================================
   Navigation Scroll Spy & Mobile Menu Toggle
   ========================================================================== */
function initNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');
    const sections = document.querySelectorAll('section');
    const navLinkItems = document.querySelectorAll('.nav-link-item');

    // Mobile Hamburger Menu Trigger
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            navToggle.querySelector('.hamburger').classList.toggle('open');
        });

        navLinks.addEventListener('click', (e) => {
            if (e.target.classList.contains('nav-link-item')) {
                navLinks.classList.remove('open');
                navToggle.querySelector('.hamburger').classList.remove('open');
            }
        });
    }

    // Scroll Spy active navigation state
    window.addEventListener('scroll', () => {
        let currentSection = '';
        const scrollPosition = window.scrollY + 140;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinkItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${currentSection}`) {
                item.classList.add('active');
            }
        });
    });
}

/* ==========================================================================
   Scroll-Reveal Engine (IntersectionObserver API)
   ========================================================================== */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal-element');
    
    const observerOptions = {
        root: null,
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const parentSection = entry.target.closest('section');
                if (parentSection && parentSection.id === 'home') {
                    entry.target.classList.add('revealed');
                } else {
                    entry.target.classList.add('revealed');
                }
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Staggered Ingress sequence for Hero Section on load
    setTimeout(() => {
        const heroReveals = document.querySelectorAll('#home .reveal-element');
        heroReveals.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('revealed');
            }, index * 180);
        });
    }, 100);
}

/* ==========================================================================
   Projects Category Filters
   ========================================================================== */
function initProjectsFilter() {
    const filterButtons = document.querySelectorAll('.bento-filter-container .bento-filter-btn');
    const projectTiles = document.querySelectorAll('.projects-bento .project-tile');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectTiles.forEach(tile => {
                const category = tile.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    tile.style.display = tile.classList.contains('tile-wide') ? 'grid' : 'flex';
                    setTimeout(() => {
                        tile.style.opacity = '1';
                        tile.style.transform = 'translateY(0) scale(1)';
                    }, 50);
                } else {
                    tile.style.opacity = '0';
                    tile.style.transform = 'translateY(20px) scale(0.95)';
                    setTimeout(() => {
                        tile.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

/* ==========================================================================
   Case Study Right Drawer Controls & Data Injection
   ========================================================================== */
const projectCaseStudies = {
    aether3d: {
        title: "Aether3D: Interactive Graphics Engine",
        tags: ["WebGL", "Three.js", "GLSL Shaders", "Vector Mathematics"],
        description: "Aether3D is a browser-based creative coding rendering engine. Built to test GPU shaders, it renders massive fluid particle systems and collision nodes in real-time, letting designers play with dynamic gravity coordinates and vectors directly inside a web browser.",
        role: "Solo Lead Developer & UI Designer",
        tech: "WebGL, Three.js, C++ / GLSL, TypeScript, HTML5 Canvas, Webpack",
        challenges: "Processing 10,000+ physics particles collision points without causing script blocking or frame rate lag on standard mobile viewports.",
        solutions: "Moved coordinates computing from local CPU JavaScript vectors onto the GPU. Written custom fragment and vertex shaders, utilizing Float32Array TypedArrays to stream coordinate vectors directly.",
        outcome: "Achieved a stable 60 FPS visual experience on desktop and mobile web page viewports, with a 70% decrease in processor memory cycles.",
        github: "https://github.com/alexchen-design/aether3d",
        demo: "https://aether3d.example.com"
    },
    neovibe: {
        title: "NeoVibe: Spatial Music Player",
        tags: ["Figma Layouts", "Web Audio API", "React", "Interface Prototyping"],
        description: "NeoVibe is a spatial audio music player. Moving the cursor controls the soundscape: panning ratios and frequency thresholds dynamically shift relative to the cursor's coordinate location inside the bento panel.",
        role: "Interaction UX Designer & Frontend Developer",
        tech: "React, Web Audio API, Figma Components, CSS Variables",
        challenges: "Linking audio nodes state calculations to React UI renders created micro-audio drops and click noises.",
        solutions: "Decoupled audio controllers from component state refreshes. Utilized React useRef bindings, linking user cursor movement coordinates directly to raw audio graph variables.",
        outcome: "Delivered a click-free spatial audio interaction workflow, recognized as an outstanding HCI design project at the department exhibition.",
        github: "https://github.com/alexchen-design/neovibe",
        demo: "https://neovibe.example.com"
    },
    synapse: {
        title: "Synapse: Collaborative Mind Map",
        tags: ["WebSocket API", "Node.js", "Express", "Canvas Rendering"],
        description: "Synapse is a real-time collaborative whiteboarding interface. Teams design mind-map node systems together while a backend AI engine evaluates coordinate connections and suggests additional nodes.",
        role: "Full-Stack Developer",
        tech: "Node.js, WebSocket API, Express Server, HTML5 Canvas, OpenAI Integration",
        challenges: "Sync conflicts when separate users modified identical node positions at the same time.",
        solutions: "Engineered client-side Vector Clock locks, preventing concurrent edits from overlapping and validating board states before broadcasting coordinate packets.",
        outcome: "Supported 20+ concurrent users with latency under 15ms. Awarded 1st place at the university hackathon.",
        github: "https://github.com/alexchen-design/synapse",
        demo: "https://synapse.example.com"
    },
    glowflow: {
        title: "GlowFlow: Vector Flow Visualizer",
        tags: ["Canvas API", "Mathematical Vectors", "Creative Coding"],
        description: "GlowFlow is a creative coding application. It renders fluid flow fields using Perlin noise algorithms, creating colorful trails that curl around user interaction coordinates and click inputs.",
        role: "Solo Creator & Math Modeler",
        tech: "HTML5 Canvas API, Perlin Noise, Vector Math, Vanilla JS",
        challenges: "Managing line canvas resizing on high-DPI (Retina) screens. Lines blurred when browser windows scaled.",
        solutions: "Multiplied canvas context bounds by window.devicePixelRatio, scaling coordinate vectors to preserve crisp pixel structures without hurting rendering speeds.",
        outcome: "Adopted as a visual projection system for various campus media events.",
        github: "https://github.com/alexchen-design/glowflow",
        demo: "https://glowflow.example.com"
    }
};

function initDrawers() {
    const drawerOverlay = document.getElementById('drawer-overlay');
    const drawerClose = document.getElementById('drawer-close');
    const drawerContent = document.getElementById('drawer-content');
    const projectTiles = document.querySelectorAll('.project-tile');

    if (!drawerOverlay || !drawerClose || !drawerContent) return;

    // Open drawer on card click
    projectTiles.forEach(tile => {
        tile.addEventListener('click', () => {
            const projectId = tile.getAttribute('data-project-id');
            const data = projectCaseStudies[projectId];
            if (!data) return;

            // Inject HTML details into drawer content
            drawerContent.innerHTML = `
                <h3 class="drawer-title text-gradient">${data.title}</h3>
                <div class="drawer-meta-list">
                    ${data.tags.map(t => `<span>${t}</span>`).join('')}
                </div>

                <div class="drawer-block">
                    <h4>Case Summary</h4>
                    <p>${data.description}</p>
                </div>

                <div class="drawer-block">
                    <h4>Role & Focus</h4>
                    <p>${data.role}</p>
                </div>

                <div class="drawer-block">
                    <h4>Tech Stack</h4>
                    <p>${data.tech}</p>
                </div>

                <div class="drawer-block">
                    <h4>The Engineering Challenge</h4>
                    <p>${data.challenges}</p>
                </div>

                <div class="drawer-block">
                    <h4>Solutions & Implementation</h4>
                    <p>${data.solutions}</p>
                </div>

                <div class="drawer-block">
                    <h4>Results & Deliverables</h4>
                    <p>${data.outcome}</p>
                </div>

                <div class="drawer-actions">
                    <a href="${data.github}" target="_blank" rel="noopener" class="btn btn-primary">Source Code</a>
                    <a href="${data.demo}" target="_blank" rel="noopener" class="btn btn-secondary">Live Demo</a>
                </div>
            `;

            drawerOverlay.classList.add('open');
            document.body.style.overflow = 'hidden'; // Stop background scroll
        });
    });

    // Close drawer logic
    const closeDrawerFunc = () => {
        drawerOverlay.classList.remove('open');
        document.body.style.overflow = '';
    };

    drawerClose.addEventListener('click', closeDrawerFunc);
    drawerOverlay.addEventListener('click', (e) => {
        if (e.target === drawerOverlay) closeDrawerFunc();
    });

    // Handle escape key close
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawerOverlay.classList.contains('open')) {
            closeDrawerFunc();
        }
    });
}

/* ==========================================================================
   Contact Form Validation & Toast Displays
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contact-form');
    const toast = document.getElementById('custom-toast');

    if (!form || !toast) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        if (name && email && subject && message) {
            // Simulated submission delay
            setTimeout(() => {
                showToast();
                form.reset();
            }, 300);
        }
    });

    function showToast() {
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3500);
    }
}
