import React, { useState } from 'react';
import { taskService } from '../services/api';

const AddTask = ({ onTaskAdded, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Pending');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [validationErrors, setValidationErrors] = useState({});

  const validateForm = () => {
    const errors = {};
    if (!title.trim()) {
      errors.title = 'Task title is required';
    }
    if (!description.trim()) {
      errors.description = 'Task description is required';
    } else if (description.trim().length < 20) {
      errors.description = `Description must be at least 20 characters (current: ${description.trim().length})`;
    }
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setError('');
      setLoading(true);
      await taskService.createTask({ title, description, status });
      onTaskAdded();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to create task. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in" style={{ maxWidth: '600px', margin: '2rem auto' }}>
      <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h2>Create New Task</h2>
        <button className="btn btn-outline" onClick={onCancel} disabled={loading}>
          ← Back to Dashboard
        </button>
      </div>

      <div className="form-card" style={{ maxWidth: '100%', margin: 0, padding: '2rem' }}>
        {error && (
          <div className="error-banner">
            <span>{error}</span>
            <button className="error-close" onClick={() => setError('')}>×</button>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="task-title">Task Title</label>
            <input
              id="task-title"
              type="text"
              className="form-control"
              placeholder="e.g. Implement JWT Authentication"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (validationErrors.title) {
                  setValidationErrors(prev => ({ ...prev, title: null }));
                }
              }}
              disabled={loading}
            />
            {validationErrors.title && (
              <span className="form-error">{validationErrors.title}</span>
            )}
          </div>

          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <label className="form-label" htmlFor="task-desc">Description</label>
              <span style={{ fontSize: '0.8rem', color: description.length >= 20 ? 'var(--color-success)' : 'var(--text-muted)' }}>
                {description.length}/20 chars min
              </span>
            </div>
            <textarea
              id="task-desc"
              className="form-control"
              rows="5"
              placeholder="Provide a detailed description of the task requirements (min 20 characters)..."
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (validationErrors.description) {
                  setValidationErrors(prev => ({ ...prev, description: null }));
                }
              }}
              disabled={loading}
            />
            {validationErrors.description && (
              <span className="form-error">{validationErrors.description}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="task-status">Initial Status</label>
            <select
              id="task-status"
              className="filter-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              disabled={loading}
              style={{ width: '100%' }}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ flex: 1 }}
              onClick={onCancel}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              style={{ flex: 2 }}
              disabled={loading}
            >
              {loading ? 'Creating...' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTask;
