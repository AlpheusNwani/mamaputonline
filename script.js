/* ============================================
   MAMAPUTONLINE - EXTERNAL JAVASCRIPT
   Vibe Engineered by Kimi
   ============================================ */

// Toggle mobile menu and search
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const mobileSearch = document.getElementById('mobileSearch');

    if (hamburger) {
        hamburger.addEventListener('click', function(e) {
            e.stopPropagation();
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            mobileSearch.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (hamburger && !hamburger.contains(e.target) && 
            navMenu && !navMenu.contains(e.target) && 
            mobileSearch && !mobileSearch.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            mobileSearch.classList.remove('active');
        }
    });
});


/* ============================================
   PROMPT-4: HERO SECTION JAVASCRIPT
   Multilingual text rotation: English, Igbo, 
   Hausa, Yoruba, Pidgin — 3 seconds each
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    const langTexts = document.querySelectorAll('.lang-text');
    const langDots = document.querySelectorAll('.lang-dot');
    let currentIndex = 0;
    const intervalTime = 3000; // 3 seconds per language

    function rotateLanguage() {
        // Remove active from all
        langTexts.forEach(text => text.classList.remove('active'));
        langDots.forEach(dot => dot.classList.remove('active'));

        // Add active to current
        langTexts[currentIndex].classList.add('active');
        langDots[currentIndex].classList.add('active');

        // Move to next
        currentIndex = (currentIndex + 1) % langTexts.length;
    }

    // Initialize first language
    rotateLanguage();

    // Start rotation loop
    setInterval(rotateLanguage, intervalTime);
});


/* ============================================
   PROMPT-5: SIDEBAR NAVIGATION JAVASCRIPT
   Smooth scroll to sections + active link highlighting
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    const productRows = document.querySelectorAll('.product-row');

    // Smooth scroll on click
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Highlight active sidebar link on scroll
    function highlightActiveLink() {
        let current = '';

        productRows.forEach(row => {
            const rowTop = row.offsetTop;
            const rowHeight = row.offsetHeight;
            if (window.scrollY >= (rowTop - 150)) {
                current = row.getAttribute('id');
            }
        });

        sidebarLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', highlightActiveLink);
});


/* ============================================
   PROMPT-6: PRODUCT CARD JAVASCRIPT
   Quantity increment/decrement + Add to Cart
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Quantity buttons
    const qtyBtns = document.querySelectorAll('.qty-btn');

    qtyBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.parentElement.querySelector('.qty-input');
            let value = parseInt(input.value) || 1;

            if (this.classList.contains('qty-minus')) {
                if (value > 1) value--;
            } else if (this.classList.contains('qty-plus')) {
                if (value < 99) value++;
            }

            input.value = value;
        });
    });

    // Add to Cart buttons
    const cartBtns = document.querySelectorAll('.add-to-cart');

    cartBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.product-card');
            const name = card.querySelector('.product-name').textContent;
            const qty = card.querySelector('.qty-input').value;

            // Visual feedback
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check"></i> Added!';
            this.style.background = 'linear-gradient(135deg, #43a047, #2e7d32)';

            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.background = '';
            }, 1500);

            console.log(`Added ${qty}x ${name} to cart`);
        });
    });
});


/* ============================================
   PROMPT-6: PRODUCT CARDS JAVASCRIPT
   Wishlist toggle + Add to Cart interaction
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Wishlist toggle
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
            const icon = this.querySelector('i');
            if (this.classList.contains('active')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
            }
        });
    });

    // Add to Cart button feedback
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', function() {
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check"></i> Added!';
            this.style.background = 'linear-gradient(135deg, #43a047, #66bb6a)';

            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.background = '';
            }, 1500);
        });
    });
});