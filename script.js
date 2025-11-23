// ===== MAIN JAVASCRIPT =====
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // Scroll animations
    const scrollElements = document.querySelectorAll('.scroll-animate');
    
    const elementInView = (el, dividend = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
        );
    };
    
    const displayScrollElement = (element) => {
        element.classList.add('animated');
    };
    
    const hideScrollElement = (element) => {
        element.classList.remove('animated');
    };
    
    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.2)) {
                displayScrollElement(el);
            } else {
                hideScrollElement(el);
            }
        });
    };
    
    // Initialize scroll animation
    window.addEventListener('scroll', () => {
        handleScrollAnimation();
    });
    
    // Initial check on page load
    handleScrollAnimation();
    
    // Add scroll animation class to elements
    const skillCards = document.querySelectorAll('.skill-card');
    const timelineItems = document.querySelectorAll('.timeline-item');
    const educationItems = document.querySelectorAll('.education-item');
    const skillCategories = document.querySelectorAll('.skill-category');
    const contactMethods = document.querySelectorAll('.contact-method');
    const formElements = document.querySelectorAll('.contact-form-title, .contact-form-subtitle, .contact-form');
    const faqElements = document.querySelectorAll('.faq-item');
    
    // Add scroll animation class to elements that should animate on scroll
    [...skillCards, ...timelineItems, ...educationItems, ...skillCategories, ...contactMethods, ...formElements, ...faqElements].forEach(el => {
        el.classList.add('scroll-animate');
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add active class to navigation based on scroll position
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveNav() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);
                if (navLink) {
                    navLink.classList.add('active');
                }
            } else {
                const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);
                if (navLink) {
                    navLink.classList.remove('active');
                }
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    
    // Initialize PDF download
    setupPDFDownload();
    
    // Initialize contact form
    setupContactForm();
    
    // Initialize FAQ accordion
    setupFAQAccordion();
    
    // Initialize trait bars animation
    setupTraitBars();
    
    // Initialize home page skill animations
    setupHomePageSkillAnimations();
});

// ===== PDF DOWNLOAD FUNCTIONALITY =====
function setupPDFDownload() {
    const downloadBtn = document.querySelector('button[onclick="downloadResumePDF()"]');
    
    if (downloadBtn) {
        downloadBtn.addEventListener('click', downloadResumePDF);
    }
}

function downloadResumePDF() {
    const button = event.target.closest('button') || event.target;
    const originalHTML = button.innerHTML;
    
    // Show loading state
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating PDF...';
    button.disabled = true;

    try {
        // Create proper text content for PDF
        const resumeContent = `
SIRI V - RESUME
=================

CONTACT INFORMATION
-------------------
Email: 1JS23CS164@jssateb.ac.in
College: JSS Academy of Technical Education, Bangalore
USN: 1JS23CS164
Location: Bangalore, Karnataka

EDUCATION
---------
Bachelor of Engineering in Computer Science (2022-2026)
JSS Academy of Technical Education, Bangalore (VTU)
• Current Year: 3rd Year
• Current CGPA: 8.5/10
• USN: 1JS23CS164

Pre-University Course (PCMB) (2020-2022)
Narayana PU College, Bangalore
• Percentage: 92%

SSLC (10th Grade) (2020)
St. Mary's School, Bangalore
• Percentage: 95%

TECHNICAL SKILLS
----------------
Programming Languages: Python, Java, C++, JavaScript, SQL
Web Technologies: HTML5, CSS3, React, Node.js, Express
Databases: MySQL, MongoDB, SQLite
Tools & Platforms: Git, VS Code, Figma, Linux, Postman

PROJECTS
--------
E-Commerce Website (2024)
• Full Stack Development with React, Node.js, MongoDB
• User authentication and payment integration

Library Management System (2023)
• Java & MySQL desktop application
• Book issue, return, and member management features

Visit my portfolio for more details and project demos.

---
Generated from portfolio: ${window.location.origin}
        `.trim();
        
        // Create Blob with text/plain type for better compatibility
        const blob = new Blob([resumeContent], { 
            type: 'text/plain;charset=utf-8' 
        });
        
        // Create download link
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Siri_V_Resume.txt'; // Using .txt for better compatibility
        a.style.display = 'none';
        
        // Trigger download
        document.body.appendChild(a);
        a.click();
        
        // Clean up
        setTimeout(() => {
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            // Show success state
            button.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
            setTimeout(() => {
                button.innerHTML = originalHTML;
                button.disabled = false;
            }, 2000);
        }, 100);
        
    } catch (error) {
        console.error('Download failed:', error);
        
        // Show error state
        button.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Failed';
        setTimeout(() => {
            button.innerHTML = originalHTML;
            button.disabled = false;
        }, 2000);
        
        // Fallback to simple text download
        fallbackDownload();
    }
}

function fallbackDownload() {
    // Simple fallback method
    const resumeText = `SIRI V - RESUME

Contact: 1JS23CS164@jssateb.ac.in
College: JSS Academy of Technical Education, Bangalore
USN: 1JS23CS164

Please visit my online portfolio for complete resume details.`;
    
    const blob = new Blob([resumeText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Siri_V_Resume_Fallback.txt';
    a.click();
    URL.revokeObjectURL(url);
}

// ===== CONTACT FORM FUNCTIONALITY =====
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
        
        // Real-time validation
        const formInputs = contactForm.querySelectorAll('input, textarea');
        formInputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                // Clear error state when user starts typing
                if (this.value.trim() !== '') {
                    const formGroup = this.closest('.form-group');
                    formGroup.classList.remove('error');
                    const feedback = formGroup.querySelector('.form-feedback');
                    feedback.textContent = '';
                }
            });
        });
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const formSuccess = document.getElementById('formSuccess');
    
    if (validateForm(form)) {
        // Show loading state
        submitBtn.classList.add('loading');
        
        // Simulate form submission
        setTimeout(() => {
            // Hide loading state
            submitBtn.classList.remove('loading');
            
            // Show success message
            formSuccess.classList.add('show');
            
            // Reset form
            form.reset();
            
            // Reset form states
            const formGroups = form.querySelectorAll('.form-group');
            formGroups.forEach(group => {
                group.classList.remove('error', 'success');
                const feedback = group.querySelector('.form-feedback');
                feedback.textContent = '';
            });
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                formSuccess.classList.remove('show');
            }, 5000);
        }, 2000);
    }
}

function validateForm(form) {
    let isValid = true;
    
    // Reset all error states
    const formGroups = form.querySelectorAll('.form-group');
    formGroups.forEach(group => {
        group.classList.remove('error', 'success');
        const feedback = group.querySelector('.form-feedback');
        feedback.textContent = '';
    });
    
    // Validate name
    const nameInput = document.getElementById('name');
    if (nameInput.value.trim() === '') {
        showError(nameInput, 'Name is required');
        isValid = false;
    } else if (nameInput.value.trim().length < 2) {
        showError(nameInput, 'Name must be at least 2 characters');
        isValid = false;
    } else {
        showSuccess(nameInput);
    }
    
    // Validate email
    const emailInput = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() === '') {
        showError(emailInput, 'Email is required');
        isValid = false;
    } else if (!emailRegex.test(emailInput.value)) {
        showError(emailInput, 'Please enter a valid email address');
        isValid = false;
    } else {
        showSuccess(emailInput);
    }
    
    // Validate subject
    const subjectInput = document.getElementById('subject');
    if (subjectInput.value.trim() === '') {
        showError(subjectInput, 'Subject is required');
        isValid = false;
    } else if (subjectInput.value.trim().length < 5) {
        showError(subjectInput, 'Subject must be at least 5 characters');
        isValid = false;
    } else {
        showSuccess(subjectInput);
    }
    
    // Validate message
    const messageInput = document.getElementById('message');
    if (messageInput.value.trim() === '') {
        showError(messageInput, 'Message is required');
        isValid = false;
    } else if (messageInput.value.trim().length < 10) {
        showError(messageInput, 'Message must be at least 10 characters');
        isValid = false;
    } else {
        showSuccess(messageInput);
    }
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    
    switch(field.id) {
        case 'name':
            if (value === '') {
                showError(field, 'Name is required');
            } else if (value.length < 2) {
                showError(field, 'Name must be at least 2 characters');
            } else {
                showSuccess(field);
            }
            break;
            
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (value === '') {
                showError(field, 'Email is required');
            } else if (!emailRegex.test(value)) {
                showError(field, 'Please enter a valid email address');
            } else {
                showSuccess(field);
            }
            break;
            
        case 'subject':
            if (value === '') {
                showError(field, 'Subject is required');
            } else if (value.length < 5) {
                showError(field, 'Subject must be at least 5 characters');
            } else {
                showSuccess(field);
            }
            break;
            
        case 'message':
            if (value === '') {
                showError(field, 'Message is required');
            } else if (value.length < 10) {
                showError(field, 'Message must be at least 10 characters');
            } else {
                showSuccess(field);
            }
            break;
    }
}

function showError(input, message) {
    const formGroup = input.closest('.form-group');
    formGroup.classList.add('error');
    formGroup.classList.remove('success');
    const feedback = formGroup.querySelector('.form-feedback');
    feedback.textContent = message;
}

function showSuccess(input) {
    const formGroup = input.closest('.form-group');
    formGroup.classList.add('success');
    formGroup.classList.remove('error');
}

// ===== FAQ ACCORDION =====
function setupFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
}

// ===== TRAIT BARS ANIMATION =====
function setupTraitBars() {
    const traitBars = document.querySelectorAll('.trait-fill');
    
    const animateTraitBars = () => {
        traitBars.forEach(bar => {
            const level = bar.getAttribute('data-level');
            if (isElementInViewport(bar)) {
                bar.style.width = `${level}%`;
            }
        });
    };
    
    // Check if element is in viewport
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    // Initialize trait bars animation
    window.addEventListener('scroll', animateTraitBars);
    animateTraitBars(); // Check on page load
    
    // Add hover effects to hobby items
    const hobbyItems = document.querySelectorAll('.hobby-item');
    
    hobbyItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ===== HOME PAGE SKILL ANIMATIONS =====
function setupHomePageSkillAnimations() {
    const skillCards = document.querySelectorAll('.skills-grid .skill-card');
    
    skillCards.forEach((card, index) => {
        // Add loading state initially
        card.classList.add('loading');
        
        // Remove loading state after a delay
        setTimeout(() => {
            card.classList.remove('loading');
        }, 1000 + (index * 200));
        
        // Add hover effects
        card.addEventListener('mouseenter', function() {
            this.classList.add('active');
            
            // Animate skill tags on hover
            const skillTags = this.querySelectorAll('.skill-tag');
            skillTags.forEach((tag, tagIndex) => {
                setTimeout(() => {
                    tag.style.animation = `bounceIn 0.5s ease forwards`;
                    tag.style.opacity = '1';
                }, tagIndex * 100);
            });
        });
        
        card.addEventListener('mouseleave', function() {
            this.classList.remove('active');
        });
        
        // Click animation
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
        });
    });
    
    // Initialize scroll animations for skill cards
    setupSkillCardScrollAnimations();
}

// Scroll animations for skill cards
function setupSkillCardScrollAnimations() {
    const skillCards = document.querySelectorAll('.skill-card');
    const sectionTitle = document.querySelector('.section-title');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate section title
                if (entry.target.classList.contains('skills')) {
                    sectionTitle.classList.add('animated');
                }
                
                // Animate skill cards with delay
                const cards = entry.target.querySelectorAll('.skill-card');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('animated');
                        
                        // Animate skill tags within the card
                        const skillTags = card.querySelectorAll('.skill-tag');
                        skillTags.forEach((tag, tagIndex) => {
                            setTimeout(() => {
                                tag.style.animation = `fadeInUp 0.6s ease forwards`;
                                tag.style.opacity = '1';
                            }, tagIndex * 200);
                        });
                    }, index * 300);
                });
            }
        });
    }, { threshold: 0.3 });
    
    // Observe the skills section
    const skillsSection = document.querySelector('.skills');
    if (skillsSection) {
        observer.observe(skillsSection);
    }
}

// ===== ENHANCED SKILL ANIMATIONS FOR RESUME PAGE =====
function setupSkillAnimations() {
    const skillTags = document.querySelectorAll('.skill-tag');
    
    skillTags.forEach(tag => {
        // Add hover effects
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.1)';
            this.style.zIndex = '10';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.zIndex = '1';
        });
        
        // Add click effect
        tag.addEventListener('click', function() {
            this.style.animation = 'pulseGlow 0.5s ease';
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        });
    });
    
    // Add scroll animation for skill categories
    const skillCategories = document.querySelectorAll('.skill-category');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Animate skill tags with delay
                const skillTags = entry.target.querySelectorAll('.skill-tag');
                skillTags.forEach((tag, index) => {
                    setTimeout(() => {
                        tag.style.animation = `bounceIn 0.6s ease forwards`;
                    }, index * 100);
                });
            }
        });
    }, { threshold: 0.3 });
    
    skillCategories.forEach(category => {
        observer.observe(category);
    });
}

// Initialize skill animations when DOM loads
document.addEventListener('DOMContentLoaded', function() {
    setupSkillAnimations();
});

// ===== PRINT TO PDF FALLBACK =====
function printToPDF() {
    const button = event.target.closest('button') || event.target;
    const originalHTML = button.innerHTML;
    
    // Show loading state
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Preparing...';
    button.disabled = true;
    
    // Add print styles
    const printStyles = `
        <style>
            @media print {
                .navbar, .footer, .resume-actions, .btn, 
                .nav-toggle, .social-links {
                    display: none !important;
                }
                body { background: white !important; color: black !important; }
                .container { width: 100% !important; max-width: 100% !important; }
                .resume-content { padding: 0 !important; }
                .page-header { background: white !important; color: black !important; }
            }
        </style>
    `;
    
    document.head.insertAdjacentHTML('beforeend', printStyles);
    
    // Trigger print dialog
    window.print();
    
    // Remove print styles and reset button
    setTimeout(() => {
        const style = document.querySelector('style:last-of-type');
        if (style && style.textContent.includes('@media print')) {
            style.remove();
        }
        button.innerHTML = originalHTML;
        button.disabled = false;
    }, 1000);
}

console.log('Portfolio JavaScript loaded successfully!');