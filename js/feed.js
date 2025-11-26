// Feed Page JavaScript

let selectedFiles = [];
let currentUser = null;

document.addEventListener('DOMContentLoaded', function () {
    // Check authentication before loading page
    if (!checkPageAccess()) {
        return;
    }

    initializeFeedPage();
    initializeLoginForm();
    initializeSignupForm();
    loadCurrentUser();
});

function checkPageAccess() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const isAuthenticated = currentUser && currentUser.name && currentUser.name !== 'Anonymous User';

    if (!isAuthenticated) {
        alert('Please log in or sign up to access this page.');
        window.location.href = 'index.html';
        return false;
    }
    return true;
}

async function initializeFeedPage() {
    try {
        // Fetch posts from backend API
        const posts = await apiCall(API_ENDPOINTS.posts, 'GET', null, true);

        if (posts && Array.isArray(posts)) {
            // Transform backend response to match frontend format
            const transformedPosts = posts.map(post => ({
                id: post.id,
                author: post.author.username, // Assuming author object has username
                avatar: post.author.username.charAt(0).toUpperCase(),
                time: new Date(post.created_at).toLocaleString(),
                content: post.content,
                likes: post.likes_count,
                comments: post.comments || [], // Assuming comments are included or fetched separately
                liked: post.is_liked, // Assuming backend returns if current user liked it
                media: [] // Handle media if backend supports it
            }));

            samplePosts.splice(0, samplePosts.length, ...transformedPosts);
            renderPosts(samplePosts);
        }
    } catch (error) {
        console.error('Error loading posts:', error);
        // Fallback to localStorage if API fails
        const savedPosts = localStorage.getItem('feedPosts');
        if (savedPosts) {
            try {
                const parsedPosts = JSON.parse(savedPosts);
                samplePosts.splice(0, samplePosts.length, ...parsedPosts);
                renderPosts(samplePosts);
            } catch (e) {
                console.error('Error loading saved posts:', e);
                renderPosts(samplePosts);
            }
        } else {
            renderPosts(samplePosts);
        }
    }

    // Post form submission
    const postForm = document.getElementById('postForm');
    if (postForm) {
        postForm.addEventListener('submit', function (e) {
            e.preventDefault();
            createPost();
        });
    }

    // File upload handling
    const fileInput = document.getElementById('postFile');
    if (fileInput) {
        fileInput.addEventListener('change', handleFileSelect);
    }
}

function loadCurrentUser() {
    // Load user from localStorage or set default
    currentUser = JSON.parse(localStorage.getItem('currentUser')) || {
        name: 'Anonymous User',
        userType: 'pwd',
        avatar: 'A'
    };
}

function handleFileSelect(event) {
    const files = Array.from(event.target.files);

    files.forEach(file => {
        // Check file size (10MB limit)
        if (file.size > 10 * 1024 * 1024) {
            alert(`File "${file.name}" is too large. Maximum size is 10MB.`);
            return;
        }

        // Check file type
        if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
            alert(`File "${file.name}" is not a valid image or video file.`);
            return;
        }

        selectedFiles.push(file);
    });

    updateFilePreview();
    event.target.value = ''; // Reset input
}

function updateFilePreview() {
    const preview = document.getElementById('filePreview');
    if (!preview) return;

    preview.innerHTML = selectedFiles.map((file, index) => {
        const isVideo = file.type.startsWith('video/');
        const url = URL.createObjectURL(file);

        return `
            <div class="file-preview-item">
                ${isVideo ?
                `<video src="${url}" controls></video>` :
                `<img src="${url}" alt="Preview">`
            }
                <button class="file-preview-remove" onclick="removeFile(${index})">
                    <i class="bi bi-x"></i>
                </button>
            </div>
        `;
    }).join('');
}

function removeFile(index) {
    URL.revokeObjectURL(URL.createObjectURL(selectedFiles[index]));
    selectedFiles.splice(index, 1);
    updateFilePreview();
}

function renderPosts(posts) {
    const postsFeed = document.getElementById('postsFeed');
    if (!postsFeed) return;

    if (posts.length === 0) {
        postsFeed.innerHTML = '<div class="empty-state"><i class="bi bi-inbox"></i><p>No posts yet. Be the first to share!</p></div>';
        return;
    }

    postsFeed.innerHTML = posts.map(post => `
        <div class="post-card">
            <div class="post-header">
                <div class="post-avatar">${post.avatar}</div>
                <div class="flex-grow-1">
                    <div class="post-author">${post.author}</div>
                    <div class="post-time">${post.time}</div>
                </div>
            </div>
            ${post.content ? `<div class="post-content">${post.content}</div>` : ''}
            ${post.media && post.media.length > 0 ? renderPostMedia(post.media) : ''}
            <div class="post-actions">
                <button class="post-action-btn ${post.liked ? 'liked' : ''}" onclick="toggleLike(${post.id})">
                    <i class="bi ${post.liked ? 'bi-heart-fill' : 'bi-heart'}"></i>
                    <span>${post.likes}</span>
                </button>
                <button class="post-action-btn" onclick="toggleComments(${post.id})">
                    <i class="bi bi-chat"></i>
                    <span>${post.comments.length}</span>
                </button>
            </div>
            <div class="comments-section" id="comments-${post.id}" style="display: none;">
                ${post.comments.map(comment => `
                    <div class="comment">
                        <div class="comment-author">${comment.author}</div>
                        <div class="comment-content">${comment.content}</div>
                    </div>
                `).join('')}
                <div class="comment-form mt-3">
                    <input type="text" class="comment-input" placeholder="Write a comment..." onkeypress="if(event.key==='Enter') addComment(${post.id}, this.value)">
                </div>
            </div>
        </div>
    `).join('');
}

function renderPostMedia(mediaFiles) {
    if (!mediaFiles || mediaFiles.length === 0) return '';

    if (mediaFiles.length === 1) {
        const media = mediaFiles[0];
        return `
            <div class="post-media">
                ${media.type === 'video' ?
                `<video src="${media.url}" controls></video>` :
                `<img src="${media.url}" alt="Post image">`
            }
            </div>
        `;
    }

    // Multiple media files - create grid layout
    const gridClass = mediaFiles.length === 2 ? 'grid-2' :
        mediaFiles.length === 3 ? 'grid-3' : 'grid-4';

    const displayFiles = mediaFiles.slice(0, 4);
    const remainingCount = mediaFiles.length - 4;

    return `
        <div class="post-media">
            <div class="post-media-grid ${gridClass}">
                ${displayFiles.map((media, index) => {
        const isLast = index === 3 && remainingCount > 0;
        return `
                        <div class="post-media-item ${isLast ? 'more-media' : ''}" ${isLast ? `data-count="+${remainingCount}"` : ''}>
                            ${media.type === 'video' ?
                `<video src="${media.url}"></video>` :
                `<img src="${media.url}" alt="Post image">`
            }
                        </div>
                    `;
    }).join('')}
            </div>
        </div>
    `;
}

async function createPost() {
    const contentInput = document.getElementById('postContent');
    const content = contentInput.value.trim();

    if (!content && selectedFiles.length === 0) return;

    try {
        // Create post via API
        const newPost = await apiCall(API_ENDPOINTS.posts, 'POST', {
            content: content
        }, true);

        // Add to local list and re-render
        const transformedPost = {
            id: newPost.id,
            author: currentUser.name,
            avatar: currentUser.avatar,
            time: 'Just now',
            content: newPost.content,
            likes: 0,
            comments: [],
            liked: false,
            media: []
        };

        samplePosts.unshift(transformedPost);
        renderPosts(samplePosts);

        // Reset form
        contentInput.value = '';
        selectedFiles = [];
        updateFilePreview();

    } catch (error) {
        console.error('Error creating post:', error);
        alert('Failed to create post. Please try again.');
    }
}

async function toggleLike(postId) {
    try {
        const response = await apiCall(`${API_ENDPOINTS.posts}${postId}/like/`, 'POST', {}, true);

        const postIndex = samplePosts.findIndex(p => p.id === postId);
        if (postIndex !== -1) {
            samplePosts[postIndex].liked = response.liked;
            samplePosts[postIndex].likes = response.likes_count;
            renderPosts(samplePosts);
        }
    } catch (error) {
        console.error('Error toggling like:', error);
    }
}

async function addComment(postId, content) {
    if (!content.trim()) return;

    try {
        const newComment = await apiCall(`${API_ENDPOINTS.posts}${postId}/comments/`, 'POST', {
            content: content
        }, true);

        const postIndex = samplePosts.findIndex(p => p.id === postId);
        if (postIndex !== -1) {
            if (!samplePosts[postIndex].comments) {
                samplePosts[postIndex].comments = [];
            }

            samplePosts[postIndex].comments.push({
                author: currentUser.name,
                content: newComment.content,
                time: new Date().toLocaleString()
            });

            renderPosts(samplePosts);
            const commentsSection = document.getElementById(`comments-${postId}`);
            if (commentsSection) {
                commentsSection.style.display = 'block';
            }
        }
    } catch (error) {
        console.error('Error adding comment:', error);
        alert('Failed to add comment. Please try again.');
    }
}
