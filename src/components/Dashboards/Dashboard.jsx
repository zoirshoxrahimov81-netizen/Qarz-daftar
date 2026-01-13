import { useState, useEffect } from "react";
import "../../components/Dashboards/Dashboard.css";

const Dashboard = () => {
  const [debts, setDebts] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingDebt, setEditingDebt] = useState(null);
  
  const [formData, setFormData] = useState({
    person: "",
    phone: "",
    amount: "",
    status: "To'lanmagan",
    dateGiven: new Date().toISOString().split('T')[0],
    dateReceived: "",
  });

  const [filterStatus, setFilterStatus] = useState("Hammasi");
  const [searchTerm, setSearchTerm] = useState("");
  const [hiddenDebts, setHiddenDebts] = useState([]);
  const [showArchive, setShowArchive] = useState(false);

  // LocalStorage'dan ma'lumotlarni yuklash
  useEffect(() => {
    const savedDebts = localStorage.getItem('debts');
    const savedHiddenDebts = localStorage.getItem('hiddenDebts');
    
    if (savedDebts) {
      setDebts(JSON.parse(savedDebts));
    }
    
    if (savedHiddenDebts) {
      setHiddenDebts(JSON.parse(savedHiddenDebts));
    }
  }, []);

  // LocalStorage'ga saqlash
  useEffect(() => {
    localStorage.setItem('debts', JSON.stringify(debts));
  }, [debts]);

  useEffect(() => {
    localStorage.setItem('hiddenDebts', JSON.stringify(hiddenDebts));
  }, [hiddenDebts]);

  const formatNumber = (num) => {
    return new Intl.NumberFormat('uz-UZ').format(num);
  };

  const formatPhoneNumber = (phone) => {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 9) {
      return `+998 (${cleaned.slice(0, 2)}) ${cleaned.slice(2, 5)}-${cleaned.slice(5, 7)}-${cleaned.slice(7, 9)}`;
    } else if (cleaned.length === 12 && cleaned.startsWith('998')) {
      return `+${cleaned.slice(0, 3)} (${cleaned.slice(3, 5)}) ${cleaned.slice(5, 8)}-${cleaned.slice(8, 10)}-${cleaned.slice(10, 12)}`;
    }
    return phone;
  };

  // To'langan qarzlarni yashirish
  const hidePaidDebts = () => {
    const paidDebts = debts.filter(debt => debt.status === "To'langan");
    const unpaidDebts = debts.filter(debt => debt.status !== "To'langan");
    
    if (paidDebts.length === 0) {
      alert("Yashirish uchun to'langan qarzlar mavjud emas!");
      return;
    }
    
    if (window.confirm(`${paidDebts.length} ta to'langan qarzni yashirmoqchimisiz? Ular arxivga o'tkaziladi.`)) {
      setDebts(unpaidDebts);
      setHiddenDebts(prev => [...prev, ...paidDebts]);
    }
  };

  // Arxivdan qaytarish
  const restoreFromArchive = (debtId = null) => {
    if (debtId) {
      // Faqat bitta qarzni qaytarish
      const debtToRestore = hiddenDebts.find(debt => debt.id === debtId);
      if (debtToRestore) {
        setDebts(prev => [...prev, debtToRestore]);
        setHiddenDebts(prev => prev.filter(debt => debt.id !== debtId));
      }
    } else {
      // Barcha qarzlarni qaytarish
      if (window.confirm(`Barcha ${hiddenDebts.length} ta arxivlangan qarzni qaytarmoqchimisiz?`)) {
        setDebts(prev => [...prev, ...hiddenDebts]);
        setHiddenDebts([]);
      }
    }
  };

  // Arxivdan o'chirish
  const removeFromArchive = (debtId = null) => {
    if (debtId) {
      const debt = hiddenDebts.find(d => d.id === debtId);
      if (window.confirm(`${debt.person}ning ${formatNumber(debt.amount)} so'm qarzini arxivdan ham o'chirmoqchimisiz?`)) {
        setHiddenDebts(prev => prev.filter(debt => debt.id !== debtId));
      }
    } else {
      if (window.confirm(`Barcha ${hiddenDebts.length} ta arxivlangan qarzni butunlay o'chirmoqchimisiz?`)) {
        setHiddenDebts([]);
      }
    }
  };

  const handleCall = (phoneNumber) => {
    if (!phoneNumber) {
      alert("Telefon raqami mavjud emas!");
      return;
    }
    
    const cleanPhone = phoneNumber.replace(/\D/g, '');
    let telNumber = cleanPhone;
    
    if (cleanPhone.length === 9) {
      telNumber = `+998${cleanPhone}`;
    } else if (cleanPhone.length === 12 && cleanPhone.startsWith('998')) {
      telNumber = `+${cleanPhone}`;
    }
    
    if (window.confirm(`${formatPhoneNumber(phoneNumber)} raqamiga qo'ng'iroq qilishni xohlaysizmi?`)) {
      window.open(`tel:${telNumber}`);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name === "amount") {
      const numbers = value.replace(/\D/g, '');
      setFormData({
        ...formData,
        [name]: numbers
      });
    } else if (name === "phone") {
      const phoneValue = value.replace(/[^\d+()\s-]/g, '');
      setFormData({
        ...formData,
        [name]: phoneValue
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const handleStatusChange = (e) => {
    const { value } = e.target;
    const updatedFormData = {
      ...formData,
      status: value
    };
    
    if (value === "To'langan" && !formData.dateReceived) {
      updatedFormData.dateReceived = new Date().toISOString().split('T')[0];
    }
    
    setFormData(updatedFormData);
  };

  const handleQuickAmount = (amount) => {
    setFormData({
      ...formData,
      amount: amount.toString()
    });
  };

  const handleAddDebt = (e) => {
    e.preventDefault();
    
    const amountValue = parseInt(formData.amount) || 0;
    
    if (!formData.person.trim() || amountValue <= 0) {
      alert("Iltimos, to'liq ma'lumot kiriting! Miqdor 0 dan katta bo'lishi kerak.");
      return;
    }
    
    const cleanPhone = formData.phone.replace(/\D/g, '');
    
    if (editingDebt) {
      const updatedDebts = debts.map(debt => 
        debt.id === editingDebt.id ? { 
          ...debt,
          person: formData.person,
          phone: cleanPhone,
          amount: amountValue,
          status: formData.status,
          dateGiven: formData.dateGiven,
          dateReceived: formData.dateReceived
        } : debt
      );
      setDebts(updatedDebts);
      setEditingDebt(null);
    } else {
      const newDebt = {
        person: formData.person,
        phone: cleanPhone,
        amount: amountValue,
        status: formData.status,
        dateGiven: formData.dateGiven,
        dateReceived: formData.dateReceived,
        id: debts.length > 0 ? Math.max(...debts.map(d => d.id), ...hiddenDebts.map(d => d.id)) + 1 : 1
      };
      setDebts([...debts, newDebt]);
    }
    
    setFormData({
      person: "",
      phone: "",
      amount: "",
      status: "To'lanmagan",
      dateGiven: new Date().toISOString().split('T')[0],
      dateReceived: ""
    });
    
    setShowAddForm(false);
  };

  // DEMO QARZLAR FUNKSIYASI O'CHIRILDI

  const clearAllDebts = () => {
    if (debts.length === 0) {
      alert("O'chirish uchun qarzlar mavjud emas!");
      return;
    }
    
    const paidDebts = debts.filter(debt => debt.status === "To'langan");
    const unpaidDebts = debts.filter(debt => debt.status !== "To'langan");
    
    if (window.confirm(`Haqiqatan ham barcha ${debts.length} ta qarzni o'chirmoqchimisiz?`)) {
      if (paidDebts.length > 0 && unpaidDebts.length > 0) {
        if (window.confirm(`${paidDebts.length} ta to'langan qarzlar arxivga o'tkazilsinmi?`)) {
          setHiddenDebts(prev => [...prev, ...paidDebts]);
          setDebts([]);
        } else {
          setDebts([]);
        }
      } else {
        setDebts([]);
      }
    }
  };

  const filteredDebts = debts.filter(debt => {
    if (filterStatus !== "Hammasi" && debt.status !== filterStatus) {
      return false;
    }
    
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      const personMatch = debt.person.toLowerCase().includes(searchLower);
      const phoneMatch = debt.phone && debt.phone.includes(searchLower);
      return personMatch || phoneMatch;
    }
    
    return true;
  });

  const totalAmount = debts.reduce((sum, debt) => sum + debt.amount, 0);
  const unpaidAmount = debts
    .filter(debt => debt.status !== "To'langan")
    .reduce((sum, debt) => sum + debt.amount, 0);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Qarzlar Daftari</h1>
        <p className="subtitle">Yangi qarzlar qo'shing va boshqaring</p>
      </div>
      
      <div className="stats-container">
        <div className="stat-card total">
          <h3>Jami Faol Qarz</h3>
          <p>{formatNumber(totalAmount)} so'm</p>
          <small>{debts.length} ta qarz</small>
          {hiddenDebts.length > 0 && (
            <small style={{color: '#3498db', marginTop: '5px', display: 'block'}}>
              {hiddenDebts.length} ta arxivlangan
            </small>
          )}
        </div>
        <div className="stat-card unpaid">
          <h3>To'lanmagan</h3>
          <p>{formatNumber(unpaidAmount)} so'm</p>
          <small>{debts.filter(d => d.status !== "To'langan").length} ta</small>
        </div>
        <div className="stat-card actions">
          <h3>Harakatlar</h3>
          <div className="action-buttons" style={{flexDirection: 'column', gap: '10px'}}>
            {/* DEMO QARZLAR TUGMASI O'CHIRILDI */}
            <button 
              className="btn-clear"
              onClick={clearAllDebts}
              disabled={debts.length === 0}
            >
              Barchasini Tozalash
            </button>
            <button 
              className="btn-archive"
              onClick={hidePaidDebts}
              disabled={debts.filter(d => d.status === "To'langan").length === 0}
              style={{
                background: '#95a5a6',
                color: 'white',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '5px',
                cursor: debts.filter(d => d.status === "To'langan").length > 0 ? 'pointer' : 'not-allowed',
                opacity: debts.filter(d => d.status === "To'langan").length > 0 ? 1 : 0.5
              }}
            >
              To'langanlarni Yashirish
            </button>
            {hiddenDebts.length > 0 && (
              <button 
                className="btn-show-archive"
                onClick={() => setShowArchive(!showArchive)}
                style={{
                  background: '#9b59b6',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                {showArchive ? 'Arxivni Yopish' : 'Arxivni Ko\'rish'}
              </button>
            )}
          </div>
        </div>
      </div>
      
      {/* Arxiv ko'rinishi */}
      {showArchive && hiddenDebts.length > 0 && (
        <div className="archive-container" style={{
          background: '#f8f9fa',
          padding: '20px',
          borderRadius: '10px',
          marginBottom: '20px',
          border: '1px solid #e9ecef'
        }}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px'}}>
            <h3 style={{margin: 0}}>Arxivlangan Qarzlar ({hiddenDebts.length} ta)</h3>
            <div style={{display: 'flex', gap: '10px'}}>
              <button 
                onClick={() => restoreFromArchive()}
                style={{
                  background: '#27ae60',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Barchasini Qaytarish
              </button>
              <button 
                onClick={() => removeFromArchive()}
                style={{
                  background: '#e74c3c',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Barchasini O'chirish
              </button>
            </div>
          </div>
          
          <div className="archive-list">
            {hiddenDebts.map(debt => (
              <div key={debt.id} className="archive-item" style={{
                background: 'white',
                padding: '15px',
                borderRadius: '8px',
                marginBottom: '10px',
                border: '1px solid #dee2e6',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <h4 style={{margin: '0 0 5px 0'}}>{debt.person}</h4>
                  <div style={{display: 'flex', gap: '15px', fontSize: '14px', color: '#666'}}>
                    <span>{formatNumber(debt.amount)} so'm</span>
                    {debt.phone && <span>{formatPhoneNumber(debt.phone)}</span>}
                    <span>Berilgan: {debt.dateGiven}</span>
                    <span>To'langan: {debt.dateReceived}</span>
                  </div>
                </div>
                <div style={{display: 'flex', gap: '10px'}}>
                  <button 
                    onClick={() => restoreFromArchive(debt.id)}
                    style={{
                      background: '#3498db',
                      color: 'white',
                      border: 'none',
                      padding: '6px 12px',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '14px'
                    }}
                  >
                    Qaytarish
                  </button>
                  <button 
                    onClick={() => removeFromArchive(debt.id)}
                    style={{
                      background: '#e74c3c',
                      color: 'white',
                      border: 'none',
                      padding: '6px 12px',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '14px'
                    }}
                  >
                    O'chirish
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      
      <div className="controls-panel">
        <div className="search-box">
          <input
            type="text"
            placeholder="Ism yoki telefon raqam bo'yicha qidirish..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="filter-buttons">
          <button 
            className={filterStatus === "Hammasi" ? "active" : ""}
            onClick={() => setFilterStatus("Hammasi")}
          >
            Hammasi
          </button>
          <button 
            className={filterStatus === "To'lanmagan" ? "active" : ""}
            onClick={() => setFilterStatus("To'lanmagan")}
          >
            To'lanmagan
          </button>
          <button 
            className={filterStatus === "Qisman to'langan" ? "active" : ""}
            onClick={() => setFilterStatus("Qisman to'langan")}
          >
            Qisman
          </button>
          <button 
            className={filterStatus === "To'langan" ? "active" : ""}
            onClick={() => setFilterStatus("To'langan")}
          >
            To'langan
          </button>
        </div>
        
        <button 
          className="btn-add"
          onClick={() => setShowAddForm(true)}
        >
          <span style={{fontSize: '20px', marginRight: '5px'}}>+</span>
          Qarz Qo'shish
        </button>
      </div>
      
      {debts.length === 0 && !showAddForm && (
        <div className="empty-state">
          <div className="empty-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#7f8c8d" strokeWidth="1">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
          </div>
          <h2>Faol qarzlar ro'yxati bo'sh</h2>
          <p>Hozircha faol qarzlar mavjud emas. Yangi qarz qo'shing yoki arxivdan qaytaring.</p>
          <button 
            className="btn-add-first"
            onClick={() => setShowAddForm(true)}
          >
            Birinchi Qarzni Qo'shish
          </button>
          {hiddenDebts.length > 0 && (
            <button 
              onClick={() => setShowArchive(true)}
              style={{
                marginTop: '10px',
                background: '#9b59b6',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              Arxivni Ko'rish ({hiddenDebts.length} ta)
            </button>
          )}
        </div>
      )}
      
      {showAddForm && (
        <div className="add-debt-form">
          <h2>{editingDebt ? "Qarzni Tahrirlash" : "Yangi Qarz Qo'shish"}</h2>
          
          <div className="quick-amounts">
            <p style={{marginBottom: '10px', color: '#666'}}>Tezkor miqdorlar:</p>
            <div style={{display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px'}}>
              {[50000, 100000, 250000, 500000, 1000000, 2000000, 5000000, 10000000].map(amount => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => handleQuickAmount(amount)}
                  style={{
                    padding: '6px 12px',
                    background: '#f0f9ff',
                    border: '1px solid #3498db',
                    borderRadius: '20px',
                    color: '#3498db',
                    cursor: 'pointer',
                    fontSize: '12px',
                    transition: 'all 0.2s'
                  }}
                >
                  {formatNumber(amount)}
                </button>
              ))}
            </div>
          </div>
          
          <form onSubmit={handleAddDebt}>
            <div className="form-group">
              <label>Qarz oluvchi ismi:</label>
              <input
                type="text"
                name="person"
                value={formData.person}
                onChange={handleInputChange}
                placeholder="Ism va familiya"
                required
                autoFocus
              />
            </div>
            
            <div className="form-group">
              <label>Telefon raqami:</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Masalan: 901234567 yoki +998 90 123-45-67"
              />
              {formData.phone && (
                <div style={{
                  marginTop: '8px',
                  padding: '5px 10px',
                  background: '#f8f9fa',
                  borderRadius: '4px',
                  fontSize: '14px',
                  color: '#2c3e50',
                  border: '1px solid #e9ecef'
                }}>
                  <strong>Format: {formatPhoneNumber(formData.phone)}</strong>
                </div>
              )}
            </div>
            
            <div className="form-group">
              <label>Qarz miqdori (so'm):</label>
              <input
                type="text"
                name="amount"
                value={formData.amount}
                onChange={handleInputChange}
                placeholder="Masalan: 1500000"
                required
              />
              {formData.amount && (
                <div style={{
                  marginTop: '8px',
                  padding: '5px 10px',
                  background: '#f8f9fa',
                  borderRadius: '4px',
                  fontSize: '14px',
                  color: '#2c3e50',
                  border: '1px solid #e9ecef'
                }}>
                  <strong>{formatNumber(parseInt(formData.amount) || 0)} so'm</strong>
                </div>
              )}
            </div>
            
            <div className="form-group">
              <label>Qarz berilgan sana:</label>
              <input
                type="date"
                name="dateGiven"
                value={formData.dateGiven}
                onChange={handleInputChange}
                required
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '16px'
                }}
              />
            </div>
            
            <div className="form-group">
              <label>Qarz holati:</label>
              <select 
                name="status" 
                value={formData.status} 
                onChange={handleStatusChange}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '16px'
                }}
              >
                <option value="To'lanmagan">To'lanmagan</option>
                <option value="Qisman to'langan">Qisman to'langan</option>
                <option value="To'langan">To'langan</option>
              </select>
            </div>
            
            {formData.status === "To'langan" && (
              <div className="form-group">
                <label>Qarz olingan sana:</label>
                <input
                  type="date"
                  name="dateReceived"
                  value={formData.dateReceived}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    fontSize: '16px'
                  }}
                />
              </div>
            )}
            
            <div className="form-actions">
              <button 
                type="submit" 
                className="btn-submit"
              >
                {editingDebt ? "Saqlash" : "Qo'shish"}
              </button>
              <button 
                type="button" 
                className="btn-cancel"
                onClick={() => {
                  setShowAddForm(false);
                  setEditingDebt(null);
                  setFormData({
                    person: "",
                    phone: "",
                    amount: "",
                    status: "To'lanmagan",
                    dateGiven: new Date().toISOString().split('T')[0],
                    dateReceived: ""
                  });
                }}
              >
                Bekor qilish
              </button>
            </div>
          </form>
        </div>
      )}
      
      {debts.length > 0 && (
        <div className="debts-container">
          <div className="debts-header">
            <h3>Faol Qarzlar ({filteredDebts.length} ta)</h3>
            <div style={{display: 'flex', gap: '10px', alignItems: 'center'}}>
              {filterStatus !== "Hammasi" && (
                <small>Filtr: {filterStatus}</small>
              )}
              {debts.filter(d => d.status === "To'langan").length > 0 && (
                <button 
                  onClick={hidePaidDebts}
                  style={{
                    background: '#95a5a6',
                    color: 'white',
                    border: 'none',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '14px'
                  }}
                >
                  To'langanlarni Yashirish ({debts.filter(d => d.status === "To'langan").length})
                </button>
              )}
            </div>
          </div>
          
          {filteredDebts.length === 0 ? (
            <div className="no-results">
              <p>Qidiruv natijasi topilmadi</p>
              <button onClick={() => {
                setSearchTerm("");
                setFilterStatus("Hammasi");
              }}>
                Filtrlarni tozalash
              </button>
            </div>
          ) : (
            <div className="debts-list">
              {filteredDebts.map(debt => (
                <div key={debt.id} className="debt-card">
                  <div className="debt-info">
                    <div className="debt-person">
                      <h3>{debt.person}</h3>
                      <div className="debt-contact">
                        {debt.phone && (
                          <button 
                            className="phone-link"
                            onClick={() => handleCall(debt.phone)}
                            style={{
                              background: 'none',
                              border: 'none',
                              color: '#3498db',
                              cursor: 'pointer',
                              padding: '0',
                              fontSize: '14px',
                              textDecoration: 'underline',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '5px'
                            }}
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                            </svg>
                            {formatPhoneNumber(debt.phone)}
                          </button>
                        )}
                        <span className="debt-date">Berilgan: {debt.dateGiven}</span>
                        {debt.dateReceived && (
                          <span className="debt-date" style={{color: '#27ae60'}}>
                            To'langan: {debt.dateReceived}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="debt-amount">
                      <strong>{formatNumber(debt.amount)} so'm</strong>
                    </div>
                    <div className="debt-status">
                      <span className={`status-badge ${debt.status === "To'langan" ? "paid" : debt.status === "Qisman to'langan" ? "partial" : "unpaid"}`}>
                        {debt.status}
                      </span>
                    </div>
                  </div>
                  <div className="debt-actions">
                    <button 
                      className="btn-edit"
                      onClick={() => {
                        setFormData({
                          person: debt.person,
                          phone: debt.phone,
                          amount: debt.amount.toString(),
                          status: debt.status,
                          dateGiven: debt.dateGiven,
                          dateReceived: debt.dateReceived
                        });
                        setEditingDebt(debt);
                        setShowAddForm(true);
                      }}
                    >
                      Tahrirlash
                    </button>
                    <button 
                      className="btn-delete"
                      onClick={() => {
                        if (window.confirm(`${debt.person}ning ${formatNumber(debt.amount)} so'm qarzini o'chirmoqchimisiz?`)) {
                          setDebts(debts.filter(d => d.id !== debt.id));
                        }
                      }}
                    >
                      O'chirish
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      
      {debts.length > 0 && (
        <div className="dashboard-footer">
          <div className="footer-stats">
            <span>Jami faol: {debts.length} ta</span>
            <span>•</span>
            <span>To'lanmagan: {debts.filter(d => d.status !== "To'langan").length} ta</span>
            <span>•</span>
            <span>To'langan: {debts.filter(d => d.status === "To'langan").length} ta</span>
            <span>•</span>
            <span>Umumiy: {formatNumber(totalAmount)} so'm</span>
            {hiddenDebts.length > 0 && (
              <>
                <span>•</span>
                <span style={{color: '#9b59b6'}}>Arxiv: {hiddenDebts.length} ta</span>
              </>
            )}
          </div>
          <div style={{display: 'flex', gap: '10px'}}>
            <button 
              className="btn-print"
              onClick={() => window.print()}
            >
              Chop etish
            </button>
            {debts.filter(d => d.status === "To'langan").length > 0 && (
              <button 
                onClick={hidePaidDebts}
                style={{
                  background: '#95a5a6',
                  color: 'white',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                To'langanlarni Yashirish
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;