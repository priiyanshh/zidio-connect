import React, { useEffect, useState } from 'react';
import { userAPI, jobAPI, applicationAPI } from '../services/api';

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalJobs: 0,
    totalApplications: 0,
    pendingApplications: 0,
    shortlistedApplications: 0,
    rejectedApplications: 0,
    students: 0,
    recruiters: 0,
    admins: 0,
  });

  useEffect(() => {
    loadAllData();
    // eslint-disable-next-line
  }, []);

  const loadAllData = async () => {
    // Load users
    const usersRes = await userAPI.getAll();
    setUsers(usersRes.data);

    // Load jobs
    const jobsRes = await jobAPI.getAllJobs();
    setJobs(jobsRes.data);

    // Load applications (make sure you have applicationAPI.getAll implemented)
    const appsRes = await applicationAPI.getAll ? await applicationAPI.getAll() : { data: [] };
    setApplications(appsRes.data);

    // Calculate stats
    setStats({
      totalUsers: usersRes.data.length,
      totalJobs: jobsRes.data.length,
      totalApplications: appsRes.data.length,
      pendingApplications: appsRes.data.filter(a => a.status === 'PENDING').length,
      shortlistedApplications: appsRes.data.filter(a => a.status === 'SHORTLISTED').length,
      rejectedApplications: appsRes.data.filter(a => a.status === 'REJECTED').length,
      students: usersRes.data.filter(u => u.role === 'STUDENT').length,
      recruiters: usersRes.data.filter(u => u.role === 'RECRUITER').length,
      admins: usersRes.data.filter(u => u.role === 'ADMIN').length,
    });
  };

  // User management
  const handleBlock = async (userId) => {
    await userAPI.blockUser(userId);
    loadAllData();
  };
  const handleUnblock = async (userId) => {
    await userAPI.unblockUser(userId);
    loadAllData();
  };
  const handleDeleteUser = async (userId, userName) => {
    if (window.confirm(`Delete user "${userName}"?`)) {
      await userAPI.deleteUser(userId);
      loadAllData();
    }
  };

  return (
    <div className="container mt-4">
      <h2>Admin Dashboard</h2>

      {/* System Analytics */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card text-center">
            <div className="card-body">
              <h5>Total Users</h5>
              <p className="display-6">{stats.totalUsers}</p>
              <small>Students: {stats.students} | Recruiters: {stats.recruiters} | Admins: {stats.admins}</small>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center">
            <div className="card-body">
              <h5>Total Jobs</h5>
              <p className="display-6">{stats.totalJobs}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center">
            <div className="card-body">
              <h5>Total Applications</h5>
              <p className="display-6">{stats.totalApplications}</p>
              <small>
                Pending: {stats.pendingApplications} | Shortlisted: {stats.shortlistedApplications} | Rejected: {stats.rejectedApplications}
              </small>
            </div>
          </div>
        </div>
      </div>

      {/* User Management */}
      <div className="card mb-4">
        <div className="card-header">
          <h5>User Management</h5>
        </div>
        <div className="card-body table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>
                    <span className={`badge bg-${user.blocked ? 'danger' : 'success'}`}>
                      {user.blocked ? 'Blocked' : 'Active'}
                    </span>
                  </td>
                  <td>
                    <div className="btn-group" role="group">
                      {user.blocked ? (
                        <button className="btn btn-success btn-sm" onClick={() => handleUnblock(user.id)}>Unblock</button>
                      ) : (
                        <button className="btn btn-warning btn-sm" onClick={() => handleBlock(user.id)}>Block</button>
                      )}
                      <button className="btn btn-danger btn-sm ms-1" onClick={() => handleDeleteUser(user.id, user.name)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Content Moderation - Job Listings (Read Only) */}
      <div className="card mb-4">
        <div className="card-header">
          <h5>Content Moderation (Job Listings)</h5>
        </div>
        <div className="card-body table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Title</th><th>Company</th><th>Location</th><th>Type</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map(job => (
                <tr key={job.id}>
                  <td>{job.title}</td>
                  <td>{job.company}</td>
                  <td>{job.location}</td>
                  <td>{job.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* You can add more analytics or moderation features below */}
    </div>
  );
}

export default AdminDashboard;