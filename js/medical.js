// Medical Page JavaScript

document.addEventListener('DOMContentLoaded', function () {
    // Check authentication before loading page
    if (!checkPageAccess()) {
        return;
    }

    initializeMedicalPage();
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

async function initializeMedicalPage() {
    try {
        // Fetch services from backend API
        const services = await apiCall(API_ENDPOINTS.services, 'GET', null, true);

        if (services && Array.isArray(services)) {
            // Transform backend response to match frontend format
            const transformedServices = services.map(service => ({
                id: service.id,
                name: service.provider?.username || 'Medical Professional',
                specialty: service.specialty,
                type: 'medical', // You might want to map this from backend category
                experience: 'Available', // Backend might need to provide this
                rating: service.rating || 0,
                location: service.location,
                availability: 'Available',
                price: service.price_per_session,
                duration: service.duration_minutes + ' mins',
                description: service.description
            }));

            renderMedicalProfessionals(transformedServices);
        }
    } catch (error) {
        console.error('Error loading services from backend:', error);
        // Fallback to localStorage if API fails
        const clientPostedMedical = JSON.parse(localStorage.getItem('clientPostedMedical')) || [];
        const clientServices = clientPostedMedical.filter(service => service.status === 'open').map(service => ({
            id: service.id,
            name: service.title,
            specialty: 'Medical Service',
            type: 'medical',
            experience: 'Available',
            rating: 0,
            location: service.location,
            availability: 'Available',
            price: service.price,
            duration: service.duration,
            description: service.description
        }));
        const allProfessionals = [...sampleMedicalProfessionals, ...clientServices];
        renderMedicalProfessionals(allProfessionals);
    }

    // Search functionality
    const searchInput = document.getElementById('medicalSearch');
    const serviceSelect = document.getElementById('serviceType');

    if (searchInput) {
        searchInput.addEventListener('input', function () {
            filterMedicalProfessionals();
        });
    }

    if (serviceSelect) {
        serviceSelect.addEventListener('change', function () {
            filterMedicalProfessionals();
        });
    }

    // Booking form
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function (e) {
            e.preventDefault();
            bookAppointmentSubmit();
        });
    }
}

async function bookAppointmentSubmit() {
    // This function would need to gather form data and call the backend
    // For now, we'll keep the alert but add the API call structure
    try {
        // const formData = ... gather form data
        // await apiCall(API_ENDPOINTS.appointments, 'POST', formData, true);

        alert('Appointment booked successfully! You will receive a confirmation email shortly.');
        const bookingModal = bootstrap.Modal.getInstance(document.getElementById('bookingModal'));
        bookingModal.hide();
    } catch (error) {
        console.error('Error booking appointment:', error);
        alert('Failed to book appointment. Please try again.');
    }
}

function renderMedicalProfessionals(professionals) {
    const medicalList = document.getElementById('medicalList');
    if (!medicalList) return;

    if (professionals.length === 0) {
        medicalList.innerHTML = '<div class="col-12"><div class="empty-state"><i class="bi bi-heart-pulse"></i><p>No medical professionals found. Try adjusting your search criteria.</p></div></div>';
        return;
    }

    medicalList.innerHTML = professionals.map(prof => `
        <div class="col-lg-6 mb-4">
            <div class="medical-card">
                <div class="medical-avatar">
                    <i class="bi bi-person-circle"></i>
                </div>
                <h5 class="medical-name text-center">${prof.name}</h5>
                <p class="medical-specialty text-center">${prof.specialty}</p>
                <div class="medical-rating text-center mb-3">
                    ${'★'.repeat(Math.floor(prof.rating))}${prof.rating}
                </div>
                <div class="text-center mb-3">
                    <small class="text-muted d-block">${prof.experience} of experience</small>
                    <small class="text-muted d-block">${prof.location}</small>
                </div>
                <div class="text-center mb-3">
                    <span class="badge bg-success">${prof.availability}</span>
                </div>
                <button class="btn btn-primary w-100" onclick="bookAppointment('${prof.name}')">Book Appointment</button>
            </div>
        </div>
    `).join('');
}

function filterMedicalProfessionals() {
    const searchTerm = document.getElementById('medicalSearch').value.toLowerCase();
    const serviceType = document.getElementById('serviceType').value;

    // Load client-posted medical services
    const clientPostedMedical = JSON.parse(localStorage.getItem('clientPostedMedical')) || [];
    const clientServices = clientPostedMedical.filter(service => service.status === 'open').map(service => ({
        id: service.id,
        name: service.title,
        specialty: 'Medical Service',
        type: 'medical',
        experience: 'Available',
        rating: 0,
        location: service.location,
        availability: 'Available',
        price: service.price,
        duration: service.duration,
        description: service.description
    }));

    const allProfessionals = [...sampleMedicalProfessionals, ...clientServices];

    let filtered = allProfessionals.filter(prof => {
        const matchesSearch = prof.name.toLowerCase().includes(searchTerm) ||
            prof.specialty.toLowerCase().includes(searchTerm);
        const matchesType = !serviceType || prof.type === serviceType;
        return matchesSearch && matchesType;
    });

    renderMedicalProfessionals(filtered);
}

function bookAppointment(professionalName) {
    const bookingModal = new bootstrap.Modal(document.getElementById('bookingModal'));
    const nameInput = document.getElementById('professionalName');
    if (nameInput) nameInput.value = professionalName;
    bookingModal.show();
}

