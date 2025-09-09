import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { Telemedicine } from './components/Telemedicine';
import { SymptomChecker } from './components/SymptomChecker';
import { HealthRecords } from './components/HealthRecords';
import { MedicineTracker } from './components/MedicineTracker';
import { OfflineIndicator } from './components/OfflineIndicator';
import { Guide } from './components/Guide';
import { Login } from './components/Login';
import { Signup } from './components/Signup';
import { UserDashboard } from './components/dashboards/UserDashboard';
import { DoctorDashboard } from './components/dashboards/DoctorDashboard';
import { PharmacyDashboard } from './components/dashboards/PharmacyDashboard';
import { HealthDeptDashboard } from './components/dashboards/HealthDeptDashboard';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { StockManagement } from './components/pharmacy/StockManagement';
import { MedicineRequests } from './components/pharmacy/MedicineRequests';
import { SupplyChain } from './components/pharmacy/SupplyChain';
import { Reports } from './components/pharmacy/Reports';
const AppContent = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [currentLanguage, setCurrentLanguage] = useState('english');
  const [isOnline, setIsOnline] = useState(true);
  const {
    isAuthenticated,
    currentUser,
    logout
  } = useAuth();
  const [authView, setAuthView] = useState<'login' | 'signup'>('login');
  // Simulate offline detection
  useEffect(() => {
    const handleOnlineStatus = () => setIsOnline(navigator.onLine);
    window.addEventListener('online', handleOnlineStatus);
    window.addEventListener('offline', handleOnlineStatus);
    return () => {
      window.removeEventListener('online', handleOnlineStatus);
      window.removeEventListener('offline', handleOnlineStatus);
    };
  }, []);
  const handleLogout = () => {
    logout();
    setAuthView('login');
  };
  const renderDashboard = () => {
    if (!currentUser) return null;
    switch (currentUser.role) {
      case 'doctor':
        return <DoctorDashboard setCurrentPage={setCurrentPage} language={currentLanguage} />;
      case 'pharmacy':
        return <PharmacyDashboard setCurrentPage={setCurrentPage} language={currentLanguage} />;
      case 'healthDept':
        return <HealthDeptDashboard setCurrentPage={setCurrentPage} language={currentLanguage} />;
      default:
        // 'user'
        return <UserDashboard setCurrentPage={setCurrentPage} language={currentLanguage} />;
    }
  };
  const renderPage = () => {
    // Pharmacy specific pages
    if (currentUser?.role === 'pharmacy') {
      switch (currentPage) {
        case 'dashboard':
          return renderDashboard();
        case 'stockManagement':
          return <StockManagement language={currentLanguage} isOnline={isOnline} />;
        case 'medicineRequests':
          return <MedicineRequests language={currentLanguage} isOnline={isOnline} />;
        case 'supplyChain':
          return <SupplyChain language={currentLanguage} isOnline={isOnline} />;
        case 'reports':
          return <Reports language={currentLanguage} isOnline={isOnline} />;
        default:
          return renderDashboard();
      }
    }
    // Common pages for other roles
    switch (currentPage) {
      case 'dashboard':
        return renderDashboard();
      case 'telemedicine':
        return <Telemedicine language={currentLanguage} isOnline={isOnline} />;
      case 'symptomChecker':
        return <SymptomChecker language={currentLanguage} isOnline={isOnline} />;
      case 'healthRecords':
        return <HealthRecords language={currentLanguage} isOnline={isOnline} />;
      case 'medicineTracker':
        return <MedicineTracker language={currentLanguage} isOnline={isOnline} />;
      case 'guide':
        return <Guide language={currentLanguage} setCurrentPage={setCurrentPage} />;
      default:
        return renderDashboard();
    }
  };
  if (!isAuthenticated) {
    return <div className="flex flex-col w-full min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
        <div className="absolute top-4 right-4">
          <div className="relative">
            <select value={currentLanguage} onChange={e => setCurrentLanguage(e.target.value)} className="appearance-none bg-gradient-to-r from-blue-600 to-blue-700 text-white px-3 py-1.5 pr-8 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-md">
              <option value="english">English</option>
              <option value="hindi">हिंदी</option>
              <option value="punjabi">ਪੰਜਾਬੀ</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center">
          {authView === 'login' ? <Login language={currentLanguage} switchToSignup={() => setAuthView('signup')} /> : <Signup language={currentLanguage} switchToLogin={() => setAuthView('login')} />}
        </div>
      </div>;
  }
  return <div className="flex flex-col w-full min-h-screen bg-gray-50">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} currentLanguage={currentLanguage} setCurrentLanguage={setCurrentLanguage} currentUser={currentUser} onLogout={handleLogout} />
      {!isOnline && <OfflineIndicator language={currentLanguage} />}
      <main className="flex-1 p-4 md:p-6 bg-gradient-to-b from-gray-50 to-gray-100">
        {renderPage()}
      </main>
    </div>;
};
export function App() {
  const [currentLanguage, setCurrentLanguage] = useState('english');
  return <AuthProvider>
      <DataProvider language={currentLanguage}>
        <AppContent />
      </DataProvider>
    </AuthProvider>;
}