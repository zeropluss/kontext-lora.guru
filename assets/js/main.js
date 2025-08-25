// Game Manager
class GameManager {
    constructor() {
        this.initializeGames();
        this.setupEventListeners();
    }
    
    initializeGames() {
        // Initialize game iframes
        document.querySelectorAll('.game-iframe').forEach(iframe => {
            iframe.addEventListener('load', this.onGameLoad.bind(this));
        });
    }
    
    setupEventListeners() {
        // Fullscreen functionality
        const fullscreenBtns = document.querySelectorAll('.fullscreen-btn');
        fullscreenBtns.forEach(btn => {
            btn.addEventListener('click', this.toggleFullscreen.bind(this));
        });
        
        // Game restart functionality  
        const refreshBtns = document.querySelectorAll('.refresh-btn');
        refreshBtns.forEach(btn => {
            btn.addEventListener('click', this.refreshGame.bind(this));
        });
        
        // Mobile menu toggle
        const menuToggle = document.querySelector('.menu-toggle');
        if (menuToggle) {
            menuToggle.addEventListener('click', this.toggleMobileMenu.bind(this));
        }
    }
    
    onGameLoad(event) {
        const iframe = event.target;
        iframe.classList.add('loaded');
        
        // Hide loading spinner if exists
        const container = iframe.closest('.game-iframe-container');
        const spinner = container.querySelector('.loading-spinner');
        if (spinner) {
            spinner.style.display = 'none';
        }
    }
    
    toggleFullscreen(event) {
        const container = event.target.closest('.game-container');
        const iframe = container.querySelector('iframe');
        
        if (!document.fullscreenElement) {
            if (container.requestFullscreen) {
                container.requestFullscreen();
            } else if (container.mozRequestFullScreen) {
                container.mozRequestFullScreen();
            } else if (container.webkitRequestFullscreen) {
                container.webkitRequestFullscreen();
            } else if (container.msRequestFullscreen) {
                container.msRequestFullscreen();
            }
            event.target.textContent = 'Exit Fullscreen';
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            } else if (document.mozCancelFullScreen) {
                document.mozCancelFullScreen();
            } else if (document.webkitExitFullscreen) {
                document.webkitExitFullscreen();
            } else if (document.msExitFullscreen) {
                document.msExitFullscreen();
            }
            event.target.textContent = 'Fullscreen';
        }
    }
    
    refreshGame(event) {
        const container = event.target.closest('.game-container');
        const iframe = container.querySelector('iframe');
        const currentSrc = iframe.src;
        
        // Show loading spinner
        const spinner = container.querySelector('.loading-spinner');
        if (spinner) {
            spinner.style.display = 'block';
        }
        
        // Refresh iframe
        iframe.src = '';
        setTimeout(() => {
            iframe.src = currentSrc;
        }, 100);
    }
    
    toggleMobileMenu() {
        const nav = document.querySelector('.main-nav');
        nav.classList.toggle('active');
    }
}

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    // Initialize game manager
    new GameManager();
    
    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Lazy loading for images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // Add active class to current navigation item
    const currentLocation = location.pathname;
    const menuItems = document.querySelectorAll('.main-nav a');
    menuItems.forEach(item => {
        if (item.getAttribute('href') === currentLocation) {
            item.classList.add('active');
        }
    });
});

// Handle game category filtering
function filterGames(category) {
    const gameCards = document.querySelectorAll('.game-card');
    
    gameCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
    
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

// Search functionality
function searchGames() {
    const searchInput = document.getElementById('game-search');
    const searchTerm = searchInput.value.toLowerCase();
    const gameCards = document.querySelectorAll('.game-card');
    
    gameCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || description.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Rating system placeholder
function rateGame(gameId, rating) {
    console.log(`Game ${gameId} rated: ${rating} stars`);
    // This would normally send the rating to a server
    // For now, just update the UI
    const ratingElement = document.querySelector(`[data-game-id="${gameId}"] .rating`);
    if (ratingElement) {
        ratingElement.textContent = `★★★★★ (${rating}/5)`;
    }
}

// Share functionality
function shareGame(url, title) {
    if (navigator.share) {
        navigator.share({
            title: title,
            url: url
        }).catch(err => console.log('Error sharing:', err));
    } else {
        // Fallback to copying URL
        navigator.clipboard.writeText(url).then(() => {
            alert('Link copied to clipboard!');
        });
    }
}

// Performance monitoring
window.addEventListener('load', () => {
    // Report Core Web Vitals
    if ('PerformanceObserver' in window) {
        try {
            const paintObserver = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    console.log(`${entry.name}: ${entry.startTime}`);
                }
            });
            paintObserver.observe({ entryTypes: ['paint'] });
        } catch (e) {
            console.log('Performance monitoring not supported');
        }
    }
});