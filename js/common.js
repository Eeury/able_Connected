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
    const isAuthenticated = currentUser && currentUser.name && currentUser.name !== 'Anonymous User';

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
    const isClient = currentUser && currentUser.userType === 'client';

    // Hide/show navigation items
    const navItems = document.querySelectorAll('.nav-bottom a');
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        const hasAboutClass = item.classList.contains('nav-about');
        const hasServicesClass = item.classList.contains('nav-services');

        if (isClient && isAuthenticated) {
            // For clients: Show only Home, Tubonge, Freelance, Medical
            const normalizedHref = href ? href.split('/').pop() : '';
            if (normalizedHref === 'index.html' || normalizedHref === 'feed.html') {
                item.style.display = 'block';
            } else if (normalizedHref === 'client-freelance.html' || normalizedHref === 'client-medical.html') {
                item.style.display = 'block';
            } else {
                // Hide all other links for clients
                item.style.display = 'none';
            }
        } else if (isAuthenticated && !isClient) {
            // For non-client authenticated users: Show PWD-specific links
            if (href === 'feed.html') {
                item.style.display = 'block';
            } else if (href === 'jobs.html') {
                item.style.display = 'block';
            } else if (href === 'medical.html') {
                item.style.display = 'block';
            } else if (href === 'client-freelance.html' || href === 'client-medical.html') {
                item.style.display = 'none';
            } else if (hasAboutClass || hasServicesClass) {
                item.style.display = 'none';
            }
        } else {
            // For non-authenticated users: Show default links
            if (href === 'feed.html' || href === 'jobs.html' || href === 'medical.html' ||
                href === 'client-freelance.html' || href === 'client-medical.html') {
                item.style.display = 'none';
            } else if (hasAboutClass || hasServicesClass) {
                item.style.display = 'block';
            }
        }
    });

    // Update auth buttons text if user is logged in
    if (isAuthenticated) {
        const authLinks = document.querySelectorAll('.auth-links a');
        if (authLinks.length >= 2 && currentUser) {
            authLinks[0].textContent = `Welcome, ${currentUser.name}`;
            authLinks[0].style.pointerEvents = 'none';
            authLinks[0].style.cursor = 'default';
            authLinks[0].removeAttribute('data-bs-toggle');
            authLinks[0].removeAttribute('data-bs-target');

            authLinks[1].textContent = 'Logout';
            authLinks[1].removeAttribute('data-bs-toggle');
            authLinks[1].removeAttribute('data-bs-target');
            authLinks[1].onclick = function (e) {
                e.preventDefault();
                logout();
            }
        }
    }
}

// Initialize authentication state on page load
document.addEventListener('DOMContentLoaded', function () {
    // Small delay to ensure DOM is fully loaded
    setTimeout(() => {
        checkAuthenticationState();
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

                // Save user data and token from backend
                const userData = {
                    id: response.user.id || response.user._id,
                    name: response.user.name,
                    email: response.user.email,
                    userType: response.user.user_type || userType,
                    avatar: response.user.avatar || response.user.name.charAt(0).toUpperCase(),
                    token: response.token,
                    joinDate: response.user.created_at || new Date().toISOString()
                };

                // Save user data
                localStorage.setItem('currentUser', JSON.stringify(userData));

                showNotification(`Login successful! Welcome back, ${userData.name}.`, 'success');
                const loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
                if (loginModal) loginModal.hide();

                // Update UI for authenticated state
                updateUIForAuthState(true);

                // Redirect clients to feed.html
                if (userType === 'client') {
                    window.location.href = 'feed.html';
                    return;
                }

                // Reload current user if on feed page
                if (typeof loadCurrentUser === 'function') {
                    loadCurrentUser();
                }
            } catch (error) {
                console.error('Login error:', error);
                showNotification(`Login failed: ${error.message || 'Please check your credentials and try again.'}`, 'danger');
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

                // Save user data and token from backend
                const userData = {
                    id: response.user.id || response.user._id,
                    name: response.user.name,
                    email: response.user.email,
                    userType: response.user.user_type || userType,
                    serviceType: response.user.service_type,
                    disabilityType: response.user.disability_type,
                    avatar: response.user.avatar || response.user.name.charAt(0).toUpperCase(),
                    token: response.token,
                    joinDate: response.user.created_at || new Date().toISOString()
                };

                // Save user data
                localStorage.setItem('currentUser', JSON.stringify(userData));

                showNotification(`Signup successful! Welcome to Able Connect, ${name}.`, 'success');
                const signupModal = bootstrap.Modal.getInstance(document.getElementById('signupModal'));
                if (signupModal) signupModal.hide();

                // Update UI for authenticated state
                updateUIForAuthState(true);

                // Redirect clients to feed.html
                if (userType === 'client') {
                    window.location.href = 'feed.html';
                } else {
                    // Reload current user if on feed page
                    if (typeof loadCurrentUser === 'function') {
                        loadCurrentUser();
                    }
                }
            } catch (error) {
                console.error('Signup error:', error);
                showNotification(`Signup failed: ${error.message || 'Please try again.'}`, 'danger');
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
        <div class="message sent mb-3">
            <div class="d-flex justify-content-end">
                <div class="message-bubble" style="background: var(--dark-green); color: white; padding: 10px 15px; border-radius: 18px; max-width: 70%;">
                    ${message}
                </div>
            </div>
        </div>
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
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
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
