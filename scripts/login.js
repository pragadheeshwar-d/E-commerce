/**
 * Login Page Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // If already logged in, redirect away
    const user = API.getCurrentUser();
    if (user) {
        window.location.href = user.role === 'admin' ? 'admin.html' : 'index.html';
        return;
    }

    const form = document.getElementById('login-form');
    const errorMsg = document.getElementById('error-msg');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        const user = API.login(email, password);

        if (user) {
            errorMsg.style.display = 'none';
            // Redirect based on role
            if (user.role === 'admin') {
                window.location.href = 'admin.html';
            } else {
                window.location.href = 'index.html';
            }
        } else {
            errorMsg.style.display = 'block';
        }
    });
});
