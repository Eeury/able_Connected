// Chat Page JavaScript

let currentUser = null;
let chatConversations = {};

document.addEventListener('DOMContentLoaded', function () {
    // Check authentication before loading page
    if (!checkPageAccess()) {
        return;
    }

    loadCurrentUser();
    initializeChatPage();
    initializeLoginForm();
    initializeSignupForm();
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

function loadCurrentUser() {
    // Load user from localStorage or set default
    currentUser = JSON.parse(localStorage.getItem('currentUser')) || {
        name: 'Anonymous User',
        userType: 'pwd',
        avatar: 'A'
    };
}

function initializeChatPage() {
    loadChatData();
    renderChatList();

    // Chat form submission
    const chatForm = document.getElementById('chatForm');
    if (chatForm) {
        chatForm.addEventListener('submit', function (e) {
            e.preventDefault();
            sendMessage();
        });
    }
}

async function loadChatData() {
    try {
        // Fetch chats from backend API
        const chats = await apiCall(API_ENDPOINTS.chats, 'GET', null, true);

        if (chats && Array.isArray(chats)) {
            // Transform backend response to match frontend format
            const transformedChats = chats.map(chat => {
                // Determine the other participant
                const otherParticipant = chat.participants.find(p => p.username !== currentUser.name) || { username: 'Unknown', id: 0 };

                return {
                    id: chat.id,
                    name: otherParticipant.username,
                    type: 'user', // Can be refined based on user type
                    lastMessage: chat.last_message?.content || 'No messages yet',
                    time: chat.last_message?.created_at ? new Date(chat.last_message.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '',
                    unread: 0 // Backend needs to provide unread count
                };
            });

            // Update sampleChats
            sampleChats.splice(0, sampleChats.length, ...transformedChats);
        }
    } catch (error) {
        console.error('Error loading chats from backend:', error);
        // Fallback to localStorage logic if needed
        const savedConversations = localStorage.getItem('chatConversations');
        if (savedConversations) {
            try {
                chatConversations = JSON.parse(savedConversations);
            } catch (e) {
                console.error('Error loading chat conversations:', e);
                chatConversations = {};
            }
        }
    }
}

async function renderMessages(chatId) {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;

    try {
        // Fetch messages for this chat from backend
        const chatDetails = await apiCall(`${API_ENDPOINTS.chats}${chatId}/`, 'GET', null, true);

        if (chatDetails && chatDetails.messages) {
            const messages = chatDetails.messages.map(msg => ({
                text: msg.content,
                time: new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                sent: msg.sender.username === currentUser.name,
                sender: msg.sender.username
            }));

            // Update local cache
            if (!chatConversations[chatId]) {
                chatConversations[chatId] = { id: chatId, messages: [] };
            }
            chatConversations[chatId].messages = messages;

            messagesContainer.innerHTML = messages.map(msg => `
                <div class="message ${msg.sent ? 'sent' : 'received'}">
                    <div>
                        <div class="message-bubble">${msg.text}</div>
                        <div class="message-time">${msg.time}</div>
                        <div class="message-sender">${msg.sender}</div>
                    </div>
                </div>
            `).join('');

            // Scroll to bottom
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    } catch (error) {
        console.error('Error loading messages:', error);
        messagesContainer.innerHTML = '<div class="text-center text-muted py-5"><p>Error loading messages.</p></div>';
    }
}

async function sendMessage() {
    const messageInput = document.getElementById('messageInput');
    const messagesContainer = document.getElementById('chatMessages');

    if (!messageInput || !messageInput.value.trim()) return;

    const messageText = messageInput.value;

    // Find current active chat
    const activeChat = document.querySelector('.chat-list-item.active');
    if (!activeChat) return;

    const chatId = parseInt(activeChat.getAttribute('onclick').match(/\d+/)[0]);

    try {
        // Send message via API
        const newMessage = await apiCall(`${API_ENDPOINTS.chats}${chatId}/messages/`, 'POST', {
            content: messageText
        }, true);

        const time = new Date(newMessage.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        // Update UI
        const messageHTML = `
            <div class="message sent">
                <div>
                    <div class="message-bubble">${messageText}</div>
                    <div class="message-time">${time}</div>
                    <div class="message-sender">${currentUser.name}</div>
                </div>
            </div>
        `;

        messagesContainer.insertAdjacentHTML('beforeend', messageHTML);
        messageInput.value = '';
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        // Update chat list with new last message
        updateChatListLastMessage(chatId, messageText, time);

    } catch (error) {
        console.error('Error sending message:', error);
        alert('Failed to send message. Please try again.');
    }
}

