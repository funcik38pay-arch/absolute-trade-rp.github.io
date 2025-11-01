// Main trade functionality
class TradeUI {
    static init() {
        this.currentPage = 1;
        this.itemsPerPage = 9;
        this.currentCategory = 'all';
        this.currentServer = 'Platinum';
        this.searchQuery = '';

        this.bindEvents();
        this.checkAuthState();
        this.loadListings();
        this.updateStats();
    }

    static bindEvents() {
        // Server selection
        const serverButton = document.getElementById('server-select-button');
        const serverDropdown = document.getElementById('server-dropdown');
        
        if (serverDropdown) {
            serverDropdown.addEventListener('click', (e) => {
                if (e.target.tagName === 'A') {
                    e.preventDefault();
                    this.currentServer = e.target.dataset.server;
                    serverButton.textContent = `Сервер: ${this.currentServer}`;
                    this.loadListings();
                }
            });
        }

        // Filter buttons
        const filterButtons = document.querySelectorAll('.filter-buttons button');
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                this.currentCategory = button.dataset.category;
                this.currentPage = 1;
                this.loadListings();
            });
        });

        // Search
        const searchButton = document.getElementById('search-button');
        const searchBar = document.getElementById('search-bar');
        
        if (searchButton && searchBar) {
            searchButton.addEventListener('click', () => {
                this.searchQuery = searchBar.value;
                this.currentPage = 1;
                this.loadListings();
            });

            searchBar.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.searchQuery = searchBar.value;
                    this.currentPage = 1;
                    this.loadListings();
                }
            });
        }

        // Create listing
        const createLink = document.getElementById('create-listing-link');
        if (createLink) {
            createLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.showCreateListingModal();
            });
        }

        // Pagination
        const prevPage = document.getElementById('prev-page');
        const nextPage = document.getElementById('next-page');
        
        if (prevPage) {
            prevPage.addEventListener('click', () => {
                if (this.currentPage > 1) {
                    this.currentPage--;
                    this.loadListings();
                }
            });
        }
        
        if (nextPage) {
            nextPage.addEventListener('click', () => {
                this.currentPage++;
                this.loadListings();
            });
        }

        // Create listing form
        const createForm = document.getElementById('create-listing-form');
        if (createForm) {
            createForm.addEventListener('submit', this.handleCreateListing.bind(this));
        }

        // Cancel button in create modal
        const cancelBtn = document.querySelector('.cancel-btn');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => {
                Utils.hideModal('create-listing-modal');
            });
        }
    }

    static showCreateListingModal() {
        if (!AuthManager.isLoggedIn()) {
            AuthUI.showAuthModal('login');
            return;
        }
        Utils.showModal('create-listing-modal');
    }

    static handleCreateListing(e) {
        e.preventDefault();
        
        const title = document.getElementById('listing-title').value;
        const category = document.getElementById('listing-category').value;
        const price = document.getElementById('listing-price').value;
        const description = document.getElementById('listing-description').value;

        const listing = {
            title,
            category,
            price,
            description,
            server: this.currentServer
        };

        StorageManager.saveListing(listing);
        Utils.hideModal('create-listing-modal');
        this.loadListings();
        this.updateStats();
        
        // Reset form
        document.getElementById('create-listing-form').reset();
        
        alert('Объявление успешно создано!');
    }

    static loadListings() {
        const listingsContainer = document.getElementById('listings');
        if (!listingsContainer) return;

        let listings = StorageManager.getListings();

        // Apply filters
        listings = listings.filter(listing => {
            // Server filter
            if (listing.server !== this.currentServer) return false;

            // Category filter
            if (this.currentCategory !== 'all' && listing.category !== this.currentCategory) return false;

            // Search filter
            if (this.searchQuery) {
                const query = this.searchQuery.toLowerCase();
                const matchesTitle = listing.title.toLowerCase().includes(query);
                const matchesCategory = listing.category.toLowerCase().includes(query);
                const matchesDescription = listing.description.toLowerCase().includes(query);
                
                if (!matchesTitle && !matchesCategory && !matchesDescription) return false;
            }

            return true;
        });

        // Pagination
        const totalPages = Math.ceil(listings.length / this.itemsPerPage);
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const paginatedListings = listings.slice(startIndex, startIndex + this.itemsPerPage);

        // Render listings
        if (paginatedListings.length === 0) {
            listingsContainer.innerHTML = `
                <div class="no-listings">
                    <h3>Объявления не найдены</h3>
                    <p>Попробуйте изменить параметры поиска или создать новое объявление</p>
                </div>
            `;
        } else {
            listingsContainer.innerHTML = paginatedListings.map(listing => `
                <div class="listing-card" data-id="${listing.id}">
                    <div class="listing-title">${this.escapeHtml(listing.title)}</div>
                    <div class="listing-category">${this.getCategoryIcon(listing.category)} ${listing.category}</div>
                    <div class="listing-price">${Utils.formatPrice(listing.price)}</div>
                    <div class="listing-description">${this.escapeHtml(listing.description)}</div>
                    <div class="listing-meta">
                        <span>Автор: ${this.escapeHtml(listing.author || 'Неизвестен')}</span>
                        <span>${Utils.formatDate(listing.createdAt)}</span>
                    </div>
                </div>
            `).join('');
        }

        // Update pagination
        this.updatePagination(totalPages);
    }

    static updatePagination(totalPages) {
        const prevPage = document.getElementById('prev-page');
        const nextPage = document.getElementById('next-page');
        const pageInfo = document.getElementById('page-info');

        if (prevPage) {
            prevPage.disabled = this.currentPage === 1;
        }
        
        if (nextPage) {
            nextPage.disabled = this.currentPage === totalPages || totalPages === 0;
        }
        
        if (pageInfo) {
            pageInfo.textContent = `Страница ${this.currentPage}${totalPages > 0 ? ` из ${totalPages}` : ''}`;
        }
    }

    static getCategoryIcon(category) {
        const icons = {
            'дом': '🏠',
            'бизнес': '🏢',
            'транспорт': '🚗',
            'номер телефона': '📞',
            'другое': '📦'
        };
        return icons[category] || '📄';
    }

    static escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    static checkAuthState() {
        AuthUI.checkAuthState();
        
        // Show/hide create listing link based on auth
        const createLink = document.getElementById('create-listing-link');
        if (createLink) {
            createLink.style.display = AuthManager.isLoggedIn() ? 'block' : 'none';
        }
    }

    static updateStats() {
        const listings = StorageManager.getListings();
        const users = StorageManager.getUsers();
        
        const totalListings = document.getElementById('total-listings');
        const totalUsers = document.getElementById('total-users');
        
        if (totalListings) {
            totalListings.textContent = listings.length;
        }
        
        if (totalUsers) {
            totalUsers.textContent = Object.keys(users).length;
        }
    }
}

// Initialize trade UI when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the trade page
    if (document.getElementById('listings')) {
        TradeUI.init();
    }
});