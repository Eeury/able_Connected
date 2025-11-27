// API Configuration for Able Connect

// Backend API base URL
const API_BASE_URL = 'https://able-connect-backend.onrender.com';

// API endpoints
const API_ENDPOINTS = {
    // Authentication
    login: `${API_BASE_URL}/api/auth/login/`,
    signup: `${API_BASE_URL}/api/auth/register/`,  // Backend uses 'register' not 'signup'
    profile: `${API_BASE_URL}/api/auth/profile/`,
    updateProfile: `${API_BASE_URL}/api/auth/profile/update/`,
    tokenRefresh: `${API_BASE_URL}/api/auth/refresh/`,

    // Posts/Feed - RESTful endpoints
    posts: `${API_BASE_URL}/api/posts/`,  // GET (list) and POST (create) use same URL
    postDetail: (postId) => `${API_BASE_URL}/api/posts/${postId}/`,  // GET, PUT, DELETE specific post
    likePost: (postId) => `${API_BASE_URL}/api/posts/${postId}/like/`,
    postComments: (postId) => `${API_BASE_URL}/api/posts/${postId}/comments/`,

    // Jobs/Freelance - RESTful endpoints
    jobs: `${API_BASE_URL}/api/jobs/`,  // GET (list) and POST (create) use same URL
    jobDetail: (jobId) => `${API_BASE_URL}/api/jobs/${jobId}/`,  // GET, PUT, DELETE specific job
    jobBids: (jobId) => `${API_BASE_URL}/api/jobs/${jobId}/bids/`,

    // Services (Medical) - Backend calls them 'services' not 'medical'
    services: `${API_BASE_URL}/api/services/`,  // GET (list) and POST (create)
    serviceDetail: (serviceId) => `${API_BASE_URL}/api/services/${serviceId}/`,
    serviceReviews: (serviceId) => `${API_BASE_URL}/api/services/${serviceId}/reviews/`,

    // Appointments
    appointments: `${API_BASE_URL}/api/appointments/`,  // GET (list) and POST (create)
    appointmentDetail: (appointmentId) => `${API_BASE_URL}/api/appointments/${appointmentId}/`,

    // Chat/Messages
    chats: `${API_BASE_URL}/api/chats/`,
    chatDetail: (chatId) => `${API_BASE_URL}/api/chats/${chatId}/`,
    createChat: `${API_BASE_URL}/api/chats/create/`,
    chatMessages: (chatId) => `${API_BASE_URL}/api/chats/${chatId}/messages/`,

    // Admin endpoints
    adminStats: `${API_BASE_URL}/api/admin/stats/`,
    adminDeletePost: (postId) => `${API_BASE_URL}/api/admin/posts/${postId}/delete/`,
    adminDeleteJob: (jobId) => `${API_BASE_URL}/api/admin/jobs/${jobId}/delete/`,
    adminDeleteService: (serviceId) => `${API_BASE_URL}/api/admin/services/${serviceId}/delete/`,
};

// Helper function to make API calls
async function apiCall(endpoint, method = 'GET', data = null, requiresAuth = false) {
    try {
        const options = {
            method: method,
            headers: {}
        };

        // Add authentication token if required
        if (requiresAuth) {
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            if (currentUser && currentUser.token) {
                options.headers['Authorization'] = `Bearer ${currentUser.token}`;
            }
        }

        // Add body for POST/PUT requests
        if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
            // Check if data is FormData (for file uploads)
            if (data instanceof FormData) {
                // Don't set Content-Type - browser will set it with boundary
                options.body = data;
            } else {
                // JSON data
                options.headers['Content-Type'] = 'application/json';
                options.body = JSON.stringify(data);
            }
        }

        // console.log('API Request:', { endpoint, method, data: data ? JSON.stringify(data) : null }); // Removed sensitive log
        const response = await fetch(endpoint, options);

        // Handle response
        if (!response.ok) {
            let errorData = {};
            let responseText = '';

            try {
                responseText = await response.text();
                try {
                    errorData = JSON.parse(responseText);
                    console.error('API Error Response (JSON):', errorData);
                } catch (e) {
                    console.error('API Error Response (Text):', responseText);
                    // If it's a 500 error, the text might be an HTML error page
                    if (response.status === 500) {
                        errorData = { message: `Server Error (500): The server encountered an internal error. Check console for details.` };
                    } else {
                        errorData = { message: `HTTP Error ${response.status}: ${responseText.substring(0, 100)}` };
                    }
                }
            } catch (e) {
                console.error('Failed to read error response');
            }

            // Extract detailed error message
            let errorMessage = `HTTP error! status: ${response.status}`;
            if (errorData.error) {
                errorMessage = errorData.error;
            } else if (errorData.message) {
                errorMessage = errorData.message;
            } else if (errorData.detail) {
                errorMessage = errorData.detail;
            } else if (errorData.non_field_errors) {
                errorMessage = Array.isArray(errorData.non_field_errors) ? errorData.non_field_errors.join(', ') : errorData.non_field_errors;
            } else if (typeof errorData === 'object' && Object.keys(errorData).length > 0) {
                // Handle field-specific errors
                const fieldErrors = [];
                for (const [field, errors] of Object.entries(errorData)) {
                    if (Array.isArray(errors)) {
                        fieldErrors.push(`${field}: ${errors.join(', ')}`);
                    } else {
                        fieldErrors.push(`${field}: ${errors}`);
                    }
                }
                if (fieldErrors.length > 0) {
                    errorMessage = fieldErrors.join('; ');
                }
            } else if (responseText) {
                // Fallback to text if no JSON structure found
                errorMessage = `Server Error: ${responseText.substring(0, 200)}`;
            }

            throw new Error(errorMessage);
        }

        const responseData = await response.json();
        // console.log('API Success Response:', responseData); // Removed sensitive log
        return responseData;
    } catch (error) {
        console.error('API call error:', error);
        throw error;
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { API_BASE_URL, API_ENDPOINTS, apiCall };
}
