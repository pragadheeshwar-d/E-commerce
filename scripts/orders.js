/**
 * Orders Page Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    const user = API.getCurrentUser();
    if (!user) {
        window.location.href = 'login.html';
        return;
    }

    const container = document.getElementById('orders-container');
    const orders = API.getUserOrders(user.id);

    if (orders.length === 0) {
        container.innerHTML = `
            <div class="text-center" style="padding: 4rem; background: var(--surface-color); border-radius: var(--radius-lg); border: 1px solid var(--border-color);">
                <h3 style="margin-bottom: 1rem;">No orders yet</h3>
                <p style="color: var(--text-secondary); margin-bottom: 2rem;">When you place an order, it will appear here.</p>
                <a href="index.html" class="btn btn-primary">Start Shopping</a>
            </div>
        `;
        return;
    }

    container.innerHTML = '';

    orders.forEach((order, idx) => {
        const d = new Date(order.date);
        const dateStr = d.toLocaleDateString() + ' ' + d.toLocaleTimeString();
        
        let itemsHtml = order.items.map(item => `
            <div class="order-item">
                <span>${item.quantity}x ${item.product.name}</span>
                <span>${formatCurrency(item.product.price * item.quantity)}</span>
            </div>
        `).join('');

        const el = document.createElement('div');
        el.className = 'order-card animate-fade-in';
        el.style.animationDelay = `${idx * 0.1}s`;
        el.innerHTML = `
            <div class="order-header">
                <div>
                    <div style="font-weight: 600; font-size: 1.1rem;">Order #${order.id.substring(1, 9)}</div>
                    <div style="color: var(--text-secondary); font-size: 0.85rem; margin-top: 0.25rem;">${dateStr}</div>
                </div>
                <div>
                    <span class="order-status">${order.status}</span>
                </div>
            </div>
            <div class="order-item-list" style="margin-bottom: 1rem;">
                ${itemsHtml}
            </div>
            <div style="border-top: 1px solid var(--border-color); padding-top: 1rem; display: flex; justify-content: flex-end; font-weight: 700; font-size: 1.2rem; color: var(--primary-color);">
                Total: ${formatCurrency(order.total)}
            </div>
        `;
        container.appendChild(el);
    });
});
