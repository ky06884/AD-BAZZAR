// ========================================
// AdBazzar - Advertising Marketplace App
// ========================================

// Check authentication on load
function checkAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn || isLoggedIn !== 'true') {
        window.location.href = 'login.html';
        return false;
    }
    
    // Set user type from login
    const savedUserType = localStorage.getItem('userType');
    if (savedUserType) {
        state.userType = savedUserType;
    }
    return true;
}

// Mock Data for Ad Listings
const adsData = [
    {
        id: 1,
        title: "Promote Our Revolutionary Smart Fitness Watch",
        brand: "FitTech Pro",
        category: "fitness",
        platforms: ["instagram", "youtube", "tiktok"],
        price: 500,
        reach: "50K-100K",
        engagement: "3-5%",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=400&fit=crop",
        description: "We're looking for fitness influencers to promote our latest smart fitness watch with heart rate monitoring, GPS tracking, and 7-day battery life.",
        requirements: [
            "Minimum 10K followers on selected platform",
            "Fitness or health-related content",
            "Authentic review style content",
            "1 Instagram story + 1 post OR 1 YouTube integration"
        ],
        deliverables: "1 Reel + 2 Stories OR 60-second YouTube integration",
        duration: "7 days"
    },
    {
        id: 2,
        title: "Summer Collection Fashion Campaign - 50% Commission",
        brand: "StyleVogue",
        category: "fashion",
        platforms: ["instagram", "tiktok"],
        price: 350,
        reach: "25K-50K",
        engagement: "2-4%",
        image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&h=400&fit=crop",
        description: "Join our summer fashion campaign! Promote our new collection of sustainable, eco-friendly clothing and earn generous commissions.",
        requirements: [
            "Fashion or lifestyle content creator",
            "Aesthetic feed with consistent theme",
            "Active engagement with audience",
            "Open to both male and female creators"
        ],
        deliverables: "2 Instagram posts + 3 Stories",
        duration: "14 days"
    },
    {
        id: 3,
        title: "Tech Review: Latest Smartphone Launch Campaign",
        brand: "GadgetZone",
        category: "tech",
        platforms: ["youtube", "twitter"],
        price: 1200,
        reach: "100K-500K",
        engagement: "4-6%",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=400&fit=crop",
        description: "Be among the first to review our flagship smartphone! Looking for tech reviewers with established YouTube channels.",
        requirements: [
            "Tech-focused YouTube channel with 50K+ subscribers",
            "Previous smartphone/tech review experience",
            "Professional video quality",
            "Honest and detailed review content"
        ],
        deliverables: "Dedicated 5-10 minute review video",
        duration: "21 days"
    },
    {
        id: 4,
        title: "Authentic Restaurant Review & Promotion",
        brand: "TasteBuds Kitchen",
        category: "food",
        platforms: ["instagram", "youtube", "tiktok"],
        price: 275,
        reach: "20K-75K",
        engagement: "3-6%",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop",
        description: "Visit our restaurant and create mouth-watering content! Perfect opportunity for food bloggers and culinary content creators.",
        requirements: [
            "Food review or vlog content",
            "Good photography/videography skills",
            "Local audience in our city",
            "Authentic, honest reviews preferred"
        ],
        deliverables: "1 detailed post + 2 stories OR short video",
        duration: "10 days"
    },
    {
        id: 5,
        title: "Luxury Travel Resort Influencer Program",
        brand: "Paradise Escapes",
        category: "travel",
        platforms: ["instagram", "youtube"],
        price: 2500,
        reach: "100K-1M",
        engagement: "5-8%",
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop",
        description: "Experience our 5-star luxury resort in Bali! All-expenses-paid stay in exchange for premium content creation.",
        requirements: [
            "Travel influencer with 50K+ followers",
            "Professional content quality",
            "Luxury lifestyle niche",
            "Previous resort/hotel collaborations"
        ],
        deliverables: "2 Instagram posts + 1 YouTube vlog",
        duration: "30 days"
    },
    {
        id: 6,
        title: "Pro Gaming Headset Promotion",
        brand: "GameSound Pro",
        category: "gaming",
        platforms: ["youtube", "tiktok", "twitter"],
        price: 450,
        reach: "30K-100K",
        engagement: "3-5%",
        image: "https://images.unsplash.com/photo-1593649465322-204f7b0d10b8?w=600&h=400&fit=crop",
        description: "Promote our premium gaming headset with surround sound! Perfect for gaming content creators and streamers.",
        requirements: [
            "Gaming content creator",
            "Stream or create gaming videos",
            "PC or Console gaming focus",
            "Engaged community of gamers"
        ],
        deliverables: "1 YouTube integration + 2 TikTok videos",
        duration: "14 days"
    },
    {
        id: 7,
        title: "Organic Skincare Product Campaign",
        brand: "PureGlow",
        category: "beauty",
        platforms: ["instagram", "tiktok"],
        price: 400,
        reach: "15K-50K",
        engagement: "4-7%",
        image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&h=400&fit=crop",
        description: "Natural, organic skincare line looking for beauty influencers! Share your skincare routine with our products.",
        requirements: [
            "Beauty or skincare content",
            "Clean, healthy aesthetic",
            "Authentic product recommendations",
            "Skincare routine content"
        ],
        deliverables: "1 Instagram Reel + 2 Stories",
        duration: "7 days"
    },
    {
        id: 8,
        title: "Startup Business Coaching Program Promotion",
        brand: "BizGrowth Hub",
        category: "business",
        platforms: ["linkedin", "twitter", "youtube"],
        price: 800,
        reach: "50K-200K",
        engagement: "2-4%",
        image: "https://images.unsplash.com/photo-1553484771-371a605b060b?w=600&h=400&fit=crop",
        description: "Promote our business coaching program for aspiring entrepreneurs. Perfect for business and career influencers.",
        requirements: [
            "Business or entrepreneurship content",
            "Professional audience",
            "Credible personal brand",
            "LinkedIn or Twitter presence"
        ],
        deliverables: "2 LinkedIn posts + 1 Twitter thread",
        duration: "21 days"
    },
    {
        id: 9,
        title: "Protein Supplements - Fitness Influencer Needed",
        brand: "PowerFuel",
        category: "fitness",
        platforms: ["instagram", "youtube", "tiktok"],
        price: 600,
        reach: "30K-150K",
        engagement: "3-6%",
        image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop",
        description: "Premium protein supplements for fitness enthusiasts. Looking for gym-goers and fitness coaches to share their journey.",
        requirements: [
            "Fitness trainer or gym enthusiast",
            "Sports nutrition content",
            "Transformation or workout content",
            "Credible fitness knowledge"
        ],
        deliverables: "1 YouTube review OR 2 Instagram Reels",
        duration: "10 days"
    },
    {
        id: 10,
        title: "Sustainable Fashion Brand Ambassador",
        brand: "EcoWear",
        category: "fashion",
        platforms: ["instagram", "tiktok"],
        price: 550,
        reach: "20K-75K",
        engagement: "3-5%",
        image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&h=400&fit=crop",
        description: "Join our sustainable fashion movement! Looking for eco-conscious fashion influencers to promote ethical clothing.",
        requirements: [
            "Sustainable or ethical fashion focus",
            "Eco-conscious audience",
            "Thrift or minimalism aesthetic",
            "Passion for sustainability"
        ],
        deliverables: "3 Instagram posts + 2 TikTok videos",
        duration: "30 days"
    },
    {
        id: 11,
        title: "Coffee Brand - Morning Routine Content",
        brand: "BeanCraft",
        category: "food",
        platforms: ["instagram", "tiktok"],
        price: 300,
        reach: "15K-40K",
        engagement: "4-8%",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop",
        description: "Premium artisan coffee brand looking for creators to showcase their morning coffee rituals!",
        requirements: [
            "Coffee or lifestyle content",
            "Morning routine videos",
            "Aesthetic coffee content",
            "Genuine coffee love"
        ],
        deliverables: "1 Reel + 2 Stories featuring our coffee",
        duration: "7 days"
    },
    {
        id: 12,
        title: "Budget Travel Tips & Destinations",
        brand: "WanderLow Cost",
        category: "travel",
        platforms: ["youtube", "tiktok", "instagram"],
        price: 700,
        reach: "40K-100K",
        engagement: "4-6%",
        image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=400&fit=crop",
        description: "Promote affordable travel! Our budget travel agency is looking for content creators who specialize in cheap travel tips.",
        requirements: [
            "Budget travel content creator",
            "Destination reviews",
            "Travel tips format",
            "Adventure-seeking audience"
        ],
        deliverables: "1 YouTube video + 2 TikTok clips",
        duration: "14 days"
    }
];

// App State
const state = {
    ads: [...adsData],
    filteredAds: [...adsData],
    cart: [],
    wishlist: [],
    currentCategory: 'all',
    currentPlatform: 'all',
    searchQuery: '',
    userType: 'influencer' // 'influencer' or 'advertiser'
};

// DOM Elements
const elements = {
    navbar: document.getElementById('navbar'),
    searchInput: document.getElementById('searchInput'),
    userTypeToggle: document.getElementById('userTypeToggle'),
    categoriesGrid: document.getElementById('categoriesGrid'),
    platformChips: document.querySelectorAll('.platform-chip'),
    adsGrid: document.getElementById('adsGrid'),
    cartCount: document.getElementById('cartCount'),
    cartBtn: document.getElementById('cartBtn'),
    heroCTA: document.getElementById('heroCTA'),
    heroSubtitle: document.getElementById('heroSubtitle'),
    heroSecondaryCTA: document.getElementById('heroSecondaryCTA'),
    signInBtn: document.getElementById('signInBtn'),
    becomeAdvertiserBtn: document.getElementById('becomeAdvertiserBtn'),
    adModal: document.getElementById('adModal'),
    modalClose: document.getElementById('modalClose'),
    modalContent: document.getElementById('modalContent'),
    authModal: document.getElementById('authModal'),
    authModalClose: document.getElementById('authModalClose'),
    toastContainer: document.getElementById('toastContainer'),
    loadMoreBtn: document.getElementById('loadMoreBtn')
};

// Initialize App
function init() {
    // Check authentication first
    if (!checkAuth()) {
        return;
    }
    
    // Apply saved user type from login
    const savedUserType = localStorage.getItem('userType');
    if (savedUserType === 'advertiser') {
        state.userType = 'advertiser';
        const toggleBtn = document.querySelector('.toggle-btn[data-type="advertiser"]');
        const influencerBtn = document.querySelector('.toggle-btn[data-type="influencer"]');
        if (toggleBtn && influencerBtn) {
            influencerBtn.classList.remove('active');
            toggleBtn.classList.add('active');
            updateToggleSlider(toggleBtn);
            updateHeroContent('advertiser');
        }
    }
    
    renderAds();
    setupEventListeners();
    setupScrollEffects();
}

// Render Ads to Grid
function renderAds() {
    const adsToRender = state.filteredAds;
    
    if (adsToRender.length === 0) {
        elements.adsGrid.innerHTML = `
            <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
                <i class="fas fa-search" style="font-size: 48px; color: var(--text-secondary); margin-bottom: 16px;"></i>
                <h3 style="margin-bottom: 8px;">No ads found</h3>
                <p style="color: var(--text-secondary);">Try adjusting your filters or search query</p>
            </div>
        `;
        return;
    }

    elements.adsGrid.innerHTML = adsToRender.map(ad => createAdCard(ad)).join('');
}

// Create Ad Card HTML
function createAdCard(ad) {
    const isWishlisted = state.wishlist.includes(ad.id);
    
    const platformIcons = {
        instagram: '<i class="fab fa-instagram"></i>',
        youtube: '<i class="fab fa-youtube"></i>',
        tiktok: '<i class="fab fa-tiktok"></i>',
        twitter: '<i class="fab fa-twitter"></i>',
        linkedin: '<i class="fab fa-linkedin-in"></i>'
    };

    const platformHtml = ['instagram', 'youtube', 'tiktok', 'twitter'].map(platform => {
        const isActive = ad.platforms.includes(platform);
        return `<div class="platform-icon ${isActive ? 'active' : ''}">${platformIcons[platform]}</div>`;
    }).join('');

    return `
        <div class="ad-card" data-id="${ad.id}">
            <div class="ad-image">
                <img src="${ad.image}" alt="${ad.title}" loading="lazy">
                <span class="ad-category-badge">${ad.category}</span>
                <button class="ad-wishlist ${isWishlisted ? 'active' : ''}" data-id="${ad.id}">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="ad-content">
                <div class="ad-brand">
                    <div class="brand-logo">${ad.brand.charAt(0)}</div>
                    <span class="brand-name">${ad.brand}</span>
                </div>
                <h3 class="ad-title">${ad.title}</h3>
                <div class="ad-platforms">
                    ${platformHtml}
                </div>
                <div class="ad-stats">
                    <div class="ad-stat">
                        <span class="ad-stat-value">${ad.reach}</span>
                        <span class="ad-stat-label">Reach</span>
                    </div>
                    <div class="ad-stat">
                        <span class="ad-stat-value">${ad.engagement}</span>
                        <span class="ad-stat-label">Engagement</span>
                    </div>
                </div>
                <div class="ad-footer">
                    <div class="ad-price">
                        <span class="price-label">Earn</span>
                        <span class="price-value">$${ad.price}</span>
                    </div>
                    <button class="promote-btn" data-id="${ad.id}">Promote Now</button>
                </div>
            </div>
        </div>
    `;
}

// Filter Ads
function filterAds() {
    let filtered = [...state.ads];

    // Category filter
    if (state.currentCategory !== 'all') {
        filtered = filtered.filter(ad => ad.category === state.currentCategory);
    }

    // Platform filter
    if (state.currentPlatform !== 'all') {
        filtered = filtered.filter(ad => ad.platforms.includes(state.currentPlatform));
    }

    // Search filter
    if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase();
        filtered = filtered.filter(ad => 
            ad.title.toLowerCase().includes(query) ||
            ad.brand.toLowerCase().includes(query) ||
            ad.category.toLowerCase().includes(query) ||
            ad.description.toLowerCase().includes(query)
        );
    }

    state.filteredAds = filtered;
    renderAds();
}

// Setup Event Listeners
function setupEventListeners() {
    // Search
    elements.searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        filterAds();
    });

    // User Type Toggle
    const toggleBtns = elements.userTypeToggle.querySelectorAll('.toggle-btn');
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.dataset.type;
            state.userType = type;
            
            toggleBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            updateToggleSlider(btn);
            updateHeroContent(type);
        });
    });

    // Category Filters
    const categoryChips = elements.categoriesGrid.querySelectorAll('.category-chip');
    categoryChips.forEach(chip => {
        chip.addEventListener('click', () => {
            categoryChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            state.currentCategory = chip.dataset.category;
            filterAds();
        });
    });

    // Platform Filters
    elements.platformChips.forEach(chip => {
        chip.addEventListener('click', () => {
            elements.platformChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            state.currentPlatform = chip.dataset.platform;
            filterAds();
        });
    });

    // Ad Card Interactions (Event Delegation)
    elements.adsGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.ad-card');
        const wishlistBtn = e.target.closest('.ad-wishlist');
        const promoteBtn = e.target.closest('.promote-btn');

        if (wishlistBtn) {
            e.stopPropagation();
            toggleWishlist(parseInt(wishlistBtn.dataset.id));
        } else if (promoteBtn) {
            e.stopPropagation();
            handlePurchase(parseInt(promoteBtn.dataset.id));
        } else if (card) {
            openAdModal(parseInt(card.dataset.id));
        }
    });

    // Modal Close
    elements.modalClose.addEventListener('click', closeAdModal);
    elements.adModal.querySelector('.modal-overlay').addEventListener('click', closeAdModal);

    // Auth Modal
    elements.signInBtn.addEventListener('click', openAuthModal);
    elements.becomeAdvertiserBtn.addEventListener('click', () => {
        openAuthModal();
    });
    elements.authModalClose.addEventListener('click', closeAuthModal);
    elements.authModal.querySelector('.modal-overlay').addEventListener('click', closeAuthModal);

    // Auth Tabs
    const authTabs = document.querySelectorAll('.auth-tab');
    authTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            authTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });

    // Auth Form Submit
    document.getElementById('authForm').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Welcome to AdBazzar! 🎉', 'success');
        closeAuthModal();
    });

    // Load More
    elements.loadMoreBtn.addEventListener('click', () => {
        showToast('Loading more ads...', 'success');
    });
}

// Update Toggle Slider Position
function updateToggleSlider(activeBtn) {
    const slider = document.querySelector('.toggle-slider');
    const buttons = document.querySelectorAll('.toggle-btn');
    const index = Array.from(buttons).indexOf(activeBtn);
    
    if (index === 1) { // advertiser
        slider.style.left = 'calc(50%)';
    } else {
        slider.style.left = '4px';
    }
}

// Update Hero Content Based on User Type
function updateHeroContent(type) {
    if (type === 'advertiser') {
        elements.heroSubtitle.textContent = 'List your advertising opportunities and reach thousands of influencers ready to promote your brand to their audience.';
        elements.heroCTA.innerHTML = '<i class="fas fa-plus"></i> List Your Ad';
        elements.heroSecondaryCTA.innerHTML = '<i class="fas fa-chart-line"></i> View Dashboard';
    } else {
        elements.heroSubtitle.textContent = 'Discover premium advertising opportunities from top brands. Promote on your social media and earn while building your audience.';
        elements.heroCTA.innerHTML = '<i class="fas fa-compass"></i> Explore Ads';
        elements.heroSecondaryCTA.innerHTML = '<i class="fas fa-play"></i> Watch Demo';
    }
}

// Toggle Wishlist
function toggleWishlist(adId) {
    const index = state.wishlist.indexOf(adId);
    
    if (index > -1) {
        state.wishlist.splice(index, 1);
        showToast('Removed from wishlist', 'success');
    } else {
        state.wishlist.push(adId);
        showToast('Added to wishlist! 💝', 'success');
    }
    
    renderAds();
}

// Handle Purchase
function handlePurchase(adId) {
    const ad = state.ads.find(a => a.id === adId);
    if (!ad) return;

    if (!state.cart.includes(adId)) {
        state.cart.push(adId);
        elements.cartCount.textContent = state.cart.length;
        showToast(`Added "${ad.brand}" to cart! 🛒`, 'success');
    } else {
        showToast('Already in cart!', 'error');
    }
}

// Open Ad Modal
function openAdModal(adId) {
    const ad = state.ads.find(a => a.id === adId);
    if (!ad) return;

    const platformIcons = {
        instagram: '<i class="fab fa-instagram"></i>',
        youtube: '<i class="fab fa-youtube"></i>',
        tiktok: '<i class="fab fa-tiktok"></i>',
        twitter: '<i class="fab fa-twitter"></i>',
        linkedin: '<i class="fab fa-linkedin-in"></i>'
    };

    const platformsHtml = ad.platforms.map(p => 
        `<span style="display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; background: var(--background); border-radius: 20px; font-size: 13px;">${platformIcons[p]} ${p.charAt(0).toUpperCase() + p.slice(1)}</span>`
    ).join(' ');

    const requirementsHtml = ad.requirements.map(req => 
        `<div class="requirement-item"><i class="fas fa-check-circle"></i> ${req}</div>`
    ).join('');

    elements.modalContent.innerHTML = `
        <img src="${ad.image}" alt="${ad.title}" class="ad-detail-image">
        <div class="ad-detail-header">
            <div class="ad-detail-brand">${ad.brand.charAt(0)}</div>
            <div>
                <h2 class="ad-detail-title">${ad.title}</h2>
                <span class="ad-detail-category">${ad.category.charAt(0).toUpperCase() + ad.category.slice(1)} • ${ad.brand}</span>
            </div>
        </div>
        
        <div style="margin-bottom: 24px;">
            <strong>Platforms:</strong><br>
            <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px;">
                ${platformsHtml}
            </div>
        </div>

        <div class="ad-detail-section">
            <h4>About This Campaign</h4>
            <p>${ad.description}</p>
        </div>

        <div class="ad-detail-section">
            <h4>Requirements</h4>
            <div class="requirements-list">
                ${requirementsHtml}
            </div>
        </div>

        <div class="ad-detail-section">
            <h4>Deliverables</h4>
            <p><i class="fas fa-tasks" style="color: var(--primary);"></i> ${ad.deliverables}</p>
        </div>

        <div class="ad-detail-section">
            <h4>Campaign Duration</h4>
            <p><i class="fas fa-clock" style="color: var(--primary);"></i> ${ad.duration}</p>
        </div>

        <div class="ad-detail-footer">
            <div class="ad-price">
                <span class="price-label">You'll Earn</span>
                <span class="price-value">$${ad.price}</span>
            </div>
            <button class="btn btn-primary btn-lg purchase-btn" onclick="handlePurchase(${ad.id})">
                <i class="fas fa-shopping-cart"></i> Purchase & Promote
            </button>
        </div>
    `;

    elements.adModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Ad Modal
function closeAdModal() {
    elements.adModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Open Auth Modal
function openAuthModal() {
    elements.authModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Auth Modal
function closeAuthModal() {
    elements.authModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Show Toast Notification
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    elements.toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Scroll Effects
function setupScrollEffects() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            elements.navbar.classList.add('scrolled');
        } else {
            elements.navbar.classList.remove('scrolled');
        }
    });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);

