import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  useEffect(() => {
    fetchTasks();
  }, [searchTerm, statusFilter, priorityFilter, categoryFilter]);

  const fetchTasks = async () => {
    try {
      const params = {};
      if (searchTerm) params.search = searchTerm;
      if (statusFilter) params.status = statusFilter;
      if (priorityFilter) params.priority = priorityFilter;
      if (categoryFilter) params.category = categoryFilter;

      const response = await axios.get('/api/tasks', { params });
      setTasks(response.data.tasks);
    } catch (error) {
      console.error('Görevler alınamadı:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bu görev silinsin mi?')) {
      try {
        await axios.delete(`/api/tasks/${id}`);
        setTasks(tasks.filter(task => task._id !== id));
      } catch (error) {
        console.error('Görev silinemedi:', error);
      }
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      todo: 'bg-secondary',
      'in-progress': 'bg-primary',
      review: 'bg-warning',
      completed: 'bg-success'
    };
    return badges[status] || 'bg-secondary';
  };

  const getPriorityBadge = (priority) => {
    const badges = {
      low: 'bg-info',
      medium: 'bg-warning',
      high: 'bg-danger'
    };
    return badges[priority] || 'bg-secondary';
  };

  const getCategoryBadge = (category) => {
    const badges = {
      development: 'bg-primary',
      design: 'bg-success',
      marketing: 'bg-info',
      sales: 'bg-warning',
      admin: 'bg-secondary',
      other: 'bg-dark'
    };
    return badges[category] || 'bg-secondary';
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('tr-TR');
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Yükleniyor...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header d-flex justify-content-between align-items-center">
        <div>
          <h1 className="page-title">Görevler</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">Görevler</li>
            </ol>
          </nav>
        </div>
        <button className="btn btn-primary">
          <FiPlus className="me-2" />
          Yeni Görev
        </button>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-3">
              <div className="input-group">
                <span className="input-group-text">
                  <FiSearch />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Görev ara..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-2">
              <select 
                className="form-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="">Tüm Durumlar</option>
                <option value="todo">Yapılacak</option>
                <option value="in-progress">Devam Eden</option>
                <option value="review">İnceleme</option>
                <option value="completed">Tamamlandı</option>
              </select>
            </div>
            <div className="col-md-2">
              <select 
                className="form-select"
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
              >
                <option value="">Tüm Öncelikler</option>
                <option value="low">Düşük</option>
                <option value="medium">Orta</option>
                <option value="high">Yüksek</option>
              </select>
            </div>
            <div className="col-md-3">
              <select 
                className="form-select"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="">Tüm Kategoriler</option>
                <option value="development">Geliştirme</option>
                <option value="design">Tasarım</option>
                <option value="marketing">Pazarlama</option>
                <option value="sales">Satış</option>
                <option value="admin">Yönetim</option>
                <option value="other">Diğer</option>
              </select>
            </div>
            <div className="col-md-2">
              <button 
                className="btn btn-outline-secondary w-100"
                onClick={() => {
                  setSearchTerm('');
                  setStatusFilter('');
                  setPriorityFilter('');
                  setCategoryFilter('');
                }}
              >
                Temizle
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Görev Adı</th>
                  <th>Atanan Kişi</th>
                  <th>Proje</th>
                  <th>Kategori</th>
                  <th>Durum</th>
                  <th>Öncelik</th>
                  <th>Son Tarih</th>
                  <th>İşlemler</th>
                </tr>
              </thead>
              <tbody>
                {tasks.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="text-center py-4">
                      Henüz görev bulunmuyor.
                    </td>
                  </tr>
                ) : (
                  tasks.map((task) => (
                    <tr key={task._id}>
                      <td>
                        <strong>{task.title}</strong>
                        {task.description && (
                          <br />
                          <small className="text-muted">{task.description.substring(0, 50)}...</small>
                        )}
                      </td>
                      <td>
                        {task.assignedTo ? task.assignedTo.name : '-'}
                      </td>
                      <td>
                        {task.project ? (
                          <span className="badge bg-info">
                            {task.project.name}
                          </span>
                        ) : '-'}
                      </td>
                      <td>
                        <span className={`badge ${getCategoryBadge(task.category)}`}>
                          {task.category}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${getStatusBadge(task.status)}`}>
                          {task.status}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${getPriorityBadge(task.priority)}`}>
                          {task.priority}
                        </span>
                      </td>
                      <td>
                        {formatDate(task.dueDate)}
                      </td>
                      <td>
                        <div className="btn-group" role="group">
                          <button className="btn btn-sm btn-outline-primary">
                            <FiEdit2 />
                          </button>
                          <button 
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(task._id)}
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tasks;