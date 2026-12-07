const jobForm = document.getElementById('job-form');
const jobList = document.getElementById('job-list');
const filterStatus = document.getElementById('filter-status');

// Load saved jobs or initialize with sample entries
let jobs = JSON.parse(localStorage.getItem('jobApplications')) || [
  { id: 1, company: 'GE Healthcare', role: 'Junior Software Engineer', model: 'Remote', status: 'Interview' },
  { id: 2, company: 'KPIT', role: 'Backend Python Developer', model: 'Remote', status: 'Applied' },
  { id: 3, company: 'HCL Tech', role: 'Fullstack Developer', model: 'Hybrid', status: 'Technical Test' }
];

function saveJobs() {
  localStorage.setItem('jobApplications', JSON.stringify(jobs));
}

function updateStats() {
  document.getElementById('total-count').textContent = jobs.length;
  document.getElementById('interview-count').textContent = jobs.filter(j => j.status === 'Interview').length;
  document.getElementById('offer-count').textContent = jobs.filter(j => j.status === 'Offer').length;
}

function renderJobs() {
  const filter = filterStatus.value;
  jobList.innerHTML = '';

  const filteredJobs = filter === 'All' ? jobs : jobs.filter(job => job.status === filter);

  filteredJobs.forEach(job => {
    const card = document.createElement('div');
    card.className = 'job-card';
    card.innerHTML = `
      <div class="job-info">
        <h3>${job.role} — ${job.company}</h3>
        <p>Work Model: ${job.model}</p>
      </div>
      <div class="job-actions">
        <span class="badge">${job.status}</span>
        <button class="delete-btn" onclick="deleteJob(${job.id})">Remove</button>
      </div>
    `;
    jobList.appendChild(card);
  });

  updateStats();
}

jobForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const newJob = {
    id: Date.now(),
    company: document.getElementById('company').value,
    role: document.getElementById('role').value,
    model: document.getElementById('model').value,
    status: document.getElementById('status').value
  };

  jobs.unshift(newJob);
  saveJobs();
  renderJobs();
  jobForm.reset();
});

function deleteJob(id) {
  jobs = jobs.filter(job => job.id !== id);
  saveJobs();
  renderJobs();
}

filterStatus.addEventListener('change', renderJobs);

// Initial render
renderJobs();
