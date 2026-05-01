document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initNewsletterForm();
    initScrollEffects();
    initLazyLoad();
});

function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.main-nav');
    
    if (!menuBtn || !nav) return;
    
    menuBtn.addEventListener('click', () => {
        nav.classList.toggle('active');
        menuBtn.classList.toggle('active');
    });
    
    document.addEventListener('click', (e) => {
        if (!menuBtn.contains(e.target) && !nav.contains(e.target)) {
            nav.classList.remove('active');
            menuBtn.classList.remove('active');
        }
    });
}

function initNewsletterForm() {
    const form = document.getElementById('subscribeForm');
    
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const input = form.querySelector('.newsletter-input');
        const btn = form.querySelector('.newsletter-btn');
        const email = input.value.trim();
        
        if (!validateEmail(email)) {
            showNotification('请输入有效的邮箱地址', 'error');
            return;
        }
        
        btn.textContent = '订阅中...';
        btn.disabled = true;
        
        setTimeout(() => {
            btn.textContent = '已订阅 ✓';
            btn.style.background = 'linear-gradient(135deg, #4ade80, #22c55e)';
            input.value = '';
            
            showNotification('订阅成功！感谢您的支持', 'success');
            
            setTimeout(() => {
                btn.textContent = '订阅';
                btn.disabled = false;
                btn.style.background = '';
            }, 3000);
        }, 1500);
    });
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span class="notification-icon">${type === 'success' ? '✓' : '!'}</span>
        <span class="notification-message">${message}</span>
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            bottom: 30px;
            right: 30px;
            padding: 15px 25px;
            background: #fff;
            border-radius: 12px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.15);
            display: flex;
            align-items: center;
            gap: 12px;
            font-size: 14px;
            z-index: 9999;
            animation: slideInRight 0.3s ease-out;
        }
        .notification-success {
            border-left: 4px solid #4ade80;
        }
        .notification-error {
            border-left: 4px solid #ef4444;
        }
        .notification-icon {
            width: 24px;
            height: 24px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            color: #fff;
        }
        .notification-success .notification-icon {
            background: #4ade80;
        }
        .notification-error .notification-icon {
            background: #ef4444;
        }
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function initScrollEffects() {
    const header = document.querySelector('.site-header');
    
    if (!header) return;
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.85)';
        }
        
        lastScroll = currentScroll;
    });
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.post-card, .about-card, .newsletter-wrapper').forEach(el => {
        observer.observe(el);
    });
}

function initLazyLoad() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    } else {
        images.forEach(img => {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        });
    }
}

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});
