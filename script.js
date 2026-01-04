// Game Data
const games = [
    {
        id: 1,
        title: "Neon Runner",
        genre: "Action",
        category: "action",
        price: 29.99,
        image: "🎮"
    },
    {
        id: 2,
        title: "Dragon's Quest",
        genre: "RPG",
        category: "rpg",
        price: 49.99,
        image: "⚔️"
    },
    {
        id: 3,
        title: "Pixel Dreams",
        genre: "Indie",
        category: "indie",
        price: 19.99,
        image: "✨"
    },
    {
        id: 4,
        title: "Battle Arena",
        genre: "Multiplayer",
        category: "multiplayer",
        price: 39.99,
        image: "👥"
    },
    {
        id: 5,
        title: "Cyber Strike",
        genre: "Action",
        category: "action",
        price: 34.99,
        image: "🎯"
    },
    {
        id: 6,
        title: "Mystic Realms",
        genre: "RPG",
        category: "rpg",
        price: 44.99,
        image: "🗡️"
    }
];

// Cart State
let cart = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderGames();
    updateCartCount();
    setupScrollAnimations();
    setupContactForm();
});

// Render Games
function renderGames(filterCategory = 'all') {
    const gamesGrid = document.getElementById('gamesGrid');
    gamesGrid.innerHTML = '';

    const filteredGames = filterCategory === 'all' 
        ? games 
        : games.filter(game => game.category === filterCategory);

    if (filteredGames.length === 0) {
        gamesGrid.innerHTML = '<p style="text-align: center; color: var(--text-secondary); grid-column: 1 / -1;">No games found in this category.</p>';
        return;
    }

    filteredGames.forEach(game => {
        const gameCard = document.createElement('div');
        gameCard.className = 'game-card';
        gameCard.innerHTML = `
            <div class="game-image">${game.image}</div>
            <div class="game-info">
                <h3 class="game-title">${game.title}</h3>
                <span class="game-genre">${game.genre}</span>
                <div class="game-price">$${game.price.toFixed(2)}</div>
                <button class="btn btn-primary" onclick="addToCart(${game.id})">Add to Cart</button>
            </div>
        `;
        gamesGrid.appendChild(gameCard);
    });
}

// Filter Games
function filterGames(category) {
    // Update active category
    document.querySelectorAll('.category-card').forEach(card => {
        card.classList.remove('active');
    });
    document.querySelector(`[data-category="${category}"]`).classList.add('active');
    
    // Render filtered games
    renderGames(category);
    
    // Scroll to games section
    scrollToSection('games');
}

// Add to Cart
function addToCart(gameId) {
    const game = games.find(g => g.id === gameId);
    if (!game) return;

    const existingItem = cart.find(item => item.id === gameId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...game,
            quantity: 1
        });
    }

    updateCartCount();
    updateCartDisplay();
    
    // Visual feedback
    showCartNotification();
}

// Remove from Cart
function removeFromCart(gameId) {
    cart = cart.filter(item => item.id !== gameId);
    updateCartCount();
    updateCartDisplay();
}

// Update Cart Count
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
}

// Update Cart Display
function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
        cartTotal.textContent = '0.00';
        return;
    }

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)} × ${item.quantity}</div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">×</button>
        `;
        cartItems.appendChild(cartItem);
        total += item.price * item.quantity;
    });

    cartTotal.textContent = total.toFixed(2);
}

// Toggle Cart
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.toggle('open');
    updateCartDisplay();
}

// Show Cart Notification
function showCartNotification() {
    const cartButton = document.getElementById('cartButton');
    cartButton.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartButton.style.transform = 'scale(1)';
    }, 200);
}

// Smooth Scroll to Section
function scrollToSection(sectionId) {
    let targetElement;
    
    if (sectionId === 'games') {
        targetElement = document.querySelector('.games-section');
    } else if (sectionId === 'deals') {
        // For now, scroll to games section (deals can be added later)
        targetElement = document.querySelector('.games-section');
    } else {
        targetElement = document.getElementById(sectionId);
    }
    
    if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Setup Scroll Animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

// Setup Contact Form
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simple form submission feedback
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Message Sent!';
        submitButton.style.background = 'linear-gradient(135deg, #10b981, #06b6d4)';
        
        // Reset form
        contactForm.reset();
        
        // Reset button after 3 seconds
        setTimeout(() => {
            submitButton.textContent = originalText;
            submitButton.style.background = '';
        }, 3000);
    });
}

// Close cart when clicking outside
document.addEventListener('click', (e) => {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartButton = document.getElementById('cartButton');
    
    if (cartSidebar.classList.contains('open') && 
        !cartSidebar.contains(e.target) && 
        !cartButton.contains(e.target)) {
        cartSidebar.classList.remove('open');
    }
});

// Handle escape key to close cart
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const cartSidebar = document.getElementById('cartSidebar');
        cartSidebar.classList.remove('open');
    }
});

