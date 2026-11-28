(function () {
    'use strict';

    function markActiveNavigation() {
        var path = window.location.pathname.replace(/\/+$/, '') || '/';
        document.querySelectorAll('.navbar a.nav-link').forEach(function (link) {
            var href = link.getAttribute('href');
            if (!href || href === '#') return;
            var url;
            try { url = new URL(href, window.location.origin); } catch (error) { return; }
            var target = url.pathname.replace(/\/+$/, '') || '/';
            if (target === path || (target !== '/' && path.indexOf(target + '/') === 0)) {
                link.classList.add('active');
                link.setAttribute('aria-current', 'page');
            }
        });
    }

    function revealOnScroll() {
        var items = document.querySelectorAll('[data-aos]');
        if (!items.length) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
            items.forEach(function (item) { item.classList.add('aos-animate'); });
            return;
        }
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('aos-animate');
                    observer.unobserve(entry.target);
                }
            });
        }, {threshold: 0.12, rootMargin: '0px 0px -32px 0px'});
        items.forEach(function (item) { observer.observe(item); });
    }

    function initialise() {
        markActiveNavigation();
        revealOnScroll();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialise, {once: true});
    } else {
        initialise();
    }
}());
