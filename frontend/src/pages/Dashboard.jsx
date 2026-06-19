import React, { useState, useEffect, useCallback } from 'react';
import StatsDashboard from '../components/StatsDashboard';
import TaskCard from '../components/TaskCard';
import { taskService } from '../services/api';

const Dashboard = ({ onNavigateToAddTask }) => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, completed: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filtering, Sorting and Pagination state
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('created_at');
  const [sortOrder, setSortOrder] = useState('DESC');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalTasks, setTotalTasks] = useState(0);

  // Fetch Stats and Tasks
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      // Fetch Stats
      const statsData = await taskService.getStats();
      setStats(statsData);

      // Fetch Tasks with query parameters
      const tasksData = await taskService.getTasks({
        status: statusFilter,
        search: search.trim() || undefined,
        sortBy,
        sortOrder,
        page,
        limit: 6 // 6 items per page fits grid nicely
      });

      setTasks(tasksData.tasks);
      setTotalPages(tasksData.totalPages || 1);
      setTotalTasks(tasksData.totalTasks || 0);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch tasks data. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search, sortBy, sortOrder, page]);

  useEffect(() => {
    // Debouncing search to prevent excessive API calls
    const delayDebounceFn = setTimeout(() => {
      fetchData();
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [search, statusFilter, sortBy, sortOrder, page, fetchData]);

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      setError('');
      await taskService.updateTask(id, { status: newStatus });
      fetchData(); // Reload list and statistics
    } catch (err) {
      console.error(err);
      setError('Failed to update task status.');
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      setError('');
      await taskService.deleteTask(id);
      
      // If we are deleting the last item on a page, drop to previous page
      if (tasks.length === 1 && page > 1) {
        setPage(prev => prev - 1);
      } else {
        fetchData();
      }
    } catch (err) {
      console.error(err);
      setError('Failed to delete task.');
    }
  };

  const handleStatusFilterChange = (status) => {
    setStatusFilter(status);
    setPage(1); // Reset page on filter change
  };

  const handleSortChange = (e) => {
    const value = e.target.value;
    if (value === 'newest') {
      setSortBy('created_at');
      setSortOrder('DESC');
    } else if (value === 'oldest') {
      setSortBy('created_at');
      setSortOrder('ASC');
    } else if (value === 'title-asc') {
      setSortBy('title');
      setSortOrder('ASC');
    } else if (value === 'title-desc') {
      setSortBy('title');
      setSortOrder('DESC');
    }
    setPage(1);
  };

  return (
    <div className="fade-in">
      {/* 1. Statistics Summary */}
      <StatsDashboard stats={stats} />

      {/* 2. Controls Section (Search, Status Filter, Sort, Add Button) */}
      <div className="dashboard-controls">
        <div className="search-filter-box">
          {/* Search Box */}
          <div className="search-input-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="form-control"
              placeholder="Search by title or description..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1); // Reset page
              }}
            />
          </div>

          {/* Status Tab buttons */}
          <div className="status-tabs">
            {['All', 'Pending', 'In Progress', 'Completed'].map((status) => (
              <button
                key={status}
                className={`status-tab ${statusFilter === status ? 'active' : ''}`}
                onClick={() => handleStatusFilterChange(status)}
              >
                {status}
              </button>
            ))}
          </div>

          {/* Sort Selector */}
          <select className="filter-select" onChange={handleSortChange}>
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="title-asc">Title (A-Z)</option>
            <option value="title-desc">Title (Z-A)</option>
          </select>
        </div>

        {/* Add Task Button */}
        <button className="btn btn-primary" onClick={onNavigateToAddTask}>
          <span>➕</span> Add Task
        </button>
      </div>

      {/* 3. Error Banner */}
      {error && (
        <div className="error-banner">
          <span>{error}</span>
          <button className="error-close" onClick={() => setError('')}>×</button>
        </div>
      )}

      {/* 4. Task Grid / Loader / Empty State */}
      <div className="tasks-container">
        {loading ? (
          <div className="loading-indicator">
            <div className="spinner"></div>
            <p>Loading your tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="empty-state fade-in">
            <span className="empty-icon">📁</span>
            <h3>No tasks found</h3>
            <p>
              {search || statusFilter !== 'All'
                ? "No tasks match your active search filter options. Try adjusting them."
                : "You don't have any tasks yet. Click 'Add Task' to create one!"}
            </p>
            {!search && statusFilter === 'All' && (
              <button className="btn btn-primary" onClick={onNavigateToAddTask}>
                Create Your First Task
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="tasks-grid">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onUpdateStatus={handleUpdateStatus}
                  onDelete={handleDeleteTask}
                />
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="pagination">
                <button
                  className="pagination-btn"
                  onClick={() => setPage(p => Math.max(p - 1, 1))}
                  disabled={page === 1}
                  title="Previous Page"
                >
                  ←
                </button>
                <span className="pagination-info">
                  Page <strong>{page}</strong> of {totalPages}
                </span>
                <button
                  className="pagination-btn"
                  onClick={() => setPage(p => Math.min(p + 1, totalPages))}
                  disabled={page === totalPages}
                  title="Next Page"
                >
                  →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
