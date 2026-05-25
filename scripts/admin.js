/**
 * Admin Page Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    const user = API.getCurrentUser();
    if (!user || user.role !== 'admin') {
        window.location.href = 'index.html';
        return;
    }

    renderProducts();

    const form = document.getElementById('add-product-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('p-name').value;
        const price = parseFloat(document.getElementById('p-price').value);
        const image = document.getElementById('p-image').value;
        const description = document.getElementById('p-desc').value;

        API.addProduct({
            name,
            price,
            image,
            description,
            stock: 100
        });

        form.reset();
        renderProducts();
    });
});

function renderProducts() {
    const tbody = document.getElementById('admin-product-list');
    const products = API.getProducts();

    tbody.innerHTML = '';

    products.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><img src="${p.image}" alt="" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px;"></td>
            <td>${p.name}</td>
            <td>${formatCurrency(p.price)}</td>
            <td><button class="delete-btn" data-id="${p.id}">Delete</button></td>
        `;
        tbody.appendChild(tr);
    });

    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            if (confirm('Are you sure you want to delete this product?')) {
                API.deleteProduct(id);
                renderProducts();
            }
        });
    });
}
