// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initCursor();
    initParticles();
    initTypewriter();
    initThemeToggle();
    initMobileMenu();
    initNavLinks();
    initSkillBars();
    initStatsCounter();
    initProjectFilter();
    initContactForm();
    initScrollReveal();
    initDownloadResume();
});

// ===== LOADER =====
function initLoader() {
    const loader = document.querySelector('.loader-wrapper');
    
    setTimeout(() => {
        loader.classList.add('fade-out');
    }, 1500);
}

// ===== CUSTOM CURSOR =====
function initCursor() {
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');

    if (!cursor || !follower) return;

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        follower.style.left = e.clientX + 'px';
        follower.style.top = e.clientY + 'px';
    });

    const hoverElements = document.querySelectorAll('a, button, .btn, .project-card, .achievement-card, .social-icon, .filter-btn');
    
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(1.5)';
            follower.style.transform = 'scale(1.5)';
            follower.style.borderColor = 'var(--primary)';
        });

        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            follower.style.transform = 'scale(1)';
            follower.style.borderColor = 'var(--primary)';
        });
    });
}

// ===== PARTICLES.JS =====
function initParticles() {
    if (typeof particlesJS === 'undefined') return;

    particlesJS('particles-js', {
        particles: {
            number: {
                value: 80,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: '#00b7ff'
            },
            shape: {
                type: 'circle'
            },
            opacity: {
                value: 0.5,
                random: false,
                anim: {
                    enable: false
                }
            },
            size: {
                value: 3,
                random: true,
                anim: {
                    enable: false
                }
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: '#00b7ff',
                opacity: 0.4,
                width: 1
            },
            move: {
                enable: true,
                speed: 2,
                direction: 'none',
                random: false,
                straight: false,
                out_mode: 'out',
                bounce: false
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: {
                    enable: true,
                    mode: 'grab'
                },
                onclick: {
                    enable: true,
                    mode: 'push'
                },
                resize: true
            },
            modes: {
                grab: {
                    distance: 140,
                    line_linked: {
                        opacity: 1
                    }
                },
                push: {
                    particles_nb: 4
                }
            }
        },
        retina_detect: true
    });
}

// ===== TYPEWRITER EFFECT =====
function initTypewriter() {
    const typedText = document.querySelector('.typed-text');
    if (!typedText) return;

    const words = ['Java Developer','Full Stack Developer','Cloud &Cybersecurity enthusiast', 'Web Developer', 'Problem Solver'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typedText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typedText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(type, 2000);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(type, 500);
        } else {
            setTimeout(type, isDeleting ? 50 : 100);
        }
    }

    type();
}

// ===== THEME TOGGLE =====
function initThemeToggle() {
    const toggle = document.querySelector('.theme-toggle');
    const icon = toggle.querySelector('i');
    
    toggle.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        
        if (document.body.classList.contains('light-theme')) {
            icon.className = 'fa-solid fa-sun';
        } else {
            icon.className = 'fa-solid fa-moon';
        }
    });
}

// ===== MOBILE MENU =====
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (!hamburger) return;

    // Create mobile menu
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'mobile-menu';
    
    // Copy links to mobile menu
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        const clone = link.cloneNode(true);
        clone.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            hamburger.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
        mobileMenu.appendChild(clone);
    });
    
    document.body.appendChild(mobileMenu);

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
    });
}

// ===== NAVIGATION LINKS =====
function initNavLinks() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const navHeight = document.querySelector('.navbar').offsetHeight;
            
            if (pageYOffset >= sectionTop - navHeight - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            
            if (target) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== SKILL BARS =====
function initSkillBars() {
    const skillBars = document.querySelectorAll('.progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progress = entry.target.getAttribute('data-progress');
                entry.target.style.width = progress + '%';
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => observer.observe(bar));
}

// ===== STATISTICS COUNTER =====
function initStatsCounter() {
    const stats = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                let count = 0;
                const duration = 2000;
                const increment = target / (duration / 16);

                const timer = setInterval(() => {
                    count += increment;
                    if (count >= target) {
                        entry.target.textContent = target;
                        clearInterval(timer);
                    } else {
                        entry.target.textContent = Math.floor(count);
                    }
                }, 16);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));
}

// ===== PROJECT FILTER =====
function initProjectFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Filter projects
            const filter = btn.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.classList.remove('hide');
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });
}

// ===== CONTACT FORM =====
function initContactForm() {
    const form = document.getElementById('contact-form');
    const modal = document.getElementById('success-modal');
    const closeBtn = document.querySelector('.close-modal');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validate form
        let isValid = true;
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');

        // Name validation
        if (name.value.trim() === '') {
            showError(name, 'Name is required');
            isValid = false;
        } else {
            removeError(name);
        }

        // Email validation
        if (email.value.trim() === '') {
            showError(email, 'Email is required');
            isValid = false;
        } else if (!isValidEmail(email.value)) {
            showError(email, 'Please enter a valid email');
            isValid = false;
        } else {
            removeError(email);
        }

        // Message validation
        if (message.value.trim() === '') {
            showError(message, 'Message is required');
            isValid = false;
        } else if (message.value.trim().length < 10) {
            showError(message, 'Message must be at least 10 characters');
            isValid = false;
        } else {
            removeError(message);
        }

        if (isValid) {
            // Show loading state
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;

            // Simulate form submission
            setTimeout(() => {
                // Show success modal
                modal.classList.add('show');
                document.body.style.overflow = 'hidden';

                // Reset form
                form.reset();
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1500);
        }
    });

    // Close modal
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });
}

// Helper functions for form validation
function showError(input, message) {
    const formGroup = input.parentElement;
    formGroup.classList.add('error');
    const errorMessage = formGroup.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.textContent = message;
    }
}

function removeError(input) {
    const formGroup = input.parentElement;
    formGroup.classList.remove('error');
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100,
            easing: 'ease-in-out'
        });
    }
}

// ===== DOWNLOAD RESUME =====
function initDownloadResume() {
    const downloadBtn = document.getElementById('download-resume');
    
    if (downloadBtn) {
        downloadBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Create a dummy PDF (replace with actual resume)
            const element = document.createElement('a');
            element.href = '#'; // Replace with actual resume URL
            element.download = 'Kanishga_Resume.pdf';
            
            // Show notification
            showNotification('Resume download started!', 'success');
        });
    }
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);

    // Add styles for notification
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: var(--card-bg);
            backdrop-filter: blur(10px);
            border: 1px solid var(--glass-border);
            border-radius: 10px;
            padding: 1rem 2rem;
            display: flex;
            align-items: center;
            gap: 1rem;
            transform: translateX(200%);
            transition: transform 0.3s ease;
            z-index: 10000;
            box-shadow: var(--shadow);
        }

        .notification.show {
            transform: translateX(0);
        }

        .notification.success i {
            color: #00ff88;
        }

        .notification.error i {
            color: #ff4444;
        }
    `;
    document.head.appendChild(style);

    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ===== SMOOTH SCROLL FOR ALL LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ===== ACTIVE SECTION HIGHLIGHT =====
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-menu a');
    
    let current = '';
    const navHeight = document.querySelector('.navbar').offsetHeight;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - navHeight - 100;
        const sectionBottom = sectionTop + section.offsetHeight;
        
        if (pageYOffset >= sectionTop && pageYOffset < sectionBottom) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});
// ===== CERTIFICATES DATA =====
const certificatesData = [
    // Cloud Computing Certificates
    {
        id: 1,
        title: "Google Cloud Associate Engineer",
        description: "Certified Associate Cloud Engineer with expertise in GCP services",
        image: "https://images.credly.com/size/680x680/images/1aa38026-5e9d-45f5-becc-288601568ad5/image.png",
        category: "cloud",
        date: "2024",
        issuer: "Google Cloud",
        badge: "Professional",
        link: "#"
    },
    {
        id: 2,
        title: "AWS Cloud Practitioner",
        description: "Foundational understanding of AWS cloud concepts and services",
        image: "https://images.credly.com/size/680x680/images/1aa38026-5e9d-45f5-becc-288601568ad5/image.png",
        category: "cloud",
        date: "2023",
        issuer: "Amazon Web Services",
        badge: "Foundational",
        link: "#"
    },
    {
        id: 3,
        title: "21 Google Cloud Badges",
        description: "Completed 21 skill badges in various GCP technologies",
        image: "https://media.licdn.com/dms/image/v2/D5622AQGUBX1DVSp--g/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1711301405440?e=1750896000&v=beta&t=dDpMqZgyWtt7wELNOd7huSh_TLGRfMz5mRfmlEDTONc",
        category: "cloud",
        date: "2023-2024",
        issuer: "Google Cloud",
        badge: "21 Badges",
        link: "#"
    },
    
    // Development Certificates
    {
        id: 4,
        title: "Full Stack Web Development",
        description: "Complete web development bootcamp with MERN stack",
        image: "https://media.licdn.com/dms/image/v2/D5622AQGcQANh0oi8Rw/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1726570467912?e=1750896000&v=beta&t=0Q4WxNkAw_yrHN6tr6jz2JemW5ppo_LuUI3YQZxfAxk",
        category: "development",
        date: "2024",
        issuer: "Udemy",
        badge: "Advanced",
        link: "#"
    },
    {
        id: 5,
        title: "Java Programming Masterclass",
        description: "Comprehensive Java programming certification covering core and advanced concepts",
        image: "https://media.licdn.com/dms/image/v2/D5622AQE-7WKzJsEjsA/feedshare-shrink_800/feedshare-shrink_800/0/1723822774491?e=1750896000&v=beta&t=jQ7F0bD_CofaJr6tF8dUFRJefYg4PJ9XkLpWAUd357A",
        category: "development",
        date: "2023",
        issuer: "Oracle",
        badge: "Professional",
        link: "#"
    },
    {
        id: 6,
        title: "React.js Certification",
        description: "Advanced React.js development with hooks and context",
        image: "https://media.licdn.com/dms/image/v2/D5622AQFoXM-Z2kDv5g/feedshare-shrink_1280/feedshare-shrink_1280/0/1729519461766?e=1750896000&v=beta&t=M44cGWib0NANxOeFzArhfDExFhh2-nOTS1WZWjFtRIk",
        category: "development",
        date: "2024",
        issuer: "Meta",
        badge: "Advanced",
        link: "#"
    },
    
    // AI & Data Science Certificates
    {
        id: 7,
        title: "Machine Learning Specialization",
        description: "Comprehensive ML course covering supervised and unsupervised learning",
        image: "https://media.licdn.com/dms/image/v2/D5622AQGucefJGtKBHQ/feedshare-shrink_1280/feedshare-shrink_1280/0/1729519462069?e=1750896000&v=beta&t=ZK4XfbN_-vfDdzN3m9WXHasWpBhDmtXUr4_mPkGPQXo",
        category: "ai",
        date: "2024",
        issuer: "Stanford Online",
        badge: "Specialization",
        link: "#"
    },
    {
        id: 8,
        title: "Data Science Professional",
        description: "IBM Data Science Professional Certificate",
        image: "d:\\all certificates\\all certificates\\IBM CYBERSECURITY.jpg",
        category: "ai",
        date: "2023",
        issuer: "IBM",
        badge: "Professional",
        link: "#"
    },
    {
        id: 9,
        title: "Deep Learning Specialization",
        description: "Advanced deep learning concepts and applications",
        image: "d:\\all certificates\\New folder\\WhatsApp Image 2026-02-12 at 6.03.30 PM.jpeg",
        category: "ai",
        date: "2024",
        issuer: "DeepLearning.AI",
        badge: "Advanced",
        link: "#"
    },
    
    // Internship Certificates
    {
        id: 10,
        title: "Accenture Internship",
        description: "Technology internship focusing on cloud solutions",
        image: "https://media.licdn.com/dms/image/v2/D5622AQEGh1sdqfPfLQ/feedshare-shrink_2048_1536/B56ZWkKrBmGoAo-/0/1742216016962?e=1750896000&v=beta&t=gUk8a8GaOAx677unewoDp0aaU4CKORWejCJCyDw8Cdg",
        category: "internship",
        date: "2024",
        issuer: "Accenture",
        badge: "Certificate",
        link: "#"
    },
    {
        id: 11,
        title: "Deloitte Cybersecurity",
        description: "Virtual internship in cybersecurity fundamentals",
        image: "d:\\all certificates\\all certificates\\IBM CYBERSECURITY FUNDAMENTALS.jpg",
        category: "internship",
        date: "2023",
        issuer: "Deloitte",
        badge: "Certificate",
        link: "#"
    },
    {
        id: 12,
        title: "TechnoHacks Internship",
        description: "Web development internship with real-world projects",
        image: "https://media.licdn.com/dms/image/v2/D5622AQFktkgfcxuwRQ/feedshare-shrink_1280/B56ZRIzvA_GQAk-/0/1736388312187?e=1750896000&v=beta&t=v7SzMnbruMo8AnIvJ0x0OkJtrbMiRWCgz9voiVS1U24",
        category: "internship",
        date: "2024",
        issuer: "TechnoHacks",
        badge: "Certificate",
        link: "#"
    },
    
    // Additional Certificates
    {
        id: 13,
        title: "C Programming Certificate",
        description: "Advanced C programming and memory management",
        image: "d:\\CERTIFICATES PROTFOLIO\\1703174151948.jpg",
        category: "development",
        date: "2023",
        issuer: "Coursera",
        badge: "Advanced",
        link: "#"
    },
    {
        id: 14,
        title: "Python for Data Science",
        description: "Data analysis and visualization with Python",
        image: "d:\\CERTIFICATES PROTFOLIO\\1709820785941.jpg",
        category: "ai",
        date: "2023",
        issuer: "IBM",
        badge: "Intermediate",
        link: "#"
    },
    {
        id: 15,
        title: "Power BI Certification",
        description: "Business intelligence and data visualization",
        image: "https://media.licdn.com/dms/image/v2/D5622AQETtF-TIuDO9Q/feedshare-shrink_1280/feedshare-shrink_1280/0/1729519462834?e=1750896000&v=beta&t=xGbTHjW4V-oqDV9ZVJuAk1jRLZWEKiFmaktM89Veqxk",
        category: "ai",
        date: "2024",
        issuer: "Microsoft",
        badge: "Professional",
        link: "#"
    }
];

// ===== INITIALIZE CERTIFICATES =====
function initCertificates() {
    loadCertificates();
    initCertificateFilters();
    initCertificateModal();
    initViewAllButton();
}

// ===== LOAD CERTIFICATES =====
function loadCertificates() {
    const gallery = document.getElementById('cert-gallery');
    if (!gallery) return;

    // Show skeleton loading
    showSkeletonLoader(gallery);

    // Simulate loading delay
    setTimeout(() => {
        gallery.innerHTML = '';
        
        certificatesData.forEach((cert, index) => {
            const certItem = createCertificateElement(cert, index);
            gallery.appendChild(certItem);
        });

        // Reinitialize AOS for new elements
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    }, 1000);
}

// ===== CREATE CERTIFICATE ELEMENT =====
function createCertificateElement(cert, index) {
    const certDiv = document.createElement('div');
    certDiv.className = `cert-item ${cert.category}`;
    certDiv.setAttribute('data-category', cert.category);
    certDiv.setAttribute('data-aos', 'fade-up');
    certDiv.setAttribute('data-aos-delay', (index * 50).toString());

    certDiv.innerHTML = `
        <div class="cert-item-inner">
            <div class="cert-item-img">
                <img src="${cert.image}" alt="${cert.title}" loading="lazy">
                <div class="cert-item-overlay">
                    <span class="cert-tooltip">Click to view</span>
                </div>
            </div>
            <div class="cert-item-content">
                <h3>${cert.title}</h3>
                <p>${cert.description}</p>
                <div class="cert-item-footer">
                    <span class="cert-item-date">
                        <i class="fa-regular fa-calendar"></i> ${cert.date}
                    </span>
                    <span class="cert-item-issuer">${cert.issuer}</span>
                </div>
            </div>
            <span class="cert-item-badge">${cert.badge}</span>
        </div>
    `;

    // Add click event to open modal
    certDiv.addEventListener('click', () => {
        openCertificateModal(cert);
    });

    return certDiv;
}

// ===== SHOW SKELETON LOADER =====
function showSkeletonLoader(gallery) {
    gallery.innerHTML = '';
    
    for (let i = 0; i < 6; i++) {
        const skeleton = document.createElement('div');
        skeleton.className = 'cert-skeleton';
        skeleton.innerHTML = `
            <div class="cert-skeleton-img"></div>
            <div class="cert-skeleton-content">
                <div class="cert-skeleton-line"></div>
                <div class="cert-skeleton-line"></div>
                <div class="cert-skeleton-line" style="width: 60%;"></div>
            </div>
        `;
        gallery.appendChild(skeleton);
    }
}

// ===== CERTIFICATE FILTERS =====
function initCertificateFilters() {
    const filterBtns = document.querySelectorAll('.category-btn');
    const certItems = document.querySelectorAll('.cert-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Filter certificates
            const filter = btn.getAttribute('data-category');
            
            certItems.forEach(item => {
                if (filter === 'all' || item.classList.contains(filter)) {
                    item.classList.remove('hide');
                    // Add animation
                    item.style.animation = 'fadeInUp 0.6s ease forwards';
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });
}

// ===== CERTIFICATE MODAL =====
function initCertificateModal() {
    // Create modal element if it doesn't exist
    if (!document.querySelector('.cert-modal')) {
        const modal = document.createElement('div');
        modal.className = 'cert-modal';
        modal.id = 'cert-modal';
        modal.innerHTML = `
            <div class="cert-modal-content">
                <span class="cert-modal-close">&times;</span>
                <img src="" alt="" class="cert-modal-img" id="modal-img">
                <div class="cert-modal-info">
                    <h3 id="modal-title"></h3>
                    <p id="modal-description"></p>
                    <div class="cert-modal-details">
                        <span class="cert-modal-detail">
                            <i class="fa-regular fa-calendar"></i>
                            <span id="modal-date"></span>
                        </span>
                        <span class="cert-modal-detail">
                            <i class="fa-regular fa-building"></i>
                            <span id="modal-issuer"></span>
                        </span>
                    </div>
                    <span class="cert-modal-badge" id="modal-badge"></span>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        // Close modal functionality
        const closeBtn = modal.querySelector('.cert-modal-close');
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        });

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('show');
                document.body.style.overflow = 'auto';
            }
        });
    }
}

function openCertificateModal(cert) {
    const modal = document.getElementById('cert-modal');
    if (!modal) return;

    document.getElementById('modal-img').src = cert.image;
    document.getElementById('modal-title').textContent = cert.title;
    document.getElementById('modal-description').textContent = cert.description;
    document.getElementById('modal-date').textContent = cert.date;
    document.getElementById('modal-issuer').textContent = cert.issuer;
    document.getElementById('modal-badge').textContent = cert.badge;

    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// ===== VIEW ALL CERTIFICATES BUTTON =====
function initViewAllButton() {
    const viewAllBtn = document.getElementById('view-all-certs');
    
    if (viewAllBtn) {
        viewAllBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Scroll to certificates section
            const certSection = document.getElementById('certificates');
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = certSection.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // Show all certificates
            const allBtn = document.querySelector('[data-category="all"]');
            if (allBtn) {
                allBtn.click();
            }

            // Show notification
            showNotification('Showing all certificates', 'success');
        });
    }
}

// ===== CERTIFICATE DOWNLOAD FUNCTION =====
function downloadCertificate(cert) {
    // Create a dummy download link (replace with actual certificate PDF)
    const link = document.createElement('a');
    link.href = cert.image;
    link.download = `${cert.title}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showNotification('Certificate download started!', 'success');
}

// ===== SHARE CERTIFICATE FUNCTION =====
function shareCertificate(cert) {
    if (navigator.share) {
        navigator.share({
            title: cert.title,
            text: cert.description,
            url: cert.link
        }).then(() => {
            showNotification('Shared successfully!', 'success');
        }).catch(() => {
            showNotification('Sharing cancelled', 'error');
        });
    } else {
        // Fallback
        navigator.clipboard.writeText(cert.link).then(() => {
            showNotification('Link copied to clipboard!', 'success');
        });
    }
}

// Add this to your DOMContentLoaded event listener
document.addEventListener('DOMContentLoaded', () => {
    // ... existing initialization code ...
    initCertificates();
});
// ===== SKILLS TABS FUNCTIONALITY =====
function initSkillsTabs() {
    const tabs = document.querySelectorAll('.skill-tab');
    const contents = document.querySelectorAll('.skills-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');

            // Hide all content
            contents.forEach(content => content.classList.remove('active'));

            // Show selected content
            const tabId = tab.getAttribute('data-tab');
            if (tabId === 'technical') {
                document.getElementById('technical-skills').classList.add('active');
            } else if (tabId === 'soft') {
                document.getElementById('soft-skills').classList.add('active');
            } else if (tabId === 'cloud') {
                document.getElementById('cloud-skills').classList.add('active');
            } else if (tabId === 'ai') {
                document.getElementById('ai-skills').classList.add('active');
            }

            // Animate skill bars
            animateSkillBars();
        });
    });
}

// ===== ANIMATE SKILL BARS =====
function animateSkillBars() {
    const progressBars = document.querySelectorAll('.skill-progress .progress, .cloud-progress .progress');
    
    progressBars.forEach(bar => {
        const level = bar.getAttribute('data-level');
        if (level) {
            bar.style.width = level + '%';
        }
    });
}

// ===== SKILL CARDS INTERACTION =====
function initSkillCards() {
    const skillCards = document.querySelectorAll('.skill-card');
    
    skillCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const details = card.querySelector('.skill-details');
            if (details) {
                details.style.maxHeight = details.scrollHeight + 'px';
            }
        });

        card.addEventListener('mouseleave', () => {
            const details = card.querySelector('.skill-details');
            if (details) {
                details.style.maxHeight = '0';
            }
        });
    });
}

// ===== SKILL PROGRESS OBSERVER =====
function observeSkillBars() {
    const progressBars = document.querySelectorAll('.skill-progress .progress, .cloud-progress .progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const level = entry.target.getAttribute('data-level');
                if (level) {
                    entry.target.style.width = level + '%';
                }
            }
        });
    }, { threshold: 0.5 });

    progressBars.forEach(bar => observer.observe(bar));
}

// ===== SOFT SKILLS ANIMATION =====
function initSoftSkills() {
    const softCards = document.querySelectorAll('.soft-skill-card');
    
    softCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const dots = card.querySelectorAll('.level-dot');
            dots.forEach((dot, index) => {
                setTimeout(() => {
                    dot.style.transform = 'scale(1.2)';
                    setTimeout(() => {
                        dot.style.transform = 'scale(1)';
                    }, 200);
                }, index * 100);
            });
        });
    });
}

// ===== SKILLS COUNTER ANIMATION =====
function animateSkillsCounters() {
    const counters = document.querySelectorAll('.overview-content h3');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.textContent);
                let count = 0;
                const duration = 2000;
                const increment = target / (duration / 16);

                const timer = setInterval(() => {
                    count += increment;
                    if (count >= target) {
                        entry.target.textContent = target + (entry.target.textContent.includes('+') ? '+' : '');
                        clearInterval(timer);
                    } else {
                        entry.target.textContent = Math.floor(count) + (entry.target.textContent.includes('+') ? '+' : '');
                    }
                }, 16);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// Add these to your DOMContentLoaded event listener
document.addEventListener('DOMContentLoaded', () => {
    // ... existing initialization code ...
    initSkillsTabs();
    initSkillCards();
    observeSkillBars();
    initSoftSkills();
    animateSkillsCounters();
});
// ===== PROJECT FILTERING =====
function initProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.project-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    // Add animation
                    item.style.animation = 'none';
                    item.offsetHeight; // Trigger reflow
                    item.style.animation = 'slideInUp 0.6s ease forwards';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// ===== PROJECT CARD INTERACTIONS =====
function initProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(-10px)';
        });
    });
}

// ===== PROJECT STATS COUNTER =====
function initProjectStats() {
    const statNumbers = document.querySelectorAll('.stat-content h3');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.textContent);
                let count = 0;
                const duration = 2000;
                const increment = target / (duration / 16);

                const timer = setInterval(() => {
                    count += increment;
                    if (count >= target) {
                        entry.target.textContent = target + (entry.target.textContent.includes('+') ? '+' : '');
                        clearInterval(timer);
                    } else {
                        entry.target.textContent = Math.floor(count) + (entry.target.textContent.includes('+') ? '+' : '');
                    }
                }, 16);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => observer.observe(stat));
}

// Initialize all project functions
document.addEventListener('DOMContentLoaded', () => {
    initProjectFilters();
    initProjectCards();
    initProjectStats();
});
// ===== HORIZONTAL SCROLLING PROJECTS =====
function initHorizontalScroll() {
    const carousel = document.getElementById('projectsCarousel');
    const scrollLeftBtn = document.getElementById('scrollLeft');
    const scrollRightBtn = document.getElementById('scrollRight');
    const scrollIndicator = document.getElementById('scrollIndicator');
    const carouselItems = document.querySelectorAll('.carousel-item');

    if (!carousel) return;

    // Update scroll indicator
    function updateScrollIndicator() {
        const scrollWidth = carousel.scrollWidth - carousel.clientWidth;
        const scrollPosition = carousel.scrollLeft;
        const scrollPercentage = (scrollPosition / scrollWidth) * 100;
        
        if (scrollIndicator) {
            scrollIndicator.style.width = scrollPercentage + '%';
        }

        // Update active states
        carouselItems.forEach(item => {
            const rect = item.getBoundingClientRect();
            const carouselRect = carousel.getBoundingClientRect();
            
            if (rect.left >= carouselRect.left - 100 && rect.left <= carouselRect.left + 200) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Update button states
        if (scrollLeftBtn) {
            scrollLeftBtn.disabled = scrollPosition <= 0;
        }
        if (scrollRightBtn) {
            scrollRightBtn.disabled = scrollPosition >= scrollWidth - 5;
        }
    }

    // Scroll left
    if (scrollLeftBtn) {
        scrollLeftBtn.addEventListener('click', () => {
            const itemWidth = carouselItems[0]?.offsetWidth || 400;
            const gap = 32; // 2rem gap
            carousel.scrollBy({
                left: -(itemWidth + gap),
                behavior: 'smooth'
            });
        });
    }

    // Scroll right
    if (scrollRightBtn) {
        scrollRightBtn.addEventListener('click', () => {
            const itemWidth = carouselItems[0]?.offsetWidth || 400;
            const gap = 32; // 2rem gap
            carousel.scrollBy({
                left: itemWidth + gap,
                behavior: 'smooth'
            });
        });
    }

    // Update indicator on scroll
    carousel.addEventListener('scroll', updateScrollIndicator);
    window.addEventListener('resize', updateScrollIndicator);

    // Initial update
    setTimeout(updateScrollIndicator, 100);

    // Touch events for mobile
    let isDown = false;
    let startX;
    let scrollLeft;

    carousel.addEventListener('mousedown', (e) => {
        isDown = true;
        carousel.style.cursor = 'grabbing';
        startX = e.pageX - carousel.offsetLeft;
        scrollLeft = carousel.scrollLeft;
    });

    carousel.addEventListener('mouseleave', () => {
        isDown = false;
        carousel.style.cursor = 'grab';
    });

    carousel.addEventListener('mouseup', () => {
        isDown = false;
        carousel.style.cursor = 'grab';
    });

    carousel.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - carousel.offsetLeft;
        const walk = (x - startX) * 2; // Scroll speed
        carousel.scrollLeft = scrollLeft - walk;
    });

    // Auto-scroll hint
    let autoScrollInterval;
    let hasUserInteracted = false;

    function startAutoScroll() {
        if (hasUserInteracted) return;
        
        autoScrollInterval = setInterval(() => {
            if (!hasUserInteracted && carousel) {
                const itemWidth = carouselItems[0]?.offsetWidth || 400;
                const gap = 32;
                const maxScroll = carousel.scrollWidth - carousel.clientWidth;
                
                if (carousel.scrollLeft >= maxScroll - 10) {
                    carousel.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    carousel.scrollBy({ left: itemWidth + gap, behavior: 'smooth' });
                }
            }
        }, 5000);
    }

    function stopAutoScroll() {
        hasUserInteracted = true;
        clearInterval(autoScrollInterval);
    }

    // Stop auto-scroll on user interaction
    carousel.addEventListener('mousedown', stopAutoScroll);
    carousel.addEventListener('touchstart', stopAutoScroll);
    scrollLeftBtn?.addEventListener('click', stopAutoScroll);
    scrollRightBtn?.addEventListener('click', stopAutoScroll);

    // Start auto-scroll after 3 seconds
    setTimeout(startAutoScroll, 3000);
}

// ===== PROJECT FILTERING FOR CAROUSEL =====
function initCarouselFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const carouselItems = document.querySelectorAll('.carousel-item');
    const carousel = document.getElementById('projectsCarousel');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            // Reset carousel position
            if (carousel) {
                carousel.scrollTo({ left: 0, behavior: 'smooth' });
            }

            // Filter items with animation
            carouselItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeIn 0.5s ease forwards';
                } else {
                    item.style.animation = 'fadeOut 0.5s ease forwards';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 400);
                }
            });
        });
    });
}

// Add these animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: scale(0.9);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }

    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: scale(1);
        }
        to {
            opacity: 0;
            transform: scale(0.9);
        }
    }
`;
document.head.appendChild(style);

// Initialize carousel functions
document.addEventListener('DOMContentLoaded', () => {
    initHorizontalScroll();
    initCarouselFilters();
    initProjectStats(); // Your existing stats function
});

// ===== ACHIEVEMENTS SECTION INTERACTIVITY =====
function initAchievementsPremium() {
    initAchievementParticles();
    initStatsCounter();
    initAchievementFilters();
    initLightbox();
    initViewMoreButton();
}

// Particles.js for background
function initAchievementParticles() {
    if (typeof particlesJS === 'undefined') return;

    particlesJS('achievement-particles', {
        particles: {
            number: {
                value: 50,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: ['#00d4ff', '#ffd700', '#9333ea', '#00ff88']
            },
            shape: {
                type: 'circle'
            },
            opacity: {
                value: 0.3,
                random: true,
                anim: {
                    enable: true,
                    speed: 1,
                    opacity_min: 0.1,
                    sync: false
                }
            },
            size: {
                value: 3,
                random: true,
                anim: {
                    enable: true,
                    speed: 2,
                    size_min: 0.5,
                    sync: false
                }
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: '#00d4ff',
                opacity: 0.2,
                width: 1
            },
            move: {
                enable: true,
                speed: 1,
                direction: 'none',
                random: true,
                straight: false,
                out_mode: 'out',
                bounce: false
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: {
                    enable: true,
                    mode: 'grab'
                },
                onclick: {
                    enable: true,
                    mode: 'push'
                },
                resize: true
            },
            modes: {
                grab: {
                    distance: 140,
                    line_linked: {
                        opacity: 0.5
                    }
                },
                push: {
                    particles_nb: 4
                }
            }
        },
        retina_detect: true
    });
}

// Stats Counter Animation
function initStatsCounter() {
    const stats = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                let count = 0;
                const duration = 2000;
                const increment = target / (duration / 16);

                const timer = setInterval(() => {
                    count += increment;
                    if (count >= target) {
                        entry.target.textContent = target;
                        clearInterval(timer);
                    } else {
                        entry.target.textContent = Math.floor(count);
                    }
                }, 16);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));
}

// Achievement Filters
function initAchievementFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn-premium');
    const achievementCards = document.querySelectorAll('.achievement-card-premium');
    const featuredCards = document.querySelectorAll('.featured-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            // Filter regular cards
            achievementCards.forEach(card => {
                const categories = card.getAttribute('data-category');
                if (filter === 'all' || categories.includes(filter)) {
                    card.classList.remove('hide');
                    card.style.animation = 'slideInUp 0.6s ease forwards';
                } else {
                    card.classList.add('hide');
                }
            });

            // Filter featured cards
            featuredCards.forEach(card => {
                const categories = card.getAttribute('data-category');
                if (filter === 'all' || categories.includes(filter)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Lightbox Functionality
function initLightbox() {
    const lightbox = document.getElementById('achievementLightbox');
    const closeBtn = document.querySelector('.lightbox-close');
    const cards = document.querySelectorAll('.achievement-card-premium, .featured-card');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDescription = document.getElementById('lightboxDescription');
    const lightboxOrg = document.getElementById('lightboxOrg');
    const lightboxYear = document.getElementById('lightboxYear');
    const lightboxBadge = document.getElementById('lightboxBadge');

    cards.forEach(card => {
        card.addEventListener('click', () => {
            const image = card.querySelector('.card-image, .featured-image');
            const title = card.querySelector('h4, h3').textContent;
            const org = card.querySelector('.card-org, .featured-org').textContent;
            const year = card.querySelector('.card-year, .featured-year').textContent.replace('📅', '').trim();
            const badge = card.querySelector('.card-impact, .featured-impact').textContent;

            lightboxImage.src = image?.src || 'https://via.placeholder.com/800x600/1a1a1a/00d4ff?text=Award+Photo';
            lightboxTitle.textContent = title;
            lightboxDescription.textContent = 'Achievement photo will be uploaded soon.';
            lightboxOrg.textContent = org;
            lightboxYear.textContent = year;
            lightboxBadge.textContent = badge;

            lightbox.classList.add('show');
            document.body.style.overflow = 'hidden';
        });
    });

    closeBtn.addEventListener('click', () => {
        lightbox.classList.remove('show');
        document.body.style.overflow = 'auto';
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });
}

// View More Button
function initViewMoreButton() {
    const viewMoreBtn = document.getElementById('viewMoreAchievements');
    const grid = document.querySelector('.achievements-grid-premium');
    let isExpanded = false;

    viewMoreBtn.addEventListener('click', () => {
        if (!isExpanded) {
            // Show all hidden cards
            const hiddenCards = document.querySelectorAll('.achievement-card-premium.hide');
            hiddenCards.forEach(card => {
                card.classList.remove('hide');
                card.style.animation = 'slideInUp 0.6s ease forwards';
            });
            viewMoreBtn.innerHTML = '<i class="fa-solid fa-eye"></i> Show Less';
        } else {
            // Reapply current filter
            const activeFilter = document.querySelector('.filter-btn-premium.active');
            if (activeFilter) {
                activeFilter.click();
            }
            viewMoreBtn.innerHTML = '<i class="fa-solid fa-trophy"></i> View All Achievements';
        }
        isExpanded = !isExpanded;
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', initAchievementsPremium);

// ===== CINEMATIC CERTIFICATIONS SHOWCASE =====
(function() {
    'use strict';
    
    // Configuration
    const CONFIG = {
        entranceDuration: 2000, // 2 seconds total
        darkFlashDuration: 300,
        typewriterSpeed: 100,
        scrambleFrames: 60,
        countUpDuration: 1000
    };
    
    // Certificate Data - You can replace with your actual certificates
    const certificateData = {
        column1: [ // Programming Languages
            { title: 'Java Programming Masterclass', org: 'Oracle University', year: '2024', id: 'ORC-JAVA-001', badge: 'Programming', featured: true },
            { title: 'Python for Data Science', org: 'IBM', year: '2024', id: 'IBM-PY-089', badge: 'Programming', featured: false },
            { title: 'Advanced C++ Programming', org: 'Coursera', year: '2023', id: 'COURSERA-CPP-045', badge: 'Programming', featured: false },
            { title: 'C Programming Essentials', org: 'Cisco', year: '2023', id: 'CISCO-C-112', badge: 'Programming', featured: false },
            { title: 'JavaScript Algorithms', org: 'freeCodeCamp', year: '2024', id: 'FCC-JS-067', badge: 'Programming', featured: false }
        ],
        column2: [ // Cloud
            { title: 'Google Cloud Associate Engineer', org: 'Google Cloud', year: '2024', id: 'GCP-AE-021', badge: 'Cloud', featured: false },
            { title: 'AWS Cloud Practitioner', org: 'Amazon Web Services', year: '2024', id: 'AWS-CP-156', badge: 'Cloud', featured: true },
            { title: 'Microsoft Azure Fundamentals', org: 'Microsoft', year: '2023', id: 'MS-AZ-089', badge: 'Cloud', featured: false },
            { title: 'Docker Certified Associate', org: 'Docker Inc.', year: '2024', id: 'DOCKER-034', badge: 'Cloud', featured: false }
        ],
        column3: [ // Web Development
            { title: 'Full Stack Web Development', org: 'Udemy', year: '2024', id: 'UDEMY-FS-112', badge: 'Web Dev', featured: false },
            { title: 'Advanced React Development', org: 'Meta', year: '2024', id: 'META-REACT-045', badge: 'Web Dev', featured: true },
            { title: 'Node.js Mastery', org: 'Node.js Foundation', year: '2023', id: 'NODE-078', badge: 'Web Dev', featured: false },
            { title: 'HTML5 & CSS3 Masterclass', org: 'freeCodeCamp', year: '2023', id: 'FCC-WEB-089', badge: 'Web Dev', featured: false }
        ],
        column4: [ // CS Fundamentals
            { title: 'Data Structures & Algorithms', org: 'Stanford Online', year: '2024', id: 'STAN-DSA-056', badge: 'Core CS', featured: false },
            { title: 'Operating Systems Fundamentals', org: 'MIT OpenCourseWare', year: '2023', id: 'MIT-OS-089', badge: 'Core CS', featured: true },
            { title: 'Computer Networks', org: 'Cisco', year: '2024', id: 'CISCO-NET-112', badge: 'Core CS', featured: false },
            { title: 'Database Management Systems', org: 'Oracle University', year: '2023', id: 'ORC-DB-045', badge: 'Core CS', featured: false }
        ],
        column5: [ // Cybersecurity
            { title: 'CompTIA Security+', org: 'CompTIA', year: '2024', id: 'COMPTIA-SEC-089', badge: 'Cyber', featured: false },
            { title: 'Certified Ethical Hacker', org: 'EC-Council', year: '2024', id: 'ECC-CEH-034', badge: 'Cyber', featured: true },
            { title: 'CISSP Certification', org: 'ISC²', year: '2023', id: 'ISC2-CISSP-067', badge: 'Cyber', featured: false },
            { title: 'Network Security Fundamentals', org: 'Cisco', year: '2024', id: 'CISCO-NS-112', badge: 'Cyber', featured: false }
        ],
        column6: [ // Skill Badges
            { title: 'LeetCode 600+ Problems', org: 'LeetCode', year: '2024', id: 'LC-600-2024', badge: 'Badges', featured: false },
            { title: '21 Google Cloud Badges', org: 'Google Cloud', year: '2024', id: 'GCP-21-2024', badge: 'Badges', featured: true },
            { title: 'SkillRack 1500+ Problems', org: 'SkillRack', year: '2024', id: 'SR-1500-2024', badge: 'Badges', featured: false },
            { title: 'HackerRank 6★ Problem Solving', org: 'HackerRank', year: '2024', id: 'HR-6STAR-2024', badge: 'Badges', featured: false }
        ]
    };

    // Initialize on page load
    document.addEventListener('DOMContentLoaded', init);

    function init() {
        populateCertificates();
        setupEntranceAnimation();
        setupHoverEffects();
        setupLightbox();
        setupScrollObserver();
    }

    // Populate columns with certificate cards
    function populateCertificates() {
        for (let i = 1; i <= 6; i++) {
            const column = document.getElementById(`column${i}-content`);
            if (!column) continue;
            
            const data = certificateData[`column${i}`];
            if (!data) continue;
            
            // Clear existing content
            column.innerHTML = '';
            
            // Add cards (original + duplicate for seamless loop)
            const cards = [...data, ...data]; // Duplicate for seamless scrolling
            
            cards.forEach((cert, index) => {
                const card = createCertificateCard(cert, i);
                column.appendChild(card);
            });
        }
    }

    function createCertificateCard(cert, columnIndex) {
        const accentColors = {
            1: '#F7DF1E',
            2: '#FF9900',
            3: '#00D4FF',
            4: '#00E676',
            5: '#FF1744',
            6: '#FFD700'
        };
        
        const card = document.createElement('div');
        card.className = 'cert-card';
        card.setAttribute('data-accent', accentColors[columnIndex]);
        card.setAttribute('data-featured', cert.featured ? 'true' : 'false');
        
        // Use placeholder images - you can replace with actual certificate images
        const imageUrl = `https://via.placeholder.com/400x300/1a1a1a/${accentColors[columnIndex].substring(1)}?text=${encodeURIComponent(cert.title.substring(0, 15))}`;
        
        card.innerHTML = `
            <img src="${imageUrl}" alt="${cert.title}" loading="lazy">
            <div class="card-overlay">
                <div class="card-title">${cert.title}</div>
                <div class="card-detail"><i class="fas fa-building"></i> ${cert.org}</div>
                <div class="card-detail"><i class="fas fa-calendar"></i> ${cert.year}</div>
                <div class="card-detail"><i class="fas fa-key"></i> ${cert.id}</div>
                <span class="card-badge">${cert.badge}</span>
                <button class="view-cert-btn">View Certificate →</button>
            </div>
            <div class="shimmer-effect ${columnIndex === 6 ? 'gold-shimmer' : ''}"></div>
            ${cert.featured ? '<div class="featured-badge">FEATURED</div>' : ''}
            ${cert.featured ? '<div class="gold-particles"></div>' : ''}
        `;
        
        // Add featured particles if needed
        if (cert.featured) {
            const particles = card.querySelector('.gold-particles');
            for (let i = 0; i < 10; i++) {
                const particle = document.createElement('span');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 2 + 's';
                particle.style.animationDuration = 2 + Math.random() * 2 + 's';
                particles.appendChild(particle);
            }
        }
        
        return card;
    }

    // Entrance Animation Sequence
    function setupEntranceAnimation() {
        const section = document.querySelector('.certifications-cinema');
        const darkFlash = document.getElementById('darkFlash');
        const title = document.getElementById('typewriterTitle');
        const subtitle = document.getElementById('cinemaSubtitle');
        const columns = document.querySelectorAll('.cert-column');
        const stats = document.querySelectorAll('.stat-number');
        const columnsWrapper = document.querySelector('.columns-wrapper');
        
        // Original title text
        const titleText = 'Certifications & Credentials';
        
        // Intersection Observer to trigger animation
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !section.hasAttribute('data-animated')) {
                    section.setAttribute('data-animated', 'true');
                    playEntrance();
                }
            });
        }, { threshold: 0.3 });
        
        observer.observe(section);
        
        function playEntrance() {
            // Step 1: Dark Flash
            darkFlash.classList.add('active');
            
            setTimeout(() => {
                darkFlash.classList.remove('active');
            }, CONFIG.darkFlashDuration);
            
            // Step 2: Typewriter Effect
            setTimeout(() => {
                typeWriter(title, titleText, 0);
            }, 400);
            
            // Step 3: Show header
            setTimeout(() => {
                document.querySelector('.cinema-header').classList.add('visible');
            }, 800);
            
            // Step 4: Stats Scramble
            setTimeout(() => {
                animateStatsWithScramble(stats);
            }, 1200);
            
            // Step 5: Cascade Columns
            setTimeout(() => {
                columnsWrapper.classList.add('visible');
                
                columns.forEach((column, index) => {
                    setTimeout(() => {
                        column.classList.add('visible');
                        
                        // Flash accent color
                        const accent = column.getAttribute('data-accent');
                        column.style.boxShadow = `0 0 50px ${accent}`;
                        
                        setTimeout(() => {
                            column.style.boxShadow = '';
                        }, 300);
                        
                    }, 100 * index);
                });
            }, 1600);
            
            // Step 6: Start scrolling after entrance
            setTimeout(() => {
                startColumnScrolling();
            }, 2000);
        }
    }

    function typeWriter(element, text, index) {
        if (index < text.length) {
            element.textContent = text.substring(0, index + 1);
            
            // Add cursor
            const cursor = document.createElement('span');
            cursor.className = 'typewriter-cursor';
            element.appendChild(cursor);
            
            setTimeout(() => {
                typeWriter(element, text, index + 1);
            }, CONFIG.typewriterSpeed);
        } else {
            // Remove cursor after typing
            const cursor = element.querySelector('.typewriter-cursor');
            if (cursor) cursor.remove();
        }
    }

    function animateStatsWithScramble(stats) {
        stats.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            let frame = 0;
            
            const scrambleInterval = setInterval(() => {
                if (frame < CONFIG.scrambleFrames) {
                    const scrambleValue = Math.floor(Math.random() * target * 1.5);
                    stat.textContent = scrambleValue;
                    frame++;
                } else {
                    clearInterval(scrambleInterval);
                    smoothCountUp(stat, target);
                }
            }, 16);
        });
    }

    function smoothCountUp(element, target) {
        let current = 0;
        const increment = target / 50;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 20);
    }

    function startColumnScrolling() {
        const columns = document.querySelectorAll('.cert-column');
        
        columns.forEach(column => {
            const speed = column.getAttribute('data-speed');
            const content = column.querySelector('.column-content');
            
            if (content && speed) {
                // Use translateY animation for seamless scrolling
                const cards = content.children;
                const cardHeight = cards.length ? cards[0].offsetHeight + 15 : 220; // Card height + gap
                const totalHeight = cardHeight * (cards.length / 2); // Half because we duplicated
                
                // Create keyframes animation
                const style = document.createElement('style');
                style.textContent = `
                    @keyframes scrollColumn${column.dataset.column} {
                        0% { transform: translateY(0); }
                        100% { transform: translateY(-${totalHeight}px); }
                    }
                `;
                document.head.appendChild(style);
                
                content.style.animation = `scrollColumn${column.dataset.column} ${speed}s linear infinite`;
            }
        });
    }

    // Hover Effects
    function setupHoverEffects() {
        const columns = document.querySelectorAll('.cert-column');
        const cards = document.querySelectorAll('.cert-card');
        
        // Column hover effects
        columns.forEach(column => {
            column.addEventListener('mouseenter', () => {
                // Freeze this column's scroll
                const content = column.querySelector('.column-content');
                if (content) {
                    content.style.animationPlayState = 'paused';
                }
                
                // Dim other columns
                columns.forEach(col => {
                    if (col !== column) {
                        col.style.opacity = '0.4';
                        col.style.filter = 'blur(1px)';
                    }
                });
                
                // Brighten hovered column
                column.style.opacity = '1';
                column.style.filter = 'brightness(1.2)';
            });
            
            column.addEventListener('mouseleave', () => {
                // Resume scroll
                const content = column.querySelector('.column-content');
                if (content) {
                    content.style.animationPlayState = 'running';
                }
                
                // Restore all columns
                columns.forEach(col => {
                    col.style.opacity = '1';
                    col.style.filter = 'none';
                });
            });
        });
        
        // Card hover effects
        cards.forEach(card => {
            let rippleTimeout;
            
            card.addEventListener('mouseenter', (e) => {
                // Scale card
                card.style.transform = 'scale(1.08)';
                card.style.zIndex = '20';
                
                // Speed up border rotation
                card.style.setProperty('--animation-speed', '1s');
                
                // Ripple effect
                const ripple = document.createElement('div');
                ripple.className = 'card-ripple';
                card.appendChild(ripple);
                
                rippleTimeout = setTimeout(() => {
                    ripple.remove();
                }, 500);
            });
            
            card.addEventListener('mouseleave', () => {
                // Reset styles
                card.style.transform = 'scale(1)';
                card.style.zIndex = '1';
                card.style.setProperty('--animation-speed', '3s');
                
                if (rippleTimeout) {
                    clearTimeout(rippleTimeout);
                }
                
                // Remove ripple if exists
                const ripple = card.querySelector('.card-ripple');
                if (ripple) ripple.remove();
            });
            
            // View certificate button click
            const viewBtn = card.querySelector('.view-cert-btn');
            if (viewBtn) {
                viewBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    openLightbox(card);
                });
            }
        });
    }

    // Lightbox
    function setupLightbox() {
        const lightbox = document.getElementById('certLightbox');
        const closeBtn = document.querySelector('.lightbox-close');
        const overlay = document.querySelector('.lightbox-overlay');
        
        if (closeBtn) {
            closeBtn.addEventListener('click', closeLightbox);
        }
        
        if (overlay) {
            overlay.addEventListener('click', closeLightbox);
        }
        
        // Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('show')) {
                closeLightbox();
            }
        });
        
        function closeLightbox() {
            const image = document.querySelector('.lightbox-image');
            
            image.style.transform = 'scale(0.3)';
            image.style.opacity = '0';
            
            setTimeout(() => {
                lightbox.classList.remove('show');
                document.body.style.overflow = 'auto';
            }, 300);
        }
    }

    function openLightbox(card) {
        const lightbox = document.getElementById('certLightbox');
        const image = document.getElementById('lightboxImage');
        const title = document.getElementById('lightboxTitle');
        const org = document.getElementById('lightboxOrg');
        const year = document.getElementById('lightboxYear');
        const id = document.getElementById('lightboxId');
        const badge = document.getElementById('lightboxBadge');
        
        // Get card data
        const cardImg = card.querySelector('img').src;
        const cardTitle = card.querySelector('.card-title').textContent;
        const cardOrg = card.querySelector('.card-detail').textContent.replace('🏛 ', '');
        const cardYear = card.querySelectorAll('.card-detail')[1].textContent.replace('📅 ', '');
        const cardId = card.querySelectorAll('.card-detail')[2].textContent.replace('🔑 ', '');
        const cardBadge = card.querySelector('.card-badge').textContent;
        
        // Set lightbox content
        image.src = cardImg;
        title.textContent = cardTitle;
        org.textContent = cardOrg;
        year.textContent = cardYear;
        id.textContent = cardId;
        badge.textContent = cardBadge;
        
        // Show lightbox with animation
        lightbox.classList.add('show');
        document.body.style.overflow = 'hidden';
        
        // Animate image
        image.style.transform = 'scale(0.3)';
        image.style.opacity = '0';
        
        setTimeout(() => {
            image.style.transform = 'scale(1)';
            image.style.opacity = '1';
        }, 50);
    }

    // Scroll Observer for entrance
    function setupScrollObserver() {
        const section = document.querySelector('.certifications-cinema');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !section.hasAttribute('data-animated')) {
                    // Will be handled by entrance animation
                }
            });
        }, { threshold: 0.3 });
        
        if (section) {
            observer.observe(section);
        }
    }

    // Mobile touch support
    function setupMobileTouch() {
        let touchStartY = 0;
        let touchedCard = null;
        let tapCount = 0;
        let tapTimer;
        
        document.addEventListener('touchstart', (e) => {
            touchStartY = e.touches[0].clientY;
            
            // Check if touching a card
            const card = e.target.closest('.cert-card');
            if (card) {
                touchedCard = card;
                
                // Handle double tap for lightbox
                tapCount++;
                
                if (tapCount === 1) {
                    // First tap: freeze and show details
                    const column = card.closest('.cert-column');
                    const content = column.querySelector('.column-content');
                    if (content) {
                        content.style.animationPlayState = 'paused';
                    }
                    
                    // Show overlay
                    const overlay = card.querySelector('.card-overlay');
                    if (overlay) {
                        overlay.style.bottom = '0';
                    }
                    
                    tapTimer = setTimeout(() => {
                        tapCount = 0;
                    }, 300);
                    
                } else if (tapCount === 2) {
                    // Second tap: open lightbox
                    clearTimeout(tapTimer);
                    tapCount = 0;
                    
                    openLightbox(card);
                }
            }
        });
        
        document.addEventListener('touchend', (e) => {
            const touchEndY = e.changedTouches[0].clientY;
            const deltaY = touchEndY - touchStartY;
            
            // If significant scroll, allow manual scrolling
            if (Math.abs(deltaY) > 20) {
                if (touchedCard) {
                    const column = touchedCard.closest('.cert-column');
                    const content = column.querySelector('.column-content');
                    if (content) {
                        content.style.animationPlayState = 'paused';
                        
                        setTimeout(() => {
                            content.style.animationPlayState = 'running';
                        }, 1000);
                    }
                }
            }
        });
        
        // Tap outside to dismiss
        document.addEventListener('touchstart', (e) => {
            if (!e.target.closest('.cert-card') && !e.target.closest('.cert-lightbox')) {
                // Hide all overlays
                document.querySelectorAll('.card-overlay').forEach(overlay => {
                    overlay.style.bottom = '-100%';
                });
                
                // Resume all columns
                document.querySelectorAll('.column-content').forEach(content => {
                    content.style.animationPlayState = 'running';
                });
                
                // Close lightbox if open
                const lightbox = document.getElementById('certLightbox');
                if (lightbox.classList.contains('show')) {
                    closeLightbox();
                }
            }
        });
    }

    // Call mobile setup
    setupMobileTouch();
})();
// ===== CINEMATIC CERTIFICATIONS JAVASCRIPT =====
document.addEventListener('DOMContentLoaded', function() {
    initCertificateRows();
    initLightbox();
    initTouchInteractions();
    createParticles();
});

// Certificate Data from your LinkedIn URLs
const certificateData = {

    programming: [
        { 
            url: 'Images/1703174151948.jpg', 
            title: 'C Programming', 
            org: 'Solo Learn', 
            date: '2023', 
            badge: 'Professional' 
        },
        { 
            url: 'Images/1703174151948.jpg', 
            title: 'Python', 
            org: 'Solo Learn', 
            date: '2023', 
            badge: 'Professional' 
        },

        { 
            url: 'Images/New folder/Screenshot 2025-04-04 223628.png', 
            title: 'C++ Programming', 
            org: 'Solo Learn', 
            date: '2023', 
            badge: 'Advanced' 
        },
        { 
            url: 'Images/1721987720325.jpg', 
            title: 'Java ', 
            org: 'Solo Learn', 
            date: '2024', 
            badge: 'Professional' 
        },
        { 
            url: 'Images/1722076568803.jpg', 
            title: 'Data Structure in C ', 
            org: 'Coursera', 
            date: '2023', 
            badge: 'Professional' 
        },
        { 
            url: 'Images/1731566690509.jpg', 
            title: 'Programming Language Certificates', 
            org: 'Simpli learn', 
            date: '2024', 
            badge: 'Advanced' 
        },
        { 
            url: 'Images/1726570467912.jpg', 
            title: 'Java Programming For bigineers ', 
            org: 'Simpli learn', 
            date: '2024', 
            badge: 'Advanced' 
        },
      {
            url:'Images/1726570753699.jpg',
            title: 'OOP Concepts', 
            org: 'University of Helsinki', 
            date: '2024', 
            badge: 'Advanced' 
        }
    ],

    webdev: [
        { 
            url: 'Images/New folder/Screenshot 2025-03-31 125626.png', 
            title: 'HTML5', 
            org: 'Mozilla', 
            date: '2024', 
            badge: 'Professional' 
        },
        { 
            url: 'Images/New folder/Screenshot 2025-03-31 110955.png', 
            title: 'CSS', 
            org: 'Simplilearn', 
            date: '2024', 
            badge: 'Advanced' 
        },
        { 
            url:'Images/New folder/WhatsApp Image 2026-04-06 at 9.27.46 PM.jpeg',
            title: 'JavaScript', 
            org: 'Meta', 
            date: '2023', 
            badge: 'Professional' 
        },
         { 
            url:'Images/WhatsApp Image 2026-02-12 at 6.03.29 PM (1).jpeg',
            title: 'SQL', 
            org: 'Meta', 
            date: '2023', 
            badge: 'Professional' 
        }
    ],

    cloud: [
        { 
            url: 'Images/WhatsApp Image 2024-07-22 at 19.06.07_02138837 - Copy.jpg', 
            title: 'AWS Cloud Operations ', 
            org: 'Google', 
            date: '2024', 
            badge: 'Professional' 
        },
        { 
            url: 'Images/WhatsApp Image 2024-07-22 at 19.06.07_02138837.jpg',
            title: 'AWS cloud Foundation', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        },
        { 
            url: 'Images/Achievements/1716043533319.jpg', 
            title: 'AWS cloud Operation Badge', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        },
        { 
            url: 'Images/Achievements/1716043533319.jpg', 
            title: 'AWS cloud Foundation Badge', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        },
        { 
            url: 'Images/New folder/Screenshot 2025-04-04 223628.png', 
            title: 'Cloud Network', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        },
        { 
            url: 'Images/New folder/Screenshot 2025-03-31 131739.png', 
            title: 'ML API ON Google Cloud', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        },
       
        { 
            url: 'Images/New folder/Screenshot 2025-03-31 140345 - Copy.png', 
            title: 'Cloud Computing Fundamentals', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        },
        { 
            url: 'Images/New folder/Screenshot 2025-03-31 181251.png', 
            title: 'Gemini For Data Scientist', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        },
         
         { 
            url: 'Images/Achievements/1743267351138.jpg', 
            title: 'Manage Kubernetes in Google Cloud', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        },
         { 
            url: 'Images/Achievements/1729519462834.jpg', 
            title: 'Basics of Google Cloud Compute', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        },
         { 
            url: 'Images/Achievements/1729519462069.jpg', 
            title: 'Prompt Design in Vertex', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        },
         { 
            url: 'Images/Achievements/1729519462040.jpg', 
            title: 'Networking Fundamentals in Google Cloud', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        },
         { 
            url: 'Images/Achievements/1729519461766.jpg', 
            title: 'Image with Cloud Vision', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        },
         { 
            url: 'Images/New folder/1729519462003.jpg', 
            title: 'Cloud Functions 3 ways ', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        },
        
         { 
            url: 'Images/New folder/1729519462879.jpg', 
            title: 'Get started with dataplex', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        },
         { 
            url: 'Images/New folder/1729519462902.jpg', 
            title: 'App Engine : 3 Ways', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        },
         { 
            url: 'Images/New folder/1729519462929.jpg', 
            title: 'Get Started with Looker', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        },
         { 
            url: 'Images/New folder/1729519463026.jpg', 
            title: 'Get Satrted with PUB/SUB', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        },
         { 
            url: 'Images/New folder/1729519463056.jpg', 
            title: 'Cloud Speech 3 ways', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        },
         { 
            url: 'Images/New folder/1729519463231.jpg', 
            title: ' cloud Storage', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        },
       
         { 
            url: 'Images/New folder/1729519463231.jpg', 
            title: 'Google Workspace Tools', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        },
         { 
            url: 'Images/New folder/1729519463467.jpg', 
            title: 'GenAi apps with Gemini and Starlit', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        },
         { 
            url: 'Images/New folder/1729519463490.jpg', 
            title: 'Get Started with API Gateway', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        },
    ],

    badges: [
        { 
            url: 'c:/Users/kanishga.s/Downloads/Screenshot_5-4-2026_205155_www.skillrack.com.jpeg', 
            title: 'Java  Badge', 
            org: 'Skillrack', 
            date: '2024', 
            badge: 'Skill Badge' 
        },
        { 
            url: 'c:/Users/kanishga.s/Downloads/Screenshot_5-4-2026_205217_www.skillrack.com.jpeg', 
            title: 'C programming Hands On Badge', 
            org: 'Skillrack', 
            date: '2024', 
            badge: 'Skill Badge' 
        },
        { 
            url: 'c:/Users/kanishga.s/Downloads/Screenshot_5-4-2026_205232_www.skillrack.com.jpeg', 
            title: 'Java 50 very Easy Badge', 
            org: 'Skillrack', 
            date: '2024', 
            badge: 'Skill Badge' 
        },
        { 
            url: 'c:/Users/kanishga.s/Downloads/Screenshot_5-4-2026_205248_www.skillrack.com.jpeg', 
            title: 'SQL Basics', 
            org: 'Skillrack', 
            date: '2024', 
            badge: 'Skill Badge' 
        },
        { 
            url: 'c:/Users/kanishga.s/Downloads/Screenshot_5-4-2026_20533_www.skillrack.com.jpeg', 
            title: 'Bronze Medal 100 Badge', 
            org: 'Skillrack', 
            date: '2024', 
            badge: 'Skill Badge' 
        },
        { 
            url: 'c:/Users/kanishga.s/Downloads/Screenshot_5-4-2026_205340_www.skillrack.com.jpeg', 
            title: 'C 50 very Easy Badge', 
            org: 'Skillrack', 
            date: '2024', 
            badge: 'Skill Badge' 
        },
        { 
            url: 'd:/all certificates/all certificates/skillrack string.jpg', 
            title: 'C string Badge', 
            org: 'Skillrack', 
            date: '2024', 
            badge: 'Skill Badge' 
        },
        { 
            url: 'd:/all certificates/all certificates/skillrack python.jpg', 
            title: 'Python easy challenge Badge', 
            org: 'Skillrack', 
            date: '2024', 
            badge: 'Skill Badge' 
        },
        { 
            url: 'd:/all certificates/all certificates/skillrack nested loops.jpg', 
            title: 'C loops  Badge', 
            org: 'Skillrack', 
            date: '2024', 
            badge: 'Skill Badge' 
        },
        { 
            url: 'd:/all certificates/all certificates/skillrack nested if else.jpg', 
            title: 'C nested if Badge', 
            org: 'Skillrack', 
            date: '2024', 
            badge: 'Skill Badge' 
        },
        { 
            url: 'd:/all certificates/all certificates/skillrack matrix.jpg', 
            title: 'C matrix Badge', 
            org: 'Skillrack', 
            date: '2024', 
            badge: 'Skill Badge' 
        },
        { 
            url: 'd:/all certificates/all certificates/skillrack loops.jpg', 
            title: 'C Loop  Badge', 
            org: 'Skillrack', 
            date: '2024', 
            badge: 'Skill Badge' 
        },
        { 
            url: 'd:/all certificates/all certificates/skillrack kickstart.jpg', 
            title: 'Kickstart Badge', 
            org: 'Skillrack', 
            date: '2024', 
            badge: 'Skill Badge' 
        },
        { 
            url: 'd:/all certificates/all certificates/skillrack input output.jpg', 
            title: ' C Input Output Badge', 
            org: 'Skillrack', 
            date: '2024', 
            badge: 'Skill Badge' 
        },
       
        { 
            url: 'd:/all certificates/all certificates/skillrack if else.jpg', 
            title: 'C if else Badge', 
            org: 'Skillrack', 
            date: '2024', 
            badge: 'Skill Badge' 
        },
        { 
            url: 'd:/all certificates/all certificates/skillrack c intro.jpg', 
            title: ' C Intro Badge', 
            org: 'Skillrack', 
            date: '2024', 
            badge: 'Skill Badge' 
        },
       
        { 
            url: 'd:/all certificates/all certificates/skillrack bronze 300.jpg', 
            title: 'Bronze 300 Badge', 
            org: 'Skillrack', 
            date: '2024', 
            badge: 'Skill Badge' 
        },
        { 
            url: 'd:/all certificates/all certificates/skillrack bronze 200.jpg', 
            title: 'Bronze 200 Badge', 
            org: 'Skillrack', 
            date: '2024', 
            badge: 'Skill Badge' 
        },
        { 
            url: 'd:/all certificates/all certificates/skillrack arithmetic operators.jpg', 
            title: 'C Arithmetic Operators Badge', 
            org: 'Skillrack', 
            date: '2024', 
            badge: 'Skill Badge' 
        },
        { 
            url: 'd:/all certificates/all certificates/c problem solving certificate.jpg', 
            title: 'C Problem Solving Badge', 
            org: 'Skillrack', 
            date: '2024', 
            badge: 'Skill Badge' 
        },
        
     
    ],

    security: [
        { 
            url: 'Images/IBM CYBERSECURITY BADGE.jpg', 
            title: 'Cybersecurity', 
            org: 'AICTE', 
            date: '2024', 
            badge: 'Professional' 
        },
        { 
            url: 'Images/IBM CYBERSECURITY FUNDAMENTALS.jpg', 
            title: 'Cyber Security', 
            org: 'IBM', 
            date: '2024', 
            badge: 'Advanced' 
        },
        { 
            url: 'Images/IBM CYBERSECURITY.jpg', 
            title: 'Cyber Security', 
            org: 'IBM', 
            date: '2024', 
            badge: 'Advanced' 
        },
        { 
            url: 'Images/LINUX .jpg', 
            title: 'Cyber Security', 
            org: 'IBM', 
            date: '2024', 
            badge: 'Advanced' 
        }
    
    ],
       
    cs: [
        { 
            url: 'Images/1722357588573.jpg', 
            title: 'Introduction to AI ethics', 
            org: 'Coursera', 
            date: '2024', 
            badge: 'Advanced' 
        },
        { 
            url: 'Images/1723211515629.jpg', 
            title: 'AI', 
            org: 'Stanford', 
            date: '2023', 
            badge: 'Professional' 
        },
        { 
            url: 'Images/1726570606970.jpg', 
            title: 'Image recognition for begineers', 
            org: 'MIT', 
            date: '2023', 
            badge: 'Professional' 
        },
        { 
            url: 'Images/1726571508015.jpg', 
            title: 'NLP AND TEXT MINING', 
            org: 'DeepLearning.AI', 
            date: '2024', 
            badge: 'Advanced' 
        },
        { 
            url: 'Images/1757767200723.jpg', 
            title: 'AI BOOTCAMP', 
            org: 'MongoDB University', 
            date: '2023', 
            badge: 'Professional' 
        },
        { 
            url: 'Images/WhatsApp Image 2026-02-12 at 6.03.30 PM.jpeg', 
            title: 'AI BOOTCAMP', 
            org: 'Deep Learning', 
            date: '2023', 
            badge: 'Professional' 
        },
        { 
            url: 'Images/New folder/WhatsApp Image 2026-04-06 at 9.27.52 PM.jpeg', 
            title: 'Introduction to Datascience', 
            org: 'MongoDB University', 
            date: '2023', 
            badge: 'Professional' 
        }
    ],

    bootcamps: [
        { 
            url: 'Images/1723822774491.jpg', 
            title: 'Mind Management Workshop', 
            org: 'Microsoft', 
            date: '2024', 
            badge: 'Workshop' 
        },
        { 
            url: 'Images/1733580754668.jpg', 
            title: 'Git GitHub Bootcamp', 
            org: 'GitHub', 
            date: '2024', 
            badge: 'Bootcamp' 
        },
        { 
            url: 'Images/1733580708878.jpg', 
            title: 'Figma Bootcamp', 
            org: 'DesignLab', 
            date: '2024', 
            badge: 'Bootcamp' 
        },
        { 
            url: 'Images/1733580778597.jpg', 
            title: 'IELTS GRAMMAR', 
            org: 'IDEO U', 
            date: '2024', 
            badge: 'Workshop' 
        },
        { 
            url: 'Images/1757767200723.jpg', 
            title: 'AI BOOTCAMP', 
            org: 'IDEO U', 
            date: '2024', 
            badge: 'Workshop' 
        },
        { 
            url: 'Images/New folder/Screenshot 2026-04-05 230706.png', 
            title: 'Cloud BootCamp', 
            org: 'IDEO U', 
            date: '2024', 
            badge: 'Workshop' 
        },

    ]

};

// Initialize Certificate Rows
function initCertificateRows() {
    for (const [category, certificates] of Object.entries(certificateData)) {
        const container = document.getElementById(`${category}-cards`);
        if (!container) continue;
        
        certificates.forEach(cert => {
            const card = createCertificateCard(cert, category);
            container.appendChild(card);
        });
    }
}

function createCertificateCard(cert, category) {
    const card = document.createElement('div');
    card.className = 'cert-card';
    
    // Set accent color based on category
    const colors = {
        programming: '#F7DF1E',
        webdev: '#00D4FF',
        cloud: '#FF9900',
        badges: '#FFD700',
        security: '#FF1744',
        cs: '#00E676',
        bootcamps: '#9333ea'
    };
    
    card.style.setProperty('--accent', colors[category] || '#00D4FF');
    
    card.innerHTML = `
        <img src="${cert.url}" alt="${cert.title}" class="card-image" loading="lazy">
        <div class="card-overlay">
            <div class="card-title">${cert.title}</div>
            <div class="card-org"><i class="fa-solid fa-building"></i> ${cert.org}</div>
            <div class="card-date"><i class="fa-regular fa-calendar"></i> ${cert.date}</div>
            <span class="card-badge">${cert.badge}</span>
        </div>
    `;
    
    // Store certificate data for lightbox
    card.dataset.title = cert.title;
    card.dataset.org = cert.org;
    card.dataset.date = cert.date;
    card.dataset.badge = cert.badge;
    card.dataset.image = cert.url;
    card.dataset.category = category;
    
    // Open lightbox on click
    card.addEventListener('click', () => openLightbox(card));
    
    return card;
}

// Lightbox Functionality
function initLightbox() {
    const lightbox = document.getElementById('certLightbox');
    const closeBtn = document.querySelector('.lightbox-close');
    const overlay = document.querySelector('.lightbox-overlay');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeLightbox);
    }
    
    if (overlay) {
        overlay.addEventListener('click', closeLightbox);
    }
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('show')) {
            closeLightbox();
        }
    });
}

function openLightbox(card) {
    const lightbox = document.getElementById('certLightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxOrg = document.getElementById('lightboxOrg');
    const lightboxDate = document.getElementById('lightboxDate');
    const lightboxBadge = document.getElementById('lightboxBadge');
    
    lightboxImage.src = card.dataset.image;
    lightboxTitle.textContent = card.dataset.title;
    lightboxOrg.innerHTML = `<i class="fa-solid fa-building"></i> ${card.dataset.org}`;
    lightboxDate.innerHTML = `<i class="fa-regular fa-calendar"></i> ${card.dataset.date}`;
    lightboxBadge.textContent = card.dataset.badge;
    
    lightbox.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('certLightbox');
    lightbox.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Touch Interactions
function initTouchInteractions() {
    if ('ontouchstart' in window) {
        const cards = document.querySelectorAll('.cert-card');
        
        cards.forEach(card => {
            card.addEventListener('touchstart', (e) => {
                e.preventDefault();
                
                // Remove tapped class from all cards
                cards.forEach(c => c.classList.remove('tapped'));
                
                // Add tapped class to current card
                card.classList.add('tapped');
            });
        });
        
        // Tap outside to dismiss
        document.addEventListener('touchstart', (e) => {
            if (!e.target.closest('.cert-card')) {
                cards.forEach(card => card.classList.remove('tapped'));
            }
        });
    }
}

// Create Floating Particles
function createParticles() {
    const particlesContainer = document.querySelector('.floating-particles');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 3 + 1 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = `rgba(${Math.random() * 100 + 155}, ${Math.random() * 100 + 155}, 255, ${Math.random() * 0.3})`;
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.filter = 'blur(1px)';
        particle.style.animation = `floatParticle ${Math.random() * 20 + 10}s linear infinite`;
        particle.style.opacity = Math.random() * 0.3;
        particlesContainer.appendChild(particle);
    }
}


document.head.appendChild(style);

// ===== CINEMATIC CERTIFICATIONS JAVASCRIPT =====
document.addEventListener('DOMContentLoaded', function() {
    initCertificateRows();
    initLightbox();
    createParticles();
});

// Certificate Data - CLEAN VERSION with NO DUPLICATES
const certificateDatas = {
    programming: [
        { 
            url: 'https://media.licdn.com/dms/image/v2/D4D22AQHGGwSLk-jsxg/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1709820785941?e=1750896000&v=beta&t=1a7KEhrlgYDkJfNlE8Y78WQK5ibNg_0zOUkt8kOATU0', 
            title: 'C Programming', 
            org: 'LinkedIn Learning', 
            date: '2023', 
            badge: 'Professional' 
        },
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQE3e7O_qL-VTg/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1703174151948?e=1750896000&v=beta&t=jUpk8aA4Npku857D5AZvg-_s2YUPnMdsEwstpUmGcEM', 
            title: 'C++ Programming', 
            org: 'LinkedIn Learning', 
            date: '2023', 
            badge: 'Advanced' 
        },
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQH1C_1qbE5CVw/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1721987720325?e=1750896000&v=beta&t=-9hCO-Uu8Vl-9w4fUyLHLiQnAplOz37p761ISUYKPu4', 
            title: 'Java & OOPs', 
            org: 'Oracle Academy', 
            date: '2024', 
            badge: 'Professional' 
        },
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQGm4v702Eh9Sg/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1722691281669?e=1750896000&v=beta&t=kxHAjbYyL6ax56vZTCXggjrdpL1ZbuNfAB6HP-IqOo0', 
            title: 'Python', 
            org: 'Coursera', 
            date: '2023', 
            badge: 'Professional' 
        },
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQHKN5fqOae3FA/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1723211515629?e=1750896000&v=beta&t=foLKDYSEXTWYIP9-RHJgW6UWqjfXrR62a6vvr8BRSdI', 
            title: 'OOP Concepts', 
            org: 'University of Helsinki', 
            date: '2024', 
            badge: 'Advanced' 
        }
    ],
    
    webdev: [
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQGHzJbX7V2P2g/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1726571508015?e=1750896000&v=beta&t=XiyXfKXyxyEMNTwByAQCBhZtCHbIFgsCz0Q08QvXcM0', 
            title: 'HTML5', 
            org: 'Mozilla', 
            date: '2024', 
            badge: 'Professional' 
        },
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQGc2CSiwODY0Q/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1726570753699?e=1750896000&v=beta&t=wRjO0QA_eggQN9EzWvOVZTAQk-GR7R_tztwlVcR5Q9I', 
            title: 'CSS3', 
            org: 'FreeCodeCamp', 
            date: '2024', 
            badge: 'Advanced' 
        },
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQGsmEpu_GjDQQ/feedshare-shrink_800/feedshare-shrink_800/0/1722076568803?e=1750896000&v=beta&t=ydOe6fdadAahqZnpt3_LP0kZdT4By0XGT2zFEfboti8', 
            title: 'JavaScript', 
            org: 'Meta', 
            date: '2023', 
            badge: 'Professional' 
        }
    ],
    
    cloud: [
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQGUBX1DVSp--g/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1711301405440?e=1750896000&v=beta&t=dDpMqZgyWtt7wELNOd7huSh_TLGRfMz5mRfmlEDTONc', 
            title: 'Google Cloud', 
            org: 'Google', 
            date: '2024', 
            badge: 'Professional' 
        },
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQEPiXZB5VzMog/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1716043533319?e=1750896000&v=beta&t=3_HPgE8snnM8JM3r19bE11J0_dPTWqPzf4YWqM-hnZw', 
            title: 'Cloud Architecture', 
            org: 'Google Cloud', 
            date: '2024', 
            badge: 'Advanced' 
        }
    ],
    
    badges: [
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQGucefJGtKBHQ/feedshare-shrink_1280/feedshare-shrink_1280/0/1729519462069?e=1750896000&v=beta&t=ZK4XfbN_-vfDdzN3m9WXHasWpBhDmtXUr4_mPkGPQXo', 
            title: 'Power BI', 
            org: 'Microsoft', 
            date: '2024', 
            badge: 'Skill Badge' 
        },
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQETtF-TIuDO9Q/feedshare-shrink_1280/feedshare-shrink_1280/0/1729519462834?e=1750896000&v=beta&t=xGbTHjW4V-oqDV9ZVJuAk1jRLZWEKiFmaktM89Veqxk', 
            title: 'SkillRack', 
            org: 'SkillRack', 
            date: '2024', 
            badge: 'Gold' 
        },
        { 
            url: 'https://images.credly.com/size/680x680/images/1aa38026-5e9d-45f5-becc-288601568ad5/image.png', 
            title: 'Credly Badge', 
            org: 'Credly', 
            date: '2024', 
            badge: 'Verified' 
        },
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQFoXM-Z2kDv5g/feedshare-shrink_1280/feedshare-shrink_1280/0/1729519461766?e=1750896000&v=beta&t=M44cGWib0NANxOeFzArhfDExFhh2-nOTS1WZWjFtRIk', 
            title: 'SkillRack Gold', 
            org: 'SkillRack', 
            date: '2024', 
            badge: 'Gold' 
        }
    ],
    
    security: [
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQEGh1sdqfPfLQ/feedshare-shrink_2048_1536/B56ZWkKrBmGoAo-/0/1742216016962?e=1750896000&v=beta&t=gUk8a8GaOAx677unewoDp0aaU4CKORWejCJCyDw8Cdg', 
            title: 'Cybersecurity', 
            org: 'AICTE', 
            date: '2024', 
            badge: 'Professional' 
        },
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQGYtHAB1EHvZA/feedshare-shrink_1280/B56ZSmqjVXHEAo-/0/1737962960823?e=1750896000&v=beta&t=twr74jftcA8EzGVZAyU-9d2CFj1jmA2EfTA0HfkrZcQ', 
            title: 'Cyber Security', 
            org: 'IBM', 
            date: '2024', 
            badge: 'Advanced' 
        }
    ],
    
    cs: [
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQEyWmCJda52uw/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1726570606970?e=1750896000&v=beta&t=JaHmcvkPJjT_8XwtrgGpvKi_3Ev2n4XpS6ffavDNGMs', 
            title: 'Data Structures', 
            org: 'Coursera', 
            date: '2024', 
            badge: 'Advanced' 
        },
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQGcQANh0oi8Rw/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1726570467912?e=1750896000&v=beta&t=0Q4WxNkAw_yrHN6tr6jz2JemW5ppo_LuUI3YQZxfAxk', 
            title: 'DBMS', 
            org: 'Stanford', 
            date: '2023', 
            badge: 'Professional' 
        },
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQE-7WKzJsEjsA/feedshare-shrink_800/feedshare-shrink_800/0/1723822774491?e=1750896000&v=beta&t=jQ7F0bD_CofaJr6tF8dUFRJefYg4PJ9XkLpWAUd357A', 
            title: 'Operating Systems', 
            org: 'MIT', 
            date: '2023', 
            badge: 'Professional' 
        },
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQF-U7l-dyW6FQ/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1722357588573?e=1750896000&v=beta&t=I_tqYfX72AEsujoaLHC_x8lF99ilB4vh33Kewr24_fk', 
            title: 'AI', 
            org: 'DeepLearning.AI', 
            date: '2024', 
            badge: 'Advanced' 
        },
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQHIvYAIjK2s2Q/feedshare-shrink_800/feedshare-shrink_800/0/1721987899432?e=1750896000&v=beta&t=jcP1OxSSejwGTVGCi-SP55LBmTbVZaWTFOsivHhLAhQ', 
            title: 'MongoDB', 
            org: 'MongoDB University', 
            date: '2023', 
            badge: 'Professional' 
        }
    ],
    
    bootcamps: [
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQELMbMIBp2CDA/feedshare-shrink_800/feedshare-shrink_800/0/1710853257536?e=1750896000&v=beta&t=WZ3noLQofrbXWtTItkaR9PsEVZmvpiFdaZY2FPU5bYM', 
            title: 'Power BI Workshop', 
            org: 'Microsoft', 
            date: '2024', 
            badge: 'Workshop' 
        },
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQFDyaSkZWLZVQ/feedshare-shrink_800/feedshare-shrink_800/0/1733580754668?e=1750896000&v=beta&t=DiaraSK2FD6pDbL50mVAd4kF-xI9dVhi25eHL282Iz0', 
            title: 'Git GitHub Bootcamp', 
            org: 'GitHub', 
            date: '2024', 
            badge: 'Bootcamp' 
        },
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQFyPPN09w9yTg/feedshare-shrink_800/feedshare-shrink_800/0/1733580708878?e=1750896000&v=beta&t=uEL1zfeUTmyew1rgopHr2rDxfHM67MFw-kcCO_pWJqI', 
            title: 'Figma Bootcamp', 
            org: 'DesignLab', 
            date: '2024', 
            badge: 'Bootcamp' 
        },
        { 
            url: 'https://media.licdn.com/dms/image/v2/D5622AQFjYCdHNiPd-w/feedshare-shrink_800/feedshare-shrink_800/0/1716043431304?e=1750896000&v=beta&t=3LwK7leBqp_cCWKn-ro6bhcUW2m3RJRN795A0fVczoE', 
            title: 'Design Thinking', 
            org: 'IDEO U', 
            date: '2024', 
            badge: 'Workshop' 
        }
    ]
};

// Initialize Certificate Rows
function initCertificateRows() {
    // Clear any existing content first
    for (const category of Object.keys(certificateData)) {
        const container = document.getElementById(`${category}-cards`);
        const duplicateContainer = document.getElementById(`${category}-cards-duplicate`);
        
        if (container) {
            container.innerHTML = ''; // Clear existing content
        }
        if (duplicateContainer) {
            duplicateContainer.innerHTML = ''; // Clear existing content
        }
    }
    
    // Add cards to each row
    for (const [category, certificates] of Object.entries(certificateData)) {
        const container = document.getElementById(`${category}-cards`);
        const duplicateContainer = document.getElementById(`${category}-cards-duplicate`);
        
        if (!container) {
            console.log(`Container not found for: ${category}`);
            continue;
        }
        
        // Add cards to main container
        certificates.forEach(cert => {
            const card = createCertificateCard(cert, category);
            container.appendChild(card);
        });
        
        // Add duplicate cards for seamless loop
        if (duplicateContainer) {
            certificates.forEach(cert => {
                const card = createCertificateCard(cert, category);
                duplicateContainer.appendChild(card);
            });
        }
    }
}

function createCertificateCard(cert, category) {
    const card = document.createElement('div');
    card.className = 'cert-card';
    
    // Set accent color based on category
    const colors = {
        programming: '#F7DF1E',
        webdev: '#00D4FF',
        cloud: '#FF9900',
        badges: '#FFD700',
        security: '#FF1744',
        cs: '#00E676',
        bootcamps: '#9333ea'
    };
    
    const accentColor = colors[category] || '#00D4FF';
    card.style.setProperty('--accent', accentColor);
    
    card.innerHTML = `
        <img src="${cert.url}" alt="${cert.title}" class="card-image" loading="lazy" onerror="this.src='https://via.placeholder.com/400x300/1a1a1a/00d4ff?text=Certificate'">
        <div class="card-overlay">
            <div class="card-title">${cert.title}</div>
            <div class="card-org"><i class="fa-solid fa-building"></i> ${cert.org}</div>
            <div class="card-date"><i class="fa-regular fa-calendar"></i> ${cert.date}</div>
            <span class="card-badge">${cert.badge}</span>
        </div>
    `;
    
    // Store certificate data for lightbox
    card.dataset.title = cert.title;
    card.dataset.org = cert.org;
    card.dataset.date = cert.date;
    card.dataset.badge = cert.badge;
    card.dataset.image = cert.url;
    card.dataset.category = category;
    
    // Open lightbox on click
    card.addEventListener('click', () => openLightbox(card));
    
    return card;
}

// Lightbox Functionality
function initLightbox() {
    const lightbox = document.getElementById('certLightbox');
    if (!lightbox) return;
    
    const closeBtn = document.querySelector('.lightbox-close');
    const overlay = document.querySelector('.lightbox-overlay');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeLightbox);
    }
    
    if (overlay) {
        overlay.addEventListener('click', closeLightbox);
    }
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('show')) {
            closeLightbox();
        }
    });
}

function openLightbox(card) {
    const lightbox = document.getElementById('certLightbox');
    if (!lightbox) return;
    
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxOrg = document.getElementById('lightboxOrg');
    const lightboxDate = document.getElementById('lightboxDate');
    const lightboxBadge = document.getElementById('lightboxBadge');
    
    if (lightboxImage) lightboxImage.src = card.dataset.image;
    if (lightboxTitle) lightboxTitle.textContent = card.dataset.title;
    if (lightboxOrg) lightboxOrg.innerHTML = `<i class="fa-solid fa-building"></i> ${card.dataset.org}`;
    if (lightboxDate) lightboxDate.innerHTML = `<i class="fa-regular fa-calendar"></i> ${card.dataset.date}`;
    if (lightboxBadge) lightboxBadge.textContent = card.dataset.badge;
    
    lightbox.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('certLightbox');
    if (!lightbox) return;
    
    lightbox.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Create Floating Particles
function createParticles() {
    const particlesContainer = document.querySelector('.floating-particles');
    if (!particlesContainer) return;
    
    // Clear existing particles
    particlesContainer.innerHTML = '';
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 3 + 1 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = `rgba(${Math.random() * 100 + 155}, ${Math.random() * 100 + 155}, 255, ${Math.random() * 0.3})`;
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.filter = 'blur(1px)';
        particle.style.animation = `floatParticle ${Math.random() * 20 + 10}s linear infinite`;
        particle.style.opacity = Math.random() * 0.3;
        particlesContainer.appendChild(particle);
    }
}



// Check if style already exists
if (!document.querySelector('style[data-particle-style]')) {
    style.setAttribute('data-particle-style', 'true');
    document.head.appendChild(style);
}