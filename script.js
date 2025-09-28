// Initialize Lucide icons
lucide.createIcons();

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Hero section animations
    const heroTimeline = gsap.timeline();
    
    heroTimeline
        .from('.hero-content h1', {
            duration: 1.2,
            y: 100,
            opacity: 0,
            ease: 'power3.out'
        })
        .from('.hero-content p', {
            duration: 1,
            y: 50,
            opacity: 0,
            ease: 'power3.out'
        }, '-=0.5')
        .from('.hero-content .flex', {
            duration: 1,
            y: 30,
            opacity: 0,
            ease: 'power3.out'
        }, '-=0.3');

    // Function to initialize animations
    function initAnimations() {
        // Animation des cartes de fonctionnalités
        gsap.utils.toArray('.feature-card').forEach((card, index) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                },
                duration: 0.8,
                y: 60,
                opacity: 0,
                scale: 0.95,
                ease: 'power3.out',
                delay: index * 0.15
            });
        });

        // Animation des éléments de statistiques
        gsap.utils.toArray('.stat-card').forEach((card, index) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                },
                duration: 0.8,
                y: 50,
                opacity: 0,
                scale: 0.9,
                ease: 'power3.out',
                delay: index * 0.1
            });
        });

        // Animation des étapes "Comment ça marche"
        gsap.utils.toArray('.step-card').forEach((card, index) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                },
                duration: 0.8,
                y: 40,
                opacity: 0,
                ease: 'power3.out',
                delay: index * 0.2
            });
        });

        // Animation des cartes d'avantages
        gsap.utils.toArray('.advantage-card').forEach((card, index) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                },
                duration: 0.8,
                y: 50,
                opacity: 0,
                scale: 0.95,
                ease: 'power3.out',
                delay: index * 0.15
            });
        });

        // Animation des cartes de tarifs
        gsap.utils.toArray('.pricing-card').forEach((card, index) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                },
                duration: 0.8,
                y: 60,
                opacity: 0,
                scale: 0.95,
                ease: 'power3.out',
                delay: index * 0.15
            });
        });
    }

    initAnimations();

    // Navbar scroll effect
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('nav');
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            navbar.classList.add('bg-dark-blue/95');
            navbar.classList.remove('bg-dark-blue/80');
        } else {
            navbar.classList.add('bg-dark-blue/80');
            navbar.classList.remove('bg-dark-blue/95');
        }
        
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            // Scrolling down
            gsap.to(navbar, {duration: 0.3, y: -100, ease: 'power2.out'});
        } else {
            // Scrolling up
            gsap.to(navbar, {duration: 0.3, y: 0, ease: 'power2.out'});
        }
        
        lastScrollY = currentScrollY;
    });

    // Button hover animations
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            gsap.to(button, {
                duration: 0.3,
                scale: 1.05,
                ease: 'power2.out'
            });
        });
        
        button.addEventListener('mouseleave', () => {
            gsap.to(button, {
                duration: 0.3,
                scale: 1,
                ease: 'power2.out'
            });
        });
    });

    // Card hover effects
    const cards = document.querySelectorAll('.feature-card, .advantage-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                duration: 0.4,
                y: -10,
                rotationX: 5,
                rotationY: 5,
                transformPerspective: 1000,
                ease: 'power2.out'
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                duration: 0.4,
                y: 0,
                rotationX: 0,
                rotationY: 0,
                ease: 'power2.out'
            });
        });
    });

    // Parallax effect for floating elements
    gsap.utils.toArray('.floating-animation').forEach(element => {
        gsap.to(element, {
            scrollTrigger: {
                trigger: element,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            },
            y: -100,
            ease: 'none'
        });
    });

    // Text gradient animation
    const gradientTexts = document.querySelectorAll('.text-gradient');
    gradientTexts.forEach(text => {
        const gradientAnimation = gsap.to(text, {
            duration: 3,
            backgroundPosition: '200% center',
            ease: 'none',
            repeat: -1,
            yoyo: true,
            paused: true
        });
        
        text.addEventListener('mouseenter', () => gradientAnimation.play());
        text.addEventListener('mouseleave', () => gradientAnimation.pause());
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                gsap.to(window, {
                    duration: 1.5,
                    scrollTo: {
                        y: target,
                        offsetY: 80
                    },
                    ease: 'power3.inOut'
                });
            }
        });
    });

    // Loading animation for the page
    const pageLoader = gsap.timeline();
    pageLoader
        .set('body', {overflow: 'hidden'})
        .to('.hero-content', {
            duration: 0.1,
            opacity: 0
        })
        .to('.hero-content', {
            duration: 1.5,
            opacity: 1,
            ease: 'power3.out',
            delay: 0.5
        })
        .set('body', {overflow: 'auto'});

    // Intersection Observer for enhanced scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // Mobile menu toggle (if needed)
    const mobileMenuButton = document.querySelector('[data-mobile-menu]');
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', () => {
            // Add mobile menu functionality here if needed
            console.log('Mobile menu clicked');
        });
    }

    // Add scroll progress indicator
    const scrollProgress = document.createElement('div');
    scrollProgress.className = 'fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-cyan to-accent-purple z-50 origin-left scale-x-0';
    document.body.appendChild(scrollProgress);

    gsap.to(scrollProgress, {
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.3
        },
        scaleX: 1,
        ease: 'none'
    });

    // Enhanced glow effects on scroll
    ScrollTrigger.create({
        trigger: '.glow-effect',
        start: 'top 80%',
        end: 'bottom 20%',
        onEnter: () => {
            gsap.to('.glow-effect', {
                duration: 0.5,
                boxShadow: '0 0 30px rgba(6, 182, 212, 0.4)',
                ease: 'power2.out'
            });
        },
        onLeave: () => {
            gsap.to('.glow-effect', {
                duration: 0.5,
                boxShadow: '0 0 20px rgba(6, 182, 212, 0.3)',
                ease: 'power2.out'
            });
        }
    });

    // Performance optimization: Reduce motion for users who prefer it
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.globalTimeline.timeScale(0.5);
        ScrollTrigger.config({
            autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load'
        });
    }

    // ROI Calculator functionality
    initROICalculator();
    
    // Statistics counters functionality
    initStatisticsCounters();
    
    // Chatbot functionality
    initChatbot();
    
    // Trust badges animation
    initTrustBadges();
    
    // Testimonials animation
    initTestimonialsAnimations();
    
    // Contact modal functionality
    initContactModal();
    
    console.log('MailZen animations initialized ✨');
});

// ROI Calculator Implementation
function initROICalculator() {
    const emailSlider = document.getElementById('emailSlider');
    const hourlyRateInput = document.getElementById('hourlyRate');
    const emailCountDisplay = document.getElementById('emailCount');
    const timeSavedDisplay = document.getElementById('timeSaved');
    const moneySavedDisplay = document.getElementById('moneySaved');
    const productivityGainDisplay = document.getElementById('productivityGain');
    
    if (!emailSlider) {
        return;
    }
    
    function calculateROI() {
        const emailsPerDay = parseInt(emailSlider.value);
        const hourlyRate = parseFloat(hourlyRateInput.value) || 50;
        
        // Calculs basés sur des métriques réalistes
        const timePerEmail = 1.5; // minutes par email
        const automationEfficiency = 0.7; // 70% d'automatisation
        const workingDaysPerYear = 250;
        
        // Calcul du temps économisé
        const totalTimePerDay = emailsPerDay * timePerEmail; // minutes
        const timeSavedPerDay = totalTimePerDay * automationEfficiency; // minutes
        const timeSavedHours = Math.floor(timeSavedPerDay / 60);
        const timeSavedMinutes = Math.round(timeSavedPerDay % 60);
        
        // Calcul de l'économie financière
        const dailySavings = (timeSavedPerDay / 60) * hourlyRate;
        const annualSavings = dailySavings * workingDaysPerYear;
        
        // Calcul du gain de productivité (basé sur le nombre d'emails)
        const productivityGain = Math.min(Math.round(emailsPerDay * 0.15 + 35), 95);
        
        // Animation des compteurs
        animateCounter(emailCountDisplay, emailsPerDay, 0, '');
        animateTimeCounter(timeSavedDisplay, timeSavedHours, timeSavedMinutes);
        animateCounter(moneySavedDisplay, Math.round(annualSavings), 0, '€', true);
        animateCounter(productivityGainDisplay, productivityGain, 0, '%', false, '+');
    }
    
    function animateCounter(element, targetValue, startValue = 0, suffix = '', addSpaces = false, prefix = '') {
        const duration = 1000;
        const startTime = performance.now();
        
        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function pour un effet plus naturel
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentValue = Math.round(startValue + (targetValue - startValue) * easeOutQuart);
            
            let displayValue = prefix + (addSpaces ? currentValue.toLocaleString('fr-FR') : currentValue) + suffix;
            element.textContent = displayValue;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        }
        
        requestAnimationFrame(updateCounter);
    }
    
    function animateTimeCounter(element, hours, minutes) {
        const duration = 1000;
        const startTime = performance.now();
        
        function updateTimeCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentHours = Math.round(hours * easeOutQuart);
            const currentMinutes = Math.round(minutes * easeOutQuart);
            
            let timeString = '';
            if (currentHours > 0) {
                timeString += currentHours + 'h';
                if (currentMinutes > 0) {
                    timeString += ' ' + currentMinutes + 'min';
                }
            } else {
                timeString = currentMinutes + 'min';
            }
            
            element.textContent = timeString;
            
            if (progress < 1) {
                requestAnimationFrame(updateTimeCounter);
            }
        }
        
        requestAnimationFrame(updateTimeCounter);
    }
    
    // Event listeners
    emailSlider.addEventListener('input', function() {
        emailCountDisplay.textContent = this.value;
        calculateROI();
        
        // Animation du slider
        gsap.to(this, {
            duration: 0.1,
            scale: 1.02,
            yoyo: true,
            repeat: 1,
            ease: 'power2.out'
        });
    });
    
    hourlyRateInput.addEventListener('input', calculateROI);
    
    // Animation d'entrée du calculateur
    gsap.from('#calculateur-roi .bg-dark-gray\\/80', {
        scrollTrigger: {
            trigger: '#calculateur-roi',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1.2,
        y: 100,
        opacity: 0,
        scale: 0.9,
        ease: 'back.out(1.7)'
    });
    
    // Animation des contrôles (nouvelle structure md:grid-cols-2)
    gsap.from('#calculateur-roi .grid.md\\:grid-cols-2 > div', {
        scrollTrigger: {
            trigger: '#calculateur-roi',
            start: 'top 70%',
            end: 'bottom 30%',
            toggleActions: 'play none none reverse'
        },
        duration: 0.8,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: 'power3.out'
    });
    
    // Animation des résultats (cards principales) - Simplifiée pour éviter les problèmes
    gsap.set('#roi-results > div', { opacity: 1, y: 0, scale: 1 });
    
    gsap.from('#roi-results > div', {
        scrollTrigger: {
            trigger: '#roi-results',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        duration: 0.8,
        y: 30,
        opacity: 0,
        stagger: 0.1,
        ease: 'power2.out'
    });
    
    // Animation du CTA et badges
    gsap.from('#calculateur-roi .text-center button', {
        scrollTrigger: {
            trigger: '#calculateur-roi',
            start: 'top 50%',
            end: 'bottom 50%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        y: 30,
        opacity: 0,
        scale: 0.95,
        ease: 'back.out(1.7)',
        delay: 0.6
    });
    
    // Animation des badges de confiance
    gsap.from('#calculateur-roi .flex.flex-wrap > div', {
        scrollTrigger: {
            trigger: '#calculateur-roi',
            start: 'top 40%',
            end: 'bottom 60%',
            toggleActions: 'play none none reverse'
        },
        duration: 0.6,
        y: 20,
        opacity: 0,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.8
    });
    
    // Calcul initial
    calculateROI();
}

// Statistics Counters Implementation
function initStatisticsCounters() {
    const emailsProcessedElement = document.getElementById('emailsProcessed');
    const satisfactionRateElement = document.getElementById('satisfactionRate');
    const timeSavedDailyElement = document.getElementById('timeSavedDaily');
    
    if (!emailsProcessedElement) {
        return;
    }
    
    // Valeurs cibles des statistiques
    const targetValues = {
        emailsProcessed: 50000,
        satisfactionRate: 95,
        timeSavedDaily: 3
    };
    
    let hasAnimated = false;
    
    function animateStatCounter(element, targetValue, duration = 2000, suffix = '', prefix = '') {
        const startTime = performance.now();
        const startValue = 0;
        
        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function pour un effet plus naturel
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentValue = Math.round(startValue + (targetValue - startValue) * easeOutQuart);
            
            let displayValue = prefix + currentValue.toLocaleString('fr-FR') + suffix;
            element.textContent = displayValue;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        }
        
        requestAnimationFrame(updateCounter);
    }
    
    // Animation des statistiques au scroll - Simplifiée
    gsap.set('#stats-grid > div', { opacity: 1, y: 0, scale: 1 });
    
    gsap.from('#stats-grid > div', {
        scrollTrigger: {
            trigger: '#stats-grid',
            start: 'top 80%',
            onEnter: () => {
                if (!hasAnimated) {
                    hasAnimated = true;
                    
                    // Animation des compteurs avec délais échelonnés
                    setTimeout(() => animateStatCounter(emailsProcessedElement, targetValues.emailsProcessed, 2500), 300);
                    setTimeout(() => animateStatCounter(satisfactionRateElement, targetValues.satisfactionRate, 2000), 600);
                    setTimeout(() => animateStatCounter(timeSavedDailyElement, targetValues.timeSavedDaily, 1800), 900);
                }
            }
        },
        duration: 0.8,
        y: 30,
        opacity: 0,
        stagger: 0.1,
        ease: 'power2.out'
    });
    
    // Animation des badges de confiance
    gsap.from('#statistiques .flex.flex-wrap > div', {
        scrollTrigger: {
            trigger: '#statistiques',
            start: 'top 60%'
        },
        duration: 0.8,
        y: 30,
        opacity: 0,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 1.2
    });
}

// Chatbot Implementation
function initChatbot() {
    const chatbotBubble = document.getElementById('chatbot-bubble');
    const chatbotWindow = document.getElementById('chatbot-window');
    const chatbotClose = document.getElementById('chatbot-close');
    const chatbotInput = document.getElementById('chatbot-input');
    const chatbotSend = document.getElementById('chatbot-send');
    const chatbotMessages = document.getElementById('chatbot-messages');
    const quickButtons = document.querySelectorAll('.chatbot-quick-btn');
    
    if (!chatbotBubble) {
        return;
    }
    
    let isOpen = false;
    
    // Réponses pré-programmées
    const responses = {
        'tarifs': {
            text: "💰 Nos tarifs sont très compétitifs !\n\n• **Starter** : 9€/mois - Jusqu'à 1000 emails\n• **Pro** : 29€/mois - Emails illimités\n• **Enterprise** : Sur devis\n\n✨ 14 jours d'essai gratuit !",
            followUp: "Souhaitez-vous commencer votre essai gratuit ?"
        },
        'demo': {
            text: "🚀 Parfait ! Voici ce que MailZen peut faire :\n\n• Tri automatique intelligent\n• Réponses suggérées\n• Planification d'envois\n• Analyses de productivité\n\nVoulez-vous que je vous montre le calculateur ROI ?",
            followUp: "Laissez-moi votre email pour une démo personnalisée !"
        },
        'contact': {
            text: "📧 Plusieurs façons de nous contacter :\n\n• Email : hello@mailzen.com\n• Chat en direct (ici !)\n• Téléphone : +33 1 23 45 67 89\n\nJe peux aussi collecter vos coordonnées !",
            followUp: "Quel est votre email pour un suivi personnalisé ?"
        },
        'default': {
            text: "Je comprends votre question ! MailZen est conçu pour simplifier votre gestion d'emails.\n\nVoici ce que je peux vous expliquer :\n• 💰 Nos tarifs\n• 🚀 Une démonstration\n• 📧 Comment nous contacter",
            followUp: "Que souhaitez-vous savoir en priorité ?"
        }
    };
    
    let isDismissed = localStorage.getItem('chatbot-dismissed') === 'true';
    
    if (isDismissed) {
        chatbotBubble.style.display = 'none';
        return;
    }
    
    // Animation d'entrée de la bulle - Visible immédiatement
    gsap.set(chatbotBubble, { opacity: 1, scale: 1 });
    
    gsap.from(chatbotBubble, {
        duration: 0.6,
        scale: 0,
        ease: 'back.out(1.4)',
        delay: 2
    });
    
    // Pulse subtil pour attirer l'attention
    gsap.to(chatbotBubble, {
        duration: 2,
        scale: 1.03,
        yoyo: true,
        repeat: 3,
        ease: 'power2.inOut',
        delay: 8
    });
    
    // Ouvrir/fermer le chat
    function toggleChat() {
        isOpen = !isOpen;
        
        if (isOpen) {
            chatbotWindow.classList.remove('hidden');
            gsap.from(chatbotWindow, {
                duration: 0.3,
                scale: 0.8,
                opacity: 0,
                transformOrigin: 'bottom right',
                ease: 'back.out(1.7)'
            });
        } else {
            gsap.to(chatbotWindow, {
                duration: 0.2,
                scale: 0.8,
                opacity: 0,
                transformOrigin: 'bottom right',
                ease: 'power2.in',
                onComplete: () => {
                    chatbotWindow.classList.add('hidden');
                }
            });
        }
    }
    
    // Ajouter un message
    function addMessage(text, isUser = false, isEmail = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`;
        
        const avatar = document.createElement('div');
        avatar.className = `w-8 h-8 ${isUser ? 'bg-accent-purple/20' : 'bg-accent-cyan/20'} rounded-full flex items-center justify-center flex-shrink-0`;
        avatar.innerHTML = `<i data-lucide="${isUser ? 'user' : 'bot'}" class="w-4 h-4 ${isUser ? 'text-accent-purple' : 'text-accent-cyan'}"></i>`;
        
        const bubble = document.createElement('div');
        bubble.className = `${isUser ? 'bg-accent-purple/20 rounded-2xl rounded-tr-sm' : 'bg-white/10 rounded-2xl rounded-tl-sm'} p-3 max-w-xs`;
        
        if (isEmail) {
            bubble.innerHTML = `
                <p class="text-gray-200 text-sm mb-3">${text}</p>
                <div class="flex gap-2">
                    <input type="email" id="email-input" placeholder="votre@email.com" 
                           class="flex-1 bg-gray-600 border border-gray-500 rounded-lg px-3 py-1 text-white placeholder-gray-400 text-sm">
                    <button id="email-submit" class="bg-accent-cyan text-white px-3 py-1 rounded-lg text-sm hover:bg-accent-cyan/80 transition-colors">
                        Envoyer
                    </button>
                </div>
            `;
        } else {
            bubble.innerHTML = `<p class="text-gray-200 text-sm whitespace-pre-line">${text}</p>`;
        }
        
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(bubble);
        chatbotMessages.appendChild(messageDiv);
        
        // Scroll vers le bas
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        
        // Animation d'apparition
        gsap.from(messageDiv, {
            duration: 0.3,
            y: 20,
            opacity: 0,
            ease: 'power2.out'
        });
        
        // Réinitialiser les icônes Lucide
        lucide.createIcons();
        
        // Gérer la collecte d'email
        if (isEmail) {
            const emailSubmit = bubble.querySelector('#email-submit');
            const emailInput = bubble.querySelector('#email-input');
            
            emailSubmit.addEventListener('click', () => {
                const email = emailInput.value.trim();
                if (email && email.includes('@')) {
                    addMessage(`Merci ! Nous avons enregistré ${email}. Notre équipe vous contactera sous 24h ! 🎉`, false);
                    emailInput.value = '';
                } else {
                    emailInput.style.borderColor = '#ef4444';
                    setTimeout(() => emailInput.style.borderColor = '', 2000);
                }
            });
            
            emailInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    emailSubmit.click();
                }
            });
        }
    }
    
    // Traiter les messages
    function processMessage(message) {
        const lowerMessage = message.toLowerCase();
        let response = responses.default;
        
        if (lowerMessage.includes('tarif') || lowerMessage.includes('prix') || lowerMessage.includes('coût')) {
            response = responses.tarifs;
        } else if (lowerMessage.includes('demo') || lowerMessage.includes('démonstration') || lowerMessage.includes('essai')) {
            response = responses.demo;
        } else if (lowerMessage.includes('contact') || lowerMessage.includes('email') || lowerMessage.includes('téléphone')) {
            response = responses.contact;
        }
        
        // Réponse du bot
        setTimeout(() => {
            addMessage(response.text, false);
            
            // Question de suivi pour collecter l'email
            setTimeout(() => {
                addMessage(response.followUp, false, true);
            }, 1500);
        }, 500);
    }
    
    // Event listeners
    chatbotBubble.addEventListener('click', (e) => {
        if (e.target.closest('#chatbot-dismiss')) {
            return; // Ne pas ouvrir le chat si on clique sur dismiss
        }
        toggleChat();
    });
    chatbotClose.addEventListener('click', toggleChat);
    
    // Bouton pour fermer définitivement
    const dismissButton = document.getElementById('chatbot-dismiss');
    dismissButton.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // Animation de disparition
        gsap.to(chatbotBubble, {
            duration: 0.3,
            scale: 0,
            opacity: 0,
            ease: 'power2.in',
            onComplete: () => {
                chatbotBubble.style.display = 'none';
                localStorage.setItem('chatbot-dismissed', 'true');
            }
        });
    });
    
    chatbotSend.addEventListener('click', () => {
        const message = chatbotInput.value.trim();
        if (message) {
            addMessage(message, true);
            chatbotInput.value = '';
            processMessage(message);
        }
    });
    
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            chatbotSend.click();
        }
    });
    
    // Boutons rapides
    quickButtons.forEach(button => {
        button.addEventListener('click', () => {
            const text = button.textContent.trim();
            addMessage(text, true);
            
            if (text.includes('Tarifs')) {
                processMessage('tarifs');
            } else if (text.includes('Démo')) {
                processMessage('demo');
            } else if (text.includes('Contact')) {
                processMessage('contact');
            }
        });
    });
}

// Trust Badges Animation
function initTrustBadges() {
    const trustBadges = document.getElementById('trust-badges');
    
    if (!trustBadges) {
        return;
    }
    
    // Animation des badges de confiance au scroll
    gsap.from('#trust-badges > div', {
        scrollTrigger: {
            trigger: '#trust-badges',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        duration: 0.8,
        y: 40,
        opacity: 0,
        scale: 0.9,
        stagger: 0.1,
        ease: 'back.out(1.2)'
    });
    
    // Animation de hover renforcée pour les badges
    const badges = trustBadges.querySelectorAll('.group');
    badges.forEach(badge => {
        badge.addEventListener('mouseenter', () => {
            gsap.to(badge, {
                duration: 0.3,
                y: -5,
                scale: 1.02,
                ease: 'power2.out'
            });
        });
        
        badge.addEventListener('mouseleave', () => {
            gsap.to(badge, {
                duration: 0.3,
                y: 0,
                scale: 1,
                ease: 'power2.out'
            });
        });
    });
}

// Testimonials Animation
function initTestimonialsAnimations() {
    // Animate testimonial cards on scroll
    gsap.utils.toArray('.testimonial-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            y: 60,
            opacity: 0,
            scale: 0.95,
            ease: 'power3.out',
            delay: index * 0.15
        });
    });

    // Animate company logos
    gsap.from('#temoignages .flex.flex-wrap > div', {
        scrollTrigger: {
            trigger: '#temoignages .flex.flex-wrap',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        duration: 0.6,
        y: 30,
        opacity: 0,
        stagger: 0.1,
        ease: 'back.out(1.2)'
    });

    // Animate global statistics
    gsap.from('#temoignages .grid.grid-cols-2 > div', {
        scrollTrigger: {
            trigger: '#temoignages .grid.grid-cols-2',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        duration: 0.8,
        y: 40,
        opacity: 0,
        scale: 0.9,
        stagger: 0.1,
        ease: 'back.out(1.2)'
    });

    // Add hover effects to testimonial cards
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    testimonialCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                duration: 0.3,
                y: -10,
                scale: 1.02,
                ease: 'power2.out'
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                duration: 0.3,
                y: 0,
                scale: 1,
                ease: 'power2.out'
            });
        });
    });
}

// Contact Modal Management
function initContactModal() {
    const modal = document.getElementById('contactModal');
    const modalContent = document.getElementById('contactModalContent');
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    
    // Boutons pour ouvrir le modal
    const contactButtons = document.querySelectorAll('[data-contact]');
    const chatbotContactBtn = document.querySelector('.chatbot-quick-btn:last-child'); // Bouton "📧 Contact"
    const demoButtons = document.querySelectorAll('button');
    
    // Boutons pour fermer le modal
    const closeButtons = document.querySelectorAll('#closeContactModal, #cancelBtn, #closeSuccessModal');
    
    // Ouvrir le modal
    function openModal() {
        console.log('Opening contact modal...');
        modal.classList.remove('hidden');
        setTimeout(() => {
            modal.classList.remove('opacity-0');
            modalContent.classList.remove('scale-95');
            modalContent.classList.add('scale-100');
        }, 10);
        document.body.style.overflow = 'hidden';
    }
    
    // Fermer le modal
    function closeModal() {
        modal.classList.add('opacity-0');
        modalContent.classList.remove('scale-100');
        modalContent.classList.add('scale-95');
        setTimeout(() => {
            modal.classList.add('hidden');
            form.classList.remove('hidden');
            successMessage.classList.add('hidden');
            resetForm();
        }, 300);
        document.body.style.overflow = '';
    }
    
    // Event listeners pour ouvrir le modal
    contactButtons.forEach(btn => {
        btn.addEventListener('click', openModal);
    });
    
    // Bouton contact du chatbot
    if (chatbotContactBtn) {
        chatbotContactBtn.addEventListener('click', openModal);
    }
    
    // Bouton tarifs du chatbot
    const chatbotPricingBtn = document.querySelector('.chatbot-quick-btn:first-child'); // Bouton "💰 Tarifs"
    if (chatbotPricingBtn) {
        chatbotPricingBtn.addEventListener('click', () => {
            document.getElementById('tarifs').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Boutons spécifiques par ID
    const heroDiscoverBtn = document.getElementById('heroDiscoverBtn');
    const heroDemoBtn = document.getElementById('heroDemoBtn');
    
    if (heroDiscoverBtn) {
        console.log('Hero Discover button found, adding listener');
        heroDiscoverBtn.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Hero Discover button clicked');
            openModal();
        });
    }
    if (heroDemoBtn) {
        console.log('Hero Demo button found, adding listener');
        heroDemoBtn.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Hero Demo button clicked');
            openModal();
        });
    }
    
    // Tous les autres boutons de démo/contact (éviter les doublons)
    demoButtons.forEach(btn => {
        // Éviter les boutons déjà traités
        if (btn.id === 'heroDiscoverBtn' || btn.id === 'heroDemoBtn') {
            return;
        }
        
        const btnText = btn.textContent.toLowerCase();
        if (btnText.includes('démo') || btnText.includes('découvrir') || btnText.includes('commencer') || btnText.includes('contact')) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Other button clicked:', btnText);
                openModal();
            });
        }
    });
    
    // Event listeners pour fermer le modal
    closeButtons.forEach(btn => {
        btn.addEventListener('click', closeModal);
    });
    
    // Fermer en cliquant sur le backdrop
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Fermer avec Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });
    
    // Validation en temps réel
    initFormValidation();
    
    // Auto-complétion entreprise
    initCompanyAutocomplete();
    
    // Soumission du formulaire
    form.addEventListener('submit', handleFormSubmit);
}

// Validation en temps réel
function initFormValidation() {
    const formGroups = document.querySelectorAll('.form-group');
    
    formGroups.forEach(group => {
        const input = group.querySelector('input, textarea, select');
        const errorMessage = group.querySelector('.error-message');
        const validationIcon = group.querySelector('.validation-icon');
        
        if (!input) {
            return;
        }
        
        input.addEventListener('input', () => validateField(input, errorMessage, validationIcon));
        input.addEventListener('blur', () => validateField(input, errorMessage, validationIcon));
    });
    
    // Compteur de caractères pour le message
    const messageField = document.getElementById('message');
    const messageCount = document.getElementById('messageCount');
    
    messageField.addEventListener('input', () => {
        const count = messageField.value.length;
        messageCount.textContent = count;
        
        if (count > 500) {
            messageCount.classList.add('text-red-400');
            messageCount.classList.remove('text-gray-400');
        } else {
            messageCount.classList.remove('text-red-400');
            messageCount.classList.add('text-gray-400');
        }
    });
}

// Validation d'un champ
function validateField(input, errorMessage, validationIcon) {
    const value = input.value.trim();
    let isValid = true;
    let message = '';
    
    // Validation selon le type de champ
    switch (input.type) {
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            isValid = emailRegex.test(value);
            message = isValid ? '' : 'Veuillez entrer un email valide';
            break;
            
        case 'text':
            if (input.required) {
                isValid = value.length >= 2;
                message = isValid ? '' : 'Ce champ doit contenir au moins 2 caractères';
            }
            break;
            
        default:
            if (input.required) {
                isValid = value.length > 0;
                message = isValid ? '' : 'Ce champ est requis';
            }
    }
    
    // Validation spéciale pour le message
    if (input.id === 'message') {
        if (value.length > 500) {
            isValid = false;
            message = 'Le message ne peut pas dépasser 500 caractères';
        } else if (value.length < 10) {
            isValid = false;
            message = 'Le message doit contenir au moins 10 caractères';
        }
    }
    
    // Mise à jour de l'interface
    if (isValid && value.length > 0) {
        input.classList.remove('border-red-400');
        input.classList.add('border-green-400');
        errorMessage.textContent = '';
        errorMessage.classList.add('hidden');
        validationIcon.classList.remove('hidden');
        
        // Animation de validation
        gsap.fromTo(validationIcon, 
            { scale: 0, rotation: -180 },
            { scale: 1, rotation: 0, duration: 0.3, ease: 'back.out(1.7)' }
        );
    } else if (!isValid && value.length > 0) {
        input.classList.add('border-red-400');
        input.classList.remove('border-green-400');
        errorMessage.textContent = message;
        errorMessage.classList.remove('hidden');
        validationIcon.classList.add('hidden');
    } else {
        input.classList.remove('border-red-400', 'border-green-400');
        errorMessage.classList.add('hidden');
        validationIcon.classList.add('hidden');
    }
    
    return isValid;
}

// Auto-complétion entreprise
function initCompanyAutocomplete() {
    const companyInput = document.getElementById('company');
    const suggestions = document.getElementById('companySuggestions');
    
    // Liste d'entreprises fictives pour l'auto-complétion
    const companies = [
        'Google France', 'Microsoft France', 'Amazon France', 'Apple France',
        'Meta France', 'Netflix France', 'Spotify France', 'Uber France',
        'Airbnb France', 'Tesla France', 'Adobe France', 'Salesforce France',
        'Oracle France', 'IBM France', 'Intel France', 'NVIDIA France',
        'Dropbox France', 'Slack France', 'Zoom France', 'Notion France',
        'Figma France', 'Canva France', 'Stripe France', 'PayPal France',
        'BNP Paribas', 'Société Générale', 'Crédit Agricole', 'BPCE',
        'Orange', 'SFR', 'Bouygues Telecom', 'Free',
        'LVMH', 'L\'Oréal', 'Danone', 'Schneider Electric',
        'Capgemini', 'Atos', 'Sopra Steria', 'Dassault Systèmes',
        'Thales', 'Safran', 'Airbus', 'Renault', 'Peugeot'
    ];
    
    let selectedIndex = -1;
    
    companyInput.addEventListener('input', () => {
        const query = companyInput.value.trim().toLowerCase();
        
        if (query.length < 2) {
            suggestions.classList.add('hidden');
            return;
        }
        
        const matches = companies.filter(company => 
            company.toLowerCase().includes(query)
        ).slice(0, 5);
        
        if (matches.length > 0) {
            suggestions.innerHTML = matches.map((company, index) => 
                `<div class="suggestion-item px-4 py-3 hover:bg-white/10 cursor-pointer transition-colors ${index === selectedIndex ? 'bg-white/10' : ''}" data-company="${company}">
                    <div class="flex items-center">
                        <i data-lucide="building" class="w-4 h-4 mr-3 text-accent-cyan"></i>
                        <span class="text-white">${company}</span>
                    </div>
                </div>`
            ).join('');
            
            suggestions.classList.remove('hidden');
            
            // Event listeners pour les suggestions
            suggestions.querySelectorAll('.suggestion-item').forEach((item, index) => {
                item.addEventListener('click', () => {
                    companyInput.value = item.dataset.company;
                    suggestions.classList.add('hidden');
                    validateField(companyInput, 
                        companyInput.closest('.form-group').querySelector('.error-message'),
                        companyInput.closest('.form-group').querySelector('.validation-icon')
                    );
                });
            });
        } else {
            suggestions.classList.add('hidden');
        }
    });
    
    // Navigation au clavier
    companyInput.addEventListener('keydown', (e) => {
        const items = suggestions.querySelectorAll('.suggestion-item');
        
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            selectedIndex = Math.min(selectedIndex + 1, items.length - 1);
            updateSelection(items);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            selectedIndex = Math.max(selectedIndex - 1, -1);
            updateSelection(items);
        } else if (e.key === 'Enter' && selectedIndex >= 0) {
            e.preventDefault();
            items[selectedIndex].click();
        } else if (e.key === 'Escape') {
            suggestions.classList.add('hidden');
            selectedIndex = -1;
        }
    });
    
    function updateSelection(items) {
        items.forEach((item, index) => {
            if (index === selectedIndex) {
                item.classList.add('bg-white/10');
            } else {
                item.classList.remove('bg-white/10');
            }
        });
    }
    
    // Fermer les suggestions en cliquant ailleurs
    document.addEventListener('click', (e) => {
        if (!companyInput.contains(e.target) && !suggestions.contains(e.target)) {
            suggestions.classList.add('hidden');
            selectedIndex = -1;
        }
    });
}

// Soumission du formulaire
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const submitText = submitBtn.querySelector('.submit-text');
    const loadingText = submitBtn.querySelector('.loading-text');
    const successMessage = document.getElementById('successMessage');
    
    // Validation complète du formulaire
    const formGroups = document.querySelectorAll('.form-group');
    let isFormValid = true;
    
    formGroups.forEach(group => {
        const input = group.querySelector('input, textarea, select');
        const errorMessage = group.querySelector('.error-message');
        const validationIcon = group.querySelector('.validation-icon');
        
        if (input && input.required) {
            const isValid = validateField(input, errorMessage, validationIcon);
            if (!isValid) {
                isFormValid = false;
            }
        }
    });
    
    if (!isFormValid) {
        // Animation d'erreur
        gsap.to(form, {
            x: [0, -10, 10, -5, 5, 0],
            duration: 0.5,
            ease: 'power2.out'
        });
        return;
    }
    
    // Animation de soumission
    submitBtn.disabled = true;
    submitText.classList.add('hidden');
    loadingText.classList.remove('hidden');
    
    // Simulation d'envoi (remplacer par vraie API)
    try {
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Succès
        form.classList.add('hidden');
        successMessage.classList.remove('hidden');
        
        // Animation de succès
        gsap.fromTo(successMessage, 
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
        );
        
    } catch (error) {
        console.error('Erreur lors de l\'envoi:', error);
        // Gestion d'erreur
        submitBtn.disabled = false;
        submitText.classList.remove('hidden');
        loadingText.classList.add('hidden');
    }
}

// Réinitialiser le formulaire
function resetForm() {
    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const submitText = submitBtn.querySelector('.submit-text');
    const loadingText = submitBtn.querySelector('.loading-text');
    
    form.reset();
    submitBtn.disabled = false;
    submitText.classList.remove('hidden');
    loadingText.classList.add('hidden');
    
    // Réinitialiser les validations
    document.querySelectorAll('.form-group').forEach(group => {
        const input = group.querySelector('input, textarea, select');
        const errorMessage = group.querySelector('.error-message');
        const validationIcon = group.querySelector('.validation-icon');
        
        if (input) {
            input.classList.remove('border-red-400', 'border-green-400');
        }
        if (errorMessage) {
            errorMessage.classList.add('hidden');
        }
        if (validationIcon) {
            validationIcon.classList.add('hidden');
        }
    });
    
    document.getElementById('messageCount').textContent = '0';
}

// Utility function for creating staggered animations
function createStaggerAnimation(selector, options = {}) {
    const elements = gsap.utils.toArray(selector);
    const defaults = {
        duration: 0.8,
        y: 50,
        opacity: 0,
        ease: 'power3.out',
        stagger: 0.1
    };
    
    const config = { ...defaults, ...options };
    
    return gsap.from(elements, config);
}

// Export for potential external use
window.MailZenAnimations = {
    createStaggerAnimation,
    gsap,
    ScrollTrigger
};
