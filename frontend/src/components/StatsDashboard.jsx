import React from 'react';

const StatsDashboard = ({ stats }) => {
  const { total = 0, pending = 0, inProgress = 0, completed = 0 } = stats || {};

  return (
    <div className="stats-grid fade-in">
      <div className="stats-card stats-total">
        <div className="stats-icon-wrapper">
          <span>📋</span>
        </div>
        <div className="stats-info">
          <span className="stats-val">{total}</span>
          <span className="stats-label">Total Tasks</span>
        </div>
      </div>

      <div className="stats-card stats-pending">
        <div className="stats-icon-wrapper">
          <span>⏳</span>
        </div>
        <div className="stats-info">
          <span className="stats-val">{pending}</span>
          <span className="stats-label">Pending</span>
        </div>
      </div>

      <div className="stats-card stats-inprogress">
        <div className="stats-icon-wrapper">
          <span>⚡</span>
        </div>
        <div className="stats-info">
          <span className="stats-val">{inProgress}</span>
          <span className="stats-label">In Progress</span>
        </div>
      </div>

      <div className="stats-card stats-completed">
        <div className="stats-icon-wrapper">
          <span>✅</span>
        </div>
        <div className="stats-info">
          <span className="stats-val">{completed}</span>
          <span className="stats-label">Completed</span>
        </div>
      </div>
    </div>
  );
};

export default StatsDashboard;
