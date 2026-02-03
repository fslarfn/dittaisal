document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.2 // Trigger when 20% of the element is visible
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const scrollElements = document.querySelectorAll('.fade-in-scroll');
    scrollElements.forEach(el => scrollObserver.observe(el));


    // 2. Love Button Interaction
    const loveBtn = document.getElementById('loveBtn');
    
    loveBtn.addEventListener('click', (e) => {
        // Change button text temporarily
        const originalText = loveBtn.innerText;
        loveBtn.innerText = "Aku Juga Sayang Kamu! ❤️";
        
        // Spawn hearts
        createFloatingHearts();
        createConfetti(e.clientX, e.clientY);

        // Reset text after 3 seconds
        setTimeout(() => {
            loveBtn.innerText = originalText;
        }, 3000);
    });

    // 3. Background Floating Hearts (Gentle ambient animation)
    function initBackground() {
        const bgContainer = document.querySelector('.floating-hearts-bg');
        const heartCount = 15; // Number of bg hearts

        for (let i = 0; i < heartCount; i++) {
            createBgHeart(bgContainer);
        }
    }

    function createBgHeart(container) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'absolute';
        heart.style.fontSize = Math.random() * 20 + 10 + 'px'; // 10px to 30px
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.opacity = Math.random() * 0.5 + 0.1; // Faint opacity
        
        // Random animation duration
        const duration = Math.random() * 10 + 10; // 10s to 20s
        heart.style.animation = `float ${duration}s linear infinite`;
        
        // Random delay
        heart.style.animationDelay = Math.random() * 20 + 's';
        
        // Start from bottom
        heart.style.bottom = '-50px';
        
        container.appendChild(heart);
    }

    // 4. Click Heart Explosion Helper
    function createConfetti(x, y) {
        // Create 20 little hearts bursting from the button
        for (let i = 0; i < 20; i++) {
            const heart = document.createElement('div');
            heart.innerText = ['❤️', '💖', '💕', '💗'][Math.floor(Math.random() * 4)];
            heart.style.position = 'fixed';
            heart.style.left = x + 'px';
            heart.style.top = y + 'px';
            heart.style.fontSize = '20px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '1000';
            document.body.appendChild(heart);

            // Animate using Web Animations API for better performance
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 100 + 50;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity - 100; // slightly upwards bias

            heart.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
            ], {
                duration: 1000 + Math.random() * 500,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => heart.remove();
        }
    }

    function createFloatingHearts() {
        // Extra hearts floating up from the bottom of the screen
        const container = document.body;
        for (let i = 0; i < 10; i++) {
            const heart = document.createElement('div');
            heart.innerText = '🥰';
            heart.style.position = 'fixed';
            heart.style.bottom = '0';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.fontSize = '30px';
            heart.style.zIndex = '1000';
            heart.style.pointerEvents = 'none';
            
            document.body.appendChild(heart);

            heart.animate([
                { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                { transform: `translateY(-${window.innerHeight}px) rotate(${Math.random()*360}deg)`, opacity: 0 }
            ], {
                duration: 2000 + Math.random() * 1000,
                easing: 'ease-out'
            }).onfinish = () => heart.remove();
        }
    }

    // Initialize background
    initBackground();
    
    // Console greeting
    console.log("Happy 10 Months! ❤️");
});
