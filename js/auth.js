// Authentication functionality
class AuthUI {
    static init() {
        this.bindAuthEvents();
        this.checkAuthState();
    }

    static bindAuthEvents() {
        // Login link
        const loginLink = document.getElementById('login-link');
        if (loginLink) {
            loginLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.showAuthModal('login');
            });
        }

        // Register link
        const registerLink = document.getElementById('register-link');
        if (registerLink) {
            registerLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.showAuthModal('register');
            });
        }

        // Profile link (on main page)
        const profileLink = document.getElementById('profile-link');
        if (profileLink) {
            profileLink.addEventListener('click', (e) => {
                e.preventDefault();
                if (AuthManager.isLoggedIn()) {
                    // Show profile menu or redirect
                    alert(`Вы вошли как: ${AuthManager.getCurrentUser()}`);
                } else {
                    this.showAuthModal('login');
                }
            });
        }

        // Auth form submissions
        this.setupAuthForms();
    }

    static showAuthModal(mode = 'login') {
        const modal = document.getElementById('auth-modal');
        const content = document.getElementById('auth-content');
        
        if (mode === 'login') {
            content.innerHTML = this.getLoginForm();
        } else {
            content.innerHTML = this.getRegisterForm();
        }

        Utils.showModal('auth-modal');
        this.setupFormHandlers(mode);
    }

    static getLoginForm() {
        return `
            <h2>Вход в аккаунт</h2>
            <form id="login-form" class="auth-form active">
                <div class="auth-form-group">
                    <label for="auth-username">Логин:</label>
                    <input type="text" id="auth-username" class="auth-form-control" required>
                </div>
                <div class="auth-form-group">
                    <label for="auth-password">Пароль:</label>
                    <input type="password" id="auth-password" class="auth-form-control" required>
                </div>
                <button type="submit" class="auth-btn auth-btn-primary">Войти</button>
                <button type="button" class="auth-btn auth-btn-secondary" onclick="Utils.hideModal('auth-modal')">Отмена</button>
                <p style="text-align: center; margin-top: 1rem;">
                    Нет аккаунта? <a href="#" onclick="AuthUI.showAuthModal('register')" style="color: var(--txt-link);">Зарегистрироваться</a>
                </p>
            </form>
        `;
    }

    static getRegisterForm() {
        return `
            <h2>Регистрация</h2>
            <form id="register-form" class="auth-form active">
                <div class="auth-form-group">
                    <label for="reg-username">Логин:</label>
                    <input type="text" id="reg-username" class="auth-form-control" required>
                </div>
                <div class="auth-form-group">
                    <label for="reg-password">Пароль:</label>
                    <input type="password" id="reg-password" class="auth-form-control" required>
                </div>
                <div class="auth-form-group">
                    <label for="reg-confirm-password">Подтвердите пароль:</label>
                    <input type="password" id="reg-confirm-password" class="auth-form-control" required>
                </div>
                <button type="submit" class="auth-btn auth-btn-primary">Зарегистрироваться</button>
                <button type="button" class="auth-btn auth-btn-secondary" onclick="Utils.hideModal('auth-modal')">Отмена</button>
                <p style="text-align: center; margin-top: 1rem;">
                    Уже есть аккаунт? <a href="#" onclick="AuthUI.showAuthModal('login')" style="color: var(--txt-link);">Войти</a>
                </p>
            </form>
        `;
    }

    static setupFormHandlers(mode) {
        if (mode === 'login') {
            const form = document.getElementById('login-form');
            form.addEventListener('submit', this.handleLogin.bind(this));
        } else {
            const form = document.getElementById('register-form');
            form.addEventListener('submit', this.handleRegister.bind(this));
        }
    }

    static handleLogin(e) {
        e.preventDefault();
        const username = document.getElementById('auth-username').value;
        const password = document.getElementById('auth-password').value;

        if (AuthManager.login(username, password)) {
            this.onAuthSuccess();
        } else {
            alert('Неверный логин или пароль');
        }
    }

    static handleRegister(e) {
        e.preventDefault();
        const username = document.getElementById('reg-username').value;
        const password = document.getElementById('reg-password').value;
        const confirmPassword = document.getElementById('reg-confirm-password').value;

        if (password !== confirmPassword) {
            alert('Пароли не совпадают');
            return;
        }

        if (password.length < 4) {
            alert('Пароль должен содержать минимум 4 символа');
            return;
        }

        if (AuthManager.register(username, password)) {
            this.onAuthSuccess();
        } else {
            alert('Пользователь с таким логином уже существует');
        }
    }

    static onAuthSuccess() {
        Utils.hideModal('auth-modal');
        this.checkAuthState();
        
        // If on trade page, refresh the UI
        if (typeof TradeUI !== 'undefined') {
            TradeUI.checkAuthState();
        }
        
        alert(`Добро пожаловать, ${AuthManager.getCurrentUser()}!`);
    }

    static checkAuthState() {
        const authLinks = document.getElementById('auth-links');
        const userInfo = document.getElementById('user-info');
        const usernameDisplay = document.getElementById('username-display');

        if (AuthManager.isLoggedIn()) {
            const username = AuthManager.getCurrentUser();
            if (authLinks) authLinks.style.display = 'none';
            if (userInfo) userInfo.style.display = 'flex';
            if (usernameDisplay) usernameDisplay.textContent = username;
        } else {
            if (authLinks) authLinks.style.display = 'flex';
            if (userInfo) userInfo.style.display = 'none';
        }
    }

    static setupAuthForms() {
        // This will be called when forms are dynamically created
    }
}

// Initialize auth when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    AuthUI.init();
});