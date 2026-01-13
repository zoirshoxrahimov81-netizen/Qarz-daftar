// Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../components/Login/Login.css";

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Demo foydalanuvchilar
  const demoUsers = [
    { username: "admin", password: "admin123", name: "Admin", role: "admin" },
    { username: "user", password: "user123", name: "Foydalanuvchi", role: "user" },
    { username: "test", password: "test123", name: "Test", role: "user" }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validatsiya
    if (!username.trim() || !password.trim()) {
      setError("Iltimos, foydalanuvchi nomi va parolni kiriting");
      return;
    }
    
    setError("");
    setLoading(true);

    try {
      // Qisqa kutish (simulyatsiya uchun)
      await new Promise(resolve => setTimeout(resolve, 500));

      // Foydalanuvchini tekshirish
      const user = demoUsers.find(
        user => user.username.toLowerCase() === username.toLowerCase() && 
               user.password === password
      );

      if (user) {
        // Login muvaffaqiyatli
        const userData = {
          username: user.username,
          name: user.name,
          role: user.role,
          isAuthenticated: true,
          token: "demo-token-" + Date.now()
        };
        
        // LocalStorage'ga saqlash (bir xil kalit bilan)
        try {
          localStorage.setItem("qarzUser", JSON.stringify(userData));
          localStorage.setItem("isAuthenticated", "true");
        } catch (storageError) {
          console.warn("LocalStorage saqlashda xatolik:", storageError);
        }
        
        // OnLogin callback'ni chaqirish (agar mavjud bo'lsa)
        if (typeof onLogin === "function") {
          onLogin(userData);
        }
        
        // Dashboard'ga yo'naltirish
        navigate("/dashboard", { replace: true });
      } else {
        // Xato xabarini ko'rsatish
        setError("Foydalanuvchi nomi yoki parol noto'g'ri");
      }
    } catch (err) {
      console.error("Login xatosi:", err);
      setError("Tizimda xatolik yuz berdi. Iltimos, keyinroq urinib ko'ring.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (demoUsername, demoPassword) => {
    setUsername(demoUsername);
    setPassword(demoPassword);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && username && password && !loading) {
      handleSubmit(e);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-logo">
          <h1>Qarz Daftar</h1>
          <p>Qarzlar boshqaruv tizimiga xush kelibsiz</p>
        </div>

        {error && (
          <div className="error-message" style={{
            backgroundColor: '#ffebee',
            color: '#c62828',
            padding: '10px',
            borderRadius: '4px',
            marginBottom: '15px',
            border: '1px solid #ef9a9a'
          }}>
            ⚠️ {error}
          </div>
        )}

        <form className="login-form" onSubmit={handleSubmit} onKeyPress={handleKeyPress}>
          <div className="form-group">
            <label htmlFor="username">Foydalanuvchi nomi</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Foydalanuvchi nomini kiriting"
              required
              disabled={loading}
              autoComplete="username"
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
            <label htmlFor="password">Parol</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Parolni kiriting"
              required
              disabled={loading}
              autoComplete="current-password"
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '16px'
              }}
            />
          </div>

          <button 
            type="submit" 
            className="login-btn"
            disabled={loading || !username.trim() || !password.trim()}
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: loading ? '#95a5a6' : '#3498db',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '16px',
              cursor: loading ? 'not-allowed' : 'pointer',
              marginTop: '20px'
            }}
          >
            {loading ? (
              <>
                <span style={{marginRight: '8px'}}>⌛</span>
                Kirilmoqda...
              </>
            ) : "Tizimga kirish"}
          </button>
        </form>

        <div className="demo-credentials" style={{
          marginTop: '30px',
          padding: '15px',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          border: '1px solid #e9ecef'
        }}>
          <h4 style={{marginTop: 0, color: '#2c3e50'}}>Demo ma'lumotlar:</h4>
          <p style={{color: '#7f8c8d', fontSize: '14px'}}>
            Quyidagi ma'lumotlardan birini foydalanishingiz mumkin:
          </p>
          
          <div style={{display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '15px'}}>
            {demoUsers.map((user, index) => (
              <div key={index} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '8px',
                backgroundColor: 'white',
                borderRadius: '6px',
                border: '1px solid #e0e0e0'
              }}>
                <div>
                  <strong style={{color: '#2c3e50'}}>{user.name}</strong>
                  <div style={{fontSize: '12px', color: '#7f8c8d'}}>
                    Login: {user.username} | Parol: {user.password}
                  </div>
                </div>
                <button
                  onClick={() => handleDemoLogin(user.username, user.password)}
                  style={{
                    background: '#e3f2fd',
                    border: '1px solid #3498db',
                    color: '#3498db',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: '500',
                    transition: 'all 0.2s'
                  }}
                  onMouseOver={(e) => e.target.style.backgroundColor = '#d1ecf1'}
                  onMouseOut={(e) => e.target.style.backgroundColor = '#e3f2fd'}
                >
                  Foydalanish
                </button>
              </div>
            ))}
          </div>
          
          <div style={{
            marginTop: '15px',
            padding: '10px',
            backgroundColor: '#fff3cd',
            border: '1px solid #ffeaa7',
            borderRadius: '4px',
            fontSize: '12px',
            color: '#856404'
          }}>
            ⓘ Eslatma: Bu demo tizim. Barcha ma'lumotlar faqat ko'rish uchun.
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;