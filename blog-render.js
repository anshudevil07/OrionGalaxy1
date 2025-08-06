// blog-renderer.js

document.addEventListener('DOMContentLoaded', () => {
    const featuredContainer = document.getElementById('featured-post-container');
    const recentContainer = document.getElementById('recent-posts-container');
    const gridContainer = document.getElementById('blog-grid-container');

    const posts = Object.values(blogPosts).sort((a, b) => new Date(b.date) - new Date(a.date));

    let featuredPostHtml = '';
    let recentPostsHtml = '';
    let gridPostsHtml = '';
    let recentPostCount = 0;

    posts.forEach(post => {
        // Build Featured Post
        if (post.featured && featuredContainer) {
            featuredPostHtml = `
                <div class="featured-post-card">
                    <img src="${post.cardImage}" alt="${post.title}" class="featured-post-image">
                    <div class="featured-post-overlay">
                        <div class="featured-post-content">
                            <h2><a href="single-post.html?post=${post.id}">${post.title}</a></h2>
                            <div class="post-meta">
                                <span><i class="fas fa-calendar-alt"></i> ${post.date}</span>
                                <span><i class="fas fa-tag"></i> ${post.category}</span>
                            </div>
                            <p>${post.cardDescription}</p>
                        </div>
                    </div>
                </div>
            `;
        } 
        // Build Recent Posts List (non-featured posts)
        else if (recentPostCount < 3 && recentContainer) {
            recentPostsHtml += `
                <a href="single-post.html?post=${post.id}" class="recent-post-item">
                    <img src="${post.cardImage}" alt="${post.title}">
                    <div class="recent-post-content">
                        <h3>${post.title}</h3>
                        <div class="post-meta">
                           <span><i class="fas fa-calendar-alt"></i> ${post.date}</span>
                        </div>
                    </div>
                </a>
            `;
            recentPostCount++;
        }

        // Add EVERY post to the main masonry grid
        if (gridContainer) {
            gridPostsHtml += `
                <a href="single-post.html?post=${post.id}" class="blog-card">
                    <img src="${post.cardImage}" alt="${post.title}" class="blog-card-image">
                    <div class="blog-card-content">
                        <h3>${post.title}</h3>
                        <div class="post-meta">
                            <span><i class="fas fa-calendar-alt"></i> ${post.date}</span>
                            <span><i class="fas fa-tag"></i> ${post.category}</span>
                        </div>
                        <p>${post.cardDescription}</p>
                    </div>
                </a>
            `;
        }
    });

    if (featuredContainer) featuredContainer.innerHTML = featuredPostHtml;
    if (recentContainer) recentContainer.innerHTML = recentPostsHtml;
    if (gridContainer) gridContainer.innerHTML = gridPostsHtml;
});