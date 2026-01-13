// src/context/LanguageContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';

// Til ma'lumotlari
export const translations = {
  uz: {
    // Umumiy
    appName: 'Qarz Daftar',
    welcome: 'Xush kelibsiz',
    loading: 'Yuklanmoqda...',
    save: 'Saqlash',
    cancel: 'Bekor qilish',
    delete: 'O\'chirish',
    edit: 'Tahrirlash',
    view: 'Ko\'rish',
    search: 'Qidirish',
    filter: 'Filtr',
    
    // Navbar
    dashboard: 'Dashboard',
    debtors: 'Qarzdorlar',
    reports: 'Hisobotlar',
    settings: 'Sozlamalar',
    profile: 'Profil',
    admin: 'Admin',
    logout: 'Chiqish',
    login: 'Kirish',
    
    // Dashboard
    totalDebt: 'Jami Qarz',
    unpaidDebt: 'To\'lanmagan Qarz',
    totalCount: 'Jami Soni',
    addDebt: 'Qarz Qo\'shish',
    debtorName: 'Qarz oluvchi',
    amount: 'Miqdor',
    status: 'Holati',
    date: 'Sana',
    actions: 'Harakatlar',
    unpaid: 'To\'lanmagan',
    partiallyPaid: 'Qisman to\'langan',
    paid: 'To\'langan',
    all: 'Hammasi',
    
    // Debtors
    debtorList: 'Qarzdorlar Ro\'yxati',
    addDebtor: 'Yangi Qarzdor',
    phone: 'Telefon',
    totalAmount: 'Umumiy miqdor',
    activeDebts: 'Faol qarzlar',
    lastActivity: 'So\'ngi faollik',
    
    // Reports
    reportsTitle: 'Hisobotlar',
    monthlyReport: 'Oylik Hisobot',
    debtorReport: 'Qarzdorlar Hisoboti',
    statistics: 'Statistika',
    exportPdf: 'PDF Export',
    exportExcel: 'Excel Export',
    
    // Settings
    language: 'Til',
    currency: 'Valyuta',
    theme: 'Mavzu',
    notifications: 'Xabarnomalar',
    security: 'Xavfsizlik',
    dataBackup: 'Ma\'lumotlar Backup',
    uzbek: 'O\'zbekcha',
    russian: 'Ruscha',
    english: 'Inglizcha',
    som: 'So\'m',
    dollar: 'Dollar',
    euro: 'Yevro',
    light: 'Yorqin',
    dark: 'Qorong\'i',
    auto: 'Avtomatik',
    
    // Profile
    personalInfo: 'Shaxsiy ma\'lumotlar',
    accountInfo: 'Hisob ma\'lumotlari',
    activityLog: 'Faollik tarixi',
    
    // Login
    username: 'Foydalanuvchi nomi',
    password: 'Parol',
    loginTitle: 'Tizimga kirish',
    rememberMe: 'Meni eslab qol',
    forgotPassword: 'Parolni unutdingizmi?',
    
    // Admin
    userManagement: 'Foydalanuvchilar boshqaruvi',
    systemLogs: 'Tizim loglari',
    permissions: 'Ruxsatlar',
    
    // Common actions
    confirmDelete: 'O\'chirishni tasdiqlaysizmi?',
    saved: 'Saqlangan',
    error: 'Xatolik',
    success: 'Muvaffaqiyatli',
    
    // Status
    active: 'Faol',
    inactive: 'Nofaol',
    pending: 'Kutilmoqda',
    completed: 'Yakunlangan'
  },
  
  ru: {
    // Общие
    appName: 'Книга Долгов',
    welcome: 'Добро пожаловать',
    loading: 'Загрузка...',
    save: 'Сохранить',
    cancel: 'Отмена',
    delete: 'Удалить',
    edit: 'Редактировать',
    view: 'Просмотр',
    search: 'Поиск',
    filter: 'Фильтр',
    
    // Navbar
    dashboard: 'Дашборд',
    debtors: 'Должники',
    reports: 'Отчеты',
    settings: 'Настройки',
    profile: 'Профиль',
    admin: 'Админ',
    logout: 'Выйти',
    login: 'Войти',
    
    // Dashboard
    totalDebt: 'Общий долг',
    unpaidDebt: 'Неоплаченный долг',
    totalCount: 'Всего',
    addDebt: 'Добавить долг',
    debtorName: 'Должник',
    amount: 'Сумма',
    status: 'Статус',
    date: 'Дата',
    actions: 'Действия',
    unpaid: 'Не оплачено',
    partiallyPaid: 'Частично оплачено',
    paid: 'Оплачено',
    all: 'Все',
    
    // Debtors
    debtorList: 'Список должников',
    addDebtor: 'Новый должник',
    phone: 'Телефон',
    totalAmount: 'Общая сумма',
    activeDebts: 'Активные долги',
    lastActivity: 'Последняя активность',
    
    // Reports
    reportsTitle: 'Отчеты',
    monthlyReport: 'Ежемесячный отчет',
    debtorReport: 'Отчет по должникам',
    statistics: 'Статистика',
    exportPdf: 'Экспорт PDF',
    exportExcel: 'Экспорт Excel',
    
    // Settings
    language: 'Язык',
    currency: 'Валюта',
    theme: 'Тема',
    notifications: 'Уведомления',
    security: 'Безопасность',
    dataBackup: 'Резервная копия',
    uzbek: 'Узбекский',
    russian: 'Русский',
    english: 'Английский',
    som: 'Сум',
    dollar: 'Доллар',
    euro: 'Евро',
    light: 'Светлая',
    dark: 'Темная',
    auto: 'Авто',
    
    // Profile
    personalInfo: 'Личная информация',
    accountInfo: 'Информация об аккаунте',
    activityLog: 'История активности',
    
    // Login
    username: 'Имя пользователя',
    password: 'Пароль',
    loginTitle: 'Вход в систему',
    rememberMe: 'Запомнить меня',
    forgotPassword: 'Забыли пароль?',
    
    // Admin
    userManagement: 'Управление пользователями',
    systemLogs: 'Системные логи',
    permissions: 'Разрешения',
    
    // Common actions
    confirmDelete: 'Подтвердить удаление?',
    saved: 'Сохранено',
    error: 'Ошибка',
    success: 'Успешно',
    
    // Status
    active: 'Активный',
    inactive: 'Неактивный',
    pending: 'В ожидании',
    completed: 'Завершено'
  },
  
  en: {
    // General
    appName: 'Debt Book',
    welcome: 'Welcome',
    loading: 'Loading...',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    view: 'View',
    search: 'Search',
    filter: 'Filter',
    
    // Navbar
    dashboard: 'Dashboard',
    debtors: 'Debtors',
    reports: 'Reports',
    settings: 'Settings',
    profile: 'Profile',
    admin: 'Admin',
    logout: 'Logout',
    login: 'Login',
    
    // Dashboard
    totalDebt: 'Total Debt',
    unpaidDebt: 'Unpaid Debt',
    totalCount: 'Total Count',
    addDebt: 'Add Debt',
    debtorName: 'Debtor Name',
    amount: 'Amount',
    status: 'Status',
    date: 'Date',
    actions: 'Actions',
    unpaid: 'Unpaid',
    partiallyPaid: 'Partially Paid',
    paid: 'Paid',
    all: 'All',
    
    // Debtors
    debtorList: 'Debtors List',
    addDebtor: 'Add Debtor',
    phone: 'Phone',
    totalAmount: 'Total Amount',
    activeDebts: 'Active Debts',
    lastActivity: 'Last Activity',
    
    // Reports
    reportsTitle: 'Reports',
    monthlyReport: 'Monthly Report',
    debtorReport: 'Debtor Report',
    statistics: 'Statistics',
    exportPdf: 'Export PDF',
    exportExcel: 'Export Excel',
    
    // Settings
    language: 'Language',
    currency: 'Currency',
    theme: 'Theme',
    notifications: 'Notifications',
    security: 'Security',
    dataBackup: 'Data Backup',
    uzbek: 'Uzbek',
    russian: 'Russian',
    english: 'English',
    som: 'Som',
    dollar: 'Dollar',
    euro: 'Euro',
    light: 'Light',
    dark: 'Dark',
    auto: 'Auto',
    
    // Profile
    personalInfo: 'Personal Information',
    accountInfo: 'Account Information',
    activityLog: 'Activity Log',
    
    // Login
    username: 'Username',
    password: 'Password',
    loginTitle: 'Login',
    rememberMe: 'Remember Me',
    forgotPassword: 'Forgot Password?',
    
    // Admin
    userManagement: 'User Management',
    systemLogs: 'System Logs',
    permissions: 'Permissions',
    
    // Common actions
    confirmDelete: 'Confirm delete?',
    saved: 'Saved',
    error: 'Error',
    success: 'Success',
    
    // Status
    active: 'Active',
    inactive: 'Inactive',
    pending: 'Pending',
    completed: 'Completed'
  }
};

// Context yaratish
const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('uz');
  const [theme, setTheme] = useState('light');

  // LocalStorage'dan til va temani o'qish
  useEffect(() => {
    const savedLanguage = localStorage.getItem('appLanguage') || 'uz';
    const savedTheme = localStorage.getItem('appTheme') || 'light';
    
    setLanguage(savedLanguage);
    setTheme(savedTheme);
    
    // Document attributelarini o'rnatish
    document.documentElement.lang = savedLanguage;
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  // Tilni o'zgartirish
  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
    localStorage.setItem('appLanguage', newLanguage);
    document.documentElement.lang = newLanguage;
  };

  // Temani o'zgartirish
  const changeTheme = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('appTheme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  // Tarjima funksiyasi
  const t = (key) => {
    return translations[language]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{
      language,
      theme,
      changeLanguage,
      changeTheme,
      t
    }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};