// Jobs Page JavaScript

document.addEventListener('DOMContentLoaded', function () {
    // checkPageAccess removed - handled globally in common.js

    function initializeJobsPage() {
        loadJobsFromBackend();

        // Search functionality
        const searchInput = document.getElementById('jobSearch');
        const categorySelect = document.getElementById('jobCategory');

        if (searchInput) {
            searchInput.addEventListener('input', function () {
                filterJobs();
            });
        }

        if (categorySelect) {
            categorySelect.addEventListener('change', function () {
                filterJobs();
            });
        }

        // Bid submission
        const bidForm = document.getElementById('bidForm');
        if (bidForm) {
            bidForm.addEventListener('submit', function (e) {
                e.preventDefault();
                submitBid();
            });
        }

        // File upload functionality
        initializeFileUpload();
    }

    async function loadJobsFromBackend() {
        try {
            // Fetch jobs from backend API
            const jobs = await apiCall(API_ENDPOINTS.jobs, 'GET', null, true);

            if (jobs && Array.isArray(jobs)) {
                // Transform backend response to match frontend format
                const transformedJobs = jobs.map(job => ({
                    id: job.id,
                    title: job.title,
                    category: job.category,
                    description: job.description,
                    budget: `$${job.budget}`,
                    postedBy: job.posted_by?.username || 'Client',
                    postedDate: new Date(job.created_at).toLocaleDateString()
                }));

                renderJobs(transformedJobs);
            }
        } catch (error) {
            console.error('Error loading jobs from backend:', error);
            // Fallback to localStorage if API fails
            const clientPostedJobs = JSON.parse(localStorage.getItem('clientPostedJobs')) || [];
            const clientJobs = clientPostedJobs.filter(job => job.status === 'open').map(job => ({
                id: job.id,
                title: job.title,
                category: job.category,
                description: job.description,
                budget: `$${job.price}`,
                postedBy: 'Client',
                postedDate: job.postedDate
            }));
            const allJobs = [...sampleJobs, ...clientJobs];
            renderJobs(allJobs);
        }
    }

    function renderJobs(jobs) {
        const jobsList = document.getElementById('jobsList');
        if (!jobsList) return;

        if (jobs.length === 0) {
            jobsList.innerHTML = '<div class="col-12"><div class="empty-state"><i class="bi bi-briefcase"></i><p>No jobs found. Try adjusting your search criteria.</p></div></div>';
            return;
        }

        jobsList.innerHTML = jobs.map(job => `
        <div class="col-lg-6 mb-4">
            <div class="job-card" onclick="showJobDetails(${job.id})">
                <div class="d-flex justify-content-between align-items-start mb-3">
                    <div>
                        <h5 class="job-title">${job.title}</h5>
                        <span class="job-category">${job.category.charAt(0).toUpperCase() + job.category.slice(1)}</span>
                    </div>
                    <div class="text-end">
                        <div class="job-budget">${job.budget}</div>
                    </div>
                </div>
                <p class="text-muted mb-3">${job.description}</p>
                <div class="d-flex justify-content-between align-items-center">
                    <small class="text-muted">Posted by ${job.postedBy}</small>
                    <small class="text-muted">${job.postedDate}</small>
                </div>
            </div>
        </div>
    `).join('');
    }

    function filterJobs() {
        const searchTerm = document.getElementById('jobSearch').value.toLowerCase();
        const category = document.getElementById('jobCategory').value;

        // Load client-posted jobs
        const clientPostedJobs = JSON.parse(localStorage.getItem('clientPostedJobs')) || [];
        const clientJobs = clientPostedJobs.filter(job => job.status === 'open').map(job => ({
            id: job.id,
            title: job.title,
            category: job.category,
            description: job.description,
            budget: `$${job.price}`,
            postedBy: 'Client',
            postedDate: job.postedDate
        }));

        const allJobs = [...sampleJobs, ...clientJobs];

        let filtered = allJobs.filter(job => {
            const matchesSearch = job.title.toLowerCase().includes(searchTerm) ||
                job.description.toLowerCase().includes(searchTerm);
            const matchesCategory = !category || job.category === category;
            return matchesSearch && matchesCategory;
        });

        renderJobs(filtered);
    }

    let currentJobId = null;

    function showJobDetails(jobId) {
        const job = sampleJobs.find(j => j.id === jobId);
        if (!job) return;

        currentJobId = jobId;

        const modalTitle = document.getElementById('jobModalTitle');
        const modalBody = document.getElementById('jobModalBody');

        if (modalTitle) modalTitle.textContent = job.title;
        if (modalBody) {
            modalBody.innerHTML = `
            <div class="mb-3">
                <span class="job-category">${job.category.charAt(0).toUpperCase() + job.category.slice(1)}</span>
            </div>
            <p class="mb-3">${job.description}</p>
            <div class="mb-3">
                <strong>Budget:</strong> ${job.budget}
            </div>
            <div class="mb-3">
                <strong>Posted by:</strong> ${job.postedBy}
            </div>
            <div>
                <strong>Posted:</strong> ${job.postedDate}
            </div>
        `;
        }

        const jobModal = new bootstrap.Modal(document.getElementById('jobModal'));
        jobModal.show();

        // Set up bid button
        const bidBtn = document.getElementById('submitBidBtn');
        if (bidBtn) {
            bidBtn.onclick = function () {
                jobModal.hide();
                const bidModal = new bootstrap.Modal(document.getElementById('bidModal'));
                bidModal.show();
            };
        }
    }

    function submitBid() {
        if (!currentJobId) return;

        const bidAmount = document.getElementById('bidAmount').value;
        const bidMessage = document.getElementById('bidMessage').value;
        const bidTimeline = document.getElementById('bidTimeline').value;

        // Get or create job bidders storage
        let jobBidders = JSON.parse(localStorage.getItem('jobBidders')) || {};

        // Initialize bidders array for this job if it doesn't exist
        if (!jobBidders[currentJobId]) {
            jobBidders[currentJobId] = [];
        }

        // Add new bid
        const newBid = {
            name: 'PWD User', // In real app, this would come from logged-in user
            bidAmount: parseFloat(bidAmount),
            proposal: bidMessage,
            timeline: parseInt(bidTimeline),
            submittedDate: new Date().toLocaleDateString()
        };

        jobBidders[currentJobId].push(newBid);
        localStorage.setItem('jobBidders', JSON.stringify(jobBidders));

        // Also update the posted jobs list if it exists
        let postedJobs = JSON.parse(localStorage.getItem('clientPostedJobs')) || [];
        const job = postedJobs.find(j => j.id === currentJobId);
        if (job) {
            if (!job.bidders) job.bidders = [];
            job.bidders.push(newBid);
            localStorage.setItem('clientPostedJobs', JSON.stringify(postedJobs));
        }

        alert('Bid submitted successfully! The client will review your proposal.');
        const bidModal = bootstrap.Modal.getInstance(document.getElementById('bidModal'));
        if (bidModal) bidModal.hide();

        // Reset form
        document.getElementById('bidForm').reset();
        resetFileUpload();
        currentJobId = null;
    }

    // File upload functionality
    function initializeFileUpload() {
        const fileInput = document.getElementById('bidAttachment');
        const fileUploadWrapper = document.querySelector('.file-upload-wrapper');
        const fileUploadDisplay = document.getElementById('fileUploadDisplay');

        if (!fileInput || !fileUploadWrapper || !fileUploadDisplay) return;

        // File input change event
        fileInput.addEventListener('change', function (e) {
            handleFileSelect(e.target.files[0]);
        });

        // Drag and drop events
        fileUploadWrapper.addEventListener('dragover', function (e) {
            e.preventDefault();
            fileUploadWrapper.classList.add('dragover');
        });

        fileUploadWrapper.addEventListener('dragleave', function (e) {
            e.preventDefault();
            fileUploadWrapper.classList.remove('dragover');
        });

        fileUploadWrapper.addEventListener('drop', function (e) {
            e.preventDefault();
            fileUploadWrapper.classList.remove('dragover');

            const files = e.dataTransfer.files;
            if (files.length > 0) {
                handleFileSelect(files[0]);
            }
        });
    }

    function handleFileSelect(file) {
        const fileUploadDisplay = document.getElementById('fileUploadDisplay');
        const fileUploadWrapper = document.querySelector('.file-upload-wrapper');

        if (!file) return;

        // Validate file size (10MB limit)
        const maxSize = 10 * 1024 * 1024; // 10MB in bytes
        if (file.size > maxSize) {
            alert('File size must be less than 10MB');
            return;
        }

        // Validate file type
        const allowedTypes = [
            'application/pdf',
            'image/jpeg',
            'image/jpg',
            'image/png',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        ];

        if (!allowedTypes.includes(file.type)) {
            alert('Please select a PDF, image, or document file');
            return;
        }

        // Display selected file
        fileUploadWrapper.classList.add('file-selected');

        const fileIcon = getFileIcon(file.type);
        const fileSize = formatFileSize(file.size);

        fileUploadDisplay.innerHTML = `
        <div class="file-info">
            <i class="bi ${fileIcon}"></i>
            <div>
                <div>${file.name}</div>
                <small>${fileSize}</small>
            </div>
            <button type="button" class="file-remove" onclick="removeFile()">
                <i class="bi bi-x-circle-fill"></i>
            </button>
        </div>
    `;
    }

    function getFileIcon(fileType) {
        if (fileType === 'application/pdf') return 'bi-file-earmark-pdf';
        if (fileType.startsWith('image/')) return 'bi-file-earmark-image';
        if (fileType.includes('word')) return 'bi-file-earmark-word';
        return 'bi-file-earmark';
    }

    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    function removeFile() {
        const fileInput = document.getElementById('bidAttachment');
        const fileUploadDisplay = document.getElementById('fileUploadDisplay');
        const fileUploadWrapper = document.querySelector('.file-upload-wrapper');

        fileInput.value = '';
        fileUploadWrapper.classList.remove('file-selected');

        fileUploadDisplay.innerHTML = `
        <div class="file-upload-placeholder">
            <i class="bi bi-cloud-upload"></i>
            <span>Choose file or drag & drop</span>
            <small>PDF, Images, or Documents (Max 10MB)</small>
        </div>
    `;
    }

    function resetFileUpload() {
        removeFile();
    }

