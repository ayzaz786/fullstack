// Cart functionality
let cart = [];

// Add product to cart
function addToCart(product) {
    cart.push(product);
    alert(product + " added to cart!");
}

// Display cart items
function displayCart() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    if (cart.length === 0) {
        cartItems.innerHTML = '<li>No items in your cart</li>';
    } else {
        cart.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            cartItems.appendChild(li);
        });
    }
}

// Proceed to checkout
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Proceeding to checkout!");
    }
}

// Only run this on the cart page
if (document.body.classList.contains('cart-page')) {
    displayCart();
}
