// Index Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeLoginForm();
    initializeSignupForm();
    renderServices();
});

function renderServices() {
    const servicesContainer = document.getElementById('servicesContainer');
    if (!servicesContainer) return;
    
    servicesContainer.innerHTML = servicesData.map(service => `
        <div class="col-lg-6 col-md-6 mb-4">
            <div class="service-card" onclick="showServiceDetails(${service.id})">
                <img src="${service.image}" alt="${service.title}" class="service-image">
                <div class="service-content">
                    <h4 class="service-title">${service.title}</h4>
                </div>
            </div>
        </div>
    `).join('');
}

function showServiceDetails(serviceId) {
    const service = servicesData.find(s => s.id === serviceId);
    if (!service) return;
    
    const modalTitle = document.getElementById('serviceModalTitle');
    const modalBody = document.getElementById('serviceModalBody');
    
    if (modalTitle) modalTitle.textContent = service.title;
    if (modalBody) {
        const enrollButton = service.hasEnrollButton ? 
            `<div class="text-center mt-4">
                <button class="btn btn-primary btn-lg px-4 py-2" onclick="window.open('${service.enrollUrl}', '_blank')" style="background-color: var(--dark-green); border-color: var(--dark-green);">
                    <i class="bi bi-play-circle me-2"></i>Enrol for KSL
                </button>
            </div>` : '';
            
        modalBody.innerHTML = `
            <img src="${service.image}" alt="${service.title}" class="service-detail-image mb-4">
            <p class="mb-4">${service.description}</p>
            <h5 class="mb-3">Key Features:</h5>
            <ul class="list-unstyled">
                ${service.features.map(feature => `<li class="mb-2"><i class="bi bi-check-circle-fill text-primary me-2"></i>${feature}</li>`).join('')}
            </ul>
            ${enrollButton}
        `;
    }
    
    const serviceModal = new bootstrap.Modal(document.getElementById('serviceModal'));
    serviceModal.show();
}

