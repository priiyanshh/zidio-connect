import React from 'react';

function JobCard({ job, onApply }) {
  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5 className="card-title">{job.title}</h5>
        <h6 className="card-subtitle mb-2 text-muted">{job.company} - {job.location}</h6>
        <p className="card-text">{job.description}</p>
        <p className="card-text"><strong>Type:</strong> {job.type}</p>
        <p className="card-text"><strong>Salary:</strong> ₹{job.salary}</p>
        {onApply && (
          <button className="btn btn-primary" onClick={() => onApply(job.id)}>
            Apply
          </button>
        )}
      </div>
    </div>
  );
}

export default JobCard;