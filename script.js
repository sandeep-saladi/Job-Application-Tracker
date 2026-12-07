// 1. Get all the HTML elements we need to work with
const jobForm = document.getElementById('job-form');
const jobList = document.getElementById('job-list');
const filterStatus = document.getElementById('filter-status');

const companyInput = document.getElementById('company');
const roleInput = document.getElementById('role');
const modelInput = document.getElementById('model');
const statusInput = document.getElementById('status');

const totalCount = document.getElementById('total-count');
const interviewCount = document.getElementById('interview-count');
const offerCount = document.getElementById('offer-count');

// 2. Load saved jobs from browser storage (localStorage)
function loadJobs() {
  const savedData = localStorage.getItem('jobApplications');

  if (savedData !== null) {
    return JSON.parse(savedData);
  } else {
    // Sample jobs to show the first time the page is opened
    return [
      { id: 1, company: 'GE Healthcare', role: 'Junior Software Engineer', model: 'Remote', status: 'Interview' },
      { id: 2, company: 'KPIT', role: 'Backend Python Developer', model: 'Remote', status: 'Applied' },
      { id: 3, company: 'HCL Tech', role: 'Fullstack Developer', model: 'Hybrid', status: 'Technical Test' }
    ];
  }
}

// Store our list of jobs in a variable
let jobs = loadJobs();

// Save the current jobs list to browser storage
function saveJobs() {
  const dataAsText = JSON.stringify(jobs);
  localStorage.setItem('jobApplications', dataAsText);
}

// 3. Update the three counter boxes at the top of the page
function updateStats() {
  let interviews = 0;
  let offers = 0;

  for (let i = 0; i < jobs.length; i++) {
    if (jobs[i].status === 'Interview') {
      interviews = interviews + 1;
    }
    if (jobs[i].status === 'Offer') {
      offers = offers + 1;
    }
  }

  totalCount.textContent = jobs.length;
  interviewCount.textContent = interviews;
  offerCount.textContent = offers;
}

// 4. Build the HTML card for a single job application
function createJobCard(job) {
  const card = document.createElement('div');
  card.className = 'job-card';

  // Left side: job role, company, and work model
  const jobInfo = document.createElement('div');
  jobInfo.className = 'job-info';

  const title = document.createElement('h3');
  title.textContent = job.role;

  const workModel = document.createElement('p');
  workModel.textContent = job.company + ' • ' + job.model;

  jobInfo.appendChild(title);
  jobInfo.appendChild(workModel);

  // Right side: status badge and remove button
  const jobActions = document.createElement('div');
  jobActions.className = 'job-actions';

  const statusSelect = document.createElement('select');
  statusSelect.className = 'status-select';

  const statusOptions = ['Applied', 'Interview', 'Technical Test', 'Offer', 'Rejected'];

  for (let i = 0; i < statusOptions.length; i++) {
    const option = document.createElement('option');
    option.value = statusOptions[i];
    option.textContent = statusOptions[i];
    statusSelect.appendChild(option);
  }

  statusSelect.value = job.status;

  statusSelect.addEventListener('change', function () {
    updateStatus(job.id, statusSelect.value);
  });

  const deleteButton = document.createElement('button');
  deleteButton.className = 'delete-btn';
  deleteButton.textContent = 'Remove';
  deleteButton.addEventListener('click', function () {
    deleteJob(job.id);
  });

  jobActions.appendChild(statusSelect);
  jobActions.appendChild(deleteButton);

  card.appendChild(jobInfo);
  card.appendChild(jobActions);

  return card;
}

// 5. Show the jobs on the page based on the selected filter
function showJobs() {
  const selectedStatus = filterStatus.value;

  // Clear the current list before drawing it again
  jobList.innerHTML = '';

  let shownCount = 0;

  for (let i = 0; i < jobs.length; i++) {
    const job = jobs[i];

    // Show the job if "All" is selected OR if its status matches the filter
    if (selectedStatus === 'All' || job.status === selectedStatus) {
      const card = createJobCard(job);
      jobList.appendChild(card);
      shownCount = shownCount + 1;
    }
  }

  // Show a helpful message if no jobs matched
  if (shownCount === 0) {
    const emptyText = document.createElement('p');
    emptyText.className = 'empty-message';
    emptyText.textContent = 'No job applications match this stage yet.';
    jobList.appendChild(emptyText);
  }

  updateStats();
}

// 6. Add a new job when the form is submitted
function addJob(event) {
  // Stop the page from refreshing when the form is submitted
  event.preventDefault();

  const newJob = {
    id: Date.now(), // Uses current timestamp as a unique ID
    company: companyInput.value,
    role: roleInput.value,
    model: modelInput.value,
    status: statusInput.value
  };

  // Put the new job at the top of the list
  jobs.unshift(newJob);

  saveJobs();
  showJobs();

  // Clear the form inputs for the next entry
  jobForm.reset();
}

// 7. Update a job's status when changed in the card dropdown
function updateStatus(id, newStatus) {
  for (let i = 0; i < jobs.length; i++) {
    if (jobs[i].id === id) {
      jobs[i].status = newStatus;
      break;
    }
  }

  saveJobs();
  showJobs();
}

// 8. Remove a job by its ID
function deleteJob(id) {
  for (let i = 0; i < jobs.length; i++) {
    if (jobs[i].id === id) {
      jobs.splice(i, 1); // Remove 1 item at index i
      break;
    }
  }

  saveJobs();
  showJobs();
}

// 9. Connect events and show the initial jobs when the page loads
jobForm.addEventListener('submit', addJob);
filterStatus.addEventListener('change', showJobs);

showJobs();
