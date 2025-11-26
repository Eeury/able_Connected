// Client Freelance Jobs Page JavaScript

let postedJobs = JSON.parse(localStorage.getItem('clientPostedJobs')) || [];
let jobBidders = JSON.parse(localStorage.getItem('jobBidders')) || {};

document.addEventListener('DOMContentLoaded', function() {
    initializeClientFreelance();
    renderPostedJobs();
});

function initializeClientFreelance() {
    const postJobForm = document.getElementById('postJobForm');
    if (postJobForm) {
        postJobForm.addEventListener('submit', function(e) {
            e.preventDefault();
            createJobPosting();
        });
    }
}

function createJobPosting() {
    const jobTitle = document.getElementById('jobTitle').value;
    const jobCategory = document.getElementById('jobCategory').value;
    const jobDescription = document.getElementById('jobDescription').value;
    const jobPrice = document.getElementById('jobPrice').value;
    const jobTimeline = document.getElementById('jobTimeline').value;
    
    const newJob = {
        id: Date.now(),
        title: jobTitle,
        category: jobCategory,
        description: jobDescription,
        price: parseFloat(jobPrice),
        timeline: parseInt(jobTimeline),
        status: 'open',
        postedDate: new Date().toLocaleDateString(),
        bidders: []
    };
    
    postedJobs.push(newJob);
    localStorage.setItem('clientPostedJobs', JSON.stringify(postedJobs));
    
    // Also add to main jobs list for display on jobs.html
    if (typeof sampleJobs !== 'undefined') {
        sampleJobs.push({
            id: newJob.id,
            title: newJob.title,
            category: newJob.category,
            description: newJob.description,
            budget: `$${newJob.price}`,
            postedBy: 'You',
            postedDate: 'Just now'
        });
    }
    
    renderPostedJobs();
    document.getElementById('postJobForm').reset();
    alert('Job posted successfully!');
}

function renderPostedJobs() {
    const postedJobsList = document.getElementById('postedJobsList');
    if (!postedJobsList) return;
    
    // Load bidders from localStorage
    const jobBidders = JSON.parse(localStorage.getItem('jobBidders')) || {};
    
    // Update jobs with bidders
    postedJobs.forEach(job => {
        if (jobBidders[job.id]) {
            job.bidders = jobBidders[job.id];
        }
    });
    
    if (postedJobs.length === 0) {
        postedJobsList.innerHTML = '<div class="col-12"><div class="empty-state"><i class="bi bi-briefcase"></i><p>No jobs posted yet. Create your first job posting above!</p></div></div>';
        return;
    }
    
    postedJobsList.innerHTML = postedJobs.map(job => {
        const bidderCount = (job.bidders && job.bidders.length) || (jobBidders[job.id] && jobBidders[job.id].length) || 0;
        return `
        <div class="col-lg-6 mb-4">
            <div class="job-card">
                <div class="d-flex justify-content-between align-items-start mb-3">
                    <div class="flex-grow-1">
                        <h5 class="job-title">${job.title}</h5>
                        <span class="job-category">${job.category.charAt(0).toUpperCase() + job.category.slice(1)}</span>
                        <div class="mt-2">
                            <div class="job-budget">$${job.price}</div>
                            <small class="text-muted">Timeline: ${job.timeline} days</small>
                        </div>
                    </div>
                    <div class="text-end">
                        <span class="badge ${job.status === 'open' ? 'bg-success' : 'bg-secondary'}">${job.status.toUpperCase()}</span>
                    </div>
                </div>
                <p class="text-muted mb-3">${job.description}</p>
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <small class="text-muted">Posted: ${job.postedDate}</small>
                    <small class="text-muted">Bidders: ${bidderCount}</small>
                </div>
                <div class="d-flex gap-2 mb-2">
                    <button class="btn btn-sm btn-primary" onclick="viewBidders(${job.id})">
                        <i class="bi bi-people"></i> View Bidders (${bidderCount})
                    </button>
                </div>
                <div class="d-flex gap-2">
                    <div class="form-check form-check-inline">
                        <input class="form-check-input" type="radio" name="jobStatus${job.id}" id="open${job.id}" value="open" ${job.status === 'open' ? 'checked' : ''} onchange="updateJobStatus(${job.id}, 'open')">
                        <label class="form-check-label" for="open${job.id}">Open</label>
                    </div>
                    <div class="form-check form-check-inline">
                        <input class="form-check-input" type="radio" name="jobStatus${job.id}" id="closed${job.id}" value="closed" ${job.status === 'closed' ? 'checked' : ''} onchange="updateJobStatus(${job.id}, 'closed')">
                        <label class="form-check-label" for="closed${job.id}">Closed</label>
                    </div>
                </div>
            </div>
        </div>
    `;
    }).join('');
}

function updateJobStatus(jobId, status) {
    const job = postedJobs.find(j => j.id === jobId);
    if (!job) return;
    
    if (status === 'closed') {
        if (confirm('Are you sure you want to close this job? This will remove it from the job listings.')) {
            job.status = 'closed';
            // Remove from main jobs list
            if (typeof sampleJobs !== 'undefined') {
                const index = sampleJobs.findIndex(j => j.id === jobId);
                if (index > -1) {
                    sampleJobs.splice(index, 1);
                }
            }
            postedJobs = postedJobs.filter(j => j.id !== jobId);
            localStorage.setItem('clientPostedJobs', JSON.stringify(postedJobs));
            renderPostedJobs();
            alert('Job has been closed and removed from listings.');
        } else {
            // Reset radio button
            document.getElementById(`open${jobId}`).checked = true;
        }
    } else {
        job.status = 'open';
        localStorage.setItem('clientPostedJobs', JSON.stringify(postedJobs));
        renderPostedJobs();
    }
}

function viewBidders(jobId) {
    const job = postedJobs.find(j => j.id === jobId);
    if (!job) return;
    
    // Get bidders from localStorage
    const jobBidders = JSON.parse(localStorage.getItem('jobBidders')) || {};
    const bidders = jobBidders[jobId] || job.bidders || [];
    
    const modalTitle = document.getElementById('biddersModalTitle');
    const modalBody = document.getElementById('biddersModalBody');
    
    if (modalTitle) modalTitle.textContent = `Bidders for "${job.title}"`;
    
    if (bidders.length > 0) {
        modalBody.innerHTML = bidders.map((bidder, index) => `
            <div class="card mb-3">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start">
                        <div class="flex-grow-1">
                            <h6 class="mb-1">${bidder.name}</h6>
                            <p class="mb-1"><strong>Bid Amount:</strong> $${bidder.bidAmount}</p>
                            <p class="mb-1"><strong>Proposal:</strong> ${bidder.proposal}</p>
                            <p class="mb-1"><strong>Timeline:</strong> ${bidder.timeline} days</p>
                            <p class="mb-0 text-muted"><small>Submitted: ${bidder.submittedDate || 'Recently'}</small></p>
                        </div>
                        <button class="btn btn-sm btn-primary" onclick="startChatWithBidder('${bidder.name}', ${jobId})">
                            <i class="bi bi-chat"></i> Chat
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    } else {
        modalBody.innerHTML = '<div class="text-center py-4"><p class="text-muted">No bidders yet for this job.</p></div>';
    }
    
    const biddersModal = new bootstrap.Modal(document.getElementById('biddersModal'));
    biddersModal.show();
}

function startChatWithBidder(bidderName, jobId) {
    // Close bidders modal
    const biddersModal = bootstrap.Modal.getInstance(document.getElementById('biddersModal'));
    if (biddersModal) biddersModal.hide();
    
    // Open chat popup
    const chatPopup = document.getElementById('floatingChatPopup');
    const chatIcon = document.getElementById('floatingChatIcon');
    
    if (chatPopup && chatIcon) {
        chatPopup.classList.add('active');
        
        // Update chat header
        const userName = document.getElementById('chatUserNameMini');
        const userStatus = document.getElementById('chatUserStatusMini');
        if (userName) userName.textContent = bidderName;
        if (userStatus) userStatus.textContent = 'Online';
        
        // Show chat main area
        showChatMain();
        
        // Render initial message
        const messagesContainer = document.getElementById('chatMessagesMini');
        if (messagesContainer) {
            messagesContainer.innerHTML = `
                <div class="message received" style="margin-bottom: 10px; font-size: 0.85rem;">
                    <div>
                        <div class="message-bubble" style="padding: 8px 12px; font-size: 0.85rem;">Hello! I'm interested in discussing the job opportunity.</div>
                        <div class="message-time" style="font-size: 0.7rem; margin-top: 3px;">Just now</div>
                    </div>
                </div>
            `;
        }
        
        // Enable input
        const messageInput = document.getElementById('messageInputMini');
        const sendBtn = document.getElementById('sendBtnMini');
        if (messageInput) messageInput.disabled = false;
        if (sendBtn) sendBtn.disabled = false;
    }
}

function showChatMain() {
    const sidebar = document.getElementById('chatSidebarMini');
    const main = document.getElementById('chatMainMini');
    if (sidebar) sidebar.style.display = 'none';
    if (main) main.style.display = 'block';
}

