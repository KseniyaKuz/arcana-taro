document.addEventListener('DOMContentLoaded', function() {
            const modals = document.querySelectorAll('.modal');
            const openButtons = document.querySelectorAll('[data-modal]');
            const closeButtons = document.querySelectorAll('[data-close]');
            const toast = document.getElementById('toast');
            const toastClose = document.querySelector('[data-close-toast]');

            openButtons.forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.preventDefault();
                    const modalId = 'modal-' + this.dataset.modal;
                    const modal = document.getElementById(modalId);
                    if (modal) modal.classList.add('modal--open');
                });
            });

            closeButtons.forEach(btn => {
                btn.addEventListener('click', function() {
                    this.closest('.modal').classList.remove('modal--open');
                });
            });

            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape') {
                    modals.forEach(m => m.classList.remove('modal--open'));
                }
            });

            const forms = document.querySelectorAll('form');
            forms.forEach(form => {
                form.addEventListener('submit', function(e) {
                    e.preventDefault();
                    const modal = this.closest('.modal');
                    if (modal) modal.classList.remove('modal--open');
                    if (toast) {
                        toast.classList.add('toast--show');
                        setTimeout(() => toast.classList.remove('toast--show'), 4000);
                    }
                });
            });

            if (toastClose) {
                toastClose.addEventListener('click', function() {
                    toast.classList.remove('toast--show');
                });
            }

            const slides = document.querySelectorAll('.reviews__slide');
            const dots = document.querySelectorAll('.reviews__dot');

            dots.forEach((dot, index) => {
                dot.addEventListener('click', function() {
                    slides.forEach(s => s.classList.remove('reviews__slide--active'));
                    dots.forEach(d => d.classList.remove('reviews__dot--active'));
                    slides[index].classList.add('reviews__slide--active');
                    this.classList.add('reviews__dot--active');
                });
            });
        });