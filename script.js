// Register the ScrollTrigger plugin with GSAP
gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {

    // 1. Initial Hero Animations (Load-in effect)
    gsap.from(".animate-text", {
        opacity: 0, 
        y: 50, 
        duration: 1.2, 
        stagger: 0.3, // Delay between each element animation
        ease: "power2.out"
    });
    
    gsap.from(".animate-button", {
        opacity: 0, 
        scale: 0.8, 
        duration: 1, 
        delay: 1, // Start after text animation
        ease: "elastic.out(1, 0.5)"
    });


    // 2. Scroll-Based Skill Bar Animations
    const skillBars = document.querySelectorAll('.skill-bar');

    skillBars.forEach(bar => {
        const fillElement = bar.querySelector('.bar-fill');
        const skillLevel = bar.dataset.skillLevel; // Gets the percentage from HTML
        
        gsap.to(fillElement, {
            width: skillLevel + '%',
            duration: 1.5,
            ease: "power3.out",
            // Use ScrollTrigger to start the animation when the skill bar enters the viewport
            scrollTrigger: {
                trigger: bar,
                start: "top 80%", // Start animation when the top of the bar hits 80% down the viewport
                toggleActions: "play none none none" // Only play once
            }
        });
    });
    
    // 3. Project Card Fade-In Animation (using the CSS class .animate-on-scroll)
    gsap.utils.toArray(".project-card").forEach(card => {
        gsap.from(card, {
            opacity: 0,
            y: 50,
            duration: 0.8,
            ease: "power1.out",
            scrollTrigger: {
                trigger: card,
                start: "top 90%",
                toggleActions: "play none none none"
            }
        });
    });

    // 4. Smooth Scrolling for Navigation
    document.querySelectorAll('.nav-links a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Use GSAP's scroll method for smooth scrolling
                gsap.to(window, {
                    duration: 1,
                    scrollTo: {
                        y: targetId, 
                        offsetY: 70 // Adjust for fixed navbar height
                    },
                    ease: "power2.inOut"
                });
            }
        });
    });
    
    // 5. (Optional) Basic Contact Form Submission handler
    const contactForm = document.querySelector('.contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("Thank you for your message! (In a real app, this data would be sent to a server/service.)");
        contactForm.reset();
    });
});