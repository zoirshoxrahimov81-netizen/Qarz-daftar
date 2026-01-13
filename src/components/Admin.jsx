// src/components/Admin/Admin.jsx
import React, { useState, useEffect } from 'react';
import '../style/Admin.css';

const Admin = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [userStats, setUserStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    totalDebts: 0,
    totalAmount: 0
  });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    // Demo ma'lumotlar
    const demoUsers = [
      {
        id: 1,
        username: 'admin',
        name: 'Administrator',
        email: 'admin@qarzdaftar.uz',
        role: 'admin',
        status: 'active',
        createdAt: '2024-01-15',
        lastLogin: '2024-03-20 14:30',
        totalDebts: 25,
        totalAmount: 12500000
      },
      {
        id: 2,
        username: 'user1',
        name: 'Ali Valiyev',
        email: 'ali@example.com',
        role: 'user',
        status: 'active',
        createdAt: '2024-02-10',
        lastLogin: '2024-03-19 10:15',
        totalDebts: 12,
        totalAmount: 4500000
      },
      {
        id: 3,
        username: 'user2',
        name: 'Vali Aliyev',
        email: 'vali@example.com',
        role: 'user',
        status: 'inactive',
        createdAt: '2024-02-28',
        lastLogin: '2024-03-10 09:45',
        totalDebts: 8,
        totalAmount: 3200000
      },
      {
        id: 4,
        username: 'user3',
        name: 'Hasan Hasanov',
        email: 'hasan@example.com',
        role: 'user',
        status: 'active',
        createdAt: '2024-03-05',
        lastLogin: '2024-03-20 16:20',
        totalDebts: 5,
        totalAmount: 1500000
      }
    ];

    setUsers(demoUsers);
    
    // Statistika hisoblash
    const stats = {
      totalUsers: demoUsers.length,
      activeUsers: demoUsers.filter(u => u.status === 'active').length,
      totalDebts: demoUsers.reduce((sum, user) => sum + user.totalDebts, 0),
      totalAmount: demoUsers.reduce((sum, user) => sum + user.totalAmount, 0)
    };
    
    setUserStats(stats);
    setLoading(false);
  };

  const handleUserAction = (userId, action) => {
    const updatedUsers = [...users];
    const userIndex = updatedUsers.findIndex(u => u.id === userId);
    
    if (userIndex > -1) {
      switch(action) {
        case 'activate':
          updatedUsers[userIndex].status = 'active';
          break;
        case 'deactivate':
          updatedUsers[userIndex].status = 'inactive';
          break;
        case 'delete':
          if (window.confirm('Foydalanuvchini o\'chirishni tasdiqlaysizmi?')) {
            updatedUsers.splice(userIndex, 1);
          }
          break;
        case 'promote':
          updatedUsers[userIndex].role = 'admin';
          break;
        case 'demote':
          updatedUsers[userIndex].role = 'user';
          break;
      }
      
      setUsers(updatedUsers);
      loadUsers(); // Statistikalarni yangilash
    }
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat('uz-UZ').format(num);
  };

  if (loading) {
    return (
      <div className="admin-container">
        <div className="loading">Yuklanmoqda...</div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Admin Panel</h1>
        <p>Tizim administratori boshqaruvi</p>
      </div>

      {/* Admin Stats */}
      <div className="admin-stats">
        <div className="admin-stat-card">
          <h3>Jami foydalanuvchilar</h3>
          <p className="stat-number">{userStats.totalUsers}</p>
          <div className="stat-trend">
            <span className="trend-up">📈 {userStats.activeUsers} ta faol</span>
          </div>
        </div>
        
        <div className="admin-stat-card">
          <h3>Faol foydalanuvchilar</h3>
          <p className="stat-number">{userStats.activeUsers}</p>
          <div className="stat-trend">
            <span className="trend-up">
              {Math.round((userStats.activeUsers / userStats.totalUsers) * 100)}%
            </span>
          </div>
        </div>
        
        <div className="admin-stat-card">
          <h3>Jami qarzlar</h3>
          <p className="stat-number">{userStats.totalDebts}</p>
          <div className="stat-trend">
            <span className="trend-up">⚡ Faol</span>
          </div>
        </div>
        
        <div className="admin-stat-card">
          <h3>Umumiy summa</h3>
          <p className="stat-number">{formatNumber(userStats.totalAmount)} so'm</p>
          <div className="stat-trend">
            <span className="trend-up">💰 Jami</span>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="users-section">
        <div className="section-header">
          <h2>Foydalanuvchilar ro'yxati</h2>
          <button className="btn btn-primary">
            <span className="btn-icon">+</span>
            Yangi foydalanuvchi
          </button>
        </div>

        <div className="users-table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>Foydalanuvchi</th>
                <th>Email</th>
                <th>Rol</th>
                <th>Holati</th>
                <th>Qarzlar</th>
                <th>So'ngi kirish</th>
                <th>Harakatlar</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>
                    <div className="user-info">
                      <div className="user-avatar">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <strong>{user.name}</strong>
                        <small>@{user.username}</small>
                      </div>
                    </div>
                  </td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`role-badge ${user.role}`}>
                      {user.role === 'admin' ? 'Administrator' : 'Foydalanuvchi'}
                    </span>
                  </td>
                  <td>
                    <span className={`status-badge ${user.status}`}>
                      {user.status === 'active' ? 'Faol' : 'Nofaol'}
                    </span>
                  </td>
                  <td>
                    <div>
                      <strong>{user.totalDebts} ta</strong>
                      <div className="amount-small">{formatNumber(user.totalAmount)} so'm</div>
                    </div>
                  </td>
                  <td>{user.lastLogin}</td>
                  <td>
                    <div className="user-actions">
                      <button 
                        className="action-btn edit"
                        onClick={() => setSelectedUser(user)}
                      >
                        Tahrirlash
                      </button>
                      
                      {user.status === 'active' ? (
                        <button 
                          className="action-btn deactivate"
                          onClick={() => handleUserAction(user.id, 'deactivate')}
                        >
                          Nofaol qilish
                        </button>
                      ) : (
                        <button 
                          className="action-btn activate"
                          onClick={() => handleUserAction(user.id, 'activate')}
                        >
                          Faollashtirish
                        </button>
                      )}
                      
                      {user.role === 'user' ? (
                        <button 
                          className="action-btn promote"
                          onClick={() => handleUserAction(user.id, 'promote')}
                        >
                          Admin qilish
                        </button>
                      ) : (
                        <button 
                          className="action-btn demote"
                          onClick={() => handleUserAction(user.id, 'demote')}
                        >
                          User qilish
                        </button>
                      )}
                      
                      {user.username !== 'admin' && (
                        <button 
                          className="action-btn delete"
                          onClick={() => handleUserAction(user.id, 'delete')}
                        >
                          O'chirish
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* User Details Modal */}
      {selectedUser && (
        <div className="modal-overlay" onClick={() => setSelectedUser(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Foydalanuvchi tafsilotlari</h2>
              <button className="close-btn" onClick={() => setSelectedUser(null)}>×</button>
            </div>
            
            <div className="modal-body">
              <div className="user-details">
                <div className="user-avatar-large">
                  {selectedUser.name.charAt(0)}
                </div>
                <div className="user-details-info">
                  <h3>{selectedUser.name}</h3>
                  <p><strong>Username:</strong> @{selectedUser.username}</p>
                  <p><strong>Email:</strong> {selectedUser.email}</p>
                  <p><strong>Rol:</strong> {selectedUser.role === 'admin' ? 'Administrator' : 'Foydalanuvchi'}</p>
                  <p><strong>Holati:</strong> {selectedUser.status === 'active' ? 'Faol' : 'Nofaol'}</p>
                  <p><strong>Ro'yxatdan o'tgan sana:</strong> {selectedUser.createdAt}</p>
                  <p><strong>So'ngi kirish:</strong> {selectedUser.lastLogin}</p>
                </div>
              </div>
              
              <div className="user-stats">
                <div className="user-stat">
                  <h4>Jami qarzlar</h4>
                  <p className="stat-value">{selectedUser.totalDebts} ta</p>
                </div>
                <div className="user-stat">
                  <h4>Umumiy summa</h4>
                  <p className="stat-value">{formatNumber(selectedUser.totalAmount)} so'm</p>
                </div>
                <div className="user-stat">
                  <h4>O'rtacha qarz</h4>
                  <p className="stat-value">
                    {formatNumber(Math.round(selectedUser.totalAmount / (selectedUser.totalDebts || 1)))} so'm
                  </p>
                </div>
              </div>
            </div>
            
            <div className="modal-footer">
              <button className="btn btn-primary">Ma'lumotlarni yangilash</button>
              <button className="btn btn-secondary" onClick={() => setSelectedUser(null)}>
                Yopish
              </button>
            </div>
          </div>
        </div>
      )}

      {/* System Info */}
      <div className="system-info">
        <h2>Tizim ma'lumotlari</h2>
        <div className="info-grid">
          <div className="info-card">
            <h3>Server holati</h3>
            <div className="status-indicator online"></div>
            <p>Faol</p>
          </div>
          <div className="info-card">
            <h3>Database hajmi</h3>
            <p className="info-value">2.5 MB</p>
            <p className="info-label">Ma'lumotlar</p>
          </div>
          <div className="info-card">
            <h3>Tizim versiyasi</h3>
            <p className="info-value">v1.0.0</p>
            <p className="info-label">Eng so'nggi</p>
          </div>
          <div className="info-card">
            <h3>So'ngi backup</h3>
            <p className="info-value">Bugun 03:00</p>
            <p className="info-label">Muvaffaqiyatli</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;