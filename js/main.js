// スムーズスクロール
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ヒーローセクションの淡入アニメーション
window.addEventListener('DOMContentLoaded', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.opacity = '0';
        hero.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
            hero.style.opacity = '1';
        }, 100);
    }

    // サービスカードの淡入アニメーション
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transition = `opacity 0.5s ease ${index * 0.1}s`;
        setTimeout(() => {
            card.style.opacity = '1';
        }, 200 + index * 100);
    });
});

// 画像のlazy loading（プレローダー）
const images = document.querySelectorAll('img');
images.forEach(img => {
    if (img.complete) return;

    img.addEventListener('load', () => {
        img.style.opacity = '1';
        img.style.transition = 'opacity 0.5s';
    });

    img.style.opacity = '0.8';
});