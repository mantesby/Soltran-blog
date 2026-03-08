// Elegant Portfolio Login Form JavaScript
class ElegantPortfolioLoginForm {
    constructor() {
        this.form = document.getElementById('loginForm');
        this.emailInput = document.getElementById('username');
        this.passwordInput = document.getElementById('password');
        this.passwordToggle = document.getElementById('passwordToggle');
        this.submitButton = this.form.querySelector('.signin-button');
        this.successMessage = document.getElementById('successMessage');
        this.socialButtons = document.querySelectorAll('.social-button');
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.setupPasswordToggle();
        this.setupSocialButtons();
    }
    
    bindEvents() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        this.emailInput.addEventListener('blur', () => this.validateUsername());
        this.passwordInput.addEventListener('blur', () => this.validatePassword());
        this.emailInput.addEventListener('input', () => this.clearError('username'));
        this.passwordInput.addEventListener('input', () => this.clearError('password'));
        
        // Add placeholder attribute for label animations
        this.emailInput.setAttribute('placeholder', ' ');
        this.passwordInput.setAttribute('placeholder', ' ');
    }
    
    setupPasswordToggle() {
        this.passwordToggle.addEventListener('click', () => {
            const type = this.passwordInput.type === 'password' ? 'text' : 'password';
            this.passwordInput.type = type;
            
            this.passwordToggle.classList.toggle('reveal-active', type === 'text');
        });
    }
    
    setupSocialButtons() {
        this.socialButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const provider = button.textContent.trim();
                this.handleSocialLogin(provider, button);
            });
        });
    }
    
    validateUsername() {
        const username = this.emailInput.value.trim();
        const usernameRegex = /^[A-Za-z](?:[A-Za-z0-9]|_(?=[A-Za-z0-9])){4,31}$/;
        if (!username) {
            this.showError('username', 'Username is required');
            return false;
        }
        
        if (!usernameRegex.test(username)) {
            this.showError('username', 'Please enter a valid username (5-31 characters, alphanumeric and underscore also _ only)');
            return false;
        }
        
        this.clearError('username');
        return true;
    }
    
    validatePassword() {
        const password = this.passwordInput.value;
        
        if (!password) {
            this.showError('password', 'Password is required');
            return false;
        }
        
        if (password.length < 6) {
            this.showError('password', 'Password must be at least 6 characters long');
            return false;
        }
        
        this.clearError('password');
        return true;
    }
    
    showError(field, message) {
        const formField = document.getElementById(field).closest('.form-field');
        const errorElement = document.getElementById(`${field}Error`);
        
        formField.classList.add('error');
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
    
    clearError(field) {
        const formField = document.getElementById(field).closest('.form-field');
        const errorElement = document.getElementById(`${field}Error`);
        
        formField.classList.remove('error');
        errorElement.classList.remove('show');
        setTimeout(() => {
            errorElement.textContent = '';
        }, 200);
    }
    
    async authenticationLogin() {
        const username = this.emailInput.value.trim()
        const password = this.passwordInput.value
        const csrfmiddlewaretoken = document.querySelector('input[name="csrfmiddlewaretoken"]').value;
        const formData = new FormData();
        formData.append('login', username);
        formData.append('password', password);
        const data = {method: 'POST',
                headers: {'X-CSRFToken': csrfmiddlewaretoken
                },
                body: formData,
        }

        console.log('Sending login request with data:', data);
        const response = await fetch('/login/', data);
        console.log('Received response:', response);
        if (response.redirected) {
            console.log(response.url);
            return response.url;
        }
        else {
            throw new Error('Authentication failed. Please check your credentials and try again.');
        }
    }

    async handleSubmit(e) {
        console.log('Form submission initiated');
        e.preventDefault();
        
        const isUsernameValid = this.validateUsername();
        const isPasswordValid = this.validatePassword();
        
        if (!isUsernameValid || !isPasswordValid) {
            return;
        }
        
        this.setLoading(true);
        
        try {
            // authentication
            console.log('Authenticating user...');
            const redirect_url = await this.authenticationLogin();
            console.log('Authentication successful, redirect URL:', redirect_url);
            // Show success message and redirect
            this.showSuccess(redirect_url);
        } catch (error) {
            console.error(error);
            this.showError('password', error.message);
        } finally {
            this.setLoading(false);
        }
    }
    
    async handleSocialLogin(provider, button) {
        console.log(`Signing in with ${provider}...`);
        
        // Simple loading state
        const originalHTML = button.innerHTML;
        button.style.pointerEvents = 'none';
        button.style.opacity = '0.7';
        button.innerHTML = `
            <div style="width: 16px; height: 16px; border: 2px solid #cbd5e0; border-top: 2px solid #4a5568; border-radius: 50%; animation: spin 1s linear infinite;"></div>
            Connecting...
        `;
        
        try {
            await new Promise(resolve => setTimeout(resolve, 1800));
            console.log(`Redirecting to ${provider} authentication...`);
            // window.location.href = `/auth/${provider.toLowerCase()}`;
        } catch (error) {
            console.error(`${provider} sign in failed: ${error.message}`);
        } finally {
            button.style.pointerEvents = 'auto';
            button.style.opacity = '1';
            button.innerHTML = originalHTML;
        }
    }
    
    setLoading(loading) {
        this.submitButton.classList.toggle('loading', loading);
        this.submitButton.disabled = loading;
        
        // Disable social buttons during loading
        this.socialButtons.forEach(button => {
            button.style.pointerEvents = loading ? 'none' : 'auto';
            button.style.opacity = loading ? '0.6' : '1';
        });
    }
    
    showSuccess(url) {
        // Hide form with smooth transition
        this.form.style.transform = 'scale(0.95)';
        this.form.style.opacity = '0';
        console.log('Login successful, preparing to redirect...');
        setTimeout(() => {
            this.form.style.display = 'none';
            document.querySelector('.social-auth').style.display = 'none';
            document.querySelector('.signup-prompt').style.display = 'none';
            document.querySelector('.auth-divider').style.display = 'none';
            
            // Show success message
            this.successMessage.classList.add('show');
            
        }, 300);
        
        // Redirect after success display
        setTimeout(() => {
            window.location.href = url;
        }, 3000);
    }
}

// Initialize the form when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ElegantPortfolioLoginForm();
});