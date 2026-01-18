// Sakthi Dental Clinic - JavaScript

console.log('🦷 Sakthi Dental Clinic - Script loaded!');
console.log('🌐 Backend API: https://sakthi-dental-clinic.onrender.com');

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ DOM Content Loaded - Initializing...');
    
    // Dark Mode Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const themeToggleMobile = document.getElementById('theme-toggle-mobile');
    const body = document.body;
    
    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    if (currentTheme === 'dark') {
        body.classList.add('dark-mode');
        updateThemeIcon(true);
    }
    
    // Toggle theme function
    function toggleTheme() {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        updateThemeIcon(isDark);
    }
    
    // Update icon based on theme
    function updateThemeIcon(isDark) {
        const icons = document.querySelectorAll('#theme-toggle i, #theme-toggle-mobile i');
        icons.forEach(icon => {
            if (isDark) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
        });
    }
    
    // Event listeners for theme toggle
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    if (themeToggleMobile) {
        themeToggleMobile.addEventListener('click', toggleTheme);
    }
    
    // Banner Image Slider
    const slider = document.querySelector('.slider-container');
    const slides = document.querySelectorAll('.slider-container img');
    const dots = document.querySelectorAll('.slider-dot');
    const prevBtn = document.getElementById('prev-slide');
    const nextBtn = document.getElementById('next-slide');
    let currentSlide = 0;
    const totalSlides = slides.length;

    if (slider && slides.length > 0) {
        // Update slider position
        function updateSlider() {
            slider.style.transform = `translateX(-${currentSlide * 100}%)`;
            
            // Update dots
            dots.forEach((dot, index) => {
                if (index === currentSlide) {
                    dot.classList.remove('opacity-50');
                    dot.classList.add('opacity-100');
                } else {
                    dot.classList.remove('opacity-100');
                    dot.classList.add('opacity-50');
                }
            });
        }

        // Next slide
        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateSlider();
        }

        // Previous slide
        function prevSlide() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateSlider();
        }

        // Event listeners
        if (nextBtn) {
            nextBtn.addEventListener('click', nextSlide);
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', prevSlide);
        }

        // Dot navigation
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentSlide = index;
                updateSlider();
            });
        });

        // Auto-slide every 5 seconds
        setInterval(nextSlide, 5000);

        // Initialize
        updateSlider();
    }
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            
            // Toggle icon
            const icon = mobileMenuBtn.querySelector('i');
            if (mobileMenu.classList.contains('hidden')) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            } else {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            }
        });

        // Close mobile menu when clicking on a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }

    // FAQ Accordion with smooth animation
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const icon = this.querySelector('i');
            const isOpen = answer.style.maxHeight && answer.style.maxHeight !== '0px';

            console.log('FAQ clicked, isOpen:', isOpen);

            // Close all other FAQs
            faqQuestions.forEach(q => {
                const a = q.nextElementSibling;
                const i = q.querySelector('i');
                if (q !== this) {
                    a.style.maxHeight = '0px';
                    a.style.opacity = '0';
                    i.classList.remove('fa-chevron-up');
                    i.classList.add('fa-chevron-down');
                    q.classList.remove('active');
                }
            });

            // Toggle current FAQ
            if (isOpen) {
                answer.style.maxHeight = '0px';
                answer.style.opacity = '0';
                icon.classList.remove('fa-chevron-up');
                icon.classList.add('fa-chevron-down');
                this.classList.remove('active');
                console.log('Closing FAQ');
            } else {
                answer.style.maxHeight = answer.scrollHeight + 'px';
                answer.style.opacity = '1';
                icon.classList.remove('fa-chevron-down');
                icon.classList.add('fa-chevron-up');
                this.classList.add('active');
                console.log('Opening FAQ, height:', answer.scrollHeight);
            }
        });
    });

    // Contact Form Validation and Submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const message = document.getElementById('message').value.trim();

            // Validate form
            if (!name || !email || !phone) {
                showMessage('Please fill in all required fields.', 'error');
                return;
            }

            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showMessage('Please enter a valid email address.', 'error');
                return;
            }

            // Validate phone number (basic validation)
            const phoneRegex = /^[\d\s\+\-\(\)]+$/;
            if (!phoneRegex.test(phone)) {
                showMessage('Please enter a valid phone number.', 'error');
                return;
            }

            // Submit to backend API
            try {
                const response = await fetch('https://sakthi-dental-clinic.onrender.com/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ name, email, phone, message })
                });

                const data = await response.json();

                if (data.success) {
                    showMessage(data.message, 'success');
                    contactForm.reset();
                } else {
                    showMessage(data.message || 'Something went wrong. Please try again.', 'error');
                }
            } catch (error) {
                console.error('Error:', error);
                showMessage('Unable to connect to server. Please try again later.', 'error');
            }
        });
    }

    // Appointment Form Validation and Submission
    const appointmentForm = document.getElementById('appointment-form');
    if (appointmentForm) {
        console.log('✅ Appointment form found!');
        
        // Set minimum date to today
        const aptDateInput = document.getElementById('apt-date');
        if (aptDateInput) {
            const today = new Date().toISOString().split('T')[0];
            aptDateInput.setAttribute('min', today);
            console.log('✅ Date input configured');
        }

        appointmentForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            console.log('🚀 Form submitted!');

            // Get form values
            const name = document.getElementById('apt-name').value.trim();
            const email = document.getElementById('apt-email').value.trim();
            const phone = document.getElementById('apt-phone').value.trim();
            const date = document.getElementById('apt-date').value;
            const time = document.getElementById('apt-time').value;
            const treatment = document.getElementById('apt-treatment').value;
            const message = document.getElementById('apt-message').value.trim();

            // Validate form
            if (!name || !email || !phone || !date || !time || !treatment) {
                showAppointmentMessage('Please fill in all required fields.', 'error');
                return;
            }

            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showAppointmentMessage('Please enter a valid email address.', 'error');
                return;
            }

            // Validate phone number
            const phoneRegex = /^[\d\s\+\-\(\)]+$/;
            if (!phoneRegex.test(phone)) {
                showAppointmentMessage('Please enter a valid phone number.', 'error');
                return;
            }

            // Get submit button
            const submitBtn = appointmentForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;

            // Show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Booking your appointment...';

            // Submit to backend API
            try {
                console.log('📤 Submitting appointment to backend...');
                console.log('📋 Data:', { name, email, phone, date, time, treatment, message });
                
                const response = await fetch('https://sakthi-dental-clinic.onrender.com/api/appointments', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ name, email, phone, date, time, treatment, message })
                });

                console.log('📥 Response status:', response.status);
                console.log('📥 Response ok:', response.ok);

                const data = await response.json();
                console.log('📥 Response data:', data);

                if (data.success) {
                    console.log('✅ SUCCESS! Showing message...');
                    showAppointmentMessage(
                        `<strong>✅ SUCCESS!</strong><br>${data.message}<br><small><strong>Appointment ID:</strong> ${data.data.id}</small><br><small>We will confirm via email and phone within 24 hours.</small>`, 
                        'success'
                    );
                    appointmentForm.reset();
                    console.log('✅ Form reset');
                    // Scroll to success message
                    const messageEl = document.getElementById('appointment-message');
                    if (messageEl) {
                        messageEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        console.log('✅ Scrolled to message');
                    }
                } else {
                    console.error('❌ Server returned error:', data.message);
                    // Handle validation errors
                    let errorMsg = data.message || 'Something went wrong. Please try again.';
                    if (data.errors && data.errors.length > 0) {
                        errorMsg += '<br><ul style="margin-top: 10px; padding-left: 20px;">';
                        data.errors.forEach(err => {
                            errorMsg += `<li><strong>${err.field}:</strong> ${err.message}</li>`;
                        });
                        errorMsg += '</ul>';
                    }
                    showAppointmentMessage(errorMsg, 'error');
                }
            } catch (error) {
                console.error('❌ Fetch error:', error);
                console.error('❌ Error details:', error.message);
                showAppointmentMessage('❌ Unable to connect to server. Please check your connection and try again.', 'error');
            } finally {
                console.log('🔄 Resetting button...');
                // Reset button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                console.log('✅ Button reset');
            }
        });
    }

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Scroll to Top Button
    const scrollToTopBtn = createScrollToTopButton();
    document.body.appendChild(scrollToTopBtn);

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });

    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Add fade-in animation to elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.card-hover, .testimonial-card');
    animateElements.forEach(el => observer.observe(el));

    // Navbar scroll effect
    const navbar = document.querySelector('nav');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
        }

        lastScroll = currentScroll;
    });
});

// Helper Functions

// Show message function for form feedback
function showMessage(message, type) {
    const messageDiv = document.getElementById('form-message');
    if (messageDiv) {
        messageDiv.textContent = message;
        messageDiv.classList.remove('hidden', 'success-message', 'error-message');
        
        if (type === 'success') {
            messageDiv.classList.add('success-message');
        } else {
            messageDiv.classList.add('error-message');
        }

        // Hide message after 5 seconds
        setTimeout(function() {
            messageDiv.classList.add('hidden');
        }, 5000);
    }
}

// Show message function for appointment form
function showAppointmentMessage(message, type) {
    const messageDiv = document.getElementById('appointment-message');
    if (messageDiv) {
        console.log('📢 Showing message:', type, message);
        messageDiv.innerHTML = message;
        messageDiv.classList.remove('hidden', 'bg-green-100', 'text-green-800', 'bg-red-100', 'text-red-800', 'bg-yellow-100', 'text-yellow-800');
        
        if (type === 'success') {
            messageDiv.classList.add('bg-green-100', 'text-green-800');
            console.log('✅ Success message displayed');
        } else if (type === 'error') {
            messageDiv.classList.add('bg-red-100', 'text-red-800');
            console.log('❌ Error message displayed');
        } else {
            messageDiv.classList.add('bg-yellow-100', 'text-yellow-800');
        }

        // Make sure it's visible
        messageDiv.style.display = 'block';

        // Auto-hide after 10 seconds for success, keep error visible
        if (type === 'success') {
            setTimeout(function() {
                messageDiv.classList.add('hidden');
                messageDiv.style.display = 'none';
            }, 10000);
        }
    } else {
        console.error('❌ appointment-message div not found!');
    }
}

// Create Scroll to Top Button
function createScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.className = 'fixed bottom-8 right-8 bg-purple-600 text-white w-12 h-12 rounded-full shadow-lg hover:bg-purple-700 transition z-50';
    button.style.display = 'none';
    button.setAttribute('aria-label', 'Scroll to top');
    return button;
}

// Lazy Loading Images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Form Input Animation
document.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });

    input.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
});

// Prevent form resubmission on page refresh
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

// Add loading state to buttons
document.querySelectorAll('button[type="submit"]').forEach(button => {
    button.addEventListener('click', function() {
        if (this.form && this.form.checkValidity()) {
            this.disabled = true;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            
            setTimeout(() => {
                this.disabled = false;
                this.innerHTML = 'Submit';
            }, 3000);
        }
    });
});

// Accessibility: Skip to main content
const skipLink = document.createElement('a');
skipLink.href = '#main-content';
skipLink.textContent = 'Skip to main content';
skipLink.className = 'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-purple-600 text-white px-4 py-2 rounded';
document.body.insertBefore(skipLink, document.body.firstChild);

// Print functionality
function printPage() {
    window.print();
}

// Share functionality (if needed)
function shareOnSocialMedia(platform) {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(document.title);
    
    let shareUrl = '';
    
    switch(platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
            break;
        case 'linkedin':
            shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
            break;
        case 'whatsapp':
            shareUrl = `https://wa.me/?text=${title}%20${url}`;
            break;
    }
    
    if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
    }
}

// Console message
console.log('%c🦷 Sakthi Dental Clinic', 'color: #9333ea; font-size: 20px; font-weight: bold;');
console.log('%cWebsite developed for ShadowFox Internship', 'color: #666; font-size: 12px;');
