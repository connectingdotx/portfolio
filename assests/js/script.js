        // ============================================================
        // DATA
        // ============================================================

        const servicesData = [{
            icon: 'fa-video',
            title: 'Media Production',
            desc: 'High-quality videos, photos, and graphics to showcase your brand and engage your audience.'
        }, {
            icon: 'fa-youtube',
            title: 'YouTube Automation',
            desc: 'Complete YouTube channel management — scripting, editing, uploads to grow your audience.'
        }, {
            icon: 'fa-bullhorn',
            title: 'Digital Marketing',
            desc: 'Comprehensive digital strategies to increase online presence, drive traffic, and generate leads.'
        }, {
            icon: 'fa-share-alt',
            title: 'Social Media Marketing',
            desc: 'Brand visibility, engagement, and sales through content creation, ad campaigns, and management.'
        }, {
            icon: 'fa-paint-brush',
            title: 'Graphic Designing',
            desc: 'Attractive graphics for marketing, branding, and social media needs.'
        }, {
            icon: 'fa-code',
            title: 'Web Development',
            desc: 'Fast, user-friendly websites built to help your business grow online — from design to launch.'
        }, {
            icon: 'fa-cube',
            title: '2D & 3D Animations',
            desc: 'Eye-catching 2D and 3D animations to bring your ideas to life and make your brand stand out.'
        }, {
            icon: 'fa-film',
            title: 'Video Editing',
            desc: 'Professional video editing to make your content polished and engaging for your audience.'
        }, {
            icon: 'fa-search',
            title: 'Search Engine Optimization',
            desc: 'Optimize your website to rank higher, increase organic traffic, and improve online visibility.'
        }, {
            icon: 'fa-print',
            title: 'Printing & Publishing',
            desc: 'Brochures, flyers, banners, and other materials to promote your brand offline.'
        }, {
            icon: 'fa-camera',
            title: 'Photography & Video Shoots',
            desc: 'Professional photo and video shoots to capture high-quality visuals for your business.'
        }, {
            icon: 'fa-pen-fancy',
            title: '2D & 3D Logos',
            desc: 'Unique 2D and 3D logos designed to perfectly represent your brand identity.'
        }];

        const projectsData = [{
            id: 1,
            title: 'E-Commerce Platform',
            description: 'Full-featured online store with Laravel & Vue.js, payment integration, and admin dashboard.',
            category: 'laravel',
            image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
            video: 'https://www.w3schools.com/html/mov_bbb.mp4',
            tech: ['Laravel', 'Vue.js', 'MySQL', 'Tailwind'],
            features: ['Product catalog with filters', 'Secure cart & checkout', 'Multiple payment gateways', 'Order management system', 'Analytics dashboard'],
            links: { demo: '#   ', github: '#' }
        }, {
            id: 2,
            title: 'Fitness Tracker App',
            description: 'Cross-platform mobile application with workout tracking, analytics, and social sharing.',
            category: 'react',
            image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=400&fit=crop',
            video: 'https://www.w3schools.com/html/mov_bbb.mp4',
            tech: ['React Native', 'Firebase', 'Redux'],
            features: ['Workout logging', 'Step counter with GPS', 'Calorie tracking', 'Cloud sync across devices', 'Social leaderboards'],
            links: { demo: '#', github: '#' }
        }, {
            id: 3,
            title: 'AK Voice Studio',
            description: 'AK Voice Studio is a complete voice-over marketplace website created for freelancers and clients to connect and collaborate.',
            category: 'react',
            image: 'assests/images/Akvoice.png',
            video: 'assests/projectvideos/Akvoice.mp4',
            tech: ['React', 'Python'],
            features: ['Real-time updates', 'Team workspaces', 'Task assignments & deadlines', 'Progress tracking', 'File attachments'],
        }, {
            id: 4,
            title: 'Creative Portfolio Builder',
            description: 'Drag-and-drop portfolio builder for creatives and agencies.',
            category: 'react',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
            video: 'https://www.w3schools.com/html/mov_bbb.mp4',
            tech: ['React', 'Node.js', 'MongoDB', 'Tailwind'],
            features: ['Template library', 'Live preview editor', 'Custom domains', 'Built-in analytics', 'SEO optimization'],
            links: { demo: '#', github: '#' }
        }, {
            id: 5,
            title: 'Smart CRM System',
            description: 'Complete customer relationship management for growing businesses.',
            category: 'laravel',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
            video: 'https://www.w3schools.com/html/mov_bbb.mp4',
            tech: ['Laravel', 'Inertia', 'PostgreSQL', 'Vue.js'],
            features: ['Contact management', 'Deal tracking pipeline', 'Email campaign integration', 'Advanced reporting', 'Task automation'],
            links: { demo: '#', github: '#' }
        }, {
            id: 6,
            title: 'HealthMate Wellness App',
            description: 'Comprehensive health and wellness tracking for daily lifestyle.',
            category: 'flutter',
            image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600&h=400&fit=crop',
            video: 'https://www.w3schools.com/html/mov_bbb.mp4',
            tech: ['Flutter', 'BLoC', 'SQLite', 'REST API'],
            features: ['Medication reminders', 'Symptom logger', 'Doctor appointment scheduling', 'Health tips & articles', 'Data export'],
            links: { demo: '#', github: '#' }
        }, {
            id: 7,
            title: 'Corporate Brand Website',
            description: 'Modern corporate website with dynamic content management.',
            category: 'wordpress',
            image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&h=400&fit=crop',
            video: 'https://www.w3schools.com/html/mov_bbb.mp4',
            tech: ['WordPress', 'ACF', 'Sass', 'GSAP'],
            features: ['Custom post types', 'Page builder integration', 'Multi-language support', 'Performance optimized', 'Analytics integration'],
            links: { demo: '#', github: '#' }
        }, {
            id: 8,
            title: 'Social Pulse Dashboard',
            description: 'Real-time social media analytics and engagement dashboard.',
            category: 'react',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
            video: 'https://www.w3schools.com/html/mov_bbb.mp4',
            tech: ['React', 'D3.js', 'Firebase', 'Chart.js'],
            features: ['Live metrics dashboard', 'Interactive charts', 'Export reports (PDF/CSV)', 'Team collaboration tools', 'Custom alerts'],
            links: { demo: '#', github: '#' }
        }, {
            id: 9,
            title: 'EduLearn Platform',
            description: 'Online learning platform with course management and live classes.',
            category: 'laravel',
            image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop',
            video: 'https://www.w3schools.com/html/mov_bbb.mp4',
            tech: ['Laravel', 'Vue.js', 'MySQL', 'WebRTC'],
            features: ['Course creation', 'Live video classes', 'Student progress tracking', 'Quiz & assessment system', 'Certificate generation'],
            links: { demo: '#', github: '#' }
        }, {
            id: 10,
            title: 'Food Delivery App',
            description: 'On-demand food delivery with real-time tracking and payments.',
            category: 'flutter',
            image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop',
            video: 'https://www.w3schools.com/html/mov_bbb.mp4',
            tech: ['Flutter', 'Firebase', 'Google Maps API', 'Stripe'],
            features: ['Restaurant browsing', 'Real-time order tracking', 'Secure payment', 'Push notifications', 'Rating & reviews'],
            links: { demo: '#', github: '#' }
        }, {
            id: 11,
            title: 'Connecting DotX Official',
            description: 'The official digital agency website showcasing services and portfolio.',
            category: 'react',
            image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=600&h=400&fit=crop',
            video: 'https://www.w3schools.com/html/mov_bbb.mp4',
            tech: ['HTML5', 'CSS3', 'JavaScript', 'Custom Theme'],
            features: ['Dark/Light Mode', 'Dynamic Content Generation', 'Responsive Design', 'Smooth Animations'],
            links: { demo: '#', github: '#' }
        }];

        const testimonialsData = [{
            name: 'David Wilson',
            role: 'CEO, TechStart',
            text: 'Connecting DotX transformed my Instagram and sales doubled in just 2 months. Finally, a team that actually delivers!',
            avatar: 'DW'
        }, {
            name: 'Sarah Ahmed',
            role: 'Content Creator',
            text: 'Their video editing skills are top-notch. My YouTube channel grew by 200% in 3 months. Highly recommended!',
            avatar: 'SA'
        }, {
            name: 'Michael Chen',
            role: 'Founder, GrowthLab',
            text: 'Professional, creative, and always on time. CDX built our entire web presence from scratch. Outstanding work.',
            avatar: 'MC'
        }, {
            name: 'Emily Roberts',
            role: 'Marketing Director',
            text: 'The social media campaigns they ran for us generated real ROI. A genuine pleasure to work with this team.',
            avatar: 'ER'
        }, {
            name: 'James Okafor',
            role: 'Small Business Owner',
            text: 'Affordable pricing with premium quality. CDX designed my logo and website — I get compliments every day.',
            avatar: 'JO'
        }, {
            name: 'Priya Sharma',
            role: 'Influencer',
            text: 'From thumbnails to full video production, CDX handles everything. My engagement has never been better.',
            avatar: 'PS'
        }];

        const blogData = [{
            tag: 'Web Development',
            title: 'Why Laravel is the Best PHP Framework in 2025',
            desc: 'Explore the features that make Laravel the top choice for modern web applications.',
            icon: 'fa-code'
        }, {
            tag: 'Social Media',
            title: 'How to Grow Your Instagram Organically',
            desc: 'Actionable tips to boost engagement and reach without paid ads.',
            icon: 'fa-instagram'
        }, {
            tag: 'Video Editing',
            title: 'The Art of YouTube Thumbnails That Click',
            desc: 'Design principles that dramatically increase your click-through rate.',
            icon: 'fa-play-circle'
        }, {
            tag: 'SEO',
            title: 'SEO Trends You Can\'t Ignore in 2025',
            desc: 'Stay ahead with the latest search engine optimization strategies.',
            icon: 'fa-chart-line'
        }];

        // ============================================================
        // RENDER FUNCTIONS
        // ============================================================

        // Services
        const servicesGrid = document.getElementById('servicesGrid');
        if (servicesGrid) {
            servicesData.forEach(s => {
                const card = document.createElement('div');
                card.className = 'service-card fade-in';
                card.innerHTML = `
                    <div class="icon"><i class="fas ${s.icon}"></i></div>
                    <h4>${s.title}</h4>
                    <p>${s.desc}</p>
                  `;
                servicesGrid.appendChild(card);
            });
        }

        // Projects
        const projectsGrid = document.getElementById('projectsGrid');
        let currentFilter = 'all';

        function renderProjects(filter) {
            if (!projectsGrid) return;
            projectsGrid.innerHTML = '';
            const filtered = filter === 'all' ? projectsData : projectsData.filter(p => p.category === filter);
            if (filtered.length === 0) {
                projectsGrid.innerHTML =
                    `<p style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:50px 0;font-size:1.1rem;">No projects found in this category.</p>`;
                return;
            }
            filtered.forEach(p => {
                const card = document.createElement('div');
                card.className = 'project-card';
                card.dataset.category = p.category;
                const iconMap = {
                    wordpress: 'fa-wordpress',
                    flutter: 'fa-mobile-alt',
                    react: 'fa-react',
                    laravel: 'fa-code'
                };
                const icon = iconMap[p.category] || 'fa-folder';
                card.innerHTML = `
                  <div class="card-img">
                    <img src="${p.image}" alt="${p.title}" loading="lazy" />
                    <div class="overlay-badge"><i class="fab ${icon}"></i> ${p.category}</div>
                  </div>
                  <div class="card-body">
                    <h3>${p.title}</h3>
                    <p>${p.description}</p>
                    <div class="tech-tags">${p.tech.map(t => `<span>${t}</span>`).join('')}</div>
                    <div class="card-links">
                      <a href="#" onclick="event.preventDefault();"><i class="fas fa-info-circle"></i> Quick View</a>
                      <a href="${p.links ? p.links.github : '#'}" target="_blank" onclick="event.stopPropagation();"><i class="fab fa-github"></i> GitHub</a>
                    </div>
                  </div>
                `;
                card.addEventListener('click', () => openModal(p));
                projectsGrid.appendChild(card);
            });
        }

        // Filter buttons
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentFilter = btn.dataset.filter;
                renderProjects(currentFilter);
                // Smooth scroll to projects
                document.getElementById('projects').scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        });

        // Initialize projects on load
        if (projectsGrid) {
            renderProjects(currentFilter);
        }

        // Testimonials
        const testimonialsGrid = document.getElementById('testimonialsGrid');
        if (testimonialsGrid) {
            testimonialsData.forEach(t => {
                const card = document.createElement('div');
                card.className = 'testimonial-card fade-in';
                card.innerHTML = `
                    <div class="stars"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div>
                    <blockquote>“${t.text}”</blockquote>
                    <div class="client">
                      <div class="avatar">${t.avatar}</div>
                      <div>
                        <div class="name">${t.name}</div>
                        <div class="role">${t.role}</div>
                      </div>
                    </div>
                  `;
                testimonialsGrid.appendChild(card);
            });
        }

        // Blog
        const blogGrid = document.getElementById('blogGrid');
        if (blogGrid) {
            blogData.forEach(b => {
                const card = document.createElement('div');
                card.className = 'blog-card fade-in';
                card.innerHTML = `
                    <div class="blog-img"><i class="fas ${b.icon}"></i></div>
                    <div class="blog-body">
                      <div class="tag">${b.tag}</div>
                      <h4>${b.title}</h4>
                      <p>${b.desc}</p>
                    </div>
                  `;
                blogGrid.appendChild(card);
            });
        }

        // ============================================================
        // MODAL
        // ============================================================

        const modalOverlay = document.getElementById('projectModal');
        const modalContent = document.getElementById('modalContent');
        const modalClose = document.getElementById('modalClose');

        function openModal(project) {
            modalContent.innerHTML = `
                <div class="modal-img">
                    ${project.video ? `<video src="${project.video}" autoplay loop muted playsinline></video>` : `<img src="${project.image}" alt="${project.title}" />`}
                </div>
                <h2>${project.title}</h2>
                <p style="color:var(--text-secondary);font-size:1.05rem;">${project.description}</p>
                <div class="modal-tech">${project.tech.map(t => `<span>${t}</span>`).join('')}</div>
                <h4 style="margin-top:16px;font-family:var(--font-display);">Key Features</h4>
                <ul class="modal-features">${project.features.map(f => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join('')}</ul>
                <div style="display:flex;gap:16px;margin-top:24px;flex-wrap:wrap;">
                  <a href="${project.links ? project.links.demo : '#'}" target="_blank" class="btn btn-primary btn-sm"><span><i class="fas fa-external-link-alt"></i> Live Demo</span></a>
                  <a href="${project.links ? project.links.github : '#'}" target="_blank" class="btn btn-outline btn-sm"><span><i class="fab fa-github"></i> GitHub</span></a>
                </div>
              `;
            modalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeModal() {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }

        modalClose.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeModal();
        });

        // ============================================================
        // THEME TOGGLE
        // ============================================================

        const themeToggle = document.getElementById('themeToggle');
        const themeIcon = document.getElementById('themeIcon');
        const themeLabel = document.getElementById('themeLabel');

        function getSystemTheme() {
            return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        }

        let currentTheme = localStorage.getItem('cdx-theme');
        if (!currentTheme) {
            currentTheme = getSystemTheme(); // OS auto-detect or default to light
        }
        
        document.documentElement.setAttribute('data-theme', currentTheme);
        updateThemeUI(currentTheme);

        function updateThemeUI(theme) {
            if (themeToggle) {
                themeToggle.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
            }
        }

        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
                document.documentElement.setAttribute('data-theme', next);
                localStorage.setItem('cdx-theme', next);
                updateThemeUI(next);
            });
        }

        // Auto-detect OS theme changes
        if (window.matchMedia) {
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
                if (!localStorage.getItem('cdx-theme')) {
                    const newTheme = e.matches ? 'dark' : 'light';
                    document.documentElement.setAttribute('data-theme', newTheme);
                    updateThemeUI(newTheme);
                }
            });
        }

        // ============================================================
        // MOBILE MENU
        // ============================================================

        const hamburger = document.getElementById('hamburger');
        const navLinks = document.getElementById('navLinks');
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => navLinks.classList.remove('open'));
        });

        // ============================================================
        // ACTIVE NAV LINK SETTER
        // ============================================================

        const navAnchors = navLinks.querySelectorAll('a');
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';

        navAnchors.forEach(a => {
            const href = a.getAttribute('href');
            if (href === currentPath) {
                a.classList.add('active');
            } else {
                a.classList.remove('active');
            }
        });

        // ============================================================
        // SCROLL ANIMATIONS (Intersection Observer)
        // ============================================================

        const fadeEls = document.querySelectorAll('.fade-in');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
        fadeEls.forEach(el => observer.observe(el));

        // ============================================================
        // COUNTER ANIMATION
        // ============================================================

        function animateCounters() {
            const counters = document.querySelectorAll('.stat-item .number');
            counters.forEach(counter => {
                const target = parseInt(counter.dataset.count);
                const duration = 2000;
                const startTime = performance.now();

                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const current = Math.round(eased * target);
                    counter.textContent = current + (target === 98 ? '%' : '+');
                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target + (target === 98 ? '%' : '+');
                    }
                }
                requestAnimationFrame(updateCounter);
            });
        }

        // Trigger counters when about section is visible
        const aboutSection = document.getElementById('about');
        if (aboutSection) {
            const aboutObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCounters();
                        aboutObserver.disconnect();
                    }
                });
            }, { threshold: 0.3 });
            aboutObserver.observe(aboutSection);
        }

        // ============================================================
        // LOADING SCREEN
        // ============================================================

        const hideLoader = () => {
            const loader = document.getElementById('loader');
            if (loader && !loader.classList.contains('hidden')) {
                loader.classList.add('hidden');
                if (typeof renderProjects !== 'undefined') renderProjects('all');
            }
        };

        // Hide loader when DOM is ready, on window load, or fallback timeout
        document.addEventListener('DOMContentLoaded', hideLoader);
        window.addEventListener('load', hideLoader);
        setTimeout(hideLoader, 800);

        // ============================================================
        // CONTACT FORM
        // ============================================================
        
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const inputs = contactForm.querySelectorAll('input, textarea');
                const name = inputs[0] ? inputs[0].value.trim() : '';
                const email = inputs[1] ? inputs[1].value.trim() : '';
                const subject = inputs[2] ? inputs[2].value.trim() : '';
                const message = inputs[3] ? inputs[3].value.trim() : '';
                
                let waText = `Hello Connecting DotX!\n\nI would like to discuss a project.\n\n`;
                if (name) waText += `*Name:* ${name}\n`;
                if (email) waText += `*Email:* ${email}\n`;
                if (subject) waText += `*Subject:* ${subject}\n`;
                if (message) waText += `*Message:* ${message}\n`;
                
                const waUrl = `https://wa.me/923361113689?text=${encodeURIComponent(waText)}`;
                window.open(waUrl, '_blank');
                
                e.target.reset();
            });
        }

        // ============================================================
        // STICKY NAVBAR SHADOW
        // ============================================================

        const navbar = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 30) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // ============================================================
        // PROJECT DETAILS PAGE RENDER
        // ============================================================
        const detailContainer = document.getElementById('projectDetailContainer');
        if (detailContainer) {
            const params = new URLSearchParams(window.location.search);
            const projectId = parseInt(params.get('id'));
            const project = projectsData.find(p => p.id === projectId);
            
            if (project) {
                const iconMap = { wordpress: 'wordpress', flutter: 'mobile-alt', react: 'react', laravel: 'code' };
                const icon = iconMap[project.category] || 'folder';
                
                detailContainer.innerHTML = `
                    <section class="project-detail-hero">
                        <div class="container">
                            <div class="project-detail-header">
                                <div class="badge" style="margin: 0 auto 16px;"><i class="fab fa-${icon}"></i> ${project.category}</div>
                                <h1>${project.title}</h1>
                                <p>${project.description}</p>
                            </div>
                            <div class="project-detail-image">
                                <img src="${project.image}" alt="${project.title}" />
                            </div>
                            <div class="project-detail-content">
                                <div class="project-detail-main">
                                    <h3>Project Overview</h3>
                                    <p>Connecting DotX delivered a complete solution for <strong>${project.title}</strong>, ensuring modern aesthetics, high performance, and seamless user experience. We worked closely with the client to understand their goals and translate them into this robust digital product.</p>
                                    <h3>Key Features</h3>
                                    <ul class="project-detail-features">
                                        ${project.features.map(f => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join('')}
                                    </ul>
                                </div>
                                <div class="project-detail-sidebar">
                                    <h4>Technologies Used</h4>
                                    <div class="sidebar-tags">
                                        ${project.tech.map(t => `<span>${t}</span>`).join('')}
                                    </div>
                                    <h4>Project Links</h4>
                                    <div class="sidebar-links">
                                        <a href="${project.links ? project.links.demo : '#'}" target="_blank" class="btn btn-primary btn-sm" style="display:flex; justify-content:center;"><span><i class="fas fa-external-link-alt"></i> External Demo</span></a>
                                        <a href="${project.links ? project.links.github : '#'}" target="_blank" class="btn btn-outline btn-sm" style="display:flex; justify-content:center;"><span><i class="fab fa-github"></i> GitHub Repo</span></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                `;
            } else {
                detailContainer.innerHTML = `<div class="container" style="padding:200px 0; text-align:center;"><h2>Project Not Found</h2><a href="projects.html" class="btn btn-primary" style="margin-top:20px;">Back to Projects</a></div>`;
            }
        }

        // ============================================================
        // AI CHATBOT WIDGET
        // ============================================================

        const chatToggleBtn = document.getElementById('chatToggleBtn');
        const chatWindow = document.getElementById('chatWindow');
        const chatCloseBtn = document.getElementById('chatCloseBtn');
        const chatForm = document.getElementById('chatForm');
        const chatInput = document.getElementById('chatInput');
        const chatBody = document.getElementById('chatBody');

        if (chatToggleBtn && chatWindow) {
            // Toggle Chat Window
            chatToggleBtn.addEventListener('click', () => {
                chatWindow.classList.toggle('open');
                if (chatWindow.classList.contains('open')) {
                    chatInput.focus();
                }
            });

            // Close Chat Window
            chatCloseBtn.addEventListener('click', () => {
                chatWindow.classList.remove('open');
            });

            // Handle Chat Submission
            chatForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const userText = chatInput.value.trim();
                if (!userText) return;

                // Add User Message
                addMessage(userText, 'user-message');
                chatInput.value = '';

                // Show Typing Indicator
                const typingIndicator = document.createElement('div');
                typingIndicator.className = 'typing-indicator fade-in';
                typingIndicator.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
                chatBody.appendChild(typingIndicator);
                chatBody.scrollTop = chatBody.scrollHeight;

                // Simulate Bot Response
                setTimeout(() => {
                    chatBody.removeChild(typingIndicator);
                    const botResponse = getBotResponse(userText);
                    addMessage(botResponse, 'bot-message');
                }, 1500);
            });

            function addMessage(text, className) {
                const msgDiv = document.createElement('div');
                msgDiv.className = `message ${className}`;
                msgDiv.textContent = text;
                chatBody.appendChild(msgDiv);
                chatBody.scrollTop = chatBody.scrollHeight;
            }

            function getBotResponse(input) {
                const lowerInput = input.toLowerCase();
                if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
                    return "Hello! How can I assist you with your digital needs today?";
                } else if (lowerInput.includes('service') || lowerInput.includes('what do you do')) {
                    return "We offer a wide range of services including Web Development, Video Editing, Digital Marketing, and YouTube Automation. Which one are you interested in?";
                } else if (lowerInput.includes('pricing') || lowerInput.includes('cost')) {
                    return "Our pricing is tailored to your specific needs. Please leave your email or go to our Contact page to get a custom quote!";
                } else if (lowerInput.includes('contact') || lowerInput.includes('email')) {
                    return "You can reach us at info@connectingdotx.com or call us at +92 336 1113689.";
                } else {
                    return "Thanks for reaching out! I'm still learning, but one of our human experts will get back to you soon if you leave your contact info.";
                }
            }
        }
