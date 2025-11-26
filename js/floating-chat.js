// Floating Chat Functionality

let currentUser = null;

document.addEventListener('DOMContentLoaded', function() {
    loadCurrentUser();
    initializeFloatingChat();
});

function loadCurrentUser() {
    // Load user from localStorage or set default
    currentUser = JSON.parse(localStorage.getItem('currentUser')) || {
        name: 'Anonymous User',
        userType: 'pwd',
        avatar: 'A'
    };
}

function initializeFloatingChat() {
    const chatIcon = document.getElementById('floatingChatIcon');
    const chatPopup = document.getElementById('floatingChatPopup');
    const closeChatBtn = document.getElementById('closeChatPopup');
    const backToChatListBtn = document.getElementById('backToChatList');
    const chatFormMini = document.getElementById('chatFormMini');
    
    if (chatIcon && chatPopup) {
        chatIcon.addEventListener('click', function() {
            chatPopup.classList.toggle('active');
            if (chatPopup.classList.contains('active')) {
                renderChatListMini();
                showChatSidebar();
            }
        });
    }
    
    if (closeChatBtn && chatPopup) {
        closeChatBtn.addEventListener('click', function() {
            chatPopup.classList.remove('active');
        });
    }
    
    if (backToChatListBtn) {
        backToChatListBtn.addEventListener('click', function() {
            showChatSidebar();
        });
    }
    
    if (chatFormMini) {
        chatFormMini.addEventListener('submit', function(e) {
            e.preventDefault();
            sendChatMessage();
        });
    }
    
    // Close popup when clicking outside
    if (chatPopup) {
        document.addEventListener('click', function(event) {
            if (chatPopup.classList.contains('active') && 
                !chatPopup.contains(event.target) && 
                !chatIcon.contains(event.target)) {
                chatPopup.classList.remove('active');
            }
        });
    }
}

function showChatSidebar() {
    const sidebar = document.getElementById('chatSidebarMini');
    const main = document.getElementById('chatMainMini');
    if (sidebar) sidebar.style.display = 'block';
    if (main) main.style.display = 'none';
}

function showChatMain() {
    const sidebar = document.getElementById('chatSidebarMini');
    const main = document.getElementById('chatMainMini');
    if (sidebar) sidebar.style.display = 'none';
    if (main) main.style.display = 'block';
}

function renderChatListMini() {
    const chatListMini = document.getElementById('chatListMini');
    if (!chatListMini) return;
    
    // Use sampleChats from common.js
    if (typeof sampleChats !== 'undefined') {
        chatListMini.innerHTML = sampleChats.map(chat => `
            <div class="chat-item-mini" onclick="selectChatMini(${chat.id})">
                <div class="d-flex">
                    <div class="chat-avatar">
                        <i class="bi bi-person-circle"></i>
                    </div>
                    <div class="flex-grow-1">
                        <div class="d-flex justify-content-between">
                            <strong style="font-size: 0.9rem;">${chat.name}</strong>
                            <small class="text-muted" style="font-size: 0.75rem;">${chat.time}</small>
                        </div>
                        <p class="mb-0 text-muted small">${chat.lastMessage}</p>
                        ${chat.unread > 0 ? `<span class="badge bg-primary" style="font-size: 0.7rem;">${chat.unread}</span>` : ''}
                    </div>
                </div>
            </div>
        `).join('');
    } else {
        chatListMini.innerHTML = '<div class="text-center text-muted py-3"><p style="font-size: 0.85rem;">No conversations yet</p></div>';
    }
}

function selectChatMini(chatId) {
    const chat = typeof sampleChats !== 'undefined' ? sampleChats.find(c => c.id === chatId) : null;
    if (!chat) return;
    
    // Update chat header
    const userName = document.getElementById('chatUserNameMini');
    const userStatus = document.getElementById('chatUserStatusMini');
    if (userName) userName.textContent = chat.name;
    if (userStatus) userStatus.textContent = 'Online';
    
    // Render messages
    renderChatMessages(chatId);
    
    // Enable input
    const messageInput = document.getElementById('messageInputMini');
    const sendBtn = document.getElementById('sendBtnMini');
    if (messageInput) messageInput.disabled = false;
    if (sendBtn) sendBtn.disabled = false;
    
    // Show main chat area
    showChatMain();
}

function renderChatMessages(chatId) {
    const messagesContainer = document.getElementById('chatMessagesMini');
    if (!messagesContainer) return;
    
    // Use the same conversation data as main chat
    const chatConversations = JSON.parse(localStorage.getItem('chatConversations') || '{}');
    const conversation = chatConversations[chatId];
    
    if (!conversation || !conversation.messages) {
        messagesContainer.innerHTML = '<div class="text-center text-muted py-3"><p style="font-size: 0.85rem;">No messages yet</p></div>';
        return;
    }
    
    messagesContainer.innerHTML = conversation.messages.map(msg => `
        <div class="message ${msg.sent ? 'sent' : 'received'}" style="margin-bottom: 10px; font-size: 0.85rem;">
            <div>
                <div class="message-bubble" style="padding: 8px 12px; font-size: 0.85rem;">${msg.text}</div>
                <div class="message-time" style="font-size: 0.7rem; margin-top: 3px;">${msg.time}</div>
                <div class="message-sender" style="font-size: 0.65rem; color: #666; margin-top: 2px;">${msg.sender}</div>
            </div>
        </div>
    `).join('');
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function sendChatMessage() {
    const messageInput = document.getElementById('messageInputMini');
    const messagesContainer = document.getElementById('chatMessagesMini');
    
    if (!messageInput || !messageInput.value.trim()) return;
    
    const messageText = messageInput.value;
    const now = new Date();
    const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    
    // Get current active chat ID (this would need to be tracked)
    const chatUserName = document.getElementById('chatUserNameMini');
    if (!chatUserName || chatUserName.textContent === 'Select a conversation') return;
    
    // Find chat ID by name (simplified approach)
    const chat = sampleChats.find(c => c.name === chatUserName.textContent);
    if (!chat) return;
    
    // Load and update conversations
    const chatConversations = JSON.parse(localStorage.getItem('chatConversations') || '{}');
    if (!chatConversations[chat.id]) {
        chatConversations[chat.id] = { id: chat.id, messages: [] };
    }
    
    const newMessage = {
        text: messageText,
        time: time,
        sent: true,
        sender: currentUser.name
    };
    
    chatConversations[chat.id].messages.push(newMessage);
    localStorage.setItem('chatConversations', JSON.stringify(chatConversations));
    
    const messageHTML = `
        <div class="message sent" style="margin-bottom: 10px; font-size: 0.85rem;">
            <div>
                <div class="message-bubble" style="padding: 8px 12px; font-size: 0.85rem;">${messageText}</div>
                <div class="message-time" style="font-size: 0.7rem; margin-top: 3px;">${time}</div>
                <div class="message-sender" style="font-size: 0.65rem; color: #666; margin-top: 2px;">${currentUser.name}</div>
            </div>
        </div>
    `;
    
    messagesContainer.insertAdjacentHTML('beforeend', messageHTML);
    messageInput.value = '';
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

