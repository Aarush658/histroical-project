
script.js

Page
1
/
1
100%
// ===== DOM ELEMENTS =====
const loadMoreBtn = document.getElementById('loadMoreBtn');
const todayHistory = document.getElementById('todayHistory');
const timelineBtns = document.querySelectorAll('.timeline-btn');
const timelineItems = document.querySelectorAll('.timeline-item');

// ===== TODAY IN HISTORY =====
async function fetchTodayInHistory() {
    try {
        const today = new Date();
        const month = today.getMonth() + 1;
        const day = today.getDate();
        
        // Using Wikipedia API for historical events
        const response = await fetch(`https://api.wikimedia.org/feed/v1/wikipedia/en/onthisday/events/${month}/${day}`);
        const data = await response.json();
        
        // Display first 3 events
        const events = data.events.slice(0, 3);
        
        todayHistory.innerHTML = events.map(event => `
            <div class="today-item">
                <strong>${event.year}:</strong> ${event.text.substring(0, 100)}...
            </div>
        `).join('');
        
    } catch (error) {
        // Fallback data if API fails
        todayHistory.innerHTML = `
            <div class="today-item">
                <strong>1776:</strong> The United States Declaration of Independence is adopted.
            </div>
            <div class="today-item">
                <strong>1969:</strong> Neil Armstrong walks on the Moon.
            </div>
            <div class="today-item">
                <strong>1989:</strong> The first GPS satellite is launched.
            </div>
        `;
        console.log('Using fallback history data');
    }
}

// ===== TIMELINE FILTERING =====
function setupTimelineFilter() {
    timelineBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            timelineBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filter = this.textContent.toLowerCase();
            
            // Show all if "All" is selected
            if (filter === 'all') {
                timelineItems.forEach(item => {
                    item.style.display = 'block';
                });
                return;
            }
            
            // Filter based on category (simplified example)
            timelineItems.forEach(item => {
                const tag = item.querySelector('.timeline-tag').textContent.toLowerCase();
                if (tag.includes(filter)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// ===== LOAD MORE EVENTS =====
function setupLoadMore() {
    const additionalEvents = [
        {
            year: "1912",
            title: "Titanic Sinks",
            description: "RMS Titanic strikes an iceberg and sinks in the North Atlantic Ocean.",
            tag: "Disaster"
        },
        {
            year: "1945",
            title: "End of WWII",
            description: "World War II ends with the surrender of Japan.",
            tag: "War"
        },
        {
            year: "2001",
            title: "9/11 Attacks",
            description: "Terrorist attacks on the World Trade Center and Pentagon.",
            tag: "Modern History"
        },
        {
            year: "1066",
            title: "Battle of Hastings",
            description: "William the Conqueror defeats Harold II to become King of England.",
            tag: "Medieval"
        }
    ];
    
    let loadedCount = 0;
    
    loadMoreBtn.addEventListener('click', function() {
        if (loadedCount >= additionalEvents.length) {
            this.textContent = 'No More Events';
            this.disabled = true;
            return;
        }
        
        // Add next event
        const event = additionalEvents[loadedCount];
        const timeline = document.querySelector('.timeline');
        
        const newItem = document.createElement('div');
        newItem.className = 'timeline-item';
        newItem.innerHTML = `
            <div class="timeline-year">${event.year}</div>
            <div class="timeline-content">
                <h3>${event.title}</h3>
                <p>${event.description}</p>
                <span class="timeline-tag">${event.tag}</span>
            </div>
        `;
        
        // Insert before the "Load More" button
        timeline.insertBefore(newItem, document.querySelector('.timeline-more'));
        
        loadedCount++;
        
        // Update button text if we're running out of events
        if (loadedCount === additionalEvents.length) {
            this.innerHTML = '<i class="fas fa-check"></i> All Events Loaded';
        }
    });
}

// ===== HERO CAROUSEL =====
function setupHeroCarousel() {
    const heroTitles = [
        "The Fall of the Berlin Wall",
        "The Great Pyramids of Giza",
        "The Industrial Revolution",
        "The Space Race"
    ];
    
    const heroImages = [
        "https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
    ];
    
    let currentIndex = 0;
    const heroSection = document.querySelector('.hero');
    const heroTitle = document.querySelector('.hero-title');
    
    function changeHero() {
        currentIndex = (currentIndex + 1) % heroTitles.length;
        
        // Smooth transition effect
        heroSection.style.opacity = '0.7';
        
        setTimeout(() => {
            heroTitle.textContent = heroTitles[currentIndex];
            heroSection.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('${heroImages[currentIndex]}')`;
            heroSection.style.opacity = '1';
        }, 300);
    }
    
    // Change hero every 8 seconds
    setInterval(changeHero, 8000);
}

// ===== HERO BUTTON =====
function setupHeroButton() {
    const heroBtn = document.querySelector('.btn-hero');
    
    heroBtn.addEventListener('click', function() {
        alert('Opening Documentary: "The Fall of the Berlin Wall"\n\nIn a full implementation, this would open a video player.');
        // In a real app, this would open a video modal or new page
    });
}

// ===== MENU BUTTON =====
function setupMenuButton() {
    const menuBtn = document.querySelector('.btn-menu');
    
    menuBtn.addEventListener('click', function() {
        alert('Menu clicked! Mobile menu would open here.');
        // In a real app, this would toggle a mobile menu
    });
}

// ===== NAVIGATION LINKS =====
function setupNavLinks() {
    const navLinks = document.querySelectorAll('.main-nav a, .footer-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
                const text = this.textContent.trim();
                alert(`Navigating to: ${text}`);
                // In a real app, this would navigate to the actual page
            }
        });
    });
}

// ===== SEARCH FUNCTIONALITY =====
function setupSearch() {
    const searchBtn = document.querySelector('.btn-search');
    
    searchBtn.addEventListener('click', function() {
        const searchTerm = prompt('Search historical events:');
        if (searchTerm) {
            alert(`Searching for: "${searchTerm}"\n\nIn a full implementation, this would show results for "${searchTerm}"`);
            // In a real app, you would filter content based on search term
        }
    });
}

// ===== ARTICLE VIEW COUNTER =====
function setupViewCounters() {
    const viewCounters = document.querySelectorAll('.article-footer span:nth-child(1)');
    
    viewCounters.forEach(counter => {
        // Simulate random view count increase
        const currentCount = parseInt(counter.textContent) || 2400;
        const newCount = currentCount + Math.floor(Math.random() * 100);
        counter.innerHTML = `<i class="far fa-eye"></i> ${newCount.toLocaleString()} views`;
    });
}

// ===== INITIALIZE EVERYTHING =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('History Timeline initialized');
    
    // Initialize all features
    fetchTodayInHistory();
    setupTimelineFilter();
    setupLoadMore();
    setupHeroCarousel();
    setupHeroButton();
    setupMenuButton();
    setupNavLinks();
    setupSearch();
    setupViewCounters();
    
    // Add click effect to cards
    const cards = document.querySelectorAll('.article-card');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            alert(`Opening article: "${title}"`);
            // In a real app, this would navigate to the article page
        });
    });
    
    // Add hover effect to trending items
    const trendingItems = document.querySelectorAll('.trending-item');
    trendingItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
});

// ===== UTILITY FUNCTIONS =====
function formatDate(date) {
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Display current date in console
console.log(`History Timeline loaded on ${formatDate(new Date())}`)