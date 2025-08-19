// Set deployment date
document.addEventListener('DOMContentLoaded', function() {
    const deploymentDate = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    document.getElementById('deployment-date').textContent = deploymentDate;
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all feature cards and tool cards
    document.querySelectorAll('.feature-card, .tool-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// Button functions
function joinCommunity() {
    // You can replace this with actual functionality
    alert('Thank you for your interest! Please connect with us on LinkedIn or join our Slack community.');
    
    // Optional: Add analytics tracking
    if (typeof gtag !== 'undefined') {
        gtag('event', 'click', {
            'event_category': 'engagement',
            'event_label': 'join_community_button'
        });
    }
}

function learnMore() {
    // You can replace this with actual functionality
    const learnMoreContent = `
        <div style="text-align: left; max-width: 600px; margin: 0 auto;">
            <h3>About HCP Ibadan</h3>
            <p>We are a community of DevOps enthusiasts, developers, and IT professionals based in Ibadan, Nigeria. Our mission is to:</p>
            <ul>
                <li>Promote HashiCorp tools and best practices</li>
                <li>Share knowledge and experiences</li>
                <li>Build a strong local tech community</li>
                <li>Provide hands-on learning opportunities</li>
            </ul>
            <h3>What We Offer</h3>
            <ul>
                <li>Monthly meetups and workshops</li>
                <li>Hands-on Terraform training</li>
                <li>Vault security sessions</li>
                <li>Networking opportunities</li>
                <li>Career development support</li>
            </ul>
            <h3>Get Involved</h3>
            <p>Join our community to stay updated on events, share your experiences, and connect with fellow professionals.</p>
        </div>
    `;
    
    // Create a modal or use a library like SweetAlert2
    alert('Learn More functionality - This would typically open a modal with more information about the community.');
}

// Add some dynamic content based on time of day
function updateGreeting() {
    const hour = new Date().getHours();
    let greeting = '';
    
    if (hour < 12) {
        greeting = 'Good morning!';
    } else if (hour < 17) {
        greeting = 'Good afternoon!';
    } else {
        greeting = 'Good evening!';
    }
    
    // You could add this to the page if you want
    console.log(`${greeting} Welcome to HCP Ibadan Community Hub!`);
}

// Call the greeting function
updateGreeting();

// Add some Easter eggs for fun
let clickCount = 0;
document.addEventListener('click', function() {
    clickCount++;
    if (clickCount === 10) {
        console.log('🎉 You found the Easter egg! HCP Ibadan loves curious developers!');
        // You could add a fun animation or message here
    }
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K to focus on search (if you add a search feature)
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        console.log('Search shortcut pressed! Add a search feature here.');
    }
    
    // Escape key to close any modals (if you add them)
    if (e.key === 'Escape') {
        console.log('Escape pressed - close any open modals');
    }
});

// Add some performance monitoring
window.addEventListener('load', function() {
    // Log page load time
    const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
    console.log(`Page loaded in ${loadTime}ms`);
    
    // You could send this to analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', 'timing_complete', {
            'name': 'load',
            'value': loadTime
        });
    }
});

// Add some fun animations for the logo
document.addEventListener('DOMContentLoaded', function() {
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        logo.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
});

// Add a simple theme toggle (you could expand this)
function toggleTheme() {
    const body = document.body;
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    document.body.setAttribute('data-theme', savedTheme);
}

// Add some fun console messages
console.log(`
🚀 HCP Ibadan Community Hub
📧 Connect with us: linkedin.com/company/hcp-ibadan
💻 Built with Terraform + Netlify + HCP
🎯 Infrastructure as Code FTW!
`);
