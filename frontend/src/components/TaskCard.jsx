import React from 'react';

const TaskCard = ({ task, onUpdateStatus, onDelete }) => {
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Completed':
        return 'badge badge-completed';
      case 'In Progress':
        return 'badge badge-inprogress';
      default:
        return 'badge badge-pending';
    }
  };

  return (
    <div className="task-card fade-in">
      <div>
        <div className="task-card-header">
          <h3 className="task-title">{task.title}</h3>
          <span className={getStatusBadgeClass(task.status)}>
            {task.status}
          </span>
        </div>
        <p className="task-desc">{task.description}</p>
      </div>

      <div className="task-card-footer">
        <span className="task-date" title={`Created at ${new Date(task.createdAt).toLocaleString()}`}>
          📅 {formatDate(task.createdAt)}
        </span>

        <div className="task-actions">
          {/* Status quick select dropdown */}
          <select
            className="filter-select"
            style={{ padding: '0.35rem 0.5rem', fontSize: '0.85rem' }}
            value={task.status}
            onChange={(e) => onUpdateStatus(task.id, e.target.value)}
            title="Change status"
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          {task.status !== 'Completed' && (
            <button
              className="btn btn-success btn-icon"
              onClick={() => onUpdateStatus(task.id, 'Completed')}
              title="Mark as Completed"
              style={{ padding: '0.35rem 0.5rem', borderRadius: 'var(--radius-sm)' }}
            >
              ✓
            </button>
          )}

          <button
            className="btn btn-danger btn-icon"
            onClick={() => {
              if (window.confirm('Are you sure you want to delete this task?')) {
                onDelete(task.id);
              }
            }}
            title="Delete Task"
            style={{ padding: '0.35rem 0.5rem', borderRadius: 'var(--radius-sm)' }}
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
