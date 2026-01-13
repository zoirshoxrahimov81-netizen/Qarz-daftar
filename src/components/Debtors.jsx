// Debtors.jsx
import { useState, useEffect } from "react";
import "../style/Debtors.css"
const Debtors = () => {
  const [debtors, setDebtors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDebtor, setSelectedDebtor] = useState(null);

  // Demo ma'lumotlar
  const demoDebtors = [
    { 
      id: 1, 
      name: "Ali Valiyev", 
      phone: "+998 90 123 45 67", 
      totalDebt: 2500000, 
      activeDebts: 2,
      paidDebts: 1,
      lastActivity: "2024-03-15",
      status: "active"
    },
    { 
      id: 2, 
      name: "Vali Aliyev", 
      phone: "+998 91 234 56 78", 
      totalDebt: 1500000, 
      activeDebts: 1,
      paidDebts: 0,
      lastActivity: "2024-03-10",
      status: "overdue"
    },
    { 
      id: 3, 
      name: "Hasan Hasanov", 
      phone: "+998 93 345 67 89", 
      totalDebt: 500000, 
      activeDebts: 1,
      paidDebts: 2,
      lastActivity: "2024-03-05",
      status: "active"
    },
    { 
      id: 4, 
      name: "Husan Husanov", 
      phone: "+998 94 456 78 90", 
      totalDebt: 3000000, 
      activeDebts: 1,
      paidDebts: 1,
      lastActivity: "2024-03-01",
      status: "paid"
    },
    { 
      id: 5, 
      name: "Akmal Jo'rayev", 
      phone: "+998 95 567 89 01", 
      totalDebt: 4500000, 
      activeDebts: 3,
      paidDebts: 0,
      lastActivity: "2024-02-28",
      status: "overdue"
    },
    { 
      id: 6, 
      name: "Bekzod Ismoilov", 
      phone: "+998 97 789 01 23", 
      totalDebt: 1200000, 
      activeDebts: 0,
      paidDebts: 2,
      lastActivity: "2024-02-25",
      status: "paid"
    }
  ];

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setDebtors(demoDebtors);
      setLoading(false);
    }, 500);
  }, []);

  const formatNumber = (num) => {
    return new Intl.NumberFormat('uz-UZ').format(num);
  };

  const filteredDebtors = debtors.filter(debtor =>
    debtor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    debtor.phone.includes(searchTerm)
  );

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return '#3498db';
      case 'overdue': return '#e74c3c';
      case 'paid': return '#27ae60';
      default: return '#7f8c8d';
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'active': return 'Faol';
      case 'overdue': return 'Kechiktirilgan';
      case 'paid': return 'To\'langan';
      default: return 'Noma\'lum';
    }
  };

  const handleViewDetails = (debtor) => {
    setSelectedDebtor(debtor);
  };

  const handleCloseDetails = () => {
    setSelectedDebtor(null);
  };

  if (loading) {
    return (
      <div className="debtors-container">
        <div className="loading">Yuklanmoqda...</div>
      </div>
    );
  }

  return (
    <div className="debtors-container">
      <div className="debtors-header">
        <h1>Qarzdorlar Ro'yxati</h1>
        <div className="header-actions">
          <button className="btn btn-primary">
            <span className="btn-icon">➕</span>
            Yangi qarzdor
          </button>
          <button className="btn btn-secondary">
            <span className="btn-icon">📤</span>
            Export
          </button>
        </div>
      </div>

      <div className="stats-overview">
        <div className="stat-card">
          <h3>Jami qarzdorlar</h3>
          <p className="stat-number">{debtors.length}</p>
        </div>
        <div className="stat-card">
          <h3>Faol qarzlar</h3>
          <p className="stat-number">
            {debtors.filter(d => d.status === 'active').length}
          </p>
        </div>
        <div className="stat-card">
          <h3>Umumiy qarz</h3>
          <p className="stat-number">
            {formatNumber(debtors.reduce((sum, d) => sum + d.totalDebt, 0))} so'm
          </p>
        </div>
      </div>

      <div className="search-section">
        <div className="search-input">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Qarzdor ismi yoki telefon raqami bo'yicha qidirish..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="debtors-list">
        <div className="table-responsive">
          <table className="debtors-table">
            <thead>
              <tr>
                <th>Ism</th>
                <th>Telefon</th>
                <th>Umumiy qarz</th>
                <th>Faol qarzlar</th>
                <th>Holati</th>
                <th>So'ngi faollik</th>
                <th>Harakatlar</th>
              </tr>
            </thead>
            <tbody>
              {filteredDebtors.map(debtor => (
                <tr key={debtor.id}>
                  <td>
                    <div className="debtor-name">
                      <div className="avatar-small">
                        {debtor.name.charAt(0)}
                      </div>
                      {debtor.name}
                    </div>
                  </td>
                  <td>{debtor.phone}</td>
                  <td>
                    <strong>{formatNumber(debtor.totalDebt)} so'm</strong>
                  </td>
                  <td>{debtor.activeDebts} ta</td>
                  <td>
                    <span 
                      className="status-badge"
                      style={{
                        backgroundColor: getStatusColor(debtor.status),
                        color: 'white'
                      }}
                    >
                      {getStatusText(debtor.status)}
                    </span>
                  </td>
                  <td>{debtor.lastActivity}</td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="action-btn view"
                        onClick={() => handleViewDetails(debtor)}
                      >
                        Ko'rish
                      </button>
                      <button className="action-btn edit">
                        Tahrirlash
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Debtor Details Modal */}
      {selectedDebtor && (
        <div className="modal-overlay" onClick={handleCloseDetails}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Qarzdor tafsilotlari</h2>
              <button className="close-btn" onClick={handleCloseDetails}>×</button>
            </div>
            
            <div className="modal-body">
              <div className="debtor-info">
                <div className="debtor-avatar-large">
                  {selectedDebtor.name.charAt(0)}
                </div>
                <div className="debtor-details">
                  <h3>{selectedDebtor.name}</h3>
                  <p><strong>Telefon:</strong> {selectedDebtor.phone}</p>
                  <p><strong>Holati:</strong> {getStatusText(selectedDebtor.status)}</p>
                  <p><strong>So'ngi faollik:</strong> {selectedDebtor.lastActivity}</p>
                </div>
              </div>

              <div className="debtor-stats">
                <div className="debt-stat">
                  <h4>Umumiy qarz</h4>
                  <p className="stat-value">
                    {formatNumber(selectedDebtor.totalDebt)} so'm
                  </p>
                </div>
                <div className="debt-stat">
                  <h4>Faol qarzlar</h4>
                  <p className="stat-value">{selectedDebtor.activeDebts} ta</p>
                </div>
                <div className="debt-stat">
                  <h4>To'langan qarzlar</h4>
                  <p className="stat-value">{selectedDebtor.paidDebts} ta</p>
                </div>
              </div>

              <div className="recent-transactions">
                <h4>So'nggi operatsiyalar</h4>
                <ul className="transactions-list">
                  <li>
                    <span className="transaction-date">2024-03-15</span>
                    <span className="transaction-amount">+500,000 so'm</span>
                    <span className="transaction-type">Qarz berildi</span>
                  </li>
                  <li>
                    <span className="transaction-date">2024-03-10</span>
                    <span className="transaction-amount">-200,000 so'm</span>
                    <span className="transaction-type">To'lov</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn btn-primary">Qarz qo'shish</button>
              <button className="btn btn-secondary">To'lov qabul qilish</button>
              <button className="btn btn-outline" onClick={handleCloseDetails}>
                Yopish
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="debtors-footer">
        <p>
          Jami {filteredDebtors.length} ta qarzdor ({debtors.length} ta umumiy)
        </p>
      </div>
    </div>
  );
};

export default Debtors;