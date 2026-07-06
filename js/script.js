document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle (simple implementation)
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Hide mobile menu if open
                if (window.innerWidth <= 992) {
                    navLinks.classList.remove('active');
                }
            }
        });
    });
    // Download Modal Logic
    const openModalBtns = document.querySelectorAll('.openDownloadModal');
    const closeModalBtn = document.getElementById('closeDownloadModal');
    const downloadModal = document.getElementById('downloadModal');

    if (openModalBtns.length > 0 && closeModalBtn && downloadModal) {
        openModalBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                downloadModal.classList.add('active');
            });
        });

        closeModalBtn.addEventListener('click', () => {
            downloadModal.classList.remove('active');
        });

        // Close on outside click
        downloadModal.addEventListener('click', (e) => {
            if (e.target === downloadModal) {
                downloadModal.classList.remove('active');
            }
        });
    }
});
