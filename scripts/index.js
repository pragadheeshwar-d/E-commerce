/**
 * Index (Home) Page Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
});

function loadProducts() {
    const container = document.getElementById('product-container');
    if (!container) return;

    const products = API.getProducts();

    if (products.length === 0) {
        container.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-secondary);">No products available.</div>';
        return;
    }

    container.innerHTML = ''; // Clear loading text

    products.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = 'product-card animate-fade-in';
        card.style.animationDelay = `${index * 0.1}s`;

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-actions">
                    <span class="product-price">${formatCurrency(product.price)}</span>
                    <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;

        container.appendChild(card);
    });

    // Add event listeners to buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = e.target.getAttribute('data-id');
            API.addToCart(productId);
            updateCartCount();
            
            // Visual feedback
            const originalText = e.target.textContent;
            e.target.textContent = 'Added!';
            e.target.style.backgroundColor = '#10b981'; // Success green
            setTimeout(() => {
                e.target.textContent = originalText;
                e.target.style.backgroundColor = '';
            }, 1000);
        });
    });
}
