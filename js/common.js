// Common JavaScript for Able Connect

// Sample data for demonstration
const sampleJobs = [
    {
        id: 1,
        title: "Web Design for Accessibility Platform",
        category: "design",
        description: "Looking for a talented web designer to create an accessible website design. Must have experience with WCAG guidelines.",
        budget: "$500 - $1000",
        postedBy: "Tech Solutions Inc.",
        postedDate: "2 days ago"
    },
    {
        id: 2,
        title: "Content Writing - Disability Awareness Blog",
        category: "writing",
        description: "Need a skilled writer to create blog posts about disability awareness and inclusion. 10 articles needed.",
        budget: "$300 - $600",
        postedBy: "Awareness Hub",
        postedDate: "1 day ago"
    },
    {
        id: 3,
        title: "Mobile App Development Consultation",
        category: "programming",
        description: "Seeking a developer with experience in accessible mobile app development for consultation on our project.",
        budget: "$800 - $1500",
        postedBy: "StartupXYZ",
        postedDate: "3 days ago"
    },
    {
        id: 4,
        title: "Graphic Design for Social Media",
        category: "design",
        description: "Create engaging graphics for social media campaigns focused on disability inclusion.",
        budget: "$200 - $400",
        postedBy: "NonProfit Org",
        postedDate: "5 hours ago"
    }
];

const sampleMedicalProfessionals = [
    {
        id: 1,
        name: "Dr. Sarah Johnson",
        specialty: "Physical Therapist",
        type: "therapist",
        experience: "15 years",
        rating: 4.8,
        location: "New York, NY",
        availability: "Available this week"
    },
    {
        id: 2,
        name: "Dr. Michael Chen",
        specialty: "Occupational Therapist",
        type: "therapist",
        experience: "12 years",
        rating: 4.9,
        location: "Los Angeles, CA",
        availability: "Available next week"
    },
    {
        id: 3,
        name: "Dr. Emily Rodriguez",
        specialty: "Disability Specialist",
        type: "specialist",
        experience: "20 years",
        rating: 5.0,
        location: "Chicago, IL",
        availability: "Available this week"
    },
    {
        id: 4,
        name: "Dr. James Wilson",
        specialty: "Mental Health Counselor",
        type: "counselor",
        experience: "10 years",
        rating: 4.7,
        location: "Houston, TX",
        availability: "Available next week"
    }
];

const sampleChats = []; // Cleared for dynamic data


const samplePosts = [
    {
        id: 1,
        author: "Alex Thompson",
        avatar: "A",
        time: "2 hours ago",
        content: "Just completed my first freelance project through Able Connect! The platform made it so easy to connect with clients. Grateful for this community! 🎉",
        likes: 24,
        comments: [
            { author: "Sarah M.", content: "Congratulations! That's amazing!" },
            { author: "Mike R.", content: "Keep up the great work!" }
        ],
        liked: false
    },
    {
        id: 2,
        author: "Dr. Sarah Johnson",
        avatar: "S",
        time: "5 hours ago",
        content: "Reminder: Regular check-ups are important for maintaining your health. Don't hesitate to book an appointment if you have any concerns.",
        likes: 18,
        comments: [
            { author: "John D.", content: "Thanks for the reminder, Dr. Johnson!" }
        ],
        liked: true
    },
    {
        id: 3,
        author: "Maria Garcia",
        avatar: "M",
        time: "1 day ago",
        content: "Looking for advice on accessible web design. Any recommendations for tools or resources?",
        likes: 12,
        comments: [
            { author: "Tech Pro", content: "I recommend checking out WAVE and axe DevTools!" },
            { author: "Designer123", content: "Figma has great accessibility plugins too." }
        ],
        liked: false
    }
];

// Services data
const servicesData = [
    {
        id: 1,
        title: "Kenya Sign Language Training (KSL)",
        image: "imgs/signlanguage.jpg",
        description: "Comprehensive Kenya Sign Language (KSL) training programs designed for individuals, families, and professionals. Our certified instructors offer beginner to advanced courses in Kenya Sign Language, the official sign language of Kenya. We also provide professional interpretation services for medical appointments, business meetings, educational settings, and community events. Connect with qualified interpreters who understand the importance of clear communication and cultural sensitivity in the Kenyan context.",
        features: [
            "Beginner to Advanced KSL Courses",
            "Professional KSL Interpretation Services",
            "Certified KSL Instructors",
            "Flexible Scheduling",
            "Online and In-Person Options"
        ],
        hasEnrollButton: true,
        enrollUrl: "https://youtube.com"
    },
    {
        id: 2,
        title: "PWD Connect",
        image: "imgs/pwdconnect.jpg",
        description: "A dedicated community platform where people with disabilities can connect, share experiences, and build meaningful relationships. PWD Connect facilitates peer support, mentorship programs, and social networking opportunities. Join discussion groups, participate in virtual events, find local meetups, and access resources tailored to your needs. Our platform ensures an inclusive and supportive environment for all members.",
        features: [
            "Peer Support Networks",
            "Mentorship Programs",
            "Discussion Forums",
            "Virtual and Local Events",
            "Resource Library"
        ]
    },
    {
        id: 3,
        title: "Freelance Jobs",
        image: "imgs/freelancegigs.jpg",
        description: "Access a wide range of freelance opportunities tailored for people with disabilities. Browse job listings from clients who value diversity and inclusion. Submit bids on projects that match your skills in design, writing, programming, consulting, and more. Our platform ensures fair opportunities and transparent communication between freelancers and clients. Build your portfolio, set your rates, and work on projects that inspire you.",
        features: [
            "Diverse Job Categories",
            "Fair Bidding System",
            "Portfolio Showcase",
            "Secure Payment Processing",
            "Client Reviews and Ratings"
        ]
    },
    {
        id: 4,
        title: "Medical Services",
        image: "imgs/medicalservices.jpg",
        description: "Connect with specialized medical professionals who understand the unique needs of people with disabilities. Book appointments with Occupational Therapists, Speech and Sign Therapists, Caregivers, Personal Assistants, doctors, counselors, and specialists experienced in disability care. Our platform makes it easy to find healthcare providers, schedule appointments, and manage your medical care. All professionals are verified and committed to providing accessible, compassionate healthcare services.",
        features: [
            "Occupational Therapists",
            "Speech and Sign Therapists",
            "Caregivers and Personal Assistants",
            "Easy Appointment Booking",
            "Verified Professionals",
            "Accessible Facilities",
            "Comprehensive Care Coordination"
        ]
    }
];

// Logout function
async function logout() {
    try {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (currentUser && currentUser.refresh) {
            // Call backend logout endpoint
            await apiCall(API_ENDPOINTS.logout, 'POST', {
                refresh: currentUser.refresh
            });
        }
    } catch (error) {
        console.error('Logout error:', error);
    } finally {
        // Clear local storage
        localStorage.removeItem('currentUser');
        localStorage.removeItem('token');

        // Redirect to home page
        window.location.href = 'index.html';
    }
}

// Authentication state management
function checkAuthenticationState() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    // Check for token to determine authentication state
    const isAuthenticated = currentUser && currentUser.token;

    updateUIForAuthState(isAuthenticated);
    return isAuthenticated;
}

function updateUIForAuthState(isAuthenticated) {
    // Hide/show chat bubble
    const chatBubble = document.getElementById('floatingChatIcon');
    if (chatBubble) {
        chatBubble.style.display = isAuthenticated ? 'flex' : 'none';
    }

    // Get current user data
    const currentUser = isAuthenticated ? JSON.parse(localStorage.getItem('currentUser')) : null;
    const userType = currentUser ? currentUser.userType : null;

    // Navigation Logic
    const navItems = document.querySelectorAll('.nav-bottom a');
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        const normalizedHref = href ? href.split('/').pop() : '';
        const isHome = normalizedHref === 'index.html' || normalizedHref === '';
        const isAbout = item.classList.contains('nav-about');
        const isServices = item.classList.contains('nav-services'); // This is the section link on index

        if (!isAuthenticated) {
            // Guest: Home, About, Services (section)
            if (isHome || isAbout || isServices) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        } else {
            // Authenticated
            if (userType === 'client') {
                // Client: Jobs (client-freelance.html), Services (client-medical.html)
                if (normalizedHref === 'client-freelance.html' || normalizedHref === 'client-medical.html' || normalizedHref === 'feed.html') {
                    item.style.display = 'block';
                    if (normalizedHref === 'client-freelance.html') item.textContent = 'Jobs';
                    if (normalizedHref === 'client-medical.html') item.textContent = 'Services';
                } else {
                    item.style.display = 'none';
                }
            } else {
                // PWD: Medical (medical.html), Freelance (jobs.html)
                if (normalizedHref === 'medical.html' || normalizedHref === 'jobs.html' || normalizedHref === 'feed.html') {
                    item.style.display = 'block';
                    if (normalizedHref === 'jobs.html') item.textContent = 'Freelance';
                    if (normalizedHref === 'medical.html') item.textContent = 'Medical';
                } else {
                    item.style.display = 'none';
                }
            }
        }
    });

    // Auth Buttons Logic
    const authLinksContainer = document.querySelector('.auth-links');
    if (authLinksContainer) {
        if (isAuthenticated) {
            // Show Logout only. Remove Welcome message.
            // Use name from storage or fallback
            const displayName = currentUser.name && currentUser.name !== 'Anonymous User' ? currentUser.name : 'User';
            authLinksContainer.innerHTML = `<a href="#" onclick="logout(event)">Logout</a>`;
        } else {
            // Show Login/Signup
            authLinksContainer.innerHTML = `
                <a href="#" data-bs-toggle="modal" data-bs-target="#loginModal">Log in</a>
                <a href="#" data-bs-toggle="modal" data-bs-target="#signupModal">Sign up</a>
            `;
        }
    }
}

// Global logout function wrapper for inline onclick
window.logout = function (e) {
    if (e) e.preventDefault();
    logout();
}

// Initialize authentication state on page load
document.addEventListener('DOMContentLoaded', function () {
    // Small delay to ensure DOM is fully loaded
    setTimeout(() => {
        const isAuthenticated = checkAuthenticationState();

        // Page Protection Logic
        const currentPage = window.location.pathname.split('/').pop();
        const isProtectedPage = currentPage !== 'index.html' && currentPage !== '' && currentPage !== 'login.html' && currentPage !== 'signup.html'; // Add other public pages if any

        if (isProtectedPage && !isAuthenticated) {
            window.location.href = 'index.html';
        }
    }, 100);
});

// Login Form
function initializeLoginForm() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async function (e) {
            e.preventDefault();
            const userType = document.querySelector('input[name="loginUserType"]:checked')?.value;
            const email = document.getElementById('loginEmail')?.value;
            const password = document.getElementById('loginPassword')?.value;

            try {
                // Call backend API for login with correct field names
                const response = await apiCall(API_ENDPOINTS.login, 'POST', {
                    email: email,
                    password: password,
                    user_type: userType  // Backend uses snake_case
                });

                console.log('Login response:', response);
                console.log('User object from backend:', response.user);

                // Extract user name with multiple fallbacks
                const userName = response.user.name || response.user.full_name || response.user.username || response.user.email?.split('@')[0] || 'User';

                console.log('Extracted user name:', userName);

                // Save user data and token from backend
                const userData = {
                    id: response.user.id || response.user._id,
                    name: userName,
                    email: response.user.email,
                    username: response.user.username || userName,
                    userType: response.user.user_type || userType,
                    avatar: response.user.avatar || userName.charAt(0).toUpperCase(),
                    token: response.token,
                    joinDate: response.user.created_at || new Date().toISOString()
                };

                console.log('Storing userData:', userData);

                // Save user data
                localStorage.setItem('currentUser', JSON.stringify(userData));

                showNotification(`Login successful! Welcome back, ${userData.name}.`, 'success');
                const loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
                if (loginModal) loginModal.hide();

                // Update UI for authenticated state
                updateUIForAuthState(true);

                // Redirect ALL users to feed.html with a small delay to ensure storage is set
                setTimeout(() => {
                    window.location.href = 'feed.html';
                }, 100);
            } catch (error) {
                // console.error('Login error:', error); // Removed sensitive log
                showNotification(`Login failed: ${error.message || 'Please check your credentials and try again.'} `, 'danger');
            }
        });
    }
}

// Signup Form
function initializeSignupForm() {
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        // Show/hide client service type and disability type based on user type selection
        const userTypeRadios = document.querySelectorAll('input[name="signupUserType"]');
        const clientServiceContainer = document.getElementById('clientServiceTypeContainer');
        const disabilityTypeContainer = document.getElementById('disabilityTypeContainer');

        userTypeRadios.forEach(radio => {
            radio.addEventListener('change', function () {
                if (this.value === 'client') {
                    if (clientServiceContainer) {
                        clientServiceContainer.style.display = 'block';
                        // Set default to freelance
                        document.getElementById('signupFreelance').checked = true;
                    }
                    if (disabilityTypeContainer) {
                        disabilityTypeContainer.style.display = 'none';
                    }
                } else if (this.value === 'pwd') {
                    if (clientServiceContainer) {
                        clientServiceContainer.style.display = 'none';
                    }
                    if (disabilityTypeContainer) {
                        disabilityTypeContainer.style.display = 'block';
                    }
                }
            });
        });

        // Password strength checker
        const passwordInput = document.getElementById('signupPassword');
        const strengthContainer = document.getElementById('passwordStrength');

        if (passwordInput && strengthContainer) {
            passwordInput.addEventListener('input', function () {
                const password = this.value;
                if (password.length > 0) {
                    strengthContainer.style.display = 'block';
                    checkPasswordStrength(password);
                } else {
                    strengthContainer.style.display = 'none';
                }
            });
        }

        signupForm.addEventListener('submit', async function (e) {
            e.preventDefault();
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('signupConfirmPassword').value;
            const userType = document.querySelector('input[name="signupUserType"]:checked').value;
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;

            if (password !== confirmPassword) {
                showNotification('Passwords do not match!', 'danger');
                return;
            }

            // Check password strength
            const strength = getPasswordStrength(password);
            if (strength < 4) {
                showNotification('Please ensure your password meets all requirements.', 'warning');
                return;
            }

            try {
                // Prepare signup data with correct field names for backend
                const signupData = {
                    username: email,  // Backend uses email as username
                    email: email,
                    password: password,
                    confirm_password: confirmPassword,  // Backend requires this
                    name: name,  // Full name
                    user_type: userType  // Backend uses snake_case
                };

                // Add additional fields based on user type
                if (userType === 'client') {
                    const serviceType = document.querySelector('input[name="clientServiceType"]:checked');
                    if (!serviceType) {
                        showNotification('Please select a service type.', 'warning');
                        return;
                    }
                    signupData.service_type = serviceType.value;  // Backend uses snake_case
                } else if (userType === 'pwd') {
                    const disabilityType = document.getElementById('disabilityType')?.value;
                    if (disabilityType) {
                        signupData.disability_type = disabilityType;  // Backend uses snake_case
                    }
                }

                // Call backend API for signup
                const response = await apiCall(API_ENDPOINTS.signup, 'POST', signupData);

                console.log('Signup response:', response);
                console.log('User object from backend:', response.user);

                // Extract user name with multiple fallbacks  
                const userName = response.user.name || response.user.full_name || response.user.username || response.user.email?.split('@')[0] || name;

                console.log('Extracted user name:', userName);

                // Save user data and token from backend
                const userData = {
                    id: response.user.id || response.user._id,
                    name: userName,
                    email: response.user.email,
                    username: response.user.username || userName,
                    userType: response.user.user_type || userType,
                    serviceType: response.user.service_type,
                    disabilityType: response.user.disability_type,
                    avatar: response.user.avatar || userName.charAt(0).toUpperCase(),
                    token: response.token,
                    joinDate: response.user.created_at || new Date().toISOString()
                };

                console.log('Storing userData:', userData);

                // Save user data
                localStorage.setItem('currentUser', JSON.stringify(userData));

                showNotification(`Signup successful! Welcome to Able Connect, ${name}.`, 'success');
                const signupModal = bootstrap.Modal.getInstance(document.getElementById('signupModal'));
                if (signupModal) signupModal.hide();

                // Update UI for authenticated state
                updateUIForAuthState(true);

                // Redirect ALL users to feed.html with a small delay to ensure storage is set
                setTimeout(() => {
                    window.location.href = 'feed.html';
                }, 100);
            } catch (error) {
                // console.error('Signup error:', error); // Removed sensitive log
                let errorMessage = error.message || 'Please try again.';
                if (errorMessage.includes('username: Use a different Username')) {
                    errorMessage = 'Use a different Username';
                }
                showNotification(`Signup failed: ${errorMessage} `, 'danger');
            }
        });
    }
}

// Password strength checker functions
function checkPasswordStrength(password) {
    const requirements = {
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        number: /[0-9]/.test(password),
        special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
    };

    // Update requirement indicators
    updateRequirement('lengthReq', requirements.length);
    updateRequirement('uppercaseReq', requirements.uppercase);
    updateRequirement('numberReq', requirements.number);
    updateRequirement('specialReq', requirements.special);

    // Calculate strength
    const strength = Object.values(requirements).filter(Boolean).length;
    updateStrengthBar(strength);

    // Update container styling
    const strengthContainer = document.getElementById('passwordStrength');
    if (strengthContainer) {
        if (strength === 4) {
            strengthContainer.classList.add('strong');
        } else {
            strengthContainer.classList.remove('strong');
        }
    }
}

function updateRequirement(elementId, met) {
    const element = document.getElementById(elementId);
    if (element) {
        const icon = element.querySelector('i');
        if (met) {
            element.classList.remove('unmet');
            element.classList.add('met');
            icon.className = 'bi bi-check-circle-fill';
        } else {
            element.classList.remove('met');
            element.classList.add('unmet');
            icon.className = 'bi bi-x-circle-fill';
        }
    }
}

function updateStrengthBar(strength) {
    const strengthBar = document.getElementById('strengthBar');
    if (strengthBar) {
        strengthBar.className = 'password-strength-fill';

        switch (strength) {
            case 1:
                strengthBar.classList.add('weak');
                break;
            case 2:
                strengthBar.classList.add('medium');
                break;
            case 3:
                strengthBar.classList.add('good');
                break;
            case 4:
                strengthBar.classList.add('strong');
                break;
            default:
                break;
        }
    }
}

function getPasswordStrength(password) {
    const requirements = {
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        number: /[0-9]/.test(password),
        special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
    };

    return Object.values(requirements).filter(Boolean).length;
}

// Chat Popup Functions
function toggleChatPopup() {
    const chatPopup = document.getElementById('chatPopup');
    if (chatPopup) {
        chatPopup.classList.toggle('active');
    }
}

function sendChatMessage() {
    const input = document.getElementById('chatPopupInput');
    const body = document.getElementById('chatPopupBody');

    if (!input || !input.value.trim()) return;

    const message = input.value;
    const messageHTML = `
                    < div class="message sent mb-3" >
                        <div class="d-flex justify-content-end">
                            <div class="message-bubble" style="background: var(--dark-green); color: white; padding: 10px 15px; border-radius: 18px; max-width: 70%;">
                                ${message}
                            </div>
                        </div>
        </div >
                    `;

    if (body.innerHTML.includes('Select a conversation')) {
        body.innerHTML = messageHTML;
    } else {
        body.insertAdjacentHTML('beforeend', messageHTML);
    }

    input.value = '';
    body.scrollTop = body.scrollHeight;
}

// Show styled notification
function showNotification(message, type = 'info') {
    // Types: 'success', 'danger', 'warning', 'info'
    const container = document.getElementById('notificationContainer') || createNotificationContainer();

    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert - ${type} alert - dismissible fade show`;
    alertDiv.role = 'alert';
    alertDiv.innerHTML = `
        ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                `;

    container.appendChild(alertDiv);

    // Auto dismiss after 5 seconds
    setTimeout(() => {
        const alert = bootstrap.Alert.getOrCreateInstance(alertDiv);
        alert.close();
    }, 5000);
}

function createNotificationContainer() {
    const container = document.createElement('div');
    container.id = 'notificationContainer';
    container.style.position = 'fixed';
    container.style.top = '20px';
    container.style.right = '20px';
    container.style.zIndex = '9999';
    container.style.maxWidth = '350px';
    document.body.appendChild(container);
    return container;
}

// Toggle password visibility
function setupPasswordToggles() {
    const toggles = [
        { btnId: 'toggleLoginPassword', inputId: 'loginPassword' },
        { btnId: 'toggleSignupPassword', inputId: 'signupPassword' },
        { btnId: 'toggleSignupConfirmPassword', inputId: 'signupConfirmPassword' }
    ];

    toggles.forEach(({ btnId, inputId }) => {
        const btn = document.getElementById(btnId);
        const input = document.getElementById(inputId);

        if (btn && input) {
            btn.addEventListener('click', function () {
                const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
                input.setAttribute('type', type);

                const icon = this.querySelector('i');
                if (icon) {
                    icon.classList.toggle('bi-eye');
                    icon.classList.toggle('bi-eye-slash');
                }
            });
        }
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    setupPasswordToggles();
});

// Toggle mobile menu
function toggleMenu() {
    const menu = document.getElementById('mobileMenu');
    const btn = document.getElementById('hamburger');
    if (menu && btn) {
        const isOpen = menu.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(isOpen));
    }
}
