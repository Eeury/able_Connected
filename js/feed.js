document.addEventListener('DOMContentLoaded', async function () {
    const inputLine = document.getElementById('inputLine');
    const expanded = document.getElementById('expandedComposer');
    const placeholder = document.getElementById('placeholder');
    const postText = document.getElementById('postText');
    const postBtn = document.getElementById('postBtn');
    const mediaUpload = document.getElementById('mediaUpload');
    const mediaPreview = document.getElementById('mediaPreview');
    const feed = document.getElementById('feed');

    let selectedFiles = [];
    let currentUser = null;

    // Load current user
    try {
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
            currentUser = JSON.parse(storedUser);
            updateUserInterface();
        }
    } catch (e) {
        console.error('Error loading user:', e);
    }

    function updateUserInterface() {
        if (!currentUser) {
            console.log('No currentUser found');
            return;
        }

        console.log('Current user data:', currentUser);

        // Get the user's display name with multiple fallbacks
        const displayName = currentUser.name || currentUser.full_name || currentUser.username || currentUser.email?.split('@')[0] || 'User';
        const firstName = displayName.split(' ')[0];

        console.log('Display name:', displayName, 'First name:', firstName);

        // Update username in composer
        const usernameElements = document.querySelectorAll('.username');
        console.log('Found username elements:', usernameElements.length);
        usernameElements.forEach(el => {
            el.textContent = displayName;
            console.log('Set username to:', displayName);
        });

        // Update placeholder
        if (placeholder) {
            placeholder.textContent = `What's on your mind, ${firstName}?`;
        }
        if (postText) {
            postText.placeholder = `What's on your mind, ${firstName}?`;
        }

        // Update avatars if we had them in the HTML (currently using 'A' text)
        const avatars = document.querySelectorAll('.comment-avatar');
        avatars.forEach(avatar => {
            avatar.textContent = displayName.charAt(0).toUpperCase();
        });
    }

    // Composer open/close
    if (inputLine) {
        inputLine.addEventListener('click', e => {
            e.stopPropagation();
            placeholder.style.display = 'none';
            expanded.style.display = 'block';
            postText.focus();
        });
    }

    document.addEventListener('click', () => {
        if (expanded && expanded.style.display === 'block' && postText.value.trim() === '' && selectedFiles.length === 0) {
            expanded.style.display = 'none';
            placeholder.style.display = 'block';
        }
    });

    if (expanded) {
        expanded.addEventListener('click', e => e.stopPropagation());
    }

    function updatePostButton() {
        if (postBtn && postText) {
            postBtn.disabled = postText.value.trim() === '' && selectedFiles.length === 0;
        }
    }

    if (postText) {
        postText.addEventListener('input', updatePostButton);
    }

    // Media handling
    if (mediaUpload) {
        mediaUpload.addEventListener('change', () => {
            for (const file of mediaUpload.files) {
                if (file.size > 110 * 1024 * 1024) { alert(`${file.name} > 110 MB`); continue; }
                if (!selectedFiles.find(f => f.name === file.name && f.size === file.size)) selectedFiles.push(file);
            }
            renderMediaPreview();
            updatePostButton();
        });
    }

    function renderMediaPreview() {
        if (!mediaPreview) return;
        mediaPreview.innerHTML = '';
        selectedFiles.forEach((file, i) => {
            const div = document.createElement('div'); div.className = 'preview-item';
            const url = URL.createObjectURL(file);
            if (file.type.startsWith('image/')) { const img = document.createElement('img'); img.src = url; div.appendChild(img); }
            else { const vid = document.createElement('video'); vid.src = url; vid.controls = true; div.appendChild(vid); }
            const btn = document.createElement('button'); btn.textContent = '×'; btn.className = 'remove-media';
            btn.onclick = () => { selectedFiles.splice(i, 1); renderMediaPreview(); updatePostButton(); };
            div.appendChild(btn); mediaPreview.appendChild(div);
        });
    }

    // Create new post
    if (postBtn) {
        postBtn.addEventListener('click', async () => {
            if (postBtn.disabled) return;
            const text = postText.value.trim();
            const files = [...selectedFiles];
            if (!text && files.length === 0) return;

            await createPost(text, files);

            // Reset
            postText.value = ''; selectedFiles = []; mediaPreview.innerHTML = ''; mediaUpload.value = '';
            expanded.style.display = 'none'; placeholder.style.display = 'block';
            updatePostButton();
        });
    }

    async function createPost(text, files) {
        if (!currentUser) {
            alert('Please log in to post.');
            return;
        }

        try {
            // Use FormData for file uploads
            const formData = new FormData();
            formData.append('content', text);
            if (files.length > 0) {
                formData.append('image', files[0]); // Backend currently supports single image
            }

            // Optimistic UI update
            const tempId = 'temp-' + Date.now();
            const tempPost = {
                id: tempId,
                author: { name: currentUser.name, avatar: currentUser.avatar },
                content: text,
                created_at: new Date().toISOString(),
                likes_count: 0,
                comments: [],
                is_liked: false,
                image: files.length > 0 ? URL.createObjectURL(files[0]) : null
            };

            renderSinglePost(tempPost, true); // Prepend to feed

            // API Call
            const newPost = await apiCall(API_ENDPOINTS.posts, 'POST', formData, true);

            // Replace temp post with real one (or just reload feed, but replacing is better)
            const tempElement = document.getElementById(`post-${tempId}`);
            if (tempElement) {
                tempElement.remove();
            }
            renderSinglePost(newPost, true);

        } catch (error) {
            console.error('Error creating post:', error);
            alert('Failed to create post. Please try again.');
            // Remove temp post if it exists
            const tempElement = document.querySelector('.post.temp'); // Add temp class if needed
            if (tempElement) tempElement.remove();
        }
    }

    // Initialize Feed
    await loadPosts();

    async function loadPosts() {
        if (!feed) return;

        try {
            const posts = await apiCall(API_ENDPOINTS.posts, 'GET', null, true);
            feed.innerHTML = ''; // Clear loading state

            if (posts && posts.length > 0) {
                posts.forEach(post => renderSinglePost(post, false));
            } else {
                feed.innerHTML = '<div class="text-center p-4 text-muted">No posts yet. Be the first to share!</div>';
            }
        } catch (error) {
            console.error('Error loading posts:', error);
            feed.innerHTML = '<div class="text-center p-4 text-danger">Failed to load posts. Please try refreshing.</div>';
        }
    }

    function renderSinglePost(post, prepend = false) {
        console.log('Rendering post:', post);

        const postDiv = document.createElement('div');
        postDiv.className = 'post card';
        postDiv.id = `post-${post.id}`;

        // Extract author name with multiple fallbacks
        let authorName = 'Unknown User';
        if (post.author) {
            // If author is an object
            authorName = post.author.name || post.author.full_name || post.author.username || post.author.email?.split('@')[0] || 'Unknown User';
        } else if (post.user) {
            // Some backends use 'user' instead of 'author'
            authorName = post.user.name || post.user.full_name || post.user.username || post.user.email?.split('@')[0] || 'Unknown User';
        } else if (post.author_name || post.username || post.name) {
            // Flattened structure
            authorName = post.author_name || post.username || post.name;
        }

        console.log('Extracted author name:', authorName, 'from post:', post);

        const authorAvatar = (post.author?.avatar || post.user?.avatar || authorName.charAt(0)).toUpperCase();
        const time = new Date(post.created_at).toLocaleString('en-US', {
            month: 'short', day: 'numeric', hour: 'numeric', minute: 'numeric'
        });

        postDiv.innerHTML = `
            <div class="post-header">
                <div class="comment-avatar" style="margin-right: 10px;">${authorAvatar}</div>
                <div>
                    <div class="name">${authorName}</div>
                    <div class="time">· ${time}</div>
                </div>
            </div>
            ${post.content ? `<div class="post-content">${post.content.replace(/\n/g, '<br>')}</div>` : ''}
            ${post.image ? `<div class="post-media"><img src="${post.image}" alt="Post image"></div>` : ''}
            <div class="post-reactions">
                <span class="like-count">${post.likes_count || 0} Likes</span>
                <span class="comment-count">${post.comments?.length || 0} Comments</span>
            </div>
            <div class="post-actions">
                <button class="action-btn like-btn ${post.is_liked ? 'liked' : ''}"><svg viewBox="0 0 24 24"><path d="M12.1,18.55L12,18.65L11.89,18.55C7.14,14.24 4,11.39 4,8.5C4,6.5 5.5,5 7.5,5C9.04,5 10.54,6 11.07,7.36H12.93C13.46,6 14.96,5 16.5,5C18.5,5 20,6.5 20,8.5C20,11.39 16.86,14.24 12.1,18.55Z"/></svg> Like</button>
                <button class="action-btn comment-btn"><svg viewBox="0 0 24 24"><path d="M9,22H15A1,1 0 0,1 16,23H8A1,1 0 0,1 7,22V18H9V22M12,2C15.86,2 19,5.14 19,9C19,14.25 12,22 12,22C12,22 5,14.25 5,9A7,7 0 0,1 12,2M12,4A5,5 0 0,0 7,9C7,10.91 8.14,13.65 10.55,16.17L12,17.58L13.45,16.17C15.86,13.65 17,10.91 17,9A5,5 0 0,0 12,4Z"/></svg> Comment</button>
            </div>
            <div class="comments-section" style="display: none;"></div>
            <div class="write-comment">
                <div class="comment-avatar">${(currentUser?.name || 'U').charAt(0).toUpperCase()}</div>
                <input type="text" placeholder="Write a comment..." class="comment-input">
                <button class="send-comment">Send</button>
            </div>
        `;

        // Like functionality
        const likeBtn = postDiv.querySelector('.like-btn');
        const likeCount = postDiv.querySelector('.like-count');

        likeBtn.addEventListener('click', async () => {
            if (!currentUser) return alert('Please log in to like posts.');

            try {
                const response = await apiCall(API_ENDPOINTS.likePost(post.id), 'POST', {}, true);

                if (response.liked) {
                    likeBtn.classList.add('liked');
                } else {
                    likeBtn.classList.remove('liked');
                }
                likeCount.textContent = `${response.likes_count} Likes`;
            } catch (error) {
                console.error('Error liking post:', error);
            }
        });

        // Toggle comments
        const commentBtn = postDiv.querySelector('.comment-btn');
        const commentsSection = postDiv.querySelector('.comments-section');

        commentBtn.addEventListener('click', () => {
            const isHidden = commentsSection.style.display === 'none';
            commentsSection.style.display = isHidden ? 'block' : 'none';
            if (isHidden && commentsSection.children.length === 0 && post.comments && post.comments.length > 0) {
                renderComments(post.comments, commentsSection);
            }
        });

        // Comment functionality
        const commentInput = postDiv.querySelector('.comment-input');
        const sendBtn = postDiv.querySelector('.send-comment');
        const commentCount = postDiv.querySelector('.comment-count');

        const addComment = async (text) => {
            if (!text.trim()) return;
            if (!currentUser) return alert('Please log in to comment.');

            try {
                const newComment = await apiCall(API_ENDPOINTS.postComments(post.id), 'POST', { content: text }, true);

                // Add to UI
                const commentDiv = createCommentElement(newComment);
                commentsSection.appendChild(commentDiv);
                commentsSection.style.display = 'block';

                // Update count
                const currentCount = parseInt(commentCount.textContent) || 0;
                commentCount.textContent = `${currentCount + 1} Comments`;

                commentInput.value = '';
            } catch (error) {
                console.error('Error adding comment:', error);
                alert('Failed to add comment.');
            }
        };

        sendBtn.addEventListener('click', () => addComment(commentInput.value));
        commentInput.addEventListener('keypress', e => { if (e.key === 'Enter') addComment(commentInput.value); });

        // Initial comments render if any
        if (post.comments && post.comments.length > 0) {
            renderComments(post.comments, commentsSection);
        }

        if (prepend) {
            feed.prepend(postDiv);
        } else {
            feed.appendChild(postDiv);
        }
    }

    function renderComments(comments, container) {
        container.innerHTML = '';
        comments.forEach(comment => {
            container.appendChild(createCommentElement(comment));
        });
    }

    function createCommentElement(comment) {
        const div = document.createElement('div');
        div.className = 'comment';

        const authorName = comment.author?.name || comment.author || 'User';
        const authorAvatar = (authorName.charAt(0)).toUpperCase();
        const time = new Date(comment.created_at || Date.now()).toLocaleString('en-US', { hour: 'numeric', minute: 'numeric' });

        div.innerHTML = `
            <div class="comment-avatar">${authorAvatar}</div>
            <div class="comment-body">
                <div class="comment-author">${authorName}</div>
                <div class="comment-text">${comment.content}</div>
                <div class="comment-time">${time}</div>
            </div>
        `;
        return div;
    }

    updatePostButton();
});
