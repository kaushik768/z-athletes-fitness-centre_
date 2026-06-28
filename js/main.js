document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       SCROLL PROGRESS INDICATOR
       ========================================================================== */
    const scrollProgress = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        scrollProgress.style.width = scrollPercent + '%';
    });

    /* ==========================================================================
       HEADER SCROLL STYLE TOGGLE
       ========================================================================== */
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* ==========================================================================
       MOBILE NAVIGATION DRAWER
       ========================================================================== */
    const mobileToggle = document.querySelector('.mobile-nav-toggle');
    const mobileDrawer = document.querySelector('.mobile-nav-drawer');
    const drawerOverlay = document.querySelector('.drawer-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function toggleMenu() {
        mobileToggle.classList.toggle('active');
        mobileDrawer.classList.toggle('active');
        drawerOverlay.classList.toggle('active');
        
        // Adjust toggle button bars
        const bars = mobileToggle.querySelectorAll('.bar');
        if (mobileToggle.classList.contains('active')) {
            bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    }

    mobileToggle.addEventListener('click', toggleMenu);
    drawerOverlay.addEventListener('click', toggleMenu);
    
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileDrawer.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    /* ==========================================================================
       SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Keep observing or stop based on preference. Stop observing for one-shot animation.
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    /* ==========================================================================
       STATS NUMBER COUNTER ANIMATION
       ========================================================================== */
    const statsSection = document.querySelector('.stats-grid');
    const statNumbers = document.querySelectorAll('.stat-number');
    let counted = false;

    function startCounting() {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            const duration = 2000; // 2 seconds
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const elapsedTime = currentTime - startTime;
                if (elapsedTime < duration) {
                    const progress = elapsedTime / duration;
                    const currentValue = Math.floor(progress * target);
                    stat.textContent = currentValue + (target > 50 ? '+' : '+');
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.textContent = target + '+';
                }
            }
            requestAnimationFrame(updateCounter);
        });
    }

    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !counted) {
                    startCounting();
                    counted = true;
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statsObserver.observe(statsSection);
    }

    /* ==========================================================================
       PRICING PLAN DYNAMIC FILTER TOGGLE
       ========================================================================== */
    const ageToggle = document.getElementById('age-toggle');
    const labelUnder22 = document.getElementById('label-under-22');
    const labelAbove22 = document.getElementById('label-above-22');
    const pricingCards = document.querySelectorAll('.pricing-card');

    function togglePricing(showAbove22) {
        if (showAbove22) {
            ageToggle.setAttribute('aria-checked', 'true');
            labelAbove22.classList.add('active');
            labelUnder22.classList.remove('active');
            
            pricingCards.forEach(card => {
                if (card.getAttribute('data-age') === 'above-22') {
                    card.classList.remove('hidden');
                    // Force repaint for animation
                    void card.offsetWidth;
                    card.style.opacity = '1';
                } else {
                    card.classList.add('hidden');
                    card.style.opacity = '0';
                }
            });
        } else {
            ageToggle.setAttribute('aria-checked', 'false');
            labelUnder22.classList.add('active');
            labelAbove22.classList.remove('active');
            
            pricingCards.forEach(card => {
                if (card.getAttribute('data-age') === 'under-22') {
                    card.classList.remove('hidden');
                    void card.offsetWidth;
                    card.style.opacity = '1';
                } else {
                    card.classList.add('hidden');
                    card.style.opacity = '0';
                }
            });
        }
    }

    if (ageToggle) {
        ageToggle.addEventListener('click', () => {
            const isChecked = ageToggle.getAttribute('aria-checked') === 'true';
            togglePricing(!isChecked);
        });

        labelUnder22.addEventListener('click', () => togglePricing(false));
        labelAbove22.addEventListener('click', () => togglePricing(true));
    }

    /* ==========================================================================
       GYM GALLERY LIGHTBOX
       ========================================================================== */
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox-close');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('.gallery-img');
            const title = item.querySelector('.gallery-title').textContent;
            
            lightbox.style.display = 'block';
            lightboxImg.src = img.src;
            lightboxCaption.textContent = title;
            document.body.style.overflow = 'hidden'; // Disable scroll
        });
    });

    function closeLightbox() {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto'; // Enable scroll
    }

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target === lightboxClose) {
                closeLightbox();
            }
        });
    }

    // Keyboard support for Lightbox
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox && lightbox.style.display === 'block') {
            closeLightbox();
        }
    });

    /* ==========================================================================
       INTERACTIVE BMI CALCULATOR
       ========================================================================== */
    const bmiForm = document.getElementById('bmi-form');
    const weightInput = document.getElementById('bmi-weight');
    const heightInput = document.getElementById('bmi-height');
    const resultBox = document.getElementById('bmi-result-box');
    const resultVal = document.getElementById('result-bmi-val');
    const statusText = document.getElementById('result-status-text');
    const recommendationText = document.getElementById('result-recommendation');

    if (bmiForm) {
        bmiForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const weight = parseFloat(weightInput.value);
            const heightCm = parseFloat(heightInput.value);
            
            if (weight > 0 && heightCm > 0) {
                const heightM = heightCm / 100;
                const bmi = weight / (heightM * heightM);
                const bmiScore = bmi.toFixed(1);
                
                resultVal.textContent = bmiScore;
                
                let category = '';
                let recommendation = '';
                let statusClass = '';
                
                if (bmi < 18.5) {
                    category = 'Underweight';
                    recommendation = 'We recommend our <strong>Muscle Building Program</strong> combined with general nutritional guidance to build strength and pack on healthy mass.';
                    statusClass = 'text-danger';
                } else if (bmi >= 18.5 && bmi < 25) {
                    category = 'Normal Weight';
                    recommendation = 'Excellent! You are in a healthy range. We recommend our <strong>Strength & Conditioning</strong> routine to sculpt athletic definition.';
                    statusClass = 'text-success';
                } else if (bmi >= 25 && bmi < 30) {
                    category = 'Overweight';
                    recommendation = 'We recommend our customized <strong>Weight Loss Programs</strong> combined with high-intensity cardio circuits to melt fat and increase stamina.';
                    statusClass = 'text-danger'; // Using accent red for warnings
                } else {
                    category = 'Obese';
                    recommendation = 'Let\'s kickstart your transformation. We recommend structural <strong>Personal Training Coaching</strong> to begin your weight-loss journey safely.';
                    statusClass = 'text-danger';
                }
                
                statusText.textContent = category;
                statusText.className = statusClass;
                recommendationText.innerHTML = recommendation;
                
                // Show result box
                resultBox.classList.remove('hidden');
            }
        });
    }

    /* ==========================================================================
       INTERACTIVE MODAL INQUIRY FORM
       ========================================================================== */
    const modalOverlay = document.getElementById('inquiry-modal');
    const closeModalBtn = document.getElementById('close-modal');
    const openModalButtons = document.querySelectorAll('.open-modal-btn');
    const selectPlanButtons = document.querySelectorAll('.select-plan-btn');
    const modalPlanSelect = document.getElementById('modal-plan');

    function openModal() {
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    openModalButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Reset modal dropdown if standard join now button clicked
            if (modalPlanSelect) modalPlanSelect.value = 'general-inquiry';
            openModal();
        });
    });

    selectPlanButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const planName = btn.getAttribute('data-plan');
            if (modalPlanSelect) {
                // Map text strings to appropriate option values in select
                if (planName.includes('Under 22 - 1 Month')) modalPlanSelect.value = 'monthly-700';
                else if (planName.includes('Under 22 - 3 Months')) modalPlanSelect.value = '3-months-1900';
                else if (planName.includes('Under 22 - 6 Months')) modalPlanSelect.value = '6-months-3700';
                else if (planName.includes('Under 22 - 12 Months')) modalPlanSelect.value = '12-months-7300';
                else if (planName.includes('Above 22 - 1 Month')) modalPlanSelect.value = 'monthly-900';
                else if (planName.includes('Above 22 - 3 Months')) modalPlanSelect.value = '3-months-2400';
                else if (planName.includes('Above 22 - 6 Months')) modalPlanSelect.value = '6-months-4400';
                else if (planName.includes('Above 22 - 12 Months')) modalPlanSelect.value = '12-months-8500';
            }
            openModal();
        });
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }

    /* ==========================================================================
       FAQ ACCORDIONS
       ========================================================================== */
    const faqAccordions = document.querySelectorAll('.faq-accordion');
    
    faqAccordions.forEach(acc => {
        const toggle = acc.querySelector('.faq-toggle');
        const content = acc.querySelector('.faq-content');
        
        toggle.addEventListener('click', () => {
            const isOpen = toggle.getAttribute('aria-expanded') === 'true';
            
            // Close other accordions
            faqAccordions.forEach(other => {
                if (other !== acc) {
                    other.querySelector('.faq-toggle').setAttribute('aria-expanded', 'false');
                    other.querySelector('.faq-content').style.maxHeight = null;
                }
            });
            
            if (isOpen) {
                toggle.setAttribute('aria-expanded', 'false');
                content.style.maxHeight = null;
            } else {
                toggle.setAttribute('aria-expanded', 'true');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });

    /* ==========================================================================
       ACTIVE LINK ON SCROLL
       ========================================================================== */
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
});
