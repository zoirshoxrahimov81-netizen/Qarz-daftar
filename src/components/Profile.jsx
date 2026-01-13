// Profile.jsx
import { useState, useEffect } from "react";
import "../style/Profile.css"
const Profile = () => {
  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  useEffect(() => {
    // Foydalanuvchi ma'lumotlarini o'qish
    const userData = localStorage.getItem("qarzUser");
    if (userData) {
      const parsedData = JSON.parse(userData);
      setUser(parsedData);
      setFormData({
        name: parsedData.name || "",
        email: parsedData.email || "",
        phone: parsedData.phone || "",
        address: parsedData.address || ""
      });
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSave = () => {
    // Yangilangan ma'lumotlarni saqlash
    const updatedUser = {
      ...user,
      ...formData,
      updatedAt: new Date().toISOString()
    };
    
    localStorage.setItem("qarzUser", JSON.stringify(updatedUser));
    setUser(updatedUser);
    setEditing(false);
    alert("Profil ma'lumotlari saqlandi!");
  };

  // Statistik ma'lumotlar (misol uchun)
  const userStats = {
    totalDebts: 12,
    totalAmount: 15000000,
    activeDebts: 8,
    paidDebts: 4
  };

  if (!user) {
    return (
      <div className="profile-container">
        <div className="loading">Yuklanmoqda...</div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>Profil</h1>
        <button 
          className={`btn ${editing ? "btn-cancel" : "btn-edit"}`}
          onClick={() => setEditing(!editing)}
        >
          {editing ? "Bekor qilish" : "Tahrirlash"}
        </button>
      </div>

      <div className="profile-content">
        <div className="profile-sidebar">
          <div className="avatar-section">
            <div className="avatar-large">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h2>{user.name}</h2>
            <p className="user-role">
              {user.role === "admin" ? "Administrator" : "Foydalanuvchi"}
            </p>
            <p className="member-since">
              A'zo bo'lgan sana: {new Date().toLocaleDateString('uz-UZ')}
            </p>
          </div>

          <div className="stats-card">
            <h3>Statistika</h3>
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-label">Jami qarzlar</span>
                <span className="stat-value">{userStats.totalDebts}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Faol qarzlar</span>
                <span className="stat-value">{userStats.activeDebts}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">To'langan</span>
                <span className="stat-value">{userStats.paidDebts}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Umumiy summa</span>
                <span className="stat-value">
                  {userStats.totalAmount.toLocaleString()} so'm
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-main">
          <div className="profile-card">
            <h3>Shaxsiy ma'lumotlar</h3>
            
            <div className="form-section">
              <div className="form-group">
                <label>Ism va Familiya</label>
                {editing ? (
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Ism va familiya"
                  />
                ) : (
                  <div className="info-value">{user.name}</div>
                )}
              </div>

              <div className="form-group">
                <label>Foydalanuvchi nomi</label>
                <div className="info-value">{user.username}</div>
              </div>

              <div className="form-group">
                <label>Email manzil</label>
                {editing ? (
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="email@example.com"
                  />
                ) : (
                  <div className="info-value">
                    {user.email || "Ko'rsatilmagan"}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label>Telefon raqam</label>
                {editing ? (
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+998 XX XXX XX XX"
                  />
                ) : (
                  <div className="info-value">
                    {user.phone || "Ko'rsatilmagan"}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label>Manzil</label>
                {editing ? (
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Manzilingizni kiriting"
                    rows="3"
                  />
                ) : (
                  <div className="info-value">
                    {user.address || "Ko'rsatilmagan"}
                  </div>
                )}
              </div>

              {editing && (
                <div className="form-actions">
                  <button className="btn btn-save" onClick={handleSave}>
                    Saqlash
                  </button>
                  <button 
                    className="btn btn-cancel" 
                    onClick={() => setEditing(false)}
                  >
                    Bekor qilish
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="profile-card">
            <h3>Hisob faolligi</h3>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-icon">📊</div>
                <div className="activity-content">
                  <p><strong>Dashboard yaratildi</strong></p>
                  <small>{new Date().toLocaleDateString('uz-UZ')}</small>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon">👥</div>
                <div className="activity-content">
                  <p><strong>Qarzdorlar ro'yxati qo'shildi</strong></p>
                  <small>{new Date().toLocaleDateString('uz-UZ')}</small>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon">📈</div>
                <div className="activity-content">
                  <p><strong>Hisobotlar tizimi faollashtirildi</strong></p>
                  <small>{new Date().toLocaleDateString('uz-UZ')}</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;