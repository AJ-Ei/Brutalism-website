  // Page Navigation
        function showPage(pageId) {
            // Hide all pages
            const pages = document.querySelectorAll('.page');
            pages.forEach(page => {
                page.classList.remove('active');
            });
            
            // Show selected page
            document.getElementById(pageId).classList.add('active');
            
            // Add page transition effect
            setTimeout(() => {
                window.scrollTo(0, 0);
            }, 100);
        }

        // Mobile menu toggle
        const mobileMenu = document.querySelector('.mobile-menu');
        const navLinks = document.querySelector('.nav-links');

        mobileMenu.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if (navLinks.style.display === 'flex') {
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.right = '0';
                navLinks.style.background = '#ff0040';
                navLinks.style.flexDirection = 'column';
                navLinks.style.padding = '20px';
                navLinks.style.border = '4px solid #000';
                navLinks.style.borderTop = 'none';
            }
        });

        // Random floating element animations
        function randomizeFloatingElements() {
            const elements = document.querySelectorAll('.floating-element');
            elements.forEach(element => {
                const randomX = Math.random() * window.innerWidth;
                const randomY = Math.random() * window.innerHeight;
                element.style.left = randomX + 'px';
                element.style.top = randomY + 'px';
            });
        }

        // Randomize positions every 10 seconds
        setInterval(randomizeFloatingElements, 10000);

        // Add click effects to service cards
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach(card => {
            card.addEventListener('click', () => {
                card.style.transform = 'translate(-20px, -20px) scale(1.02)';
                setTimeout(() => {
                    card.style.transform = 'translate(-10px, -10px)';
                }, 200);
            });
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === '1') showPage('home');
            if (e.key === '2') showPage('about');
            if (e.key === '3') showPage('services');
        });

        // Add glitch effect on logo click
        const logo = document.querySelector('.logo');
        logo.addEventListener('click', () => {
            logo.style.animation = 'glitch 0.5s ease-out';
            setTimeout(() => {
                logo.style.animation = '';
            }, 500);
        });

        // Cursor trail effect (optional enhancement)
        let mouseTrail = [];
        document.addEventListener('mousemove', (e) => {
            mouseTrail.push({x: e.clientX, y: e.clientY, time: Date.now()});
            
            // Remove old trail points
            mouseTrail = mouseTrail.filter(point => Date.now() - point.time < 1000);
        });