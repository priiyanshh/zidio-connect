import React, { useEffect, useState } from 'react';
import { jobAPI, applicationAPI } from '../services/api';

function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applications, setApplications] = useState([]);
  const [user, setUser] = useState(null);
  const [showJobForm, setShowJobForm] = useState(false);
  const [jobForm, setJobForm] = useState({
    title: '',
    company: '',
    location: '',
    description: '',
    type: 'INTERNSHIP',
    requirements: '',
    salary: ''
  });

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    setUser(userData);
    if (userData) {
      jobAPI.getJobsByRecruiter(userData.id).then(res => setJobs(res.data));
    }
  }, []);

  const handleJobFormChange = (e) => {
    setJobForm({ ...jobForm, [e.target.name]: e.target.value });
  };

  const handlePostJob = async (e) => {
    e.preventDefault();
    if (!user) return;
    try {
      await jobAPI.createJob({ ...jobForm, recruiter: { id: user.id } });
      alert('Job posted successfully!');
      setJobForm({
        title: '',
        company: '',
        location: '',
        description: '',
        type: 'INTERNSHIP',
        requirements: '',
        salary: ''
      });
      setShowJobForm(false);
      // Reload jobs
      jobAPI.getJobsByRecruiter(user.id).then(res => setJobs(res.data));
    } catch (error) {
      alert('Error posting job.');
    }
  };

  const handleViewApplications = async (jobId) => {
    setSelectedJob(jobId);
    const res = await applicationAPI.getApplicationsByJob(jobId);
    setApplications(res.data);
  };

  const handleStatusChange = async (appId, status) => {
    await applicationAPI.updateStatus(appId, status);
    if (selectedJob) {
      const res = await applicationAPI.getApplicationsByJob(selectedJob);
      setApplications(res.data);
    }
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Recruiter Dashboard</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setShowJobForm(!showJobForm)}
        >
          {showJobForm ? 'Cancel' : 'Post New Job'}
        </button>
      </div>

      {/* Job Posting Form */}
      {showJobForm && (
        <div className="card mb-4">
          <div className="card-header">
            <h5>Post New Job/Internship</h5>
          </div>
          <div className="card-body">
            <form onSubmit={handlePostJob}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Job Title</label>
                  <input
                    type="text"
                    className="form-control"
                    name="title"
                    value={jobForm.title}
                    onChange={handleJobFormChange}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Company</label>
                  <input
                    type="text"
                    className="form-control"
                    name="company"
                    value={jobForm.company}
                    onChange={handleJobFormChange}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Location</label>
                  <input
                    type="text"
                    className="form-control"
                    name="location"
                    value={jobForm.location}
                    onChange={handleJobFormChange}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Job Type</label>
                  <select
                    className="form-select"
                    name="type"
                    value={jobForm.type}
                    onChange={handleJobFormChange}
                  >
                    <option value="INTERNSHIP">Internship</option>
                    <option value="FULL_TIME">Full Time</option>
                    <option value="PART_TIME">Part Time</option>
                  </select>
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Salary (₹)</label>
                  <input
                    type="number"
                    className="form-control"
                    name="salary"
                    value={jobForm.salary}
                    onChange={handleJobFormChange}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Requirements</label>
                  <input
                    type="text"
                    className="form-control"
                    name="requirements"
                    value={jobForm.requirements}
                    onChange={handleJobFormChange}
                    required
                  />
                </div>
                <div className="col-12 mb-3">
                  <label className="form-label">Job Description</label>
                  <textarea
                    className="form-control"
                    name="description"
                    rows="4"
                    value={jobForm.description}
                    onChange={handleJobFormChange}
                    required
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-success">Post Job</button>
            </form>
          </div>
        </div>
      )}

      {/* Posted Jobs List */}
      <div className="card">
        <div className="card-header">
          <h5>Your Posted Jobs</h5>
        </div>
        <div className="card-body">
          {jobs.length === 0 ? (
            <p>No jobs posted yet.</p>
          ) : (
            <div className="list-group">
              {jobs.map(job => (
                <div key={job.id} className="list-group-item">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="mb-1">{job.title}</h6>
                      <p className="mb-1">{job.company} - {job.location}</p>
                      <small className="text-muted">
                        Type: {job.type} | Salary: ₹{job.salary}
                      </small>
                    </div>
                    <button 
                      className="btn btn-primary btn-sm"
                      onClick={() => handleViewApplications(job.id)}
                    >
                      View Applications
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Applications for Selected Job */}
      {selectedJob && (
        <div className="card mt-4">
          <div className="card-header">
            <h5>Applications for Job ID: {selectedJob}</h5>
          </div>
          <div className="card-body">
            {applications.length === 0 ? (
              <p>No applications yet.</p>
            ) : (
              <div className="list-group">
                {applications.map(app => (
                  <div key={app.id} className="list-group-item">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h6 className="mb-1">{app.student?.name}</h6>
                        <p className="mb-1">{app.student?.email}</p>
                        <span className={`badge bg-${
                          app.status === 'PENDING' ? 'warning' :
                          app.status === 'SHORTLISTED' ? 'success' :
                          app.status === 'REJECTED' ? 'danger' : 'primary'
                        }`}>
                          {app.status}
                        </span>
                      </div>
                      <div>
                        {app.status === 'PENDING' && (
                          <>
                            <button 
                              className="btn btn-success btn-sm me-2" 
                              onClick={() => handleStatusChange(app.id, 'SHORTLISTED')}
                            >
                              Shortlist
                            </button>
                            <button 
                              className="btn btn-danger btn-sm" 
                              onClick={() => handleStatusChange(app.id, 'REJECTED')}
                            >
                              Reject
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default RecruiterDashboard;