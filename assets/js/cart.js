/**
 * Nova Foods - Cart & State Management
 * Handles local storage cart management, dynamic pricing,
 * header cart badge updates, and WhatsApp checkout formatting.
 * 
 * For Laravel Backend Connection:
 * -------------------------------------------------------------
 * When migrating to a Laravel backend:
 * 1. You can replace localStorage cart storage with backend session cart, database cart, or Laravel Breeze/Jetstream cart logic.
 * 2. The WhatsApp checkout formatter can be ported to a PHP Controller or Laravel Job that generates the WhatsApp link after storing the order in the database.
 * -------------------------------------------------------------
 */

// Cart State
let cart = [];

// Initialize Cart
function initCart() {
    const savedCart = localStorage.getItem('nova_cart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
        } catch (e) {
            cart = [];
            saveCart();
        }
    }
    updateCartBadge();
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('nova_cart', JSON.stringify(cart));
    updateCartBadge();
}

// Add Item to Cart
function addToCart(productId, quantity = 1, showNotification = true) {
    const product = getProductById(productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            unit: product.unit,
            category: product.category,
            image: product.image,
            quantity: quantity
        });
    }

    saveCart();

    if (showNotification) {
        showToast(`${product.name} added to cart!`);
    }
}

// Update Item Quantity
function updateQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, parseInt(quantity) || 1);
        saveCart();
    }
}

// Remove Item from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    showToast(`Item removed from cart.`);
}

// Clear Cart
function clearCart() {
    cart = [];
    saveCart();
}

// Get Cart Items
function getCartItems() {
    return cart;
}

// Get Cart Subtotal
function getCartSubtotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Get Cart Item Count
function getCartItemCount() {
    return cart.reduce((count, item) => count + item.quantity, 0);
}

// Update Header Cart Badge
function updateCartBadge() {
    const badges = document.querySelectorAll('.cart-badge');
    const totalCount = getCartItemCount();
    badges.forEach(badge => {
        badge.textContent = totalCount;
        if (totalCount > 0) {
            badge.style.display = 'inline-flex';
        } else {
            badge.style.display = 'none';
        }
    });
}

// Create Toast Notification
function showToast(message) {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast-notification animate-slide-in';
    toast.innerHTML = `
        <div class="toast-content">
            <span class="toast-icon">✅</span>
            <span class="toast-message">${message}</span>
        </div>
    `;

    container.appendChild(toast);

    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.classList.add('animate-fade-out');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// Generate WhatsApp Checkout Link
function generateWhatsAppLink(customerDetails) {
    const phone = '2349048742369'; // Nova Foods phone number from flyer (Nigeria code +234)
    
    let message = `*🇳🇬 NOVA FOODS ORDER REQUEST*\n`;
    message += `--------------------------------------\n`;
    message += `👤 *Name:* ${customerDetails.name}\n`;
    message += `📞 *Phone:* ${customerDetails.phone}\n`;
    message += `📍 *Delivery Address:* ${customerDetails.address}\n`;
    message += `📦 *Package Class:* ${customerDetails.packageType}\n`;
    if (customerDetails.notes) {
        message += `📝 *Notes:* ${customerDetails.notes}\n`;
    }
    message += `--------------------------------------\n`;
    message += `🛒 *ORDERED ITEMS:*\n`;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        message += `${index + 1}. *${item.name}* (${item.unit})\n`;
        message += `   _Qty: ${item.quantity} x ₦${item.price.toLocaleString()} = ₦${itemTotal.toLocaleString()}_\n`;
    });

    const subtotal = getCartSubtotal();
    message += `--------------------------------------\n`;
    message += `💵 *Subtotal:* ₦${subtotal.toLocaleString()}\n`;
    message += `🚗 *Delivery:* TBD (Calculated on dispatch)\n`;
    message += `💰 *Grand Total:* ₦${subtotal.toLocaleString()}\n`;
    message += `--------------------------------------\n`;
    message += `Shop Nova Foods Today! _Eat Better. Live Better._`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initCart();
});
