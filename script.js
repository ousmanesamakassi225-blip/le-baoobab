// Menu Data
const menuData = {
    attieke: [
        {
            id: 1,
            name: "Alloco Poisson",
            description: "Attieké traditionnel avec poisson braisé, sauce tomate et légumes",
            price: "15€",
            image: "images/attieke-poisson-oumy.jpg",
            badge: "Spécialité"
        },
        {
            id: 2,
            name: "Attieké Poulet Fumé",
            description: "Attieké avec poulet fumé, oignons et piment doux",
            price: "14€",
            image: "images/attieke-poulet-fume.jpg",
            badge: "Populaire"
        },
        {
            id: 3,
            name: "Attieké Thon",
            description: "Attieké avec thon fumé, légumes et aromates",
            price: "16€",
            image: "images/attieke-thon.jpg",
            badge: "Populaire"
        },
        {
            id: 4,
            name: "Attieké Crevettes",
            description: "Attieké avec crevettes grillées et sauce épicée",
            price: "18€",
            image: "images/attieke-crevettes.jpg",
            badge: "Chef"
        },
        {
            id: 5,
            name: "Attieké Poisson Braisé",
            description: "Bananes plantains frites avec poisson grillé et salade",
            price: "12€",
            image: "images/poisson-braise-alloco.jpg",
            badge: "Classique"
        },
        {
            id: 6,
            name: "Garba Mix",
            description: "Assortiment attieké, alloco et poisson pour partager",
            price: "22€",
            image: "images/garba-mix.jpg",
            badge: "Pour 2"
        }

    ],
    sauces: [
        {
            id: 7,
            name: "Sauce Gombo",
            description: "Sauce traditionnelle au gombo avec viande de bœuf",
            price: "14€",
            image: "https://images.unsplash.com/photo-1588168333986-99aa4a171e90?auto=format&fit=crop&w=800&q=80",
            badge: "Traditionnel"
        },
        {
            id: 8,
            name: "Sauce Arachide",
            description: "Sauce crémeuse à l'arachide avec poulet et légumes",
            price: "13€",
            image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
            badge: "Populaire"
        },
        {
            id: 9,
            name: "Sauce Claire",
            description: "Sauce légère aux légumes et viande de bœuf",
            price: "12€",
            image: "https://images.unsplash.com/photo-1547592180-85917399051c?auto=format&fit=crop&w=800&q=80",
            badge: "Léger"
        },
        {
            id: 10,
            name: "Sauce Graine",
            description: "Sauce à la graine de palme avec poisson fumé",
            price: "15€",
            image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80",
            badge: "Spécialité"
        },
        {
            id: 11,
            name: "Foufou Sauce",
            description: "Foufou avec assortiment de sauces traditionnelles",
            price: "16€",
            image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
            badge: "Complet"
        },
        {
            id: 12,
            name: "Riz Sauce Tomate",
            description: "Riz blanc avec sauce tomate parfumée et viande",
            price: "11€",
            image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80",
            badge: "Simple"
        }
    ],
    grills: [
        {
            id: 13,
            name: "Brochettes Poulet",
            description: "Brochettes de poulet mariné aux épices, servies avec alloco",
            price: "13€",
            image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
            badge: "Grillé"
        },
        {
            id: 14,
            name: "Brochettes Bœuf",
            description: "Brochettes de bœuf marinées, servies avec attieké",
            price: "15€",
            image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80",
            badge: "Populaire"
        },
        {
            id: 15,
            name: "Poulet DG",
            description: "Poulet frit avec plantains, légumes et aromates",
            price: "17€",
            image: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=800&q=80",
            badge: "Spécialité"
        },
        {
            id: 16,
            name: "Chinchard Braisé",
            description: "Poisson chinchard braisé avec épices et citron",
            price: "18€",
            image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80",
            badge: "Poisson"
        },
        {
            id: 17,
            name: "Thon Braisé",
            description: "Thon frais braisé aux épices ivoiriennes",
            price: "20€",
            image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80",
            badge: "Premium"
        },
        {
            id: 18,
            name: "Mix Grillades",
            description: "Assortiment de brochettes poulet, bœuf et légumes",
            price: "22€",
            image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
            badge: "Partage"
        }
    ],
    desserts: [
        {
            id: 19,
            name: "Gâteau Ignam",
            description: "Gâteau moelleux à l'ignam avec noix de coco",
            price: "6€",
            image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80",
            badge: "Traditionnel"
        },
        {
            id: 20,
            name: "Banane Plantain Frite",
            description: "Bananes plantains sucrées frites, servies chaudes",
            price: "5€",
            image: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=800&q=80",
            badge: "Sucré"
        },
        {
            id: 21,
            name: "Fruits Tropicaux",
            description: "Assortiment de fruits tropicaux de saison",
            price: "8€",
            image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=800&q=80",
            badge: "Frais"
        },
        {
            id: 22,
            name: "Beignets Banane",
            description: "Beignets sucrés à la banane avec miel",
            price: "6€",
            image: "https://images.unsplash.com/photo-1565310022094-2e3c84427c7c?auto=format&fit=crop&w=800&q=80",
            badge: "Gourmand"
        },
        {
            id: 23,
            name: "Crème au chocolat express",
            description: "Crème chocolat onctueuse et gourmande",
            price: "5€",
            image: "images/creme-chocolat.jpg",
            badge: "Gourmand"
        },
        {
            id: 24,
            name: "Jus Gingembre",
            description: "Jus frais au gingembre et citron vert",
            price: "4€",
            image: "https://images.unsplash.com/photo-1576092738144-e9d3c5f9a5d4?auto=format&fit=crop&w=800&q=80",
            badge: "Boisson"
        }
    ]
};

// DOM Elements
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuCategoryBtns = document.querySelectorAll('.menu-category-btn');
const menuItemsContainer = document.getElementById('menu-items');
const reservationForm = document.getElementById('reservation-form');
const bookingForm = document.getElementById('booking-form');
const navLinks = document.querySelectorAll('.nav-link');

const orderItemsContainer = document.getElementById('order-items');
const orderCategorySelect = document.getElementById('order-category');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const cartBuyBtn = document.getElementById('cart-buy');
const cartClearBtn = document.getElementById('cart-clear');

const CART_STORAGE_KEY = 'lebaobab_cart';
const ORDERS_STORAGE_KEY = 'lebaobab_orders';

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    if (menuItemsContainer) {
        initializeMenu();
    }

    if (orderItemsContainer) {
        initializeOrderPage();
    }

    setupEventListeners();

    if (navbar) {
        setupScrollEffects();
    }

    setupAnimations();
    
    // Add fade-in class to elements
    document.querySelectorAll('.menu-card').forEach(card => {
        card.classList.add('fade-in');
    });
});

// Setup Event Listeners
function setupEventListeners() {
    // Mobile menu toggle
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
    
    // Menu category buttons
    if (menuCategoryBtns && menuCategoryBtns.length && menuItemsContainer) {
        menuCategoryBtns.forEach(btn => {
            btn.addEventListener('click', () => switchMenuCategory(btn.dataset.category));
        });
    }
    
    // Reservation form
    if (reservationForm) {
        reservationForm.addEventListener('submit', handleReservation);
    }

    // Booking form (reservation.html)
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBooking);
    }
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href') || '';
            if (!href.startsWith('#')) {
                return;
            }

            e.preventDefault();

            const targetId = href.substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
                closeMobileMenu();
            }
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navbar || !mobileMenu) {
            return;
        }

        if (!navbar.contains(e.target) && !mobileMenu.classList.contains('hidden')) {
            closeMobileMenu();
        }
    });

    // Open menu modal on card click (index + menu.html)
    document.addEventListener('click', (e) => {
        const target = e.target;
        if (!(target instanceof Element)) {
            return;
        }

        if (target.closest('.menu-add-btn')) {
            return;
        }

        const card = target.closest('.menu-card');
        if (!card) {
            return;
        }

        const idAttr = card.getAttribute('data-item-id');
        const itemId = idAttr ? Number(idAttr) : NaN;
        if (!Number.isFinite(itemId)) {
            return;
        }

        openMenuModalById(itemId);
    });
}

// Toggle Mobile Menu
function toggleMobileMenu() {
    if (!mobileMenu) {
        return;
    }

    mobileMenu.classList.toggle('hidden');
    if (!mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('mobile-menu-enter');
    }
}

// Close Mobile Menu
function closeMobileMenu() {
    if (!mobileMenu) {
        return;
    }

    mobileMenu.classList.add('hidden');
}

// Initialize Menu
function initializeMenu() {
    displayMenuItems('attieke');
}

function parsePrice(price) {
    const raw = String(price || '').replace(',', '.');
    const match = raw.match(/[0-9]+(\.[0-9]+)?/);
    return match ? Number(match[0]) : 0;
}

function formatPrice(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) {
        return '0€';
    }
    const asInt = Math.round(n * 100) / 100;
    return `${asInt % 1 === 0 ? asInt.toFixed(0) : asInt.toFixed(2)}€`;
}

function loadCart() {
    try {
        const parsed = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]');
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
    }
}

function getCartCount(cart) {
    return cart.reduce((sum, line) => sum + (line.qty || 0), 0);
}

function getCartTotal(cart) {
    return cart.reduce((sum, line) => {
        const item = findMenuItem(line.id);
        return sum + (item ? parsePrice(item.price) * (line.qty || 0) : 0);
    }, 0);
}

// Switch Menu Category
function switchMenuCategory(category) {
    if (!menuItemsContainer) {
        return;
    }

    // Update button states
    menuCategoryBtns.forEach(btn => {
        if (btn.dataset.category === category) {
            btn.classList.add('bg-green-600', 'text-white');
            btn.classList.remove('text-gray-700', 'hover:bg-gray-100');
        } else {
            btn.classList.remove('bg-green-600', 'text-white');
            btn.classList.add('text-gray-700', 'hover:bg-gray-100');
        }
    });
    
    // Display menu items with animation
    menuItemsContainer.style.opacity = '0';
    setTimeout(() => {
        displayMenuItems(category);
        menuItemsContainer.style.opacity = '1';
    }, 300);
}

// Display Menu Items
function displayMenuItems(category) {
    const items = menuData[category] || [];

    if (!menuItemsContainer) {
        return;
    }
    
    menuItemsContainer.innerHTML = items.map(item => `
        <div class="menu-card fade-in" data-item-id="${item.id}">
            <div class="menu-card-image" style="background-image: url('${item.image}');">
                ${item.badge ? `<div class="menu-card-badge">${item.badge}</div>` : ''}
            </div>
            <div class="menu-card-content">
                <h3 class="menu-card-title">${item.name}</h3>
                <p class="menu-card-description">${item.description}</p>
                <div class="flex justify-between items-center">
                    <span class="menu-card-price">${item.price}</span>
                    <button class="menu-add-btn text-green-600 hover:text-green-700 font-medium" onclick="addToCart(${item.id})">
                        <i class="fas fa-plus-circle mr-1"></i>Ajouter
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Trigger fade-in animation
    setTimeout(() => {
        document.querySelectorAll('.menu-card').forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('visible');
            }, index * 100);
        });
    }, 100);
}

// Add to Cart function
function addToCart(itemId) {
    const item = findMenuItem(itemId);
    if (!item) {
        return;
    }

    const cart = loadCart();
    const existing = cart.find(line => line.id === itemId);
    if (existing) {
        existing.qty = (existing.qty || 0) + 1;
    } else {
        cart.push({ id: itemId, qty: 1 });
    }
    saveCart(cart);

    showNotification(`${item.name} ajouté au panier!`, 'success');

    if (cartItemsContainer && cartTotalEl) {
        renderCart();
    }
}

function updateCartQty(itemId, nextQty) {
    const cart = loadCart();
    const line = cart.find(l => l.id === itemId);
    if (!line) {
        return;
    }

    line.qty = nextQty;
    const filtered = cart.filter(l => (l.qty || 0) > 0);
    saveCart(filtered);
    renderCart();
}

function removeFromCart(itemId) {
    const cart = loadCart().filter(l => l.id !== itemId);
    saveCart(cart);
    renderCart();
}

function clearCart() {
    saveCart([]);
    renderCart();
}

function renderCart() {
    if (!cartItemsContainer || !cartTotalEl) {
        return;
    }

    const cart = loadCart();
    const lines = cart
        .map(line => {
            const item = findMenuItem(line.id);
            if (!item) {
                return null;
            }
            const unit = parsePrice(item.price);
            const qty = line.qty || 0;
            return {
                id: line.id,
                name: item.name,
                price: item.price,
                unit,
                qty,
                subtotal: unit * qty
            };
        })
        .filter(Boolean);

    if (!lines.length) {
        cartItemsContainer.innerHTML = '<p class="text-gray-500 text-sm">Votre panier est vide.</p>';
        cartTotalEl.textContent = formatPrice(0);
        if (cartBuyBtn) {
            cartBuyBtn.disabled = true;
            cartBuyBtn.classList.add('opacity-60');
        }
        return;
    }

    if (cartBuyBtn) {
        cartBuyBtn.disabled = false;
        cartBuyBtn.classList.remove('opacity-60');
    }

    cartItemsContainer.innerHTML = lines.map(line => `
        <div class="flex items-start justify-between gap-3 p-3 rounded-xl" style="border: 1px solid var(--border); background: rgba(255,255,255,0.85);">
            <div class="min-w-0">
                <div class="font-semibold text-gray-800 truncate">${line.name}</div>
                <div class="text-sm text-gray-600">${line.price}</div>
                <div class="mt-2 inline-flex items-center gap-2">
                    <button type="button" class="px-3 py-1 rounded-lg bg-gray-100 hover:bg-gray-200" data-cart-action="dec" data-item-id="${line.id}">-</button>
                    <span class="text-sm font-semibold">${line.qty}</span>
                    <button type="button" class="px-3 py-1 rounded-lg bg-gray-100 hover:bg-gray-200" data-cart-action="inc" data-item-id="${line.id}">+</button>
                    <button type="button" class="ml-2 text-sm text-gray-600 hover:text-red-600" data-cart-action="remove" data-item-id="${line.id}">Supprimer</button>
                </div>
            </div>
            <div class="font-bold" style="color: var(--primary-color);">${formatPrice(line.subtotal)}</div>
        </div>
    `).join('');

    cartTotalEl.textContent = formatPrice(getCartTotal(cart));
}

function renderOrderItems(category) {
    if (!orderItemsContainer) {
        return;
    }

    let items = [];
    for (const cat in menuData) {
        items = items.concat(menuData[cat].map(item => ({ ...item, category: cat })));
    }

    const filtered = category && category !== 'all' ? items.filter(i => i.category === category) : items;

    orderItemsContainer.innerHTML = filtered.map(item => `
        <div class="menu-card fade-in" data-item-id="${item.id}">
            <div class="menu-card-image" style="background-image: url('${item.image}');">
                ${item.badge ? `<div class="menu-card-badge">${item.badge}</div>` : ''}
            </div>
            <div class="menu-card-content">
                <h3 class="menu-card-title">${item.name}</h3>
                <p class="menu-card-description">${item.description}</p>
                <div class="flex justify-between items-center">
                    <span class="menu-card-price">${item.price}</span>
                    <button class="menu-add-btn text-green-600 hover:text-green-700 font-medium" onclick="addToCart(${item.id})">
                        <i class="fas fa-plus-circle mr-1"></i>Ajouter
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    setTimeout(() => {
        document.querySelectorAll('#order-items .menu-card').forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('visible');
            }, index * 60);
        });
    }, 80);
}

function initializeOrderPage() {
    renderOrderItems(orderCategorySelect ? orderCategorySelect.value : 'all');
    renderCart();

    if (orderCategorySelect) {
        orderCategorySelect.addEventListener('change', () => {
            renderOrderItems(orderCategorySelect.value);
        });
    }

    if (cartClearBtn) {
        cartClearBtn.addEventListener('click', () => {
            clearCart();
            showNotification('Panier vidé.', 'success');
        });
    }

    if (cartItemsContainer) {
        cartItemsContainer.addEventListener('click', (e) => {
            const target = e.target;
            if (!(target instanceof Element)) {
                return;
            }

            const action = target.getAttribute('data-cart-action');
            const idAttr = target.getAttribute('data-item-id');
            if (!action || !idAttr) {
                return;
            }

            const itemId = Number(idAttr);
            if (!Number.isFinite(itemId)) {
                return;
            }

            const cart = loadCart();
            const line = cart.find(l => l.id === itemId);
            const qty = line ? (line.qty || 0) : 0;

            if (action === 'inc') {
                updateCartQty(itemId, qty + 1);
            } else if (action === 'dec') {
                updateCartQty(itemId, qty - 1);
            } else if (action === 'remove') {
                removeFromCart(itemId);
            }
        });
    }

    if (cartBuyBtn) {
        cartBuyBtn.addEventListener('click', () => {
            const cart = loadCart();
            if (!getCartCount(cart)) {
                showNotification('Votre panier est vide.', 'error');
                return;
            }

            const payload = {
                id: `order_${Date.now()}`,
                createdAt: new Date().toISOString(),
                items: cart,
                total: getCartTotal(cart)
            };

            try {
                const existing = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) || '[]');
                const list = Array.isArray(existing) ? existing : [];
                list.push(payload);
                localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(list));
            } catch (e) {
            }

            clearCart();
            showNotification('Achat confirmé ! Merci pour votre commande.', 'success');
        });
    }
}

function ensureMenuModal() {
    if (document.getElementById('menu-modal-overlay')) {
        return;
    }

    const overlay = document.createElement('div');
    overlay.id = 'menu-modal-overlay';
    overlay.className = 'menu-modal-overlay hidden';
    overlay.innerHTML = `
        <div class="menu-modal" role="dialog" aria-modal="true" aria-label="Détails du plat">
            <button type="button" class="menu-modal-close" aria-label="Fermer">
                <i class="fas fa-times"></i>
            </button>
            <div class="menu-modal-media">
                <img class="menu-modal-image" alt="" />
            </div>
            <div class="menu-modal-content">
                <div class="menu-modal-header">
                    <h3 class="menu-modal-title"></h3>
                    <span class="menu-modal-price"></span>
                </div>
                <p class="menu-modal-description"></p>
                <div class="menu-modal-actions">
                    <button type="button" class="menu-modal-add btn-primary">Ajouter</button>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeMenuModal();
        }
    });

    const closeBtn = overlay.querySelector('.menu-modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeMenuModal);
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMenuModal();
        }
    });
}

function openMenuModalById(itemId) {
    const item = findMenuItem(itemId);
    if (!item) {
        return;
    }

    ensureMenuModal();
    const overlay = document.getElementById('menu-modal-overlay');
    if (!overlay) {
        return;
    }

    const img = overlay.querySelector('.menu-modal-image');
    const title = overlay.querySelector('.menu-modal-title');
    const price = overlay.querySelector('.menu-modal-price');
    const desc = overlay.querySelector('.menu-modal-description');
    const addBtn = overlay.querySelector('.menu-modal-add');

    if (img) {
        img.src = item.image;
        img.alt = item.name;
    }
    if (title) {
        title.textContent = item.name;
    }
    if (price) {
        price.textContent = item.price;
    }
    if (desc) {
        desc.textContent = item.description;
    }
    if (addBtn) {
        addBtn.onclick = () => {
            addToCart(itemId);
            closeMenuModal();
        };
    }

    overlay.classList.remove('hidden');
    document.body.classList.add('menu-modal-open');
}

function closeMenuModal() {
    const overlay = document.getElementById('menu-modal-overlay');
    if (!overlay) {
        return;
    }

    overlay.classList.add('hidden');
    document.body.classList.remove('menu-modal-open');
}

// Find menu item by ID
function findMenuItem(itemId) {
    for (const category in menuData) {
        const item = menuData[category].find(item => item.id === itemId);
        if (item) return item;
    }
    return null;
}

// Handle Reservation Form
function handleReservation(e) {
    e.preventDefault();
    
    const formData = new FormData(reservationForm);
    const reservationData = Object.fromEntries(formData);
    
    // Show loading state
    const submitBtn = reservationForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Traitement...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Show success message
        showNotification('Commande confirmée! Nous vous livrerons dans les plus brefs délais.', 'success');
        
        // Reset form
        reservationForm.reset();
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000);
}

// Handle Booking Form
function handleBooking(e) {
    e.preventDefault();

    if (!bookingForm) {
        return;
    }

    if (!validateForm(bookingForm)) {
        showNotification('Merci de remplir les champs obligatoires.', 'error');
        return;
    }

    const formData = new FormData(bookingForm);
    const bookingData = Object.fromEntries(formData);

    const payload = {
        id: `booking_${Date.now()}`,
        createdAt: new Date().toISOString(),
        ...bookingData
    };

    try {
        const existing = JSON.parse(localStorage.getItem('lebaobab_bookings') || '[]');
        existing.push(payload);
        localStorage.setItem('lebaobab_bookings', JSON.stringify(existing));
    } catch (err) {
        // ignore storage errors
    }

    const submitBtn = bookingForm.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.textContent : '';
    if (submitBtn) {
        submitBtn.innerHTML = '<span class="loading"></span> Confirmation...';
        submitBtn.disabled = true;
    }

    setTimeout(() => {
        showNotification('Réservation envoyée ! Nous vous confirmerons très vite.', 'success');
        bookingForm.reset();

        if (submitBtn) {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    }, 900);
}

// Show Notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg transform translate-x-full transition-transform duration-300 ${
        type === 'success' ? 'bg-green-500' : 'bg-red-500'
    } text-white`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Setup Scroll Effects
function setupScrollEffects() {
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        if (!navbar) {
            return;
        }

        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Navbar background
        if (scrollTop > 100) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
        
        // Hide/show navbar on scroll
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
        
        // Trigger animations on scroll
        triggerScrollAnimations();
    });
}

// Setup Animations
function setupAnimations() {
    // Add animation classes to elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe elements with animation classes
    document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
        observer.observe(el);
    });
}

// Trigger Scroll Animations
function triggerScrollAnimations() {
    const elements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        
        if (elementTop < window.innerHeight && elementBottom > 0) {
            element.classList.add('visible');
        }
    });
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Parallax Effect
function setupParallax() {
    const parallaxElements = document.querySelectorAll('.parallax');

    if (!parallaxElements.length) {
        return;
    }
    
    window.addEventListener('scroll', debounce(() => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }, 10));
}

// Initialize parallax
setupParallax();

// Add hover effects to gallery items
document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });
});

// Form validation
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('border-red-500');
        } else {
            input.classList.remove('border-red-500');
        }
    });
    
    return isValid;
}

// Email validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Phone validation (French format)
function validatePhone(phone) {
    const re = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;
    return re.test(phone);
}

// Add form validation listeners
if (reservationForm) {
    const emailInput = reservationForm.querySelector('input[type="email"]');
    const phoneInput = reservationForm.querySelector('input[type="tel"]');
    
    if (emailInput) {
        emailInput.addEventListener('blur', () => {
            if (!validateEmail(emailInput.value)) {
                emailInput.classList.add('border-red-500');
            } else {
                emailInput.classList.remove('border-red-500');
            }
        });
    }
    
    if (phoneInput) {
        phoneInput.addEventListener('blur', () => {
            if (!validatePhone(phoneInput.value)) {
                phoneInput.classList.add('border-red-500');
            } else {
                phoneInput.classList.remove('border-red-500');
            }
        });
    }
}
