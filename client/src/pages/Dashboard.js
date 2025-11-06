import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiUsers, FiFolder, FiCheckSquare, FiTrendingUp } from 'react-icons/fi';

const Dashboard = () => {
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get('/api/reports/dashboard');
      setStatistics(response.data.statistics);
    } catch (error) {
      console.error('Dashboard verileri alınamadı:', error);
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

  const StatCard = ({ title, value, icon: Icon, color, change }) => (
    <div className={`card stats-card ${color} text-white mb-4`}>
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h6 className="card-title mb-2">{title}</h6>
            <h3 className="mb-0">{value}</h3>
            {change !== undefined && (
              <small className="opacity-75">
                {change > 0 ? '+' : ''}{change} bu hafta
              </small>
            )}
          </div>
          <Icon size={40} className="opacity-50" />
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item active">Panel</li>
          </ol>
        </nav>
      </div>

      <div className="row">
        <div className="col-md-6 col-lg-3">
          <StatCard
            title="Toplam Kontak"
            value={statistics?.contacts?.total || 0}
            icon={FiUsers}
            color="card-info"
            change={statistics?.contacts?.recent || 0}
          />
        </div>
        
        <div className="col-md-6 col-lg-3">
          <StatCard
            title="Toplam Proje"
            value={statistics?.projects?.total || 0}
            icon={FiFolder}
            color="card-success"
            change={statistics?.projects?.recent || 0}
          />
        </div>
        
        <div className="col-md-6 col-lg-3">
          <StatCard
            title="Toplam Görev"
            value={statistics?.tasks?.total || 0}
            icon={FiCheckSquare}
            color="card-warning"
            change={statistics?.tasks?.recent || 0}
          />
        </div>
        
        <div className="col-md-6 col-lg-3">
          <StatCard
            title="Aktif Kullanıcı"
            value={statistics?.users?.active || 0}
            icon={FiTrendingUp}
            color=""
          />
        </div>
      </div>

      <div className="row">
        <div className="col-md-6">
          <div className="card mb-4">
            <div className="card-header">
              <h5 className="card-title mb-0">Kontak Durumu</h5>
            </div>
            <div className="card-body">
              <div className="row text-center">
                <div className="col-3">
                  <h4 className="text-primary">{statistics?.contacts?.leads || 0}</h4>
                  <small className="text-muted">Leads</small>
                </div>
                <div className="col-3">
                  <h4 className="text-warning">{statistics?.contacts?.prospects || 0}</h4>
                  <small className="text-muted">Prospects</small>
                </div>
                <div className="col-3">
                  <h4 className="text-success">{statistics?.contacts?.active || 0}</h4>
                  <small className="text-muted">Active</small>
                </div>
                <div className="col-3">
                  <h4 className="text-secondary">{statistics?.contacts?.total || 0}</h4>
                  <small className="text-muted">Toplam</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card mb-4">
            <div className="card-header">
              <h5 className="card-title mb-0">Proje Durumu</h5>
            </div>
            <div className="card-body">
              <div className="row text-center">
                <div className="col-3">
                  <h4 className="text-info">{statistics?.projects?.planning || 0}</h4>
                  <small className="text-muted">Planlama</small>
                </div>
                <div className="col-3">
                  <h4 className="text-primary">{statistics?.projects?.inProgress || 0}</h4>
                  <small className="text-muted">Devam Eden</small>
                </div>
                <div className="col-3">
                  <h4 className="text-success">{statistics?.projects?.completed || 0}</h4>
                  <small className="text-muted">Tamamlanan</small>
                </div>
                <div className="col-3">
                  <h4 className="text-secondary">{statistics?.projects?.total || 0}</h4>
                  <small className="text-muted">Toplam</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6">
          <div className="card mb-4">
            <div className="card-header">
              <h5 className="card-title mb-0">Görev Durumu</h5>
            </div>
            <div className="card-body">
              <div className="row text-center">
                <div className="col-3">
                  <h4 className="text-secondary">{statistics?.tasks?.todo || 0}</h4>
                  <small className="text-muted">Yapılacak</small>
                </div>
                <div className="col-3">
                  <h4 className="text-warning">{statistics?.tasks?.inProgress || 0}</h4>
                  <small className="text-muted">Devam Eden</small>
                </div>
                <div className="col-3">
                  <h4 className="text-success">{statistics?.tasks?.completed || 0}</h4>
                  <small className="text-muted">Tamamlanan</small>
                </div>
                <div className="col-3">
                  <h4 className="text-secondary">{statistics?.tasks?.total || 0}</h4>
                  <small className="text-muted">Toplam</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card mb-4">
            <div className="card-header">
              <h5 className="card-title mb-0">Hızlı Eylemler</h5>
            </div>
            <div className="card-body">
              <div className="d-grid gap-2">
                <button className="btn btn-primary">Yeni Kontak Ekle</button>
                <button className="btn btn-success">Yeni Proje Oluştur</button>
                <button className="btn btn-warning">Görev Ata</button>
                <button className="btn btn-info">Rapor Görüntüle</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;