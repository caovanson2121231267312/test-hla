// ==================== AOS ANIMATION INITIALIZATION ====================
AOS.init({
    duration: 800,
    easing: 'ease-out',
    once: true,
    offset: 100,
    delay: 50,
});

// ==================== UTILITY FUNCTIONS ====================
function showNotification(message, icon = 'check-circle') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <i class="bi bi-${icon}"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('hide');
        setTimeout(() => notification.remove(), 300);
    }, 2500);
}

function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    let count = parseInt(cartCount.textContent);
    count++;
    cartCount.textContent = count;
}

// ==================== NAVIGATION ====================
// Hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const menuOverlay = document.querySelector('.menu-overlay');
const body = document.body;

function toggleMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    menuOverlay.classList.toggle('active');
    body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
}

if (hamburger) {
    hamburger.addEventListener('click', toggleMenu);
}

if (menuOverlay) {
    menuOverlay.addEventListener('click', toggleMenu);
}

// Mobile dropdown toggle
document.querySelectorAll('.nav-item.has-dropdown').forEach(item => {
    const link = item.querySelector('.nav-link');
    
    link.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            item.classList.toggle('active');
        }
    });
});

// Close menu when clicking on nav link (mobile)
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        if (window.innerWidth <= 768 && !link.parentElement.classList.contains('has-dropdown')) {
            toggleMenu();
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ==================== SEARCH MODAL ====================
const searchIcon = document.querySelector('.search-icon');
const searchModal = document.querySelector('.search-modal');
const searchClose = document.querySelector('.search-close');
const searchInput = document.querySelector('.search-box input');

if (searchIcon) {
    searchIcon.addEventListener('click', () => {
        searchModal.classList.add('active');
        setTimeout(() => searchInput.focus(), 300);
    });
}

if (searchClose) {
    searchClose.addEventListener('click', () => {
        searchModal.classList.remove('active');
    });
}

if (searchModal) {
    searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) {
            searchModal.classList.remove('active');
        }
    });
}

// Search suggestions
document.querySelectorAll('.tag').forEach(tag => {
    tag.addEventListener('click', () => {
        searchInput.value = tag.textContent;
        searchInput.focus();
    });
});

// ==================== NOTIFICATION PANEL ====================
const notificationIcon = document.querySelector('.notification-icon');
const notificationPanel = document.querySelector('.notification-panel');
const notificationClose = document.querySelector('.notification-close');

if (notificationIcon) {
    notificationIcon.addEventListener('click', () => {
        notificationPanel.classList.toggle('active');
        // Close cart if open
        if (cartPanel.classList.contains('active')) {
            cartPanel.classList.remove('active');
        }
    });
}

if (notificationClose) {
    notificationClose.addEventListener('click', () => {
        notificationPanel.classList.remove('active');
    });
}

// Mark notification as read
document.querySelectorAll('.notification-item').forEach(item => {
    item.addEventListener('click', () => {
        item.classList.remove('unread');
    });
});

// ==================== CART PANEL ====================
const cartIcon = document.querySelector('.cart-icon');
const cartPanel = document.querySelector('.cart-panel');
const cartClose = document.querySelector('.cart-close');

if (cartIcon) {
    cartIcon.addEventListener('click', () => {
        cartPanel.classList.toggle('active');
        // Close notification if open
        if (notificationPanel.classList.contains('active')) {
            notificationPanel.classList.remove('active');
        }
    });
}

if (cartClose) {
    cartClose.addEventListener('click', () => {
        cartPanel.classList.remove('active');
    });
}

// Close panels when clicking outside
document.addEventListener('click', (e) => {
    if (!notificationPanel.contains(e.target) && !notificationIcon.contains(e.target)) {
        notificationPanel.classList.remove('active');
    }
    if (!cartPanel.contains(e.target) && !cartIcon.contains(e.target)) {
        cartPanel.classList.remove('active');
    }
});

// ==================== SWIPER SLIDERS ====================
// Products Slider
const productsSwiper = new Swiper('.products-slider', {
    slidesPerView: 1,
    spaceBetween: 30,
    centeredSlides: true,
    loop: true,
    speed: 800,
    autoplay: {
        delay: 3500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },
    pagination: {
        el: '.products-slider .swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },
    navigation: {
        nextEl: '.products-slider .swiper-button-next',
        prevEl: '.products-slider .swiper-button-prev',
    },
    breakpoints: {
        640: {
            slidesPerView: 1,
            spaceBetween: 20,
            centeredSlides: true,
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 30,
            centeredSlides: false,
        },
        1024: {
            slidesPerView: 3,
            spaceBetween: 30,
            centeredSlides: false,
        },
    }
});

// Testimonials Slider
const testimonialsSwiper = new Swiper('.testimonials-slider', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    speed: 800,
    autoplay: {
        delay: 4500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },
    pagination: {
        el: '.testimonials-slider .swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },
    navigation: {
        nextEl: '.testimonials-section .swiper-button-next',
        prevEl: '.testimonials-section .swiper-button-prev',
    },
    breakpoints: {
        640: {
            slidesPerView: 1,
            spaceBetween: 20
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 30
        },
        1024: {
            slidesPerView: 3,
            spaceBetween: 30
        },
    }
});

// ==================== PRODUCT INTERACTIONS ====================
// Add to cart buttons
document.querySelectorAll('.btn-add-cart').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Update cart count
        updateCartCount();
        
        // Button animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
        
        // Show notification
        showNotification('Đã thêm sản phẩm vào giỏ hàng!');
    });
});

// Wishlist buttons
document.querySelectorAll('.btn-wishlist').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        const icon = this.querySelector('i');
        const isActive = this.classList.contains('active');
        
        if (isActive) {
            icon.classList.remove('bi-heart-fill');
            icon.classList.add('bi-heart');
            this.classList.remove('active');
            showNotification('Đã xóa khỏi danh sách yêu thích', 'heart');
        } else {
            icon.classList.remove('bi-heart');
            icon.classList.add('bi-heart-fill');
            this.classList.add('active');
            showNotification('Đã thêm vào danh sách yêu thích!', 'heart-fill');
        }
    });
});

// ==================== NEWSLETTER FORM ====================
const newsletterForm = document.querySelector('.newsletter-form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput.value.trim();
        
        if (email) {
            showNotification('Đã đăng ký nhận tin thành công!', 'envelope-check');
            emailInput.value = '';
        }
    });
}

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (navMenu.classList.contains('active')) {
                toggleMenu();
            }
        }
    });
});

// ==================== INTERSECTION OBSERVER ====================
// Fade in on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements
document.querySelectorAll('.philosophy-card, .feature-item, .testimonial-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ==================== WINDOW RESIZE HANDLER ====================
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Close mobile menu on resize to desktop
        if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
            toggleMenu();
        }
        
        // Reset dropdown on resize
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Close panels on resize
        notificationPanel.classList.remove('active');
        cartPanel.classList.remove('active');
        searchModal.classList.remove('active');
    }, 250);
});

// ==================== PAGE LOAD ANIMATIONS ====================
window.addEventListener('load', () => {
    // Trigger hero animations
    const heroElements = document.querySelectorAll('.hero-subtitle, .hero-title, .hero-description, .hero-buttons, .hero-stats');
    heroElements.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 100 * index);
    });
});

// ==================== PREVENT DEFAULT ON EMPTY LINKS ====================
document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
    });
});

// ==================== LOADING STATE ====================
// Remove any loading states
document.body.classList.remove('loading');

// ==================== KEYBOARD SHORTCUTS ====================
document.addEventListener('keydown', (e) => {
    // ESC key closes modals and panels
    if (e.key === 'Escape') {
        searchModal.classList.remove('active');
        notificationPanel.classList.remove('active');
        cartPanel.classList.remove('active');
        if (navMenu.classList.contains('active')) {
            toggleMenu();
        }
    }
    
    // Ctrl/Cmd + K opens search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchModal.classList.add('active');
        setTimeout(() => searchInput.focus(), 300);
    }
});

// ==================== CONSOLE MESSAGE ====================
console.log('%c🌿 H\'LADA - Mỹ phẩm thiên nhiên an lành', 'color: #5B8458; font-size: 16px; font-weight: bold;');
console.log('%cWebsite được phát triển với ❤️', 'color: #CAB469; font-size: 12px;');
console.log('%cKeyboard shortcuts: Esc (close modals), Ctrl+K (search)', 'color: #6b7f5a; font-size: 10px;');



        // Khởi tạo Swiper
        const swiper = new Swiper('.news-swiper', {
            // Số lượng card hiển thị
            slidesPerView: 1,
            spaceBetween: 20,
            loop: true,
            speed: 600,
            
            // Tự động chuyển
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
            },
            
            // Pagination
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
                dynamicBullets: true,
            },
            
            // Navigation
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            
            // Breakpoints responsive
            breakpoints: {
                576: {
                    slidesPerView: 1,
                    spaceBetween: 20,
                },
                768: {
                    slidesPerView: 2,
                    spaceBetween: 25,
                },
                992: {
                    slidesPerView: 3,
                    spaceBetween: 30,
                },
                1200: {
                    slidesPerView: 3,
                    spaceBetween: 30,
                }
            }
        });

        // Tự động điều chỉnh chiều cao card
        function adjustCardHeights() {
            const cards = document.querySelectorAll('.news-card');
            let maxHeight = 0;
            
            // Reset chiều cao
            cards.forEach(card => {
                card.style.height = 'auto';
            });
            
            // Tìm chiều cao lớn nhất trong mỗi nhóm (mỗi slide)
            document.querySelectorAll('.swiper-slide').forEach(slide => {
                const card = slide.querySelector('.news-card');
                if (card) {
                    const cardHeight = card.offsetHeight;
                    if (cardHeight > maxHeight) {
                        maxHeight = cardHeight;
                    }
                }
            });
            
            // Áp dụng chiều cao bằng nhau
            cards.forEach(card => {
                card.style.height = maxHeight + 'px';
            });
        }

        // Chạy khi tải trang và khi thay đổi kích thước
        window.addEventListener('load', adjustCardHeights);
        window.addEventListener('resize', adjustCardHeights);
        swiper.on('slideChange', adjustCardHeights);


        var swiper1 = new Swiper(".mySwiper", {
            slidesPerView: 1, // Mặc định mobile hiện 1 ảnh (hoặc 2 nếu muốn)
            spaceBetween: 20, // Khoảng cách giữa các ảnh
            loop: true, // Lặp lại vô tận
            autoplay: {
                delay: 3000, // Tự chạy sau 3s
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            // Responsive Breakpoints
            breakpoints: {
                576: {
                    slidesPerView: 2, // Trên điện thoại ngang/tablet nhỏ hiện 2 ảnh
                    spaceBetween: 20,
                },
                992: {
                    slidesPerView: 4, // Trên máy tính hiện 4 ảnh
                    spaceBetween: 30,
                },
            },
        });