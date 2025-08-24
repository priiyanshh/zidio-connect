import React, { useEffect, useState } from 'react';
import { jobAPI, applicationAPI, userAPI } from '../services/api';

function StudentDashboard() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    education: '',
    skills: '',
    resumeUrl: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('ALL');

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    setUser(userData);
    if (userData) {
      loadJobs();
      loadApplications(userData.id);
      loadProfile(userData.id);
    }
  }, []);

  const loadJobs = async () => {
    try {
      const response = await jobAPI.getAllJobs();
      setJobs(response.data);
    } catch (error) {
      console.error('Error loading jobs:', error);
    }
  };

  const loadApplications = async (studentId) => {
    try {
      const response = await applicationAPI.getApplicationsByStudent(studentId);
      setApplications(response.data);
    } catch (error) {
      console.error('Error loading applications:', error);
    }
  };

  const loadProfile = async (userId) => {
    try {
      const response = await userAPI.getById(userId);
      setProfile(response.data);
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const handleApply = async (jobId) => {
    if (!user) return;
    try {
      await applicationAPI.applyForJob({
        job: { id: jobId },
        student: { id: user.id },
        status: "PENDING"
      });
      alert('Applied successfully!');
      loadApplications(user.id);
    } catch (error) {
      alert('Already applied or error occurred.');
    }
  };

  const handleResumeUpload = (event) => {
    const file = event.target.files[0];
    setProfile({ ...profile, resumeUrl: file.name });
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'ALL' || job.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="container mt-4">
      <div className="row">
        {/* Profile Section */}
        <div className="col-md-4">
          <div className="card">
            <div className="card-header">
              <h5>Profile Management</h5>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={profile.name}
                  onChange={(e) => setProfile({...profile, name: e.target.value})}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={profile.email}
                  readOnly
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Phone</label>
                <input
                  type="text"
                  className="form-control"
                  value={profile.phone}
                  onChange={(e) => setProfile({...profile, phone: e.target.value})}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Education</label>
                <textarea
                  className="form-control"
                  value={profile.education}
                  onChange={(e) => setProfile({...profile, education: e.target.value})}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Skills</label>
                <textarea
                  className="form-control"
                  value={profile.skills}
                  onChange={(e) => setProfile({...profile, skills: e.target.value})}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Resume Upload</label>
                <input
                  type="file"
                  className="form-control"
                  accept=".pdf,.doc,.docx"
                  onChange={handleResumeUpload}
                />
                {profile.resumeUrl && (
                  <small className="text-muted">Current: {profile.resumeUrl}</small>
                )}
              </div>
              <button className="btn btn-primary">Update Profile</button>
            </div>
          </div>

          {/* Application Status Tracking */}
          <div className="card mt-3">
            <div className="card-header">
              <h5>Application Status</h5>
            </div>
            <div className="card-body">
              {applications.length === 0 ? (
                <p>No applications yet.</p>
              ) : (
                <div className="list-group">
                  {applications.map(app => (
                    <div key={app.id} className="list-group-item">
                      <h6>{app.job?.title}</h6>
                      <span className={`badge bg-${
                        app.status === 'PENDING' ? 'warning' :
                        app.status === 'SHORTLISTED' ? 'success' :
                        app.status === 'REJECTED' ? 'danger' : 'primary'
                      }`}>
                        {app.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Jobs Section */}
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h5>Available Jobs & Internships</h5>
            </div>
            <div className="card-body">
              {/* Search and Filter */}
              <div className="row mb-3">
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search jobs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="col-md-6">
                  <select
                    className="form-select"
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                  >
                    <option value="ALL">All Types</option>
                    <option value="INTERNSHIP">Internship</option>
                    <option value="FULL_TIME">Full Time</option>
                    <option value="PART_TIME">Part Time</option>
                  </select>
                </div>
              </div>

              {/* Jobs List */}
              {filteredJobs.length === 0 ? (
                <p>No jobs available.</p>
              ) : (
                filteredJobs.map(job => {
                  // Check if already applied
                  const alreadyApplied = applications.some(app => app.job?.id === job.id);

                  return (
                    <div key={job.id} className="card mb-3">
                      <div className="card-body">
                        <h5 className="card-title">{job.title}</h5>
                        <h6 className="card-subtitle mb-2 text-muted">
                          {job.company} - {job.location}
                        </h6>
                        <p className="card-text">{job.description}</p>
                        <div className="row">
                          <div className="col-md-6">
                            <strong>Type:</strong> {job.type}
                          </div>
                          <div className="col-md-6">
                            <strong>Salary:</strong> ₹{job.salary}
                          </div>
                        </div>
                        <div className="mt-2">
                          {alreadyApplied ? (
                            <button
                              className="btn btn-success btn-sm"
                              disabled
                            >
                              ✓ Applied
                            </button>
                          ) : (
                            <button
                              className="btn btn-primary btn-sm"
                              onClick={() => handleApply(job.id)}
                            >
                              Apply
                            </button>
                          )}
                          <button className="btn btn-outline-primary btn-sm ms-2">
                            Bookmark
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;