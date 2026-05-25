/**
 * Cart Page Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    renderCart();

    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            const user = API.getCurrentUser();
            if (!user) {
                // Must be logged in to checkout
                window.location.href = 'login.html';
                return;
            }

            const order = API.createOrder();
            if (order) {
                const msg = document.getElementById('checkout-msg');
                msg.style.display = 'block';
                checkoutBtn.disabled = true;
                updateCartCount();
                
                setTimeout(() => {
                    window.location.href = 'orders.html';
                }, 2000);
            }
        });
    }
});

function renderCart() {
    const cartEmpty = document.getElementById('cart-empty');
    const cartContent = document.getElementById('cart-content');
    const itemsContainer = document.getElementById('cart-items-container');
    
    const cart = API.getCart();

    if (cart.length === 0) {
        cartEmpty.classList.remove('hidden');
        cartContent.classList.add('hidden');
        return;
    }

    cartEmpty.classList.add('hidden');
    cartContent.classList.remove('hidden');
    
    itemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.product.price * item.quantity;
        total += itemTotal;

        const el = document.createElement('div');
        el.className = 'cart-item animate-fade-in';
        el.innerHTML = `
            <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-img">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.product.name}</div>
                <div class="cart-item-price">${formatCurrency(item.product.price)}</div>
            </div>
            <div class="cart-item-qty">
                <span style="color: var(--text-secondary); font-size: 0.9rem;">Qty: ${item.quantity}</span>
            </div>
            <button class="cart-item-remove" data-id="${item.product.id}">Remove</button>
        `;
        itemsContainer.appendChild(el);
    });

    document.getElementById('summary-subtotal').textContent = formatCurrency(total);
    document.getElementById('summary-total').textContent = formatCurrency(total);

    // Attach remove handlers
    document.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            API.removeFromCart(id);
            updateCartCount();
            renderCart(); // Re-render
        });
    });
}
