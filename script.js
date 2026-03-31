// LUMIÈRE E-Commerce - Fixed Complete JavaScript
class LumièreApp {
    constructor() {
        this.products = [];
        this.favorites = [];
        this.currentFilter = 'all';
        this.init();
    }

    init() {
        this.loadProducts();
        this.loadFavorites();
        this.bindEvents();
        this.renderProducts();
        this.updateFavoritesCount();
        this.initScrollEffects();
        this.initIntersectionObserver();
    }

    // Product Data - Replace these image URLs with YOUR local images
    loadProducts() {
        this.products = [
            {
                id: 1, name: "Signature Tote", price: 1499, category: "tote",
                image: "./images/tote(1).jpeg",
                fallback: "./images/tote(1).jpeg",
                description: "Timeless Italian leather tote with gold hardware"
            },
            {
                id: 2, name: "Evening Clutch", price: 1499, category: "clutch",
                image: "./images/tote(2).jpeg",
                fallback: "https://images.unsplash.com/photo-1586035862827-34d0a7ae2e92?w=400&h=500&fit=crop",
                description: "Silk satin clutch with crystal embellishments"
            },
            {
                id: 3, name: "Urban Backpack", price: 1549, category: "backpack",
                image: "./images/tote(3).jpeg",
                fallback: "https://images.unsplash.com/photo-1553062369-0d30b69e4e7b?w=400&h=500&fit=crop",
                description: "Soft calfskin backpack with adjustable straps"
            },
            {
                id: 4, name: "Mini Crossbody", price: 1499, category: "crossbody",
                image: "./images/tote(4).jpeg",
                fallback: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400&h=500&fit=crop",
                description: "Compact crossbody in exotic embossed leather"
            },
            {
                id: 5, name: "Classic Tote", price: 1549, category: "tote",
                image: "./images/tote(5).jpeg",
                fallback: "https://images.unsplash.com/photo-1595433505048-daf1f4d0e3e7?w=400&h=500&fit=crop",
                description: "Structured tote with signature chain detail"
            },
            {
                id: 6, name: "Pearl Clutch", price: 1499, category: "clutch",
                image: "./images/tote(6).jpeg",
                fallback: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400&h=500&fit=crop",
                description: "Hand-stitched clutch with genuine pearl accents"
            },
            {
                id: 7, name: "Pearl Clutch", price: 1549, category: "clutch",
                image: "./images/tote(7).jpeg",
                fallback: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400&h=500&fit=crop",
                description: "Hand-stitched clutch with genuine pearl accents"
            },
            {
                id: 8, name: "Pearl Clutch", price: 1549, category: "clutch",
                image: "./images/tote(8).jpeg",
                fallback: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400&h=500&fit=crop",
                description: "Hand-stitched clutch with genuine pearl accents"
            },
            {
                id: 9, name: "Pearl Clutch", price: 1249, category: "clutch",
                image: "./images/tote(9).jpeg",
                fallback: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400&h=500&fit=crop",
                description: "Hand-stitched clutch with genuine pearl accents"
            },
            {
                id: 10, name: "Pearl Clutch", price: 1649, category: "clutch",
                image: "./images/tote(10).jpeg",
                fallback: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400&h=500&fit=crop",
                description: "Hand-stitched clutch with genuine pearl accents"
            },
            {
                id: 11, name: "Pearl Clutch", price: 1549, category: "clutch",
                image: "./images/tote(11).jpeg",
                fallback: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400&h=500&fit=crop",
                description: "Hand-stitched clutch with genuine pearl accents"
            },
            {
                id: 12, name: "Pearl Clutch", price: 1649, category: "clutch",
                image: "./images/tote(12).jpeg",
                fallback: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400&h=500&fit=crop",
                description: "Hand-stitched clutch with genuine pearl accents"
            },
            {
                id: 13, name: "Pearl Clutch", price: 1649, category: "clutch",
                image: "./images/tote(13).jpeg",
                fallback: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400&h=500&fit=crop",
                description: "Hand-stitched clutch with genuine pearl accents"
            },
        ];
    }

    // Event Bindings - FIXED MOBILE NAVIGATION
    bindEvents() {
        // Navigation links - FIXED
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                this.scrollToSection(targetId);
            });
        });

        // Hamburger menu - FIXED FOR MOBILE
        const hamburger = document.getElementById('hamburger');
        if (hamburger) {
            hamburger.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleMobileMenu();
            });
        }

        // Category filters
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.setFilter(btn.dataset.filter);
            });
        });

        // Favorites navbar icon
        const favoritesIcon = document.getElementById('favoritesIcon');
        if (favoritesIcon) {
            favoritesIcon.addEventListener('click', (e) => {
                e.stopPropagation();
                this.scrollToSection('favorites');
            });
        }

        // Search icon
        const searchIcon = document.querySelector('.search-icon');
        if (searchIcon) {
            searchIcon.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleSearch();
            });
        }

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            const navContainer = e.target.closest('.nav-container');
            const hamburger = e.target.closest('#hamburger');
            if (!navContainer && !hamburger) {
                this.closeMobileMenu();
            }
        });

        // Prevent menu close when clicking menu items
        document.querySelector('.nav-menu').addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }

    // FIXED Mobile Navigation
    toggleMobileMenu() {
        const navMenu = document.querySelector('.nav-menu');
        const hamburger = document.getElementById('hamburger');

        navMenu.classList.toggle('mobile-open');
        hamburger.classList.toggle('open');

        // Animate menu items
        const menuItems = navMenu.querySelectorAll('.nav-item');
        menuItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.1}s`;
        });
    }

    closeMobileMenu() {
        const navMenu = document.querySelector('.nav-menu');
        const hamburger = document.getElementById('hamburger');
        navMenu.classList.remove('mobile-open');
        hamburger.classList.remove('open');
    }

    // Smooth Scrolling - FIXED
    scrollToSection(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            this.closeMobileMenu();
            this.updateActiveNav(sectionId);
        }
    }

    updateActiveNav(currentSection) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    // FIXED Category Filtering
    setFilter(filter) {
        this.currentFilter = filter;

        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.filter === filter) {
                btn.classList.add('active');
            }
        });

        this.renderProducts();
    }

    // FIXED Product Rendering with Heart Icons
    renderProducts(filteredProducts = null) {
        const productsGrid = document.getElementById('productsGrid');
        if (!productsGrid) return;

        const productsToShow = filteredProducts || this.getFilteredProducts();
        productsGrid.innerHTML = productsToShow.map(product => this.createProductCard(product)).join('');

        // Re-bind favorite events AFTER rendering
        this.bindFavoriteEvents();
    }

    getFilteredProducts() {
        return this.products.filter(product => {
            if (this.currentFilter === 'all') return true;
            return product.category === this.currentFilter;
        });
    }

    // FIXED Product Card with Heart Icon on TOP RIGHT
    createProductCard(product) {
        const isFavorite = this.favorites.includes(product.id);
        return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" 
                     onerror="this.src='${product.fallback || 'https://via.placeholder.com/400x280/ede4d9/f8f4e6?text=Purse'}; this.onerror=null;" 
                     alt="${product.name}" loading="lazy">
                <div class="product-favorite ${isFavorite ? 'active' : ''}" data-product-id="${product.id}">
                    <i class="fas fa-heart"></i>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">₹${product.price.toLocaleString()}</div>
                <p class="product-description">${product.description}</p>
            </div>
        </div>
    `;
    }

    // FIXED Favorite Event Binding
    bindFavoriteEvents() {
        document.querySelectorAll('.product-favorite').forEach(favBtn => {
            favBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                const productId = parseInt(favBtn.dataset.productId);
                this.toggleFavorite(productId);
            });
        });
    }

    // Favorites System - FIXED
    toggleFavorite(productId) {
        // Prevent double-click weirdness
        const heartBtn = event.currentTarget;
        if (heartBtn.hasAttribute('disabled')) return;

        heartBtn.setAttribute('disabled', 'true');
        setTimeout(() => heartBtn.removeAttribute('disabled'), 300);

        const index = this.favorites.indexOf(productId);

        if (index > -1) {
            // Remove favorite
            this.favorites.splice(index, 1);
            heartBtn.classList.remove('active');
            this.showNotification('Removed from favorites', 'info');
        } else {
            // Add favorite
            this.favorites.push(productId);
            heartBtn.classList.add('active');
            this.showNotification('Added to favorites ❤️', 'success');
        }

        // Update EVERYTHING
        this.saveFavorites();
        this.updateFavoritesCount();
        this.renderFavorites(); // Refresh favorites FIRST

        // Small delay then refresh products
        setTimeout(() => {
            this.renderProducts();
        }, 50);
    }

    loadFavorites() {
        try {
            const saved = localStorage.getItem('HadaHands_favorites');
            this.favorites = saved ? JSON.parse(saved) : [];
        } catch (e) {
            this.favorites = [];
        }
    }

    saveFavorites() {
        localStorage.setItem('HadaHands_favorites', JSON.stringify(this.favorites));
    }

    updateFavoritesCount() {
        const count = this.favorites.length;
        const countEl = document.getElementById('favoritesCount');
        if (countEl) {
            countEl.textContent = count;
            countEl.style.display = count > 0 ? 'flex' : 'none';
        }
    }

    renderFavorites() {
        const favoritesGrid = document.getElementById('favoritesGrid');
        const sectionTitle = document.querySelector('#favorites .section-title');

        if (!favoritesGrid) return;

        if (this.favorites.length === 0) {
            favoritesGrid.innerHTML = '<p class="empty-state" id="emptyFavorites">No favorites yet. <br>Start exploring our collection! 💖</p>';
            if (sectionTitle) sectionTitle.textContent = 'Your Favorites';
            return;
        }

        // UPDATE HEADING with count
        if (sectionTitle) {
            sectionTitle.innerHTML = `Your Favorites <span style="font-size: 0.6em; opacity: 0.7;">(${this.favorites.length})</span>`;
        }

        const favoriteProducts = this.products.filter(p => this.favorites.includes(p.id));
        favoritesGrid.innerHTML = favoriteProducts.map(product => this.createFavoriteCard(product)).join('');

        // Bind remove buttons SAFELY
        setTimeout(() => {
            document.querySelectorAll('.remove-favorite').forEach(btn => {
                btn.onclick = (e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    const productId = parseInt(btn.dataset.productId);
                    this.removeFavorite(productId);
                };
            });
        }, 100);
    }


    createFavoriteCard(product) {
        return `
        <div class="product-card favorite-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">₹${product.price.toLocaleString()}</div>
                <p class="product-description">${product.description}</p>
                <button class="remove-favorite" data-product-id="${product.id}">
                    <i class="fas fa-times"></i> Remove
                </button>
            </div>
        </div>
    `;
    }

    removeFavorite(productId) {
        const index = this.favorites.indexOf(productId);
        if (index > -1) {
            this.favorites.splice(index, 1);
            this.saveFavorites();
            this.updateFavoritesCount();
            this.renderProducts();  // Refresh main products
            this.renderFavorites(); // Refresh favorites
            this.showNotification('Removed from favorites ✅', 'info');
        }
    }

    bindFavoriteEvents() {
        document.querySelectorAll('.product-favorite').forEach((favBtn, index) => {
            // Clear old listeners
            favBtn.replaceWith(favBtn.cloneNode(true));
            const newBtn = document.querySelectorAll('.product-favorite')[index];

            newBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                const productId = parseInt(newBtn.dataset.productId);
                this.toggleFavorite(productId);
            });
        });
    }

    // Search - FIXED
    toggleSearch() {
        // Close existing search if open
        const existingSearch = document.querySelector('.search-overlay');
        if (existingSearch) {
            existingSearch.remove();
            this.renderProducts(); // Reset products
            return;
        }

        // Create new search
        document.body.insertAdjacentHTML('beforeend', `
        <div class="search-overlay">
            <div class="search-container">
                <input type="text" id="searchInput" placeholder="Search purses...">
                <button class="search-close" title="Close search"><i class="fas fa-times"></i></button>
            </div>
        </div>
    `);

        const searchInput = document.getElementById('searchInput');
        const searchOverlay = document.querySelector('.search-overlay');
        const searchClose = document.querySelector('.search-close');

        // Show search with animation
        setTimeout(() => searchOverlay.classList.add('show'), 10);

        // Focus input
        searchInput.focus();

        // Search functionality
        const searchHandler = (e) => {
            this.filterBySearch(e.target.value);
        };

        searchInput.addEventListener('input', searchHandler);

        // Close handlers
        const closeSearch = () => {
            searchOverlay.classList.remove('show');
            setTimeout(() => {
                searchOverlay.remove();
                this.renderProducts(); // Reset to original view
            }, 300);
        };

        searchClose.addEventListener('click', closeSearch);

        // Close on Escape key
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                closeSearch();
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);

        // Close when clicking outside
        searchOverlay.addEventListener('click', (e) => {
            if (e.target === searchOverlay) {
                closeSearch();
            }
        });
    }

    filterBySearch(query) {
        const filtered = this.products.filter(product =>
            product.name.toLowerCase().includes(query.toLowerCase().trim()) ||
            product.description.toLowerCase().includes(query.toLowerCase().trim()) ||
            product.category.toLowerCase().includes(query.toLowerCase().trim())
        );

        // Show "No results" if no matches
        if (query.trim() && filtered.length === 0) {
            const productsGrid = document.getElementById('productsGrid');
            productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 4rem 2rem; font-size: 1.2rem; color: var(--text-light);">
                <i class="fas fa-search" style="font-size: 3rem; color: var(--light-gold); margin-bottom: 1rem;"></i>
                No results found for "${query}"
            </div>
        `;
        } else {
            this.renderProducts(filtered);
        }
    }

    // UI Effects
    initScrollEffects() {
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            }
        });
    }

    initIntersectionObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        }, { threshold: 0.1 });

        document.addEventListener('DOMContentLoaded', () => {
            document.querySelectorAll('.product-card, .section-title').forEach(el => {
                observer.observe(el);
            });
        });
    }

    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => notification.classList.add('show'), 10);
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Initialize App when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new LumièreApp();
});
