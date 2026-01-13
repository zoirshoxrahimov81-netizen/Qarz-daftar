// src/components/Settings/Settings.jsx
import React, { useState, useEffect } from 'react';
import '../style/Settings.css';

// Til ma'lumotlari
const languages = {
  uz: {
    code: 'uz',
    name: 'O\'zbekcha',
    direction: 'ltr',
    flag: '🇺🇿',
    translations: {
      settings: 'Sozlamalar',
      systemSettings: 'Tizim va foydalanuvchi sozlamalarini boshqaring',
      generalSettings: 'Umumiy sozlamalar',
      language: 'Til',
      currency: 'Valyuta',
      theme: 'Mavzu',
      dateFormat: 'Sana formati',
      notificationSettings: 'Xabarnoma sozlamalari',
      enableNotifications: 'Xabarnomalarni yoqish',
      allNotifications: 'Barcha xabarnomalarni yoqish yoki o\'chirish',
      emailNotifications: 'Email xabarnomalari',
      emailNotificationsDesc: 'Email orqali xabarnomalarni olish',
      pushNotifications: 'Push xabarnomalari',
      pushNotificationsDesc: 'Brauzer push xabarnomalari',
      securitySettings: 'Xavfsizlik sozlamalari',
      twoFactorAuth: 'Ikki bosqichli autentifikatsiya',
      twoFactorAuthDesc: "Hisobingizni qo'shimcha himoya qilish",
      dataManagement: 'Ma\'lumotlar boshqaruvi',
      autoBackup: 'Avtomatik backup',
      autoBackupDesc: 'Ma\'lumotlarni avtomatik saqlash',
      backupFrequency: 'Backup chastotasi',
      exportData: 'Ma\'lumotlarni export qilish',
      importData: 'Ma\'lumotlarni import qilish',
      saveSettings: 'Sozlamalarni saqlash',
      resetSettings: 'Sozlamalarni tiklash',
      daily: 'Har kuni',
      weekly: 'Har hafta',
      monthly: 'Har oy',
      light: 'Yorqin',
      dark: 'Qorong\'i',
      auto: 'Avtomatik',
      som: 'So\'m (UZS)',
      dollar: 'Dollar (USD)',
      euro: 'Yevro (EUR)',
      ruble: 'Rubl (RUB)'
    }
  },
  ru: {
    code: 'ru',
    name: 'Русский',
    direction: 'ltr',
    flag: '🇷🇺',
    translations: {
      settings: 'Настройки',
      systemSettings: 'Управление системными и пользовательскими настройками',
      generalSettings: 'Основные настройки',
      language: 'Язык',
      currency: 'Валюта',
      theme: 'Тема',
      dateFormat: 'Формат даты',
      notificationSettings: 'Настройки уведомлений',
      enableNotifications: 'Включить уведомления',
      allNotifications: 'Включить или отключить все уведомления',
      emailNotifications: 'Email уведомления',
      emailNotificationsDesc: 'Получать уведомления по email',
      pushNotifications: 'Push уведомления',
      pushNotificationsDesc: 'Push уведомления в браузере',
      securitySettings: 'Настройки безопасности',
      twoFactorAuth: 'Двухфакторная аутентификация',
      twoFactorAuthDesc: 'Дополнительная защита вашей учетной записи',
      dataManagement: 'Управление данными',
      autoBackup: 'Автоматическое резервное копирование',
      autoBackupDesc: 'Автоматическое сохранение данных',
      backupFrequency: 'Частота резервного копирования',
      exportData: 'Экспорт данных',
      importData: 'Импорт данных',
      saveSettings: 'Сохранить настройки',
      resetSettings: 'Сбросить настройки',
      daily: 'Ежедневно',
      weekly: 'Еженедельно',
      monthly: 'Ежемесячно',
      light: 'Светлая',
      dark: 'Темная',
      auto: 'Авто',
      som: 'Сум (UZS)',
      dollar: 'Доллар (USD)',
      euro: 'Евро (EUR)',
      ruble: 'Рубль (RUB)'
    }
  },
  en: {
    code: 'en',
    name: 'English',
    direction: 'ltr',
    flag: '🇺🇸',
    translations: {
      settings: 'Settings',
      systemSettings: 'Manage system and user settings',
      generalSettings: 'General Settings',
      language: 'Language',
      currency: 'Currency',
      theme: 'Theme',
      dateFormat: 'Date Format',
      notificationSettings: 'Notification Settings',
      enableNotifications: 'Enable Notifications',
      allNotifications: 'Enable or disable all notifications',
      emailNotifications: 'Email Notifications',
      emailNotificationsDesc: 'Receive notifications by email',
      pushNotifications: 'Push Notifications',
      pushNotificationsDesc: 'Browser push notifications',
      securitySettings: 'Security Settings',
      twoFactorAuth: 'Two-Factor Authentication',
      twoFactorAuthDesc: 'Additional protection for your account',
      dataManagement: 'Data Management',
      autoBackup: 'Auto Backup',
      autoBackupDesc: 'Automatically save data',
      backupFrequency: 'Backup Frequency',
      exportData: 'Export Data',
      importData: 'Import Data',
      saveSettings: 'Save Settings',
      resetSettings: 'Reset Settings',
      daily: 'Daily',
      weekly: 'Weekly',
      monthly: 'Monthly',
      light: 'Light',
      dark: 'Dark',
      auto: 'Auto',
      som: 'Som (UZS)',
      dollar: 'Dollar (USD)',
      euro: 'Euro (EUR)',
      ruble: 'Ruble (RUB)'
    }
  }
};

// Sana formatlari
const dateFormats = {
  uz: [
    { value: 'dd.mm.yyyy', label: 'DD.MM.YYYY' },
    { value: 'mm/dd/yyyy', label: 'MM/DD/YYYY' },
    { value: 'yyyy-mm-dd', label: 'YYYY-MM-DD' }
  ],
  ru: [
    { value: 'dd.mm.yyyy', label: 'ДД.ММ.ГГГГ' },
    { value: 'mm/dd/yyyy', label: 'ММ/ДД/ГГГГ' },
    { value: 'yyyy-mm-dd', label: 'ГГГГ-ММ-ДД' }
  ],
  en: [
    { value: 'dd.mm.yyyy', label: 'DD.MM.YYYY' },
    { value: 'mm/dd/yyyy', label: 'MM/DD/YYYY' },
    { value: 'yyyy-mm-dd', label: 'YYYY-MM-DD' }
  ]
};

const Settings = () => {
  // LocalStorage'dan sozlamalarni o'qish
  const getInitialSettings = () => {
    const savedSettings = localStorage.getItem('appSettings');
    const defaultSettings = {
      language: 'uz',
      currency: 'UZS',
      notifications: true,
      emailNotifications: true,
      pushNotifications: true,
      theme: 'light',
      dateFormat: 'dd.mm.yyyy',
      autoBackup: true,
      backupFrequency: 'daily',
      twoFactorAuth: false
    };
    
    return savedSettings ? { ...defaultSettings, ...JSON.parse(savedSettings) } : defaultSettings;
  };

  const [settings, setSettings] = useState(getInitialSettings());
  const [currentLanguage, setCurrentLanguage] = useState(languages[settings.language]);
  const [activeMenu, setActiveMenu] = useState('general');

  // Til o'zgarganda document direction'ni o'zgartirish
  useEffect(() => {
    document.documentElement.dir = currentLanguage.direction;
    document.documentElement.lang = currentLanguage.code;
    
    // Theme o'zgartirish
    document.documentElement.setAttribute('data-theme', settings.theme);
    
    // LocalStorage'ga saqlash
    localStorage.setItem('appSettings', JSON.stringify(settings));
  }, [settings, currentLanguage]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    
    setSettings({
      ...settings,
      [name]: newValue
    });

    // Agar til o'zgarsa
    if (name === 'language' && languages[value]) {
      setCurrentLanguage(languages[value]);
    }
  };

  const handleSave = () => {
    localStorage.setItem('appSettings', JSON.stringify(settings));
    
    // Tizim tilini global o'zgarish
    localStorage.setItem('appLanguage', settings.language);
    
    // Sahifani yangilash (kerak bo'lsa)
    window.location.reload();
  };

  const handleReset = () => {
    const defaultSettings = {
      language: 'uz',
      currency: 'UZS',
      notifications: true,
      emailNotifications: true,
      pushNotifications: true,
      theme: 'light',
      dateFormat: 'dd.mm.yyyy',
      autoBackup: true,
      backupFrequency: 'daily',
      twoFactorAuth: false
    };
    
    setSettings(defaultSettings);
    setCurrentLanguage(languages.uz);
  };

  const handleExportData = () => {
    const data = {
      debts: localStorage.getItem('debts') || '[]',
      users: localStorage.getItem('qarzUser') || '{}',
      settings: localStorage.getItem('appSettings') || '{}'
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `qarz-data-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportData = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target.result);
          
          if (data.debts) localStorage.setItem('debts', data.debts);
          if (data.users) localStorage.setItem('qarzUser', data.users);
          if (data.settings) {
            localStorage.setItem('appSettings', data.settings);
            const newSettings = JSON.parse(data.settings);
            setSettings(newSettings);
            if (newSettings.language && languages[newSettings.language]) {
              setCurrentLanguage(languages[newSettings.language]);
            }
          }
          
          alert(currentLanguage.code === 'uz' 
            ? 'Ma\'lumotlar muvaffaqiyatli yuklandi!' 
            : currentLanguage.code === 'ru'
            ? 'Данные успешно загружены!'
            : 'Data imported successfully!'
          );
          
          window.location.reload();
        } catch (error) {
          alert(currentLanguage.code === 'uz' 
            ? 'Faylni o\'qishda xatolik!' 
            : currentLanguage.code === 'ru'
            ? 'Ошибка при чтении файла!'
            : 'Error reading file!'
          );
        }
      };
      reader.readAsText(file);
    }
  };

  const t = (key) => {
    return currentLanguage.translations[key] || key;
  };

  // Menu items
  const menuItems = [
    { id: 'general', icon: '⚙️', label: t('generalSettings') },
    { id: 'notifications', icon: '🔔', label: t('notificationSettings') },
    { id: 'security', icon: '🔒', label: t('securitySettings') },
    { id: 'data', icon: '💾', label: t('dataManagement') }
  ];

  return (
    <div className="settings-container">
      <div className="settings-header">
        <h1>{t('settings')}</h1>
        <p>{t('systemSettings')}</p>
      </div>

      <div className="settings-content">
        <div className="settings-sidebar">
          <div className="settings-menu">
            {menuItems.map(item => (
              <button
                key={item.id}
                className={`settings-menu-item ${activeMenu === item.id ? 'active' : ''}`}
                onClick={() => setActiveMenu(item.id)}
              >
                <span className="menu-icon">{item.icon}</span>
                <span className="menu-label">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="settings-main">
          {/* Umumiy sozlamalar */}
          {activeMenu === 'general' && (
            <div className="settings-section">
              <h3>{t('generalSettings')}</h3>
              
              <div className="settings-grid">
                <div className="setting-item">
                  <label>{t('language')}</label>
                  <div className="language-selector">
                    {Object.values(languages).map(lang => (
                      <button
                        key={lang.code}
                        className={`lang-btn ${settings.language === lang.code ? 'active' : ''}`}
                        onClick={() => handleChange({ target: { name: 'language', value: lang.code } })}
                      >
                        <span className="lang-flag">{lang.flag}</span>
                        <span className="lang-name">{lang.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="setting-item">
                  <label>{t('currency')}</label>
                  <select 
                    name="currency" 
                    value={settings.currency}
                    onChange={handleChange}
                    className="currency-select"
                  >
                    <option value="UZS">{t('som')}</option>
                    <option value="USD">{t('dollar')}</option>
                    <option value="EUR">{t('euro')}</option>
                    <option value="RUB">{t('ruble')}</option>
                  </select>
                </div>

                <div className="setting-item">
                  <label>{t('theme')}</label>
                  <div className="theme-selector">
                    {['light', 'dark', 'auto'].map(theme => (
                      <button
                        key={theme}
                        className={`theme-btn ${settings.theme === theme ? 'active' : ''}`}
                        onClick={() => handleChange({ target: { name: 'theme', value: theme } })}
                      >
                        <span className="theme-icon">
                          {theme === 'light' ? '☀️' : theme === 'dark' ? '🌙' : '⚙️'}
                        </span>
                        <span className="theme-name">{t(theme)}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="setting-item">
                  <label>{t('dateFormat')}</label>
                  <select 
                    name="dateFormat" 
                    value={settings.dateFormat}
                    onChange={handleChange}
                  >
                    {dateFormats[currentLanguage.code]?.map(format => (
                      <option key={format.value} value={format.value}>
                        {format.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Xabarnomalar */}
          {activeMenu === 'notifications' && (
            <div className="settings-section">
              <h3>{t('notificationSettings')}</h3>
              
              <div className="settings-list">
                <div className="setting-toggle">
                  <div>
                    <h4>{t('enableNotifications')}</h4>
                    <p>{t('allNotifications')}</p>
                  </div>
                  <label className="switch">
                    <input 
                      type="checkbox" 
                      name="notifications"
                      checked={settings.notifications}
                      onChange={handleChange}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="setting-toggle">
                  <div>
                    <h4>{t('emailNotifications')}</h4>
                    <p>{t('emailNotificationsDesc')}</p>
                  </div>
                  <label className="switch">
                    <input 
                      type="checkbox" 
                      name="emailNotifications"
                      checked={settings.emailNotifications}
                      onChange={handleChange}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="setting-toggle">
                  <div>
                    <h4>{t('pushNotifications')}</h4>
                    <p>{t('pushNotificationsDesc')}</p>
                  </div>
                  <label className="switch">
                    <input 
                      type="checkbox" 
                      name="pushNotifications"
                      checked={settings.pushNotifications}
                      onChange={handleChange}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Xavfsizlik */}
          {activeMenu === 'security' && (
            <div className="settings-section">
              <h3>{t('securitySettings')}</h3>
              
              <div className="settings-list">
                <div className="setting-toggle">
                  <div>
                    <h4>{t('twoFactorAuth')}</h4>
                    <p>{t('twoFactorAuthDesc')}</p>
                  </div>
                  <label className="switch">
                    <input 
                      type="checkbox" 
                      name="twoFactorAuth"
                      checked={settings.twoFactorAuth}
                      onChange={handleChange}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Ma'lumotlar boshqaruvi */}
          {activeMenu === 'data' && (
            <div className="settings-section">
              <h3>{t('dataManagement')}</h3>
              
              <div className="data-management">
                <div className="setting-toggle">
                  <div>
                    <h4>{t('autoBackup')}</h4>
                    <p>{t('autoBackupDesc')}</p>
                  </div>
                  <label className="switch">
                    <input 
                      type="checkbox" 
                      name="autoBackup"
                      checked={settings.autoBackup}
                      onChange={handleChange}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                {settings.autoBackup && (
                  <div className="setting-item">
                    <label>{t('backupFrequency')}</label>
                    <select 
                      name="backupFrequency" 
                      value={settings.backupFrequency}
                      onChange={handleChange}
                    >
                      <option value="daily">{t('daily')}</option>
                      <option value="weekly">{t('weekly')}</option>
                      <option value="monthly">{t('monthly')}</option>
                    </select>
                  </div>
                )}

                <div className="data-actions">
                  <button className="btn btn-export" onClick={handleExportData}>
                    {t('exportData')}
                  </button>
                  
                  <div className="import-container">
                    <input 
                      type="file" 
                      id="importFile" 
                      accept=".json" 
                      onChange={handleImportData}
                      style={{ display: 'none' }}
                    />
                    <label htmlFor="importFile" className="btn btn-import">
                      {t('importData')}
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Harakatlar */}
          <div className="settings-actions">
            <button className="btn btn-primary" onClick={handleSave}>
              {t('saveSettings')}
            </button>
            <button className="btn btn-secondary" onClick={handleReset}>
              {t('resetSettings')}
            </button>
          </div>
        </div>
      </div>

      {/* Preview (demo ko'rinishi) */}
      <div className="settings-preview">
        <h4>Preview:</h4>
        <div className="preview-card">
          <p><strong>Current Language:</strong> {currentLanguage.name} {currentLanguage.flag}</p>
          <p><strong>Currency:</strong> {settings.currency}</p>
          <p><strong>Theme:</strong> {t(settings.theme)}</p>
          <p><strong>Date Format:</strong> {
            dateFormats[currentLanguage.code]?.find(f => f.value === settings.dateFormat)?.label
          }</p>
          <p><strong>Notifications:</strong> {settings.notifications ? '✅ On' : '❌ Off'}</p>
        </div>
      </div>
    </div>
  );
};

export default Settings;