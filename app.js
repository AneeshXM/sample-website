/* ========================================
   AURELIA - Luxury Jewelry & Watches
   JavaScript Application
   ======================================== */

// Product Data
const products = [
    {
        id: 1,
        name: "Celestial Diamond Ring",
        brand: "Aurelia",
        category: "rings",
        price: 2499,
        originalPrice: 2999,
        images: [
            "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80",
            "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=80",
            "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=800&q=80"
        ],
        badge: "new",
        rating: 4.8,
        reviews: 128,
        description: "A stunning diamond ring inspired by the night sky, featuring ethically sourced diamonds set in 18K gold.",
        fullDescription: "The Celestial Diamond Ring captures the essence of starlit nights with its exquisite design. Each diamond is carefully selected for its exceptional clarity and brilliance, set in a delicate band of 18K gold. The intricate detailing mimics the constellation patterns, creating a piece that is both timeless and contemporary.",
        specs: {
            material: "18K Gold",
            stone: "Diamond (0.5 carats)",
            weight: "4.5g",
            dimensions: "18mm x 12mm"
        },
        variants: {
            metal: ["18K Gold", "Platinum", "Rose Gold"],
            size: [5, 6, 7, 8, 9]
        }
    },
    {
        id: 2,
        name: "Eternal Pearl Necklace",
        brand: "Aurelia",
        category: "necklaces",
        price: 1899,
        originalPrice: null,
        images: [
            "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80",
            "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&q=80"
        ],
        badge: "bestseller",
        rating: 4.9,
        reviews: 256,
        description: "Luminous freshwater pearls strung on a delicate gold chain, epitomizing timeless elegance.",
        fullDescription: "The Eternal Pearl Necklace features lustrous freshwater pearls, each hand-selected for its perfect roundness and radiant sheen. The 18K gold chain is adjustable, allowing you to wear it at various lengths for different looks.",
        specs: {
            material: "18K Gold",
            stone: "Freshwater Pearls",
            weight: "8.2g",
            dimensions: "18 inches (adjustable)"
        },
        variants: {
            metal: ["18K Gold", "Sterling Silver"],
            length: ["16 inches", "18 inches", "20 inches"]
        }
    },
    {
        id: 3,
        name: "Heritage Gold Bracelet",
        brand: "Celestine",
        category: "bracelets",
        price: 1599,
        originalPrice: 1899,
        images: [
            "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80",
            "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&q=80"
        ],
        badge: "sale",
        rating: 4.7,
        reviews: 89,
        description: "A classic gold bracelet with intricate link design, perfect for everyday luxury.",
        fullDescription: "The Heritage Gold Bracelet showcases impeccable craftsmanship with its multi-link design. Each link is polished to perfection, creating a seamless piece that catches the light beautifully.",
        specs: {
            material: "18K Gold",
            stone: "None",
            weight: "12.3g",
            dimensions: "7 inches"
        },
        variants: {
            metal: ["18K Gold", "Rose Gold"],
            size: ["6 inches", "7 inches", "8 inches"]
        }
    },
    {
        id: 4,
        name: "Starlight Earrings",
        brand: "Lumière",
        category: "earrings",
        price: 1299,
        originalPrice: null,
        images: [
            "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80",
            "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800&q=80"
        ],
        badge: "new",
        rating: 4.6,
        reviews: 67,
        description: "Sparkling diamond drop earrings that add glamour to any ensemble.",
        fullDescription: "The Starlight Earrings feature brilliant-cut diamonds suspended from an elegant gold setting. The drop design creates graceful movement, making these perfect for both day and evening wear.",
        specs: {
            material: "18K Gold",
            stone: "Diamond (0.3 carats total)",
            weight: "3.2g",
            dimensions: "35mm drop"
        },
        variants: {
            metal: ["18K Gold", "Platinum"]
        }
    },
    {
        id: 5,
        name: "Royal Chronograph Watch",
        brand: "Aurelia",
        category: "watches",
        price: 4599,
        originalPrice: 5299,
        images: [
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
            "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80"
        ],
        badge: "bestseller",
        rating: 4.9,
        reviews: 312,
        description: "Swiss-made chronograph watch with sapphire crystal and gold case.",
        fullDescription: "The Royal Chronograph Watch represents the pinnacle of Swiss watchmaking. Featuring a self-winding mechanical movement, sapphire crystal, and 18K gold case, this timepiece is a true collector's item.",
        specs: {
            material: "18K Gold",
            stone: "Sapphire Crystal",
            weight: "95g",
            dimensions: "40mm case"
        },
        variants: {
            metal: ["18K Gold", "Stainless Steel"],
            strap: ["Leather", "Metal Bracelet"]
        }
    },
    {
        id: 6,
        name: "Elegance Diamond Pendant",
        brand: "Aurelia",
        category: "necklaces",
        price: 2199,
        originalPrice: null,
        images: [
            "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&q=80",
            "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80"
        ],
        badge: null,
        rating: 4.8,
        reviews: 178,
        description: "A stunning solitaire diamond pendant on a delicate chain.",
        fullDescription: "The Elegance Diamond Pendant showcases a brilliant-cut diamond held in a classic four-prong setting. The delicate 18K gold chain complements the center stone perfectly.",
        specs: {
            material: "18K Gold",
            stone: "Diamond (0.8 carats)",
            weight: "2.8g",
            dimensions: "18 inches"
        },
        variants: {
            metal: ["18K Gold", "Platinum"]
        }
    },
    {
        id: 7,
        name: "Vintage Rose Ring",
        brand: "Celestine",
        category: "rings",
        price: 1799,
        originalPrice: 2199,
        images: [
            "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=800&q=80",
            "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80"
        ],
        badge: "sale",
        rating: 4.5,
        reviews: 94,
        description: "Romantic rose gold ring with pavé diamonds.",
        fullDescription: "The Vintage Rose Ring features a stunning rose gold band adorned with pavé diamonds. The vintage-inspired design adds a touch of old-world romance to this contemporary piece.",
        specs: {
            material: "Rose Gold",
            stone: "Diamonds (0.4 carats)",
            weight: "5.1g",
            dimensions: "Various sizes"
        },
        variants: {
            metal: ["Rose Gold"],
            size: [5, 6, 7, 8]
        }
    },
    {
        id: 8,
        name: "Ocean Diamond Earrings",
        brand: "Lumière",
        category: "earrings",
        price: 3499,
        originalPrice: null,
        images: [
            "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800&q=80",
            "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80"
        ],
        badge: "new",
        rating: 4.9,
        reviews: 56,
        description: "Statement diamond earrings inspired by ocean waves.",
        fullDescription: "The Ocean Diamond Earrings capture the fluid motion of waves with their sculptural design. Featuring over 2 carats of diamonds, these earrings make a bold statement.",
        specs: {
            material: "Platinum",
            stone: "Diamond (2.1 carats)",
            weight: "6.5g",
            dimensions: "45mm drop"
        },
        variants: {
            metal: ["Platinum", "18K White Gold"]
        }
    },
    {
        id: 9,
        name: "Classic Gold Watch",
        brand: "Aurelia",
        category: "watches",
        price: 3299,
        originalPrice: 3799,
        images: [
            "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80",
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"
        ],
        badge: "sale",
        rating: 4.7,
        reviews: 203,
        description: "Timeless gold dress watch with leather strap.",
        fullDescription: "The Classic Gold Watch embodies timeless elegance with its clean dial and gold case. The genuine leather strap adds comfort while maintaining sophistication.",
        specs: {
            material: "18K Gold",
            stone: "Sapphire Crystal",
            weight: "68g",
            dimensions: "38mm case"
        },
        variants: {
            metal: ["18K Gold"],
            strap: ["Black Leather", "Brown Leather"]
        }
    },
    {
        id: 10,
        name: "Diamond Tennis Bracelet",
        brand: "Aurelia",
        category: "bracelets",
        price: 5999,
        originalPrice: null,
        images: [
            "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&q=80",
            "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80"
        ],
        badge: "bestseller",
        rating: 5.0,
        reviews: 421,
        description: "Luxurious diamond tennis bracelet with over 5 carats of diamonds.",
        fullDescription: "The Diamond Tennis Bracelet is the epitome of luxury. Featuring over 5 carats of brilliant-cut diamonds set in platinum, this bracelet is a true investment piece.",
        specs: {
            material: "Platinum",
            stone: "Diamond (5.2 carats)",
            weight: "15.8g",
            dimensions: "7 inches"
        },
        variants: {
            metal: ["Platinum", "18K White Gold"],
            size: ["6 inches", "7 inches", "8 inches"]
        }
    },
    {
        id: 11,
        name: "Sapphire Pendant Necklace",
        brand: "Celestine",
        category: "necklaces",
        price: 2799,
        originalPrice: null,
        images: [
            "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80",
            "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&q=80"
        ],
        badge: "new",
        rating: 4.8,
        reviews: 87,
        description: "Vibrant sapphire pendant surrounded by diamonds.",
        fullDescription: "The Sapphire Pendant Necklace features a vivid blue sapphire as its centerpiece, surrounded by a halo of brilliant diamonds. Set in 18K white gold, this piece is both bold and elegant.",
        specs: {
            material: "18K White Gold",
            stone: "Sapphire (1.5 carats), Diamond (0.6 carats)",
            weight: "4.2g",
            dimensions: "18 inches"
        },
        variants: {
            metal: ["18K White Gold"]
        }
    },
    {
        id: 12,
        name: "Platinum Band Ring",
        brand: "Lumière",
        category: "rings",
        price: 1899,
        originalPrice: 2199,
        images: [
            "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=80",
            "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80"
        ],
        badge: null,
        rating: 4.6,
        reviews: 134,
        description: "Elegant platinum wedding band with comfort fit.",
        fullDescription: "The Platinum Band Ring features a classic design with a modern comfort-fit interior. Crafted from premium platinum, this ring is both durable and beautiful.",
        specs: {
            material: "Platinum",
            stone: "None",
            weight: "6.8g",
            dimensions: "Various sizes"
        },
        variants: {
            metal: ["Platinum"],
            size: [5, 6, 7, 8, 9, 10]
        }
    }
];

// Reviews Data
const reviews = [
    { author: "Emily Johnson", date: "December 15, 2024", rating: 5, text: "Absolutely stunning piece! The craftsmanship is exceptional, and it arrived in beautiful packaging. Worth every penny." },
    { author: "Michael Chen", date: "December 10, 2024", rating: 5, text: "Purchased this for my wife's anniversary. She was speechless when she opened the box. The quality exceeded my expectations." },
    { author: "Sarah Williams", date: "December 5, 2024", rating: 4, text: "Beautiful ring with excellent customer service. The only reason for 4 stars is the delivery took a bit longer than expected." },
    { author: "David Brown", date: "November 28, 2024", rating: 5, text: "I've been collecting jewelry for years, and this is one of the finest pieces I've added to my collection. Exceptional quality." }
];

// State Management
let state = {
    currentPage: 'home',
    cart: [],
    wishlist: [],
    currentProduct: null,
    heroSlide: 0,
    couponApplied: false,
    discount: 0
};

// Load state from localStorage
function loadState() {
    const savedCart = localStorage.getItem('aurelia_cart');
    const savedWishlist = localStorage.getItem('aurelia_wishlist');
    
    if (savedCart) state.cart = JSON.parse(savedCart);
    if (savedWishlist) state.wishlist = JSON.parse(savedWishlist);
    
    updateCartCount();
    updateWishlistCount();
}

// Save state to localStorage
function saveState() {
    localStorage.setItem('aurelia_cart', JSON.stringify(state.cart));
    localStorage.setItem('aurelia_wishlist', JSON.stringify(state.wishlist));
}

// Initialize Application
function init() {
    loadState();
    setupEventListeners();
    loadPage('home');
    startHeroSlider();
}

// Page Navigation
function loadPage(page, category = null) {
    state.currentPage = page;
    
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    
    // Show target page
    const targetPage = document.getElementById(`${page}Page`);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Update navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === page) {
            link.classList.add('active');
        }
    });
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Load page-specific content
    switch (page) {
        case 'home':
            loadHomeContent();
            break;
        case 'products':
            loadProductsPage(category);
            break;
        case 'product':
            break;
        case 'cart':
            loadCartPage();
            break;
        case 'checkout':
            loadCheckoutPage();
            break;
        case 'wishlist':
            loadWishlistPage();
            break;
    }
}

function setupEventListeners() {
    // Navigation
    document.querySelectorAll('[data-page]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            const category = link.dataset.category;
            loadPage(page, category);
        });
    });
    
    // Mobile Menu
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileNav = document.getElementById('mobileNav');
    
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        mobileNav.classList.toggle('active');
    });
    
    // Search
    const searchToggle = document.getElementById('searchToggle');
    const searchContainer = document.getElementById('searchContainer');
    
    searchToggle.addEventListener('click', () => {
        searchContainer.classList.toggle('active');
        if (searchContainer.classList.contains('active')) {
            document.getElementById('searchInput').focus();
        }
    });
    
    // Login Modal
    document.getElementById('loginBtn').addEventListener('click', () => {
        document.getElementById('loginModal').classList.add('active');
    });
    
    document.getElementById('closeLoginModal').addEventListener('click', () => {
        document.getElementById('loginModal').classList.remove('active');
    });
    
    // Cart Button
    document.getElementById('cartBtn').addEventListener('click', () => {
        loadPage('cart');
    });
    
    // Wishlist Button
    document.getElementById('wishlistBtn').addEventListener('click', () => {
        loadPage('wishlist');
    });
    
    // Filter Toggle
    document.getElementById('filterToggle')?.addEventListener('click', () => {
        document.getElementById('productsSidebar').classList.toggle('active');
    });
    
    // Clear Filters
    document.getElementById('clearFilters')?.addEventListener('click', () => {
        document.querySelectorAll('#productsSidebar input[type="checkbox"]').forEach(cb => {
            cb.checked = false;
        });
    });
    
    // Sort Select
    document.getElementById('sortSelect')?.addEventListener('change', (e) => {
        sortProducts(e.target.value);
    });
    
    // Hero Navigation
    document.querySelectorAll('.hero-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            const slideIndex = parseInt(dot.dataset.slide);
            goToSlide(slideIndex);
        });
    });
    
    // Checkout Shipping Options
    document.querySelectorAll('input[name="shipping"]').forEach(radio => {
        radio.addEventListener('change', updateCheckoutTotal);
    });
    
    // Checkout Payment Options
    document.querySelectorAll('input[name="payment"]').forEach(radio => {
        radio.addEventListener('change', () => {
            document.querySelectorAll('.payment-option').forEach(opt => opt.classList.remove('selected'));
            radio.closest('.payment-option').classList.add('selected');
            
            // Show/hide card details
            const cardDetails = document.getElementById('cardDetails');
            if (radio.value === 'card') {
                cardDetails.style.display = 'block';
            } else {
                cardDetails.style.display = 'none';
            }
        });
    });
    
    // Shipping Options Styling
    document.querySelectorAll('.shipping-option input').forEach(radio => {
        radio.addEventListener('change', () => {
            document.querySelectorAll('.shipping-option').forEach(opt => opt.classList.remove('selected'));
            radio.closest('.shipping-option').classList.add('selected');
        });
    });
    
    // Place Order
    document.getElementById('placeOrderBtn')?.addEventListener('click', placeOrder);
    
    // Product Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(btn.dataset.tab).classList.add('active');
        });
    });
    
    // Quantity Controls
    document.getElementById('qtyMinus')?.addEventListener('click', () => {
        const input = document.getElementById('qtyInput');
        if (input.value > 1) input.value = parseInt(input.value) - 1;
    });
    
    document.getElementById('qtyPlus')?.addEventListener('click', () => {
        const input = document.getElementById('qtyInput');
        if (input.value < 10) input.value = parseInt(input.value) + 1;
    });
    
    // Add to Cart Button
    document.getElementById('addToCartBtn')?.addEventListener('click', addCurrentProductToCart);
    
    // Wishlist Button on Product Page
    document.getElementById('wishlistProductBtn')?.addEventListener('click', toggleProductWishlist);
    
    // Apply Coupon
    document.getElementById('applyCoupon')?.addEventListener('click', applyCoupon);
    
    // Checkout Button
    document.getElementById('checkoutBtn')?.addEventListener('click', () => {
        loadPage('checkout');
    });
    
    // Modal Close
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', () => {
            overlay.closest('.modal').classList.remove('active');
        });
    });
    
    // Zoom Modal
    document.getElementById('galleryZoom')?.addEventListener('click', openZoomModal);
    document.getElementById('closeZoomModal')?.addEventListener('click', () => {
        document.getElementById('zoomModal').classList.remove('active');
    });
    
    // Header Scroll Effect
    window.addEventListener('scroll', () => {
        const header = document.getElementById('header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            document.getElementById('searchContainer')?.classList.remove('active');
        }
    });
}

// Hero Slider
function startHeroSlider() {
    setInterval(() => {
        state.heroSlide = (state.heroSlide + 1) % 3;
        goToSlide(state.heroSlide);
    }, 6000);
}

function goToSlide(index) {
    state.heroSlide = index;
    
    document.querySelectorAll('.hero-slide').forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
    
    document.querySelectorAll('.hero-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

// Load Home Page Content
function loadHomeContent() {
    // Featured Products
    const featuredContainer = document.getElementById('featuredProducts');
    const featuredProducts = products.filter(p => p.badge === 'bestseller' || p.rating >= 4.8).slice(0, 4);
    featuredContainer.innerHTML = renderProductGrid(featuredProducts);
    
    // New Arrivals
    const newArrivalsContainer = document.getElementById('newArrivals');
    const newProducts = products.filter(p => p.badge === 'new').slice(0, 4);
    newArrivalsContainer.innerHTML = renderProductCarousel(newProducts);
    
    // Best Sellers
    const bestSellersContainer = document.getElementById('bestSellers');
    const bestSellers = products.filter(p => p.badge === 'bestseller').slice(0, 4);
    bestSellersContainer.innerHTML = renderProductGrid(bestSellers);
    
    // Attach event listeners to new product cards
    attachProductCardListeners();
}

// Load Products Page
function loadProductsPage(category = null) {
    const productsGrid = document.getElementById('productsGrid');
    const resultsCount = document.getElementById('resultsCount');
    const breadcrumbCategory = document.getElementById('breadcrumbCategory');
    
    let filteredProducts = [...products];
    
    if (category && category !== 'new' && category !== 'bestsellers') {
        filteredProducts = products.filter(p => p.category === category);
        breadcrumbCategory.textContent = category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ');
    } else if (category === 'new') {
        filteredProducts = products.filter(p => p.badge === 'new');
        breadcrumbCategory.textContent = 'New Arrivals';
    } else if (category === 'bestsellers') {
        filteredProducts = products.filter(p => p.badge === 'bestseller');
        breadcrumbCategory.textContent = 'Best Sellers';
    } else {
        breadcrumbCategory.textContent = 'All Products';
    }
    
    productsGrid.innerHTML = renderProductGrid(filteredProducts);
    resultsCount.textContent = filteredProducts.length;
    
    attachProductCardListeners();
}

// Render Product Grid
function renderProductGrid(productList) {
    return productList.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-card-image">
                <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
                ${product.badge ? `<span class="product-badge ${product.badge}">${product.badge}</span>` : ''}
                <div class="product-quick-actions">
                    <button class="quick-action-btn" onclick="event.stopPropagation(); openProductDetail(${product.id})" title="Quick View">
                        <i class="far fa-eye"></i>
                    </button>
                    <button class="quick-action-btn wishlist-btn ${state.wishlist.includes(product.id) ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlist(${product.id})" title="Add to Wishlist">
                        <i class="${state.wishlist.includes(product.id) ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>
            </div>
            <div class="product-card-content">
                <span class="product-card-brand">${product.brand}</span>
                <h3 class="product-card-name">
                    <a href="#" onclick="event.preventDefault(); openProductDetail(${product.id})">${product.name}</a>
                </h3>
                <div class="product-card-price">
                    <span class="current-price">$${product.price.toLocaleString()}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toLocaleString()}</span>` : ''}
                </div>
                <div class="product-card-rating">
                    <span class="stars">${generateStars(product.rating)}</span>
                    <span>(${product.reviews})</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Render Product Carousel
function renderProductCarousel(productList) {
    return productList.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-card-image">
                <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
                ${product.badge ? `<span class="product-badge ${product.badge}">${product.badge}</span>` : ''}
                <div class="product-quick-actions">
                    <button class="quick-action-btn" onclick="event.stopPropagation(); openProductDetail(${product.id})" title="Quick View">
                        <i class="far fa-eye"></i>
                    </button>
                    <button class="quick-action-btn wishlist-btn ${state.wishlist.includes(product.id) ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlist(${product.id})" title="Add to Wishlist">
                        <i class="${state.wishlist.includes(product.id) ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>
            </div>
            <div class="product-card-content">
                <span class="product-card-brand">${product.brand}</span>
                <h3 class="product-card-name">
                    <a href="#" onclick="event.preventDefault(); openProductDetail(${product.id})">${product.name}</a>
                </h3>
                <div class="product-card-price">
                    <span class="current-price">$${product.price.toLocaleString()}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toLocaleString()}</span>` : ''}
                </div>
                <div class="product-card-rating">
                    <span class="stars">${generateStars(product.rating)}</span>
                    <span>(${product.reviews})</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Generate Star Rating HTML
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);
    
    let html = '';
    for (let i = 0; i < fullStars; i++) html += '<i class="fas fa-star"></i>';
    if (hasHalf) html += '<i class="fas fa-star-half-alt"></i>';
    for (let i = 0; i < emptyStars; i++) html += '<i class="far fa-star"></i>';
    
    return html;
}

// Attach Product Card Event Listeners
function attachProductCardListeners() {
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.quick-action-btn') && !e.target.closest('.wishlist-btn')) {
                const productId = parseInt(card.dataset.productId);
                openProductDetail(productId);
            }
        });
    });
    
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    });
}

// Open Product Detail
function openProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    state.currentProduct = product;
    
    // Update page content
    document.getElementById('productBreadcrumb').textContent = product.name;
    document.getElementById('productBrand').textContent = product.brand;
    document.getElementById('productName').textContent = product.name;
    document.getElementById('productDescription').textContent = product.description;
    document.getElementById('fullDescription').textContent = product.fullDescription;
    
    // Images
    document.getElementById('mainProductImage').src = product.images[0];
    
    const thumbsContainer = document.getElementById('galleryThumbs');
    thumbsContainer.innerHTML = product.images.map((img, i) => `
        <div class="gallery-thumb ${i === 0 ? 'active' : ''}" onclick="changeMainImage('${img}', this)">
            <img src="${img}" alt="Thumbnail ${i + 1}">
        </div>
    `).join('');
    
    // Badge
    const badge = document.getElementById('productBadge');
    if (product.badge) {
        badge.style.display = 'block';
        badge.textContent = product.badge;
        badge.className = `gallery-badge product-badge ${product.badge}`;
    } else {
        badge.style.display = 'none';
    }
    
    // Price
    const priceContainer = document.getElementById('productPrice');
    priceContainer.innerHTML = `
        <span class="current-price">$${product.price.toLocaleString()}</span>
        ${product.originalPrice ? `
            <span class="original-price">$${product.originalPrice.toLocaleString()}</span>
            <span class="discount">-${Math.round((1 - product.price / product.originalPrice) * 100)}%</span>
        ` : ''}
    `;
    
    // Rating
    document.getElementById('productStars').innerHTML = generateStars(product.rating);
    document.getElementById('ratingCount').textContent = `(${product.reviews} reviews)`;
    
    // Specs
    document.getElementById('specMaterial').textContent = product.specs.material;
    document.getElementById('specStone').textContent = product.specs.stone;
    document.getElementById('specWeight').textContent = product.specs.weight;
    document.getElementById('specDimensions').textContent = product.specs.dimensions;
    
    // Variants
    setupVariants(product);
    
    // Reviews
    loadReviews();
    
    // Similar Products
    loadSimilarProducts(product);
    
    // Update wishlist button state
    updateWishlistButtonState();
    
    // Reset quantity
    document.getElementById('qtyInput').value = 1;
    
    loadPage('product');
}

// Change Main Image
function changeMainImage(src, thumb) {
    document.getElementById('mainProductImage').src = src;
    document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
}

// Setup Variants
function setupVariants(product) {
    const metalOptions = document.getElementById('metalOptions');
    const sizeOptions = document.getElementById('sizeOptions');
    
    if (product.variants.metal) {
        metalOptions.innerHTML = product.variants.metal.map((m, i) => `
            <button class="variant-btn ${i === 0 ? 'active' : ''}" data-value="${m}">${m}</button>
        `).join('');
    }
    
    if (product.variants.size) {
        sizeOptions.innerHTML = product.variants.size.map((s, i) => `
            <button class="variant-btn ${i === 0 ? 'active' : ''}" data-value="${s}">${s}</button>
        `).join('');
    }
    
    // Variant click handlers
    document.querySelectorAll('.variant-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.closest('.variant-options').querySelectorAll('.variant-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

// Load Reviews
function loadReviews() {
    const reviewsList = document.getElementById('reviewsList');
    reviewsList.innerHTML = reviews.map(review => `
        <div class="review-item">
            <div class="review-header">
                <div>
                    <span class="reviewer-name">${review.author}</span>
                    <div class="stars">${generateStars(review.rating)}</div>
                </div>
                <span class="review-date">${review.date}</span>
            </div>
            <p class="review-text">${review.text}</p>
        </div>
    `).join('');
}

// Load Similar Products
function loadSimilarProducts(currentProduct) {
    const similarContainer = document.getElementById('similarProducts');
    const similar = products
        .filter(p => p.id !== currentProduct.id && p.category === currentProduct.category)
        .slice(0, 4);
    
    similarContainer.innerHTML = renderProductGrid(similar);
    attachProductCardListeners();
}

// Add Current Product to Cart
function addCurrentProductToCart() {
    if (!state.currentProduct) return;
    
    const qty = parseInt(document.getElementById('qtyInput').value);
    const selectedMetal = document.querySelector('#metalOptions .variant-btn.active')?.dataset.value;
    const selectedSize = document.querySelector('#sizeOptions .variant-btn.active')?.dataset.value;
    
    const existingIndex = state.cart.findIndex(item => 
        item.id === state.currentProduct.id && 
        item.metal === selectedMetal && 
        item.size === selectedSize
    );
    
    if (existingIndex >= 0) {
        state.cart[existingIndex].quantity += qty;
    } else {
        state.cart.push({
            id: state.currentProduct.id,
            name: state.currentProduct.name,
            brand: state.currentProduct.brand,
            price: state.currentProduct.price,
            image: state.currentProduct.images[0],
            metal: selectedMetal,
            size: selectedSize,
            quantity: qty
        });
    }
    
    saveState();
    updateCartCount();
    showToast('Added to cart');
}

// Toggle Wishlist
function toggleWishlist(productId) {
    const index = state.wishlist.indexOf(productId);
    
    if (index >= 0) {
        state.wishlist.splice(index, 1);
    } else {
        state.wishlist.push(productId);
    }
    
    saveState();
    updateWishlistCount();
    
    // Update UI
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        const card = btn.closest('.product-card');
        if (card && parseInt(card.dataset.productId) === productId) {
            const icon = btn.querySelector('i');
            icon.className = state.wishlist.includes(productId) ? 'fas fa-heart' : 'far fa-heart';
            btn.classList.toggle('active', state.wishlist.includes(productId));
        }
    });
    
    if (state.currentProduct && state.currentProduct.id === productId) {
        updateWishlistButtonState();
    }
    
    showToast(state.wishlist.includes(productId) ? 'Added to wishlist' : 'Removed from wishlist');
}

// Toggle Product Wishlist (from product detail page)
function toggleProductWishlist() {
    if (state.currentProduct) {
        toggleWishlist(state.currentProduct.id);
    }
}

// Update Wishlist Button State
function updateWishlistButtonState() {
    const btn = document.getElementById('wishlistProductBtn');
    const icon = btn.querySelector('i');
    
    if (state.currentProduct && state.wishlist.includes(state.currentProduct.id)) {
        icon.className = 'fas fa-heart';
        btn.classList.add('active');
    } else {
        icon.className = 'far fa-heart';
        btn.classList.remove('active');
    }
}

// Update Cart Count
function updateCartCount() {
    const total = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cartCount');
    badge.textContent = total;
    badge.style.display = total > 0 ? 'flex' : 'none';
}

// Update Wishlist Count
function updateWishlistCount() {
    const badge = document.getElementById('wishlistCount');
    badge.textContent = state.wishlist.length;
    badge.style.display = state.wishlist.length > 0 ? 'flex' : 'none';
}

// Load Cart Page
function loadCartPage() {
    const cartItemsContainer = document.getElementById('cartItems');
    
    if (state.cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-bag"></i>
                <h3>Your bag is empty</h3>
                <p>Looks like you haven't added anything to your bag yet.</p>
                <a href="#" class="btn btn-primary" data-page="products">Continue Shopping</a>
            </div>
        `;
        
        document.getElementById('cartSummary').style.display = 'none';
        return;
    }
    
    document.getElementById('cartSummary').style.display = 'block';
    
    cartItemsContainer.innerHTML = state.cart.map((item, index) => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <span class="cart-item-brand">${item.brand}</span>
                <h3 class="cart-item-name">${item.name}</h3>
                <p class="cart-item-meta">${item.metal || ''} ${item.size ? `| Size ${item.size}` : ''}</p>
                <span class="cart-item-price">$${item.price.toLocaleString()}</span>
                <div class="cart-item-actions">
                    <div class="cart-qty-controls">
                        <button class="cart-qty-btn" onclick="updateCartQuantity(${index}, -1)">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="cart-qty-value">${item.quantity}</span>
                        <button class="cart-qty-btn" onclick="updateCartQuantity(${index}, 1)">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    <a href="#" class="remove-item" onclick="removeFromCart(${index}); return false;">
                        <i class="far fa-trash-alt"></i> Remove
                    </a>
                </div>
            </div>
            <div class="cart-item-total">
                $${(item.price * item.quantity).toLocaleString()}
            </div>
        </div>
    `).join('');
    
    updateCartTotals();
}

// Update Cart Quantity
function updateCartQuantity(index, change) {
    state.cart[index].quantity += change;
    
    if (state.cart[index].quantity <= 0) {
        state.cart.splice(index, 1);
    }
    
    saveState();
    updateCartCount();
    loadCartPage();
}

// Remove From Cart
function removeFromCart(index) {
    state.cart.splice(index, 1);
    saveState();
    updateCartCount();
    loadCartPage();
    showToast('Item removed from cart');
}

// Update Cart Totals
function updateCartTotals() {
    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    const discount = state.couponApplied ? subtotal * 0.2 : 0;
    const total = subtotal + tax - discount;
    
    document.getElementById('cartSubtotal').textContent = `$${subtotal.toLocaleString()}`;
    document.getElementById('cartTax').textContent = `$${tax.toLocaleString()}`;
    document.getElementById('cartTotal').textContent = `$${total.toLocaleString()}`;
    
    if (state.couponApplied) {
        document.getElementById('discountRow').style.display = 'flex';
        document.getElementById('discountAmount').textContent = `-$${discount.toLocaleString()}`;
    }
}

// Apply Coupon
function applyCoupon() {
    const input = document.getElementById('couponInput');
    const message = document.getElementById('couponMessage');
    
    if (input.value.toUpperCase() === 'LUXURY20') {
        state.couponApplied = true;
        message.textContent = '20% discount applied!';
        message.className = 'coupon-message success';
        updateCartTotals();
    } else {
        state.couponApplied = false;
        message.textContent = 'Invalid coupon code';
        message.className = 'coupon-message error';
        updateCartTotals();
    }
}

// Load Checkout Page
function loadCheckoutPage() {
    const checkoutItems = document.getElementById('checkoutItems');
    
    checkoutItems.innerHTML = state.cart.map(item => `
        <div class="summary-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="summary-item-info">
                <span class="summary-item-name">${item.name}</span>
                <span class="summary-item-qty">Qty: ${item.quantity}</span>
            </div>
            <span class="summary-item-price">$${(item.price * item.quantity).toLocaleString()}</span>
        </div>
    `).join('');
    
    updateCheckoutTotal();
}

// Update Checkout Total
function updateCheckoutTotal() {
    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = document.querySelector('input[name="shipping"]:checked')?.value || 'standard';
    const shippingCost = shipping === 'standard' ? 0 : shipping === 'express' ? 25 : 50;
    const discount = state.couponApplied ? subtotal * 0.2 : 0;
    const total = subtotal + shippingCost - discount;
    
    document.getElementById('checkoutSubtotal').textContent = `$${subtotal.toLocaleString()}`;
    document.getElementById('checkoutShipping').textContent = shippingCost === 0 ? 'Free' : `$${shippingCost}`;
    document.getElementById('checkoutTotal').textContent = `$${total.toLocaleString()}`;
    
    if (state.couponApplied) {
        document.getElementById('checkoutDiscountRow').style.display = 'flex';
        document.getElementById('checkoutDiscount').textContent = `-$${discount.toLocaleString()}`;
    } else {
        document.getElementById('checkoutDiscountRow').style.display = 'none';
    }
}

// Place Order
function placeOrder() {
    // Validate form
    const email = document.getElementById('checkoutEmail').value;
    const phone = document.getElementById('checkoutPhone').value;
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const address = document.getElementById('streetAddress').value;
    const city = document.getElementById('city').value;
    const state = document.getElementById('state').value;
    const zip = document.getElementById('zipCode').value;
    
    if (!email || !phone || !firstName || !lastName || !address || !city || !state || !zip) {
        showToast('Please fill in all required fields');
        return;
    }
    
    // Simulate order placement
    state.cart = [];
    state.couponApplied = false;
    state.discount = 0;
    saveState();
    updateCartCount();
    
    showToast('Order placed successfully!');
    
    // Redirect to home after a delay
    setTimeout(() => {
        loadPage('home');
    }, 2000);
}

// Load Wishlist Page
function loadWishlistPage() {
    const container = document.getElementById('wishlistItems');
    
    if (state.wishlist.length === 0) {
        container.innerHTML = `
            <div class="wishlist-empty">
                <i class="far fa-heart"></i>
                <h3>Your wishlist is empty</h3>
                <p>Save your favorite items for later by clicking the heart icon.</p>
                <a href="#" class="btn btn-primary" data-page="products">Start Shopping</a>
            </div>
        `;
        return;
    }
    
    const wishlistProducts = products.filter(p => state.wishlist.includes(p.id));
    container.innerHTML = wishlistProducts.map(product => `
        <div class="wishlist-item">
            <img src="${product.images[0]}" alt="${product.name}" class="cart-item-image">
            <div class="cart-item-info">
                <span class="cart-item-brand">${product.brand}</span>
                <h3 class="cart-item-name">${product.name}</h3>
                <span class="cart-item-price">$${product.price.toLocaleString()}</span>
                <div class="product-card-rating">
                    <span class="stars">${generateStars(product.rating)}</span>
                    <span>(${product.reviews})</span>
                </div>
            </div>
            <div class="cart-item-actions">
                <button class="btn btn-primary" onclick="addToCartFromWishlist(${product.id})">Add to Cart</button>
                <a href="#" class="remove-item" onclick="toggleWishlist(${product.id}); return false;">
                    <i class="far fa-trash-alt"></i> Remove
                </a>
            </div>
        </div>
    `).join('');
}

// Add to Cart from Wishlist
function addToCartFromWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingIndex = state.cart.findIndex(item => item.id === productId);
    
    if (existingIndex >= 0) {
        state.cart[existingIndex].quantity += 1;
    } else {
        state.cart.push({
            id: product.id,
            name: product.name,
            brand: product.brand,
            price: product.price,
            image: product.images[0],
            quantity: 1
        });
    }
    
    saveState();
    updateCartCount();
    showToast('Added to cart');
    loadWishlistPage();
}

// Open Zoom Modal
function openZoomModal() {
    const img = document.getElementById('mainProductImage');
    document.getElementById('zoomedImage').src = img.src;
    document.getElementById('zoomModal').classList.add('active');
}

// Sort Products
function sortProducts(sortBy) {
    const productsGrid = document.getElementById('productsGrid');
    let sortedProducts = [...products];
    
    switch (sortBy) {
        case 'price-low':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            sortedProducts.sort((a, b) => (b.badge === 'new' ? 1 : 0) - (a.badge === 'new' ? 1 : 0));
            break;
        case 'rating':
            sortedProducts.sort((a, b) => b.rating - a.rating);
            break;
    }
    
    productsGrid.innerHTML = renderProductGrid(sortedProducts);
    attachProductCardListeners();
}

// Show Toast
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.classList.add('active');
    
    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);