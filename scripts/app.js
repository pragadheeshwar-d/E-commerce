/**
 * Global App Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    updateNav();
    updateCartCount();
});

// Update Navigation Links based on Auth State
function updateNav() {
    const navLinks = document.getElementById('nav-links');
    if (!navLinks) return;

    const user = API.getCurrentUser();
    
    // Base links already exist, we just append or modify auth links
    // First, remove any dynamically added auth links
    const dynamicLinks = navLinks.querySelectorAll('.auth-link');
    dynamicLinks.forEach(link => link.remove());

    if (user) {
        if (user.role === 'admin') {
            const adminLink = document.createElement('a');
            adminLink.href = 'admin.html';
            adminLink.className = 'nav-link auth-link';
            adminLink.textContent = 'Admin Dashboard';
            navLinks.appendChild(adminLink);
        } else {
            const ordersLink = document.createElement('a');
            ordersLink.href = 'orders.html';
            ordersLink.className = 'nav-link auth-link';
            ordersLink.textContent = 'My Orders';
            navLinks.appendChild(ordersLink);
        }

        const logoutBtn = document.createElement('button');
        logoutBtn.className = 'btn btn-outline auth-link';
        logoutBtn.textContent = 'Logout';
        logoutBtn.onclick = () => {
            API.logout();
            window.location.href = 'index.html';
        };
        navLinks.appendChild(logoutBtn);
    } else {
        const loginLink = document.createElement('a');
        loginLink.href = 'login.html';
        loginLink.className = 'btn btn-primary auth-link';
        loginLink.textContent = 'Login';
        navLinks.appendChild(loginLink);
    }
}

// Update Cart Badge Count
function updateCartCount() {
    const countSpan = document.getElementById('cart-count');
    if (!countSpan) return;

    const cart = API.getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    if (count > 0) {
        countSpan.textContent = count;
        countSpan.classList.remove('hidden');
    } else {
        countSpan.classList.add('hidden');
    }
}

// Utility: Format Currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}
