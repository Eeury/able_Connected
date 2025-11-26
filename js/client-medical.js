// Client Medical Services Page JavaScript

let postedMedicalServices = JSON.parse(localStorage.getItem('clientPostedMedical')) || [];

document.addEventListener('DOMContentLoaded', function() {
    initializeClientMedical();
    renderPostedMedical();
});

function initializeClientMedical() {
    const postMedicalForm = document.getElementById('postMedicalForm');
    if (postMedicalForm) {
        postMedicalForm.addEventListener('submit', function(e) {
            e.preventDefault();
            createMedicalPosting();
        });
    }
}

function createMedicalPosting() {
    const medicalTitle = document.getElementById('medicalTitle').value;
    const medicalDescription = document.getElementById('medicalDescription').value;
    const medicalPrice = document.getElementById('medicalPrice').value;
    const medicalTimeline = document.getElementById('medicalTimeline').value;
    const medicalLocation = document.getElementById('medicalLocation').value;
    
    const newService = {
        id: Date.now(),
        title: medicalTitle,
        specialty: 'Medical Service',
        description: medicalDescription,
        price: parseFloat(medicalPrice),
        duration: parseInt(medicalTimeline),
        location: medicalLocation,
        status: 'open',
        postedDate: new Date().toLocaleDateString()
    };
    
    postedMedicalServices.push(newService);
    localStorage.setItem('clientPostedMedical', JSON.stringify(postedMedicalServices));
    
    // Also add to main medical professionals list for display on medical.html
    if (typeof sampleMedicalProfessionals !== 'undefined') {
        sampleMedicalProfessionals.push({
            id: newService.id,
            name: medicalTitle,
            specialty: 'Medical Service',
            type: 'medical',
            experience: 'New',
            rating: 0,
            location: medicalLocation,
            availability: 'Available',
            price: medicalPrice,
            duration: medicalTimeline
        });
    }
    
    renderPostedMedical();
    document.getElementById('postMedicalForm').reset();
    alert('Medical service posted successfully!');
}

function renderPostedMedical() {
    const postedMedicalList = document.getElementById('postedMedicalList');
    if (!postedMedicalList) return;
    
    if (postedMedicalServices.length === 0) {
        postedMedicalList.innerHTML = '<div class="col-12"><div class="empty-state"><i class="bi bi-heart-pulse"></i><p>No medical services posted yet. Create your first service listing above!</p></div></div>';
        return;
    }
    
    postedMedicalList.innerHTML = postedMedicalServices.map(service => `
        <div class="col-lg-6 mb-4">
            <div class="medical-card">
                <div class="d-flex justify-content-between align-items-start mb-3">
                    <div class="flex-grow-1">
                        <h5 class="medical-name">${service.title}</h5>
                        <p class="medical-specialty">${service.specialty}</p>
                    </div>
                    <div class="text-end">
                        <span class="badge ${service.status === 'open' ? 'bg-success' : 'bg-secondary'}">${service.status.toUpperCase()}</span>
                    </div>
                </div>
                <p class="text-muted mb-3">${service.description}</p>
                <div class="mb-3">
                    <div class="d-flex justify-content-between mb-2">
                        <strong>Price:</strong> <span>$${service.price}</span>
                    </div>
                    <div class="d-flex justify-content-between mb-2">
                        <strong>Session Duration:</strong> <span>${service.duration}</span>
                    </div>
                    <div class="d-flex justify-content-between">
                        <strong>Location:</strong> <span>${service.location}</span>
                    </div>
                </div>
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <small class="text-muted">Posted: ${service.postedDate}</small>
                </div>
                <div class="d-flex gap-2">
                    <div class="form-check form-check-inline">
                        <input class="form-check-input" type="radio" name="medicalStatus${service.id}" id="openMedical${service.id}" value="open" ${service.status === 'open' ? 'checked' : ''} onchange="updateMedicalStatus(${service.id}, 'open')">
                        <label class="form-check-label" for="openMedical${service.id}">Open</label>
                    </div>
                    <div class="form-check form-check-inline">
                        <input class="form-check-input" type="radio" name="medicalStatus${service.id}" id="closedMedical${service.id}" value="closed" ${service.status === 'closed' ? 'checked' : ''} onchange="updateMedicalStatus(${service.id}, 'closed')">
                        <label class="form-check-label" for="closedMedical${service.id}">Closed</label>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function updateMedicalStatus(serviceId, status) {
    const service = postedMedicalServices.find(s => s.id === serviceId);
    if (!service) return;
    
    if (status === 'closed') {
        if (confirm('Are you sure you want to close this service? This will remove it from the listings.')) {
            service.status = 'closed';
            // Remove from main medical list
            if (typeof sampleMedicalProfessionals !== 'undefined') {
                const index = sampleMedicalProfessionals.findIndex(s => s.id === serviceId);
                if (index > -1) {
                    sampleMedicalProfessionals.splice(index, 1);
                }
            }
            postedMedicalServices = postedMedicalServices.filter(s => s.id !== serviceId);
            localStorage.setItem('clientPostedMedical', JSON.stringify(postedMedicalServices));
            renderPostedMedical();
            alert('Service has been closed and removed from listings.');
        } else {
            // Reset radio button
            document.getElementById(`openMedical${serviceId}`).checked = true;
        }
    } else {
        service.status = 'open';
        localStorage.setItem('clientPostedMedical', JSON.stringify(postedMedicalServices));
        renderPostedMedical();
    }
}

