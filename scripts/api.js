/**
 * Mock API & Database using LocalStorage
 */

const STORAGE_KEY = 'aura_store_data';

// Initial Mock Data
const initialData = {
    users: [
        { id: 'u1', email: 'user@test.com', password: 'password', role: 'user' },
        { id: 'a1', email: 'admin@test.com', password: 'password', role: 'admin' }
    ],
    products: [
        {
            id: 'p1',
            name: 'Aura Zenith Headphones',
            price: 299.99,
            description: 'Immersive noise-canceling wireless headphones with a sleek, minimalist design.',
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
            stock: 15
        },
        {
            id: 'p2',
            name: 'Neon Horizon Smartwatch',
            price: 199.50,
            description: 'Track your life with the stunning OLED display and advanced health metrics.',
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80',
            stock: 30
        },
        {
            id: 'p3',
            name: 'Lumina Desk Lamp',
            price: 89.00,
            description: 'Adjustable color temperature and sleek aluminum body to elevate your workspace.',
            image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&q=80',
            stock: 50
        },
        {
            id: 'p4',
            name: 'Aero Mechanical Keyboard',
            price: 149.99,
            description: 'Tactile switches and customizable RGB backlight in a transparent chassis.',
            image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80',
            stock: 10
        }
    ],
    orders: [],
    cart: []
};

// Initialize DB if empty
function initDB() {
    if (!localStorage.getItem(STORAGE_KEY)) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
    }
}

// Get Data
function getDB() {
    initDB();
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
}

// Save Data
function saveDB(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// --- API Methods ---

const API = {
    // Products
    getProducts: () => getDB().products,
    getProduct: (id) => getDB().products.find(p => p.id === id),
    addProduct: (product) => {
        const db = getDB();
        product.id = 'p' + Date.now();
        db.products.push(product);
        saveDB(db);
        return product;
    },
    updateProduct: (id, updates) => {
        const db = getDB();
        const index = db.products.findIndex(p => p.id === id);
        if (index !== -1) {
            db.products[index] = { ...db.products[index], ...updates };
            saveDB(db);
            return db.products[index];
        }
        return null;
    },
    deleteProduct: (id) => {
        const db = getDB();
        db.products = db.products.filter(p => p.id !== id);
        saveDB(db);
    },

    // Auth
    login: (email, password) => {
        const db = getDB();
        const user = db.users.find(u => u.email === email && u.password === password);
        if (user) {
            // Remove password before saving to session
            const { password, ...safeUser } = user;
            sessionStorage.setItem('aura_user', JSON.stringify(safeUser));
            return safeUser;
        }
        return null;
    },
    logout: () => {
        sessionStorage.removeItem('aura_user');
    },
    getCurrentUser: () => {
        const user = sessionStorage.getItem('aura_user');
        return user ? JSON.parse(user) : null;
    },

    // Cart (tied to session for simplicity, but could be user-specific)
    getCart: () => {
        const cartStr = sessionStorage.getItem('aura_cart');
        return cartStr ? JSON.parse(cartStr) : [];
    },
    addToCart: (productId, quantity = 1) => {
        const cart = API.getCart();
        const product = API.getProduct(productId);
        if (!product) return false;

        const existingItem = cart.find(item => item.product.id === productId);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({ product, quantity });
        }
        sessionStorage.setItem('aura_cart', JSON.stringify(cart));
        return true;
    },
    removeFromCart: (productId) => {
        let cart = API.getCart();
        cart = cart.filter(item => item.product.id !== productId);
        sessionStorage.setItem('aura_cart', JSON.stringify(cart));
    },
    clearCart: () => {
        sessionStorage.removeItem('aura_cart');
    },

    // Orders
    createOrder: () => {
        const user = API.getCurrentUser();
        const cart = API.getCart();
        if (!user || cart.length === 0) return null;

        const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
        
        const order = {
            id: 'o' + Date.now(),
            userId: user.id,
            items: cart,
            total,
            date: new Date().toISOString(),
            status: 'Processing'
        };

        const db = getDB();
        db.orders.push(order);
        saveDB(db);
        API.clearCart();
        
        return order;
    },
    getUserOrders: (userId) => {
        const db = getDB();
        return db.orders.filter(o => o.userId === userId).sort((a,b) => new Date(b.date) - new Date(a.date));
    },
    getAllOrders: () => {
        return getDB().orders.sort((a,b) => new Date(b.date) - new Date(a.date));
    }
};

// Make API available globally
window.API = API;
