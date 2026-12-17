		document.addEventListener('DOMContentLoaded', function() {
            const cards = document.querySelectorAll('.catalog-card');
            const moreBtn = document.getElementById('catalogMoreBtn');
            const tags = document.querySelectorAll('.catalog-tag');
            const searchInput = document.getElementById('catalogSearch');
            let isExpanded = false;
            let currentFilter = 'all';

            moreBtn.addEventListener('click', function() {
                isExpanded = !isExpanded;
                if (isExpanded) {
                    cards.forEach(card => {
                        if (card.classList.contains('catalog-card--hidden')) {
                            card.classList.remove('catalog-card--hidden');
                        }
                    });
                    moreBtn.textContent = 'Свернуть';
                } else {
                    cards.forEach((card, index) => {
                        if (index >= 6) {
                            card.classList.add('catalog-card--hidden');
                        }
                    });
                    moreBtn.textContent = 'Показать ещё';
                }
                applyFilter();
            });

            tags.forEach(tag => {
                tag.addEventListener('click', function() {
                    tags.forEach(t => t.classList.remove('catalog-tag--active'));
                    this.classList.add('catalog-tag--active');
                    currentFilter = this.dataset.filter;
                    applyFilter();
                });
            });

            searchInput.addEventListener('input', function() {
                applyFilter();
            });

            function applyFilter() {
                const searchText = searchInput.value.toLowerCase().trim();
                cards.forEach((card, index) => {
                    const category = card.dataset.category;
                    const title = card.querySelector('.catalog-card__title').textContent.toLowerCase();
                    const matchCategory = (currentFilter === 'all' || category === currentFilter || (currentFilter === 'all' && category === 'all'));
                    const matchSearch = title.includes(searchText);
                    const isHiddenByButton = !isExpanded && index >= 6;

                    if (matchCategory && matchSearch && !isHiddenByButton) {
                        card.style.display = 'grid';
                    } else {
                        card.style.display = 'none';
                    }
                });
                const visibleCards = Array.from(cards).filter(card => card.style.display !== 'none');
                moreBtn.style.display = visibleCards.length === 0 ? 'none' : 'inline-flex';
            }
            applyFilter();
        });