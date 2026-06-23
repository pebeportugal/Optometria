// Script file for Filipa Gonçalves | Sports Vision Website

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize AOS (Animate on Scroll) Library
    if (typeof AOS !== 'undefined') {
        AOS.init({
            once: true,
            offset: 50,
            duration: 900,
            easing: 'ease-out-cubic',
        });
    }

    // 2. Mobile Menu Toggle Interactivity
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const line1 = document.getElementById('line1');
    const line2 = document.getElementById('line2');
    const line3 = document.getElementById('line3');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const toggleMenu = () => {
        const isOpen = !mobileMenu.classList.contains('hidden');
        if (isOpen) {
            // Close Menu
            mobileMenu.classList.add('hidden');
            // Reset Hamburger Icon
            line1.classList.remove('rotate-45', 'translate-y-1.5');
            line2.classList.remove('opacity-0');
            line3.classList.remove('-rotate-45', '-translate-y-1.5');
        } else {
            // Open Menu
            mobileMenu.classList.remove('hidden');
            // Animate Hamburger Icon to 'X'
            line1.classList.add('rotate-45', 'translate-y-1.5');
            line2.classList.add('opacity-0');
            line3.classList.add('-rotate-45', '-translate-y-1.5');
        }
    };

    menuBtn.addEventListener('click', toggleMenu);

    // Close mobile menu when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (!mobileMenu.classList.contains('hidden')) {
                toggleMenu();
            }
        });
    });

    // 3. Scroll Header Effect (Sticky Navbar visual change)
    const header = document.querySelector('header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once on startup to set correct state
});
