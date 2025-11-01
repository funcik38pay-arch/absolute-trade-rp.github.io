// Utility functions
class Utils {
    static showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'block';
        }
    }

    static hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'none';
        }
    }

    static formatPrice(price) {
        if (!price) return 'Договорная';
        return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    }

    static getServerColor(server) {
        const colors = {
            'Platinum': '#e5e7eb',
            'Titanium': '#60a5fa',
            'Chromium': '#34d399',
            'Aurum': '#fbbf24',
            'Lithium': '#a78bfa',
            'DM': '#f87171'
        };
        return colors[server] || '#6b7280';
    }

    static formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('ru-RU');
    }

    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// LocalStorage management
class StorageManager {
    static getUsers() {
        return JSON.parse(localStorage.getItem('users')) || {};
    }

    static saveUser(username, userData) {
        const users = this.getUsers();
        users[username] = { ...users[username], ...userData };
        localStorage.setItem('users', JSON.stringify(users));
    }

    static getUser(username) {
        const users = this.getUsers();
        return users[username] || null;
    }

    static getListings() {
        return JSON.parse(localStorage.getItem('listings')) || [];
    }

    static saveListing(listing) {
        const listings = this.getListings();
        listing.id = Date.now().toString();
        listing.createdAt = new Date().toISOString();
        listing.author = AuthManager.getCurrentUser();
        listings.push(listing);
        localStorage.setItem('listings', JSON.stringify(listings));
        return listing;
    }

    static updateListing(updatedListing) {
        const listings = this.getListings();
        const index = listings.findIndex(l => l.id === updatedListing.id);
        if (index !== -1) {
            listings[index] = { ...listings[index], ...updatedListing };
            localStorage.setItem('listings', JSON.stringify(listings));
            return true;
        }
        return false;
    }

    static deleteListing(listingId) {
        const listings = this.getListings();
        const filtered = listings.filter(l => l.id !== listingId);
        localStorage.setItem('listings', JSON.stringify(filtered));
        return filtered.length !== listings.length;
    }
}

// Auth management
class AuthManager {
    static login(username, password) {
        const users = StorageManager.getUsers();
        const user = users[username];
        
        if (user && user.password === password) {
            localStorage.setItem('currentUser', username);
            return true;
        }
        return false;
    }

    static register(username, password) {
        const users = StorageManager.getUsers();
        
        if (users[username]) {
            return false; // User already exists
        }

        users[username] = {
            password: password,
            createdAt: new Date().toISOString(),
            role: 'user',
            avatar: null,
            bio: '',
            social: {}
        };

        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', username);
        return true;
    }

    static logout() {
        localStorage.removeItem('currentUser');
    }

    static getCurrentUser() {
        return localStorage.getItem('currentUser');
    }

    static isLoggedIn() {
        return !!this.getCurrentUser();
    }

    static updateUserProfile(updates) {
        const username = this.getCurrentUser();
        if (username) {
            StorageManager.saveUser(username, updates);
            return true;
        }
        return false;
    }
}

// Initialize modals
document.addEventListener('DOMContentLoaded', function() {
    // Close modals when clicking outside
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                Utils.hideModal(modal.id);
            }
        });
    });

    // Close modals with close buttons
    const closeButtons = document.querySelectorAll('.close-button');
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                Utils.hideModal(modal.id);
            }
        });
    });
});