// Final Clean Portfolio JavaScript - Updated Section Order
document.addEventListener('DOMContentLoaded', function() {
    // Navigation elements
    const navLinks = document.querySelectorAll('.nav-link');
    const panels = document.querySelectorAll('.panel');
    const mainContainer = document.querySelector('.main-container');
    const navArrowLeft = document.getElementById('navArrowLeft');
    const navArrowRight = document.getElementById('navArrowRight');
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    let currentSection = 0;

    // Update active navigation and arrows
    function updateActiveNav() {
        const scrollLeft = mainContainer.scrollLeft;
        const panelWidth = window.innerWidth;
        currentSection = Math.round(scrollLeft / panelWidth);
        
        navLinks.forEach((link, index) => {
            link.classList.toggle('active', index === currentSection);
        });
        
        // Update arrow visibility and highlighting
        navArrowLeft.style.opacity = currentSection === 0 ? '0.4' : '1';
        navArrowRight.style.opacity = currentSection === panels.length - 1 ? '0.4' : '1';
        
        // Add pulsing effect to arrows when not at edges
        if (currentSection > 0) {
            navArrowLeft.style.animation = 'arrowPulse 2s infinite';
        } else {
            navArrowLeft.style.animation = 'none';
        }
        
        if (currentSection < panels.length - 1) {
            navArrowRight.style.animation = 'arrowPulse 2s infinite';
        } else {
            navArrowRight.style.animation = 'none';
        }
    }

    // Enhanced navigation arrow functionality
    navArrowRight.addEventListener('click', function() {
        if (currentSection < panels.length - 1) {
            const nextPanel = panels[currentSection + 1];
            mainContainer.scrollTo({
                left: nextPanel.offsetLeft,
                behavior: 'smooth'
            });
            
            // Visual feedback
            this.style.transform = 'translateY(-50%) scale(1.05)';
            setTimeout(() => {
                this.style.transform = 'translateY(-50%) scale(1)';
            }, 150);
        }
    });

    navArrowLeft.addEventListener('click', function() {
        if (currentSection > 0) {
            const prevPanel = panels[currentSection - 1];
            mainContainer.scrollTo({
                left: prevPanel.offsetLeft,
                behavior: 'smooth'
            });
            
            // Visual feedback
            this.style.transform = 'translateY(-50%) scale(1.05)';
            setTimeout(() => {
                this.style.transform = 'translateY(-50%) scale(1)';
            }, 150);
        }
    });

    // Navigation link clicks
    navLinks.forEach((link, index) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetPanel = panels[index];
            
            if (window.innerWidth > 768) {
                const scrollPosition = targetPanel.offsetLeft;
                mainContainer.scrollTo({
                    left: scrollPosition,
                    behavior: 'smooth'
                });
            } else {
                targetPanel.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                navMenu.classList.remove('mobile-open');
            }
        });
    });

    // Mobile menu toggle
    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            navMenu.classList.toggle('mobile-open');
        });
    }

    // Listen for scroll events
    mainContainer.addEventListener('scroll', updateActiveNav);

    // Enhanced typing animation
    function typeWriterEffect() {
        const line1 = document.querySelector('.line-1');
        const line2 = document.querySelector('.line-2');
        
        if (line1 && line2) {
            const text1 = 'JENNA';
            const text2 = 'THERESE';
            
            line1.textContent = '';
            line2.textContent = '';
            
            let i = 0;
            let j = 0;
            
            function typeLine1() {
                if (i < text1.length) {
                    line1.textContent += text1.charAt(i);
                    i++;
                    setTimeout(typeLine1, 150);
                } else {
                    setTimeout(typeLine2, 300);
                }
            }
            
            function typeLine2() {
                if (j < text2.length) {
                    line2.textContent += text2.charAt(j);
                    j++;
                    setTimeout(typeLine2, 150);
                } else {
                    // Show profile photo after typing is complete
                    showProfilePhoto();
                }
            }
            
            setTimeout(typeLine1, 1000);
        }
    }

    // Show profile photo with animation
    function showProfilePhoto() {
        const profilePhoto = document.querySelector('.profile-photo');
        if (profilePhoto) {
            profilePhoto.style.opacity = '0';
            profilePhoto.style.transform = 'scale(0.8)';
            profilePhoto.style.transition = 'all 0.8s ease';
            
            setTimeout(() => {
                profilePhoto.style.opacity = '1';
                profilePhoto.style.transform = 'scale(1)';
            }, 500);
        }
    }

    // Enhanced skill bars animation
    function animateSkillBars() {
        const skillsSection = document.getElementById('skills');
        const skillBars = skillsSection.querySelectorAll('.skill-bar');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    skillBars.forEach((bar, index) => {
                        const level = bar.getAttribute('data-level');
                        setTimeout(() => {
                            bar.style.width = level + '%';
                        }, index * 100 + 200);
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(skillsSection);
    }

    // Responsive handling with arrow management
    function handleResize() {
        if (window.innerWidth <= 768) {
            // Mobile: Vertical scrolling
            mainContainer.style.flexDirection = 'column';
            mainContainer.style.overflowX = 'hidden';
            mainContainer.style.overflowY = 'auto';
            
            panels.forEach(panel => {
                panel.style.minWidth = '100%';
                panel.style.height = 'auto';
                panel.style.minHeight = '100vh';
            });
            
            navArrowLeft.style.display = 'none';
            navArrowRight.style.display = 'none';
        } else {
            // Desktop: Horizontal scrolling
            mainContainer.style.flexDirection = 'row';
            mainContainer.style.overflowX = 'auto';
            mainContainer.style.overflowY = 'hidden';
            
            panels.forEach(panel => {
                panel.style.minWidth = '100vw';
                panel.style.height = 'calc(100vh - 80px)';
                panel.style.minHeight = 'auto';
            });
            
            navArrowLeft.style.display = 'flex';
            navArrowRight.style.display = 'flex';
            navMenu.classList.remove('mobile-open');
        }
    }

    // Enhanced hover effects for cards
    const cards = document.querySelectorAll('.project-card, .cert-card, .involvement-card, .stat-card, .timeline-content');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (this.classList.contains('timeline-content')) {
                this.style.transform = 'translateX(15px) scale(1.02)';
            } else {
                this.style.transform = 'translateY(-8px) scale(1.02)';
            }
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        card.addEventListener('mouseleave', function() {
            if (this.classList.contains('timeline-content')) {
                this.style.transform = 'translateX(0) scale(1)';
            } else {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
    });

    // Intersection observer for smooth animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Animate child elements with stagger
                const animatedElements = entry.target.querySelectorAll('.stat-card, .timeline-content, .project-card, .cert-card, .involvement-card, .contact-detail');
                animatedElements.forEach((el, index) => {
                    setTimeout(() => {
                        el.style.opacity = '1';
                        el.style.transform = 'translateY(0)';
                    }, index * 150);
                });
            }
        });
    }, observerOptions);

    // Initialize animations for all panels
    panels.forEach(panel => {
        panel.style.opacity = '0';
        panel.style.transform = 'translateY(30px)';
        panel.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        const animatedElements = panel.querySelectorAll('.stat-card, .timeline-content, .project-card, .cert-card, .involvement-card, .contact-detail');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });
        
        sectionObserver.observe(panel);
    });

    // Keyboard navigation with visual feedback
    document.addEventListener('keydown', (e) => {
        if (window.innerWidth > 768) {
            if (e.key === 'ArrowRight' && currentSection < panels.length - 1) {
                navArrowRight.click();
                e.preventDefault();
            }
            
            if (e.key === 'ArrowLeft' && currentSection > 0) {
                navArrowLeft.click();
                e.preventDefault();
            }
        }
    });

    // Initialize everything
    handleResize();
    window.addEventListener('resize', handleResize);
    
    // Start animations after page load
    setTimeout(() => {
        panels[0].style.opacity = '1';
        panels[0].style.transform = 'translateY(0)';
        updateActiveNav();
        typeWriterEffect();
        animateSkillBars();
    }, 500);

    // Enhanced loading notification
    setTimeout(() => {
        showNotification('🚀 Welcome to Jenna\'s Portfolio! Use the large arrows or navigation to explore.');
    }, 2000);

    // Enhanced notification system
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.innerHTML = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: rgba(255, 255, 255, 0.95);
            color: #1e293b;
            padding: 1rem 2rem;
            border-radius: 15px;
            border: 1px solid rgba(226, 232, 240, 0.8);
            box-shadow: 0 12px 40px rgba(15, 23, 42, 0.15);
            z-index: 10000;
            transform: translateX(400px);
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            font-weight: 500;
            backdrop-filter: blur(20px);
            max-width: 300px;
            text-align: center;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 400);
        }, 5000);
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navMenu && mobileToggle && !navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
            navMenu.classList.remove('mobile-open');
        }
    });

    // Add parallax effect to hero shapes
    function addParallaxEffect() {
        const heroSection = document.getElementById('home');
        const shapes = heroSection.querySelectorAll('.shape');
        
        mainContainer.addEventListener('scroll', () => {
            const scrollLeft = mainContainer.scrollLeft;
            const heroOffset = heroSection.offsetLeft;
            const relativeScroll = scrollLeft - heroOffset;
            
            shapes.forEach((shape, index) => {
                const speed = (index + 1) * 0.3;
                const translateX = relativeScroll * speed * 0.05;
                shape.style.transform = `translate(${translateX}px, 0)`;
            });
        });
    }

    addParallaxEffect();
});

// Add enhanced arrow pulse animation and mobile styles
const enhancedStyles = document.createElement('style');
enhancedStyles.textContent = `
    @keyframes arrowPulse {
        0%, 100% { 
            box-shadow: 0 12px 40px rgba(59, 130, 246, 0.4);
            transform: translateY(-50%) scale(1);
        }
        50% { 
            box-shadow: 0 16px 50px rgba(59, 130, 246, 0.6);
            transform: translateY(-50%) scale(1.05);
        }
    }
    
    /* Enhanced arrow visibility */
    .nav-arrow {
        border: 3px solid rgba(255, 255, 255, 0.9) !important;
        backdrop-filter: blur(10px);
    }
    
    .nav-arrow:hover {
        border: 3px solid rgba(255, 255, 255, 1) !important;
    }
    
    /* Mobile menu styles */
    @media (max-width: 768px) {
        .nav-menu {
            position: fixed;
            top: 80px;
            left: 0;
            width: 100%;
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(20px);
            border-bottom: 1px solid rgba(226, 232, 240, 0.8);
            flex-direction: column;
            padding: 1rem;
            transform: translateY(-100%);
            transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            box-shadow: 0 4px 16px rgba(15, 23, 42, 0.08);
            z-index: 999;
        }
        
        .nav-menu.mobile-open {
            display: flex;
            transform: translateY(0);
        }
        
        .nav-link {
            padding: 1rem;
            text-align: center;
            border-radius: 10px;
            margin: 0.25rem 0;
            font-weight: 600;
        }
        
        .nav-link:hover, .nav-link.active {
            background: rgba(59, 130, 246, 0.15);
            color: var(--accent-blue);
        }
    }
    
    /* Enhanced profile photo styling */
    .profile-photo {
        opacity: 0;
        transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .profile-photo.loaded {
        opacity: 1;
    }
`;
document.head.appendChild(enhancedStyles);