// Reports.jsx
import { useState, useEffect } from "react";
import "../style/Report.css"
const Reports = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("month");
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);

  // Demo ma'lumotlar
  const demoReportData = {
    summary: {
      totalDebt: 12500000,
      totalPaid: 4500000,
      activeDebts: 8,
      completedDebts: 4,
      averageDebt: 1562500,
      debtGrowth: 15.5
    },
    monthlyData: [
      { month: "Yanvar", debt: 8500000, paid: 1200000 },
      { month: "Fevral", debt: 9200000, paid: 1800000 },
      { month: "Mart", debt: 12500000, paid: 4500000 },
      { month: "Aprel", debt: 10500000, paid: 3200000 },
      { month: "May", debt: 9800000, paid: 2800000 },
      { month: "Iyun", debt: 11200000, paid: 3900000 }
    ],
    topDebtors: [
      { name: "Akmal Jo'rayev", amount: 4500000, status: "overdue" },
      { name: "Husan Husanov", amount: 3000000, status: "active" },
      { name: "Ali Valiyev", amount: 2500000, status: "active" },
      { name: "Vali Aliyev", amount: 1500000, status: "overdue" },
      { name: "Bekzod Ismoilov", amount: 1200000, status: "paid" }
    ],
    debtStatus: [
      { status: "To'lanmagan", count: 5, amount: 8500000 },
      { status: "Qisman to'langan", count: 3, amount: 4000000 },
      { status: "To'langan", count: 4, amount: 4500000 }
    ]
  };

  useEffect(() => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setReportData(demoReportData);
      setLoading(false);
    }, 800);
  }, [selectedPeriod]);

  const formatNumber = (num) => {
    return new Intl.NumberFormat('uz-UZ').format(num);
  };

  const formatCurrency = (num) => {
    return formatNumber(num) + " so'm";
  };

  const handleExport = (format) => {
    alert(`${format.toUpperCase()} formatida export qilindi!`);
  };

  if (loading || !reportData) {
    return (
      <div className="reports-container">
        <div className="loading">Hisobot yuklanmoqda...</div>
      </div>
    );
  }

  return (
    <div className="reports-container">
      <div className="reports-header">
        <div>
          <h1>Hisobotlar va Tahlillar</h1>
          <p>Qarzlar bo'yicha statistik ma'lumotlar va tahlillar</p>
        </div>
        
        <div className="header-controls">
          <div className="period-selector">
            <button 
              className={`period-btn ${selectedPeriod === "week" ? "active" : ""}`}
              onClick={() => setSelectedPeriod("week")}
            >
              Haftalik
            </button>
            <button 
              className={`period-btn ${selectedPeriod === "month" ? "active" : ""}`}
              onClick={() => setSelectedPeriod("month")}
            >
              Oylik
            </button>
            <button 
              className={`period-btn ${selectedPeriod === "year" ? "active" : ""}`}
              onClick={() => setSelectedPeriod("year")}
            >
              Yillik
            </button>
          </div>
          
          <div className="export-buttons">
            <button 
              className="btn-export"
              onClick={() => handleExport("pdf")}
            >
              PDF Export
            </button>
            <button 
              className="btn-export"
              onClick={() => handleExport("excel")}
            >
              Excel Export
            </button>
          </div>
        </div>
      </div>

      {/* Asosiy statistikalar */}
      <div className="stats-grid">
        <div className="stat-card primary">
          <h3>Jami Qarz Miqdori</h3>
          <p className="stat-number">{formatCurrency(reportData.summary.totalDebt)}</p>
          <div className="stat-trend">
            <span className="trend-up">📈 {reportData.summary.debtGrowth}% o'sish</span>
            <span>O'tgan oyga nisbatan</span>
          </div>
        </div>
        
        <div className="stat-card success">
          <h3>To'langan Summa</h3>
          <p className="stat-number">{formatCurrency(reportData.summary.totalPaid)}</p>
          <div className="stat-trend">
            <span className="trend-up">✅ {Math.round((reportData.summary.totalPaid / reportData.summary.totalDebt) * 100)}%</span>
            <span>Jami qarzdan</span>
          </div>
        </div>
        
        <div className="stat-card warning">
          <h3>Faol Qarzlar</h3>
          <p className="stat-number">{reportData.summary.activeDebts} ta</p>
          <div className="stat-trend">
            <span className="trend-up">⚡ Faol</span>
            <span>O'rtacha: {formatCurrency(reportData.summary.averageDebt)}</span>
          </div>
        </div>
        
        <div className="stat-card info">
          <h3>Yakunlangan Qarzlar</h3>
          <p className="stat-number">{reportData.summary.completedDebts} ta</p>
          <div className="stat-trend">
            <span className="trend-up">🎯 {Math.round((reportData.summary.completedDebts / (reportData.summary.activeDebts + reportData.summary.completedDebts)) * 100)}%</span>
            <span>Muvaffaqiyat darajasi</span>
          </div>
        </div>
      </div>

      {/* Charts and Graphs Section */}
      <div className="charts-section">
        <div className="chart-card">
          <div className="chart-header">
            <h3>Oylik Qarzlar Oqimi</h3>
            <select className="chart-filter">
              <option>6 oy</option>
              <option>1 yil</option>
              <option>2 yil</option>
            </select>
          </div>
          <div className="chart-container">
            {/* Simple chart using div bars */}
            <div className="bar-chart">
              {reportData.monthlyData.map((item, index) => (
                <div key={index} className="bar-chart-item">
                  <div className="bar-label">{item.month}</div>
                  <div className="bars">
                    <div 
                      className="bar debt-bar"
                      style={{ height: `${(item.debt / 15000000) * 100}%` }}
                      title={`Qarz: ${formatCurrency(item.debt)}`}
                    ></div>
                    <div 
                      className="bar paid-bar"
                      style={{ height: `${(item.paid / 5000000) * 100}%` }}
                      title={`To'langan: ${formatCurrency(item.paid)}`}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="chart-legend">
              <div className="legend-item">
                <span className="legend-color debt"></span>
                <span>Jami qarz</span>
              </div>
              <div className="legend-item">
                <span className="legend-color paid"></span>
                <span>To'langan</span>
              </div>
            </div>
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3>Qarzlar Holati</h3>
          </div>
          <div className="chart-container">
            <div className="pie-chart-simple">
              {reportData.debtStatus.map((item, index) => {
                const percentage = Math.round((item.amount / reportData.summary.totalDebt) * 100);
                return (
                  <div key={index} className="pie-item">
                    <div 
                      className="pie-segment"
                      style={{
                        backgroundColor: index === 0 ? '#e74c3c' : index === 1 ? '#f39c12' : '#27ae60',
                        width: `${percentage}%`
                      }}
                    ></div>
                    <div className="pie-label">
                      <span className="pie-status">{item.status}</span>
                      <span className="pie-percentage">{percentage}%</span>
                      <span className="pie-details">
                        {item.count} ta - {formatCurrency(item.amount)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Top Debtors Table */}
      <div className="debtors-table-section">
        <h3>Eng Yirik Qarzdorlar</h3>
        <div className="table-responsive">
          <table className="reports-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Ism</th>
                <th>Qarz Miqdori</th>
                <th>Holati</th>
                <th>Foiz</th>
                <th>Harakatlar</th>
              </tr>
            </thead>
            <tbody>
              {reportData.topDebtors.map((debtor, index) => {
                const percentage = Math.round((debtor.amount / reportData.summary.totalDebt) * 100);
                return (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>
                      <div className="debtor-info">
                        <div className="avatar-tiny">
                          {debtor.name.charAt(0)}
                        </div>
                        {debtor.name}
                      </div>
                    </td>
                    <td>
                      <strong>{formatCurrency(debtor.amount)}</strong>
                    </td>
                    <td>
                      <span className={`status-badge ${debtor.status}`}>
                        {debtor.status === 'active' ? 'Faol' : 
                         debtor.status === 'overdue' ? 'Kechiktirilgan' : 'To\'langan'}
                      </span>
                    </td>
                    <td>
                      <div className="progress-container">
                        <div 
                          className="progress-bar"
                          style={{ width: `${percentage}%` }}
                        ></div>
                        <span className="progress-text">{percentage}%</span>
                      </div>
                    </td>
                    <td>
                      <button className="action-btn small">Batafsil</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Report */}
      <div className="summary-section">
        <h3>Hisobot Xulosasi</h3>
        <div className="summary-content">
          <div className="summary-item">
            <h4>Umumiy Holat</h4>
            <p>
              Jami <strong>{reportData.summary.activeDebts + reportData.summary.completedDebts}</strong> ta qarz 
              mavjud bo'lib, ulardan <strong>{reportData.summary.completedDebts}</strong> tasi to'liq 
              yakunlangan. O'rtacha qarz miqdori <strong>{formatCurrency(reportData.summary.averageDebt)}</strong>.
            </p>
          </div>
          <div className="summary-item">
            <h4>Tavsiyalar</h4>
            <ul>
              <li>Kechiktirilgan qarzlarni birinchi navbatda yechish kerak</li>
              <li>Yirik qarzdorlar bilan aloqani mustahkamlash</li>
              <li>Oylik to'lov rejalarini taklif qilish</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="reports-footer">
        <p>Hisobot sanasi: {new Date().toLocaleDateString('uz-UZ', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })}</p>
        <button 
          className="btn-print"
          onClick={() => window.print()}
        >
          🖨️ Hisobotni chop etish
        </button>
      </div>
    </div>
  );
};

export default Reports;