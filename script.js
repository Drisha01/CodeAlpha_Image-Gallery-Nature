const galleryData = [
    {
        id: 1,
        src: './asset/Mountain-1.jpg',
        title: 'Mountain',
        category: 'Mountain',
        likes: 234
    },
    {
        id: 2,
        src: './asset/Mountain-2.jpg',
        title: 'Mountain',
        category: 'Mountain',
        likes: 189
    },
    {
        id: 3,
        src: './asset/Mountain-3.jpg',
        title: 'Mountain',
        category: 'Mountain',
        likes: 312
    },
    {
        id: 4,
        src: './asset/Mountain-4.jpg',
        title: 'Mountain',
        category: 'Mountain',
        likes: 156
    },
    {
        id: 5,
        src: './asset/Mountain-5.jpg',
        title: 'Mountain',
        category: 'Mountain',
        likes: 278
    },
    {
        id: 6,
        src: './asset/Mountain-6.jpg',
        title: 'Mountain',
        category: 'Mountain',
        likes: 145
    },
    {
        id: 7,
        src: './asset/Mountain-7.jpg',
        title: 'Mountain',
        category: 'Mountain',
        likes: 445
    },
    {
        id: 8,
        src: './asset/Beach-1.jpg',
        title: 'Beach',
        category: 'Beach',
        likes: 203
    },
    {
        id: 9,
        src: './asset/Beach-2.jpg',
        title: 'Beach',
        category: 'Beach',
        likes: 367
    },
    {
        id: 10,
        src: './asset/Beach-3.jpg',
        title: 'Beach',
        category: 'Beach',
        likes: 198
    },
    {
        id: 11,
        src: './asset/Beach-4.jpg',
        title: 'Beach',
        category: 'Beach',
        likes: 521
    },
    {
        id: 12,
        src: './asset/Beach-5.jpg',
        title: 'Beach',
        category: 'Beach',
        likes: 174
    },
    {
        id: 13,
        src: './asset/Beach-6.jpg',
        title: 'Beach',
        category: 'Beach',
        likes: 174
    },
    {
        id: 14,
        src: './asset/Forest-1.jpg',
        title: 'Forest',
        category: 'Forest',
        likes: 174
    },
    {
        id: 15,
        src: './asset/Forest-2.jpg',
        title: 'Forest',
        category: 'Forest',
        likes: 174
    },
    {
        id: 16,
        src: './asset/Forest-3.jpg',
        title: 'Forest',
        category: 'Forest',
        likes: 174
    }, {
        id: 17,
        src: './asset/Forest-4.jpg',
        title: 'Forest',
        category: 'Forest',
        likes: 174
    },
    {
        id: 18,
        src: './asset/Forest-5.jpg',
        title: 'Forest',
        category: 'Forest',
        likes: 174
    },
    {
        id: 19,
        src: './asset/Forest-6.jpg',
        title: 'Forest',
        category: 'Forest',
        likes: 174
    },
    {
        id: 20,
        src: './asset/Forest-7.jpg',
        title: 'Forest',
        category: 'Forest',
        likes: 174
    },
    {
        id: 21,
        src: './asset/Forest-8.jpg',
        title: 'Forest',
        category: 'Forest',
        likes: 174
    },
    {
        id: 22,
        src: './asset/Waterfall-1.jpg',
        title: 'Waterfall',
        category: 'Waterfall',
        likes: 174
    },
    {
        id: 23,
        src: './asset/Waterfall-2.jpg',
        title: 'Waterfall',
        category: 'Waterfall',
        likes: 174
    },
    {
        id: 24,
        src: './asset/Waterfall-3.jpg',
        title: 'Waterfall',
        category: 'Waterfall',
        likes: 174
    },
    {
        id: 25,
        src: './asset/Waterfall-4.jpg',
        title: 'Waterfall',
        category: 'Waterfall',
        likes: 174
    },
    {
        id: 26,
        src: './asset/Waterfall-5.jpg',
        title: 'Waterfall',
        category: 'Waterfall',
        likes: 174
    },
    {
        id: 27,
        src: './asset/Waterfall-6.jpg',
        title: 'Waterfall',
        category: 'Waterfall',
        likes: 174
    },
    {
        id: 28,
        src: './asset/Waterfall-7.jpg',
        title: 'Waterfall',
        category: 'Waterfall',
        likes: 174
    },
    {
        id: 29,
        src: './asset/Waterfall-8.jpg',
        title: 'Waterfall',
        category: 'Waterfall',
        likes: 174
    }
];

// State
let currentFilter = 'all';
let currentImageIndex = 0;
let filteredImages = [...galleryData];
let touchStartX = 0;
let touchEndX = 0;

// DOM Elements
const galleryGrid = document.getElementById('galleryGrid');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxCategory = document.getElementById('lightboxCategory');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxLoader = document.getElementById('lightboxLoader');
const filterButtons = document.querySelectorAll('.filter-btn');

// Initialize Gallery
function initGallery() {
    renderGallery();
    setupEventListeners();
}

function markImageLoaded(img, itemEl) {
    itemEl.classList.remove('loading');
    img.classList.add('loaded');
}

function bindGalleryImage(img, itemEl) {
    if (img.complete && img.naturalWidth > 0) {
        markImageLoaded(img, itemEl);
        return;
    }

    img.addEventListener('load', () => markImageLoaded(img, itemEl), { once: true });
    img.addEventListener('error', () => itemEl.classList.remove('loading'), { once: true });
}

// Render Gallery Grid
function renderGallery() {
    galleryGrid.innerHTML = '';

    filteredImages.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'gallery-item loading';
        div.dataset.index = index;
        div.style.setProperty('--index', index);

        const img = document.createElement('img');
        img.alt = item.title;
        img.loading = 'lazy';
        img.decoding = 'async';
        bindGalleryImage(img, div);

        const overlay = document.createElement('div');
        overlay.className = 'gallery-overlay';
        overlay.innerHTML = `
                    <span class="gallery-category">${item.category}</span>
                    <h3 class="gallery-title">${item.title}</h3>
                    <div class="gallery-meta">
                        <span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                            ${item.likes}
                        </span>
                    </div>
                `;

        div.appendChild(img);
        div.appendChild(overlay);
        img.src = item.src;

        div.addEventListener('click', () => openLightbox(index));
        galleryGrid.appendChild(div);
    });

    if (filteredImages.length === 0) {
        galleryGrid.innerHTML = `
                    <div class="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                            <circle cx="8.5" cy="8.5" r="1.5"></circle>
                            <polyline points="21 15 16 10 5 21"></polyline>
                        </svg>
                        <h3>No images found</h3>
                        <p>Try selecting a different category</p>
                    </div>
                `;
    }
}

// Filter Functionality
function filterGallery(category) {
    currentFilter = category;

    // Update buttons
    filterButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === category);
    });

    // Filter data
    if (category === 'all') {
        filteredImages = [...galleryData];
    } else {
        filteredImages = galleryData.filter(item => item.category === category);
    }

    galleryGrid.classList.add('filtering');

    requestAnimationFrame(() => {
        setTimeout(() => {
            renderGallery();
            galleryGrid.classList.remove('filtering');
        }, 280);
    });
}

// Lightbox Functions
function openLightbox(index) {
    currentImageIndex = index;
    updateLightbox();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function updateLightbox() {
    const item = filteredImages[currentImageIndex];
    lightboxTitle.textContent = item.title;
    lightboxCategory.textContent = item.category;
    lightboxCounter.textContent = `${currentImageIndex + 1} / ${filteredImages.length}`;

    lightboxImg.classList.remove('loaded');
    lightboxLoader.classList.add('visible');

    const preload = new Image();
    preload.onload = () => {
        lightboxImg.src = item.src;
        lightboxImg.alt = item.title;
        lightboxLoader.classList.remove('visible');
        requestAnimationFrame(() => lightboxImg.classList.add('loaded'));
    };
    preload.onerror = () => {
        lightboxLoader.classList.remove('visible');
    };
    preload.src = item.src;
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
    updateLightbox();
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    updateLightbox();
}

// Event Listeners
function setupEventListeners() {
    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => filterGallery(btn.dataset.filter));
    });

    // Lightbox controls
    document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
    document.getElementById('lightboxNext').addEventListener('click', (e) => {
        e.stopPropagation();
        nextImage();
    });
    document.getElementById('lightboxPrev').addEventListener('click', (e) => {
        e.stopPropagation();
        prevImage();
    });

    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.closest('.lightbox-content') === e.target) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        switch (e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowRight':
                nextImage();
                break;
            case 'ArrowLeft':
                prevImage();
                break;
        }
    });

    // Touch/Swipe support
    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
}

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            nextImage(); // Swipe left -> next
        } else {
            prevImage(); // Swipe right -> prev
        }
    }
}

// Initialize
initGallery();