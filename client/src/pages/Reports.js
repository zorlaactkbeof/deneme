import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiBarChart2, FiTrendingUp, FiUsers, FiFolder } from 'react-icons/fi';

const Reports = () => {
  const [contactStats, setContactStats] = useState([]);
  const [projectStats, setProjectStats] = useState([]);
  const [taskStats, setTaskStats] = useState([]);
  const [monthlyProjects, setMonthlyProjects] = useState([]);
  const [userPerformance, setUserPerformance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReportData();
  }, []);

  const fetchReportData = async () => {
    try {
      const [contactsRes, projectsRes, tasksRes, monthlyRes, performanceRes] = await Promise.all([
        axios.get('/api/reports/contacts/status'),
        axios.get('/api/reports/projects/status'),
        axios.get('/api/reports/tasks/status'),
        axios.get('/api/reports/projects/monthly'),
        axios.get('/api/reports/users/performance')
      ]);

      setContactStats(contactsRes.data.data);
      setProjectStats(projectsRes.data.data);
      setTaskStats(tasksRes.data.data);
      setMonthlyProjects(monthlyRes.data.data);
      setUserPerformance(performanceRes.data.data);
    } catch (error) {
      console.error('Rapor verileri alınamadı:', error);
    } finally {
      setLoading(false);
    }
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

  const StatCard = ({ title, data, icon: Icon, color }) => (
    <div className="card mb-4">
      <div className="card-header d-flex align-items-center">
        <Icon className={`me-2 text-${color}`} />
        <h5 className="card-title mb-0">{title}</h5>
      </div>
      <div className="card-body">
        <div className="row">
          {data.map((item, index) => (
            <div className="col-6 col-md-3 text-center mb-3" key={index}>
              <h4 className={`text-${color}`}>{item.count}</h4>
              <small className="text-muted text-uppercase">
                {item._id || 'Diğer'}
              </small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const PerformanceTable = () => (
    <div className="card mb-4">
      <div className="card-header">
        <h5 className="card-title mb-0">
          <FiTrendingUp className="me-2" />
          Kullanıcı Performansı
        </h5>
      </div>
      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Kullanıcı</th>
                <th>E-posta</th>
                <th>Tamamlanan Görev</th>
                <th>Toplam Görev</th>
                <th>Tamamlanma Oranı</th>
              </tr>
            </thead>
            <tbody>
              {userPerformance.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-4">
                    Henüz performans verisi bulunmuyor.
                  </td>
                </tr>
              ) : (
                userPerformance.map((user, index) => (
                  <tr key={index}>
                    <td>
                      <strong>{user.userName}</strong>
                    </td>
                    <td>{user.userEmail}</td>
                    <td>
                      <span className="badge bg-success">
                        {user.completedTasks}
                      </span>
                    </td>
                    <td>{user.totalTasks}</td>
                    <td>
                      <div className="progress" style={{ height: '20px' }}>
                        <div 
                          className="progress-bar" 
                          role="progressbar" 
                          style={{ width: `${user.completionRate}%` }}
                          aria-valuenow={user.completionRate} 
                          aria-valuemin="0" 
                          aria-valuemax="100"
                        >
                          {user.completionRate.toFixed(1)}%
                        </div>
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
  );

  const MonthlyTrends = () => (
    <div className="card mb-4">
      <div className="card-header">
        <h5 className="card-title mb-0">
          <FiBarChart2 className="me-2" />
          Aylık Proje Trendleri
        </h5>
      </div>
      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Yıl</th>
                <th>Ay</th>
                <th>Proje Sayısı</th>
              </tr>
            </thead>
            <tbody>
              {monthlyProjects.length === 0 ? (
                <tr>
                  <td colSpan="3" className="text-center py-4">
                    Henüz trend verisi bulunmuyor.
                  </td>
                </tr>
              ) : (
                monthlyProjects.map((item, index) => (
                  <tr key={index}>
                    <td>{item._id.year}</td>
                    <td>
                      {new Date(item._id.year, item._id.month - 1).toLocaleDateString('tr-TR', { 
                        month: 'long' 
                      })}
                    </td>
                    <td>
                      <span className="badge bg-primary">
                        {item.count} proje
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Raporlar</h1>
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">Raporlar</li>
          </ol>
        </nav>
      </div>

      <div className="row">
        <div className="col-md-4">
          <StatCard
            title="Kontak Durumları"
            data={contactStats}
            icon={FiUsers}
            color="primary"
          />
        </div>
        
        <div className="col-md-4">
          <StatCard
            title="Proje Durumları"
            data={projectStats}
            icon={FiFolder}
            color="success"
          />
        </div>
        
        <div className="col-md-4">
          <StatCard
            title="Görev Durumları"
            data={taskStats}
            icon={FiBarChart2}
            color="warning"
          />
        </div>
      </div>

      <div className="row">
        <div className="col-md-6">
          <PerformanceTable />
        </div>
        
        <div className="col-md-6">
          <MonthlyTrends />
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h5 className="card-title mb-0">Hızlı Özet</h5>
        </div>
        <div className="card-body">
          <div className="row text-center">
            <div className="col-md-3 mb-3">
              <h3 className="text-primary">
                {contactStats.reduce((sum, item) => sum + item.count, 0)}
              </h3>
              <p className="text-muted mb-0">Toplam Kontak</p>
            </div>
            <div className="col-md-3 mb-3">
              <h3 className="text-success">
                {projectStats.reduce((sum, item) => sum + item.count, 0)}
              </h3>
              <p className="text-muted mb-0">Toplam Proje</p>
            </div>
            <div className="col-md-3 mb-3">
              <h3 className="text-warning">
                {taskStats.reduce((sum, item) => sum + item.count, 0)}
              </h3>
              <p className="text-muted mb-0">Toplam Görev</p>
            </div>
            <div className="col-md-3 mb-3">
              <h3 className="text-info">
                {userPerformance.length}
              </h3>
              <p className="text-muted mb-0">Aktif Kullanıcı</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;