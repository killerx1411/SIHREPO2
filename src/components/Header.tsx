import React, { useState } from 'react';
import { HomeIcon, VideoIcon, MessageCircleIcon, FileTextIcon, PackageIcon, MenuIcon, LogOutIcon, UserIcon, BoxIcon, ClipboardListIcon, TruckIcon, BarChart2Icon, AlertCircleIcon, GlobeIcon, BarChartIcon, MapIcon, UsersIcon, ActivityIcon, FileBarChart2Icon, DatabaseIcon, ClipboardIcon } from 'lucide-react';
import { LanguageSelector } from './LanguageSelector';
interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  currentLanguage: string;
  setCurrentLanguage: (language: string) => void;
  currentUser?: {
    role: string;
    username: string;
  } | null;
  onLogout?: () => void;
}
export function Header({
  currentPage,
  setCurrentPage,
  currentLanguage,
  setCurrentLanguage,
  currentUser,
  onLogout
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  // Navigation items based on user role
  const getNavigationItems = () => {
    if (!currentUser) return [];
    switch (currentUser.role) {
      case 'doctor':
        return [{
          id: 'dashboard',
          label: 'Dashboard',
          icon: <HomeIcon size={20} />
        }, {
          id: 'telemedicine',
          label: 'Consult Patient',
          icon: <VideoIcon size={20} />
        }, {
          id: 'healthRecords',
          label: 'Patient Records',
          icon: <FileTextIcon size={20} />
        }, {
          id: 'medicineTracker',
          label: 'Prescriptions',
          icon: <ClipboardIcon size={20} />
        }];
      case 'pharmacy':
        return [{
          id: 'dashboard',
          label: 'Dashboard',
          icon: <HomeIcon size={20} />
        }, {
          id: 'stockManagement',
          label: 'Stock Management',
          icon: <PackageIcon size={20} />
        }, {
          id: 'medicineRequests',
          label: 'Medicine Requests',
          icon: <ClipboardListIcon size={20} />
        }, {
          id: 'supplyChain',
          label: 'Supply Chain',
          icon: <TruckIcon size={20} />
        }, {
          id: 'reports',
          label: 'Reports',
          icon: <BarChartIcon size={20} />
        }];
      case 'healthDept':
        return [{
          id: 'dashboard',
          label: 'Dashboard',
          icon: <HomeIcon size={20} />
        }, {
          id: 'districtHealth',
          label: 'District Health',
          icon: <MapIcon size={20} />
        }, {
          id: 'resourceAllocation',
          label: 'Resources',
          icon: <DatabaseIcon size={20} />
        }, {
          id: 'healthWorkers',
          label: 'Health Workers',
          icon: <UsersIcon size={20} />
        }, {
          id: 'analytics',
          label: 'Analytics',
          icon: <FileBarChart2Icon size={20} />
        }];
      default:
        // 'user'
        return [{
          id: 'dashboard',
          label: 'Dashboard',
          icon: <HomeIcon size={20} />
        }, {
          id: 'telemedicine',
          label: 'Consult Doctor',
          icon: <VideoIcon size={20} />
        }, {
          id: 'symptomChecker',
          label: 'Symptom Check',
          icon: <MessageCircleIcon size={20} />
        }, {
          id: 'healthRecords',
          label: 'Health Records',
          icon: <FileTextIcon size={20} />
        }, {
          id: 'medicineTracker',
          label: 'Medicines',
          icon: <PackageIcon size={20} />
        }];
    }
  };
  const navigationItems = getNavigationItems();
  const getTranslatedLabel = (id: string) => {
    const translations: Record<string, Record<string, string>> = {
      dashboard: {
        english: 'Dashboard',
        hindi: 'डैशबोर्ड',
        punjabi: 'ਡੈਸ਼ਬੋਰਡ'
      },
      telemedicine: {
        english: 'Consult Doctor',
        hindi: 'डॉक्टर से परामर्श',
        punjabi: 'ਡਾਕਟਰ ਨਾਲ ਸਲਾਹ'
      },
      symptomChecker: {
        english: 'Symptom Check',
        hindi: 'लक्षण जांच',
        punjabi: 'ਲੱਛਣ ਜਾਂਚ'
      },
      healthRecords: {
        english: 'Health Records',
        hindi: 'स्वास्थ्य रिकॉर्ड',
        punjabi: 'ਸਿਹਤ ਰਿਕਾਰਡ'
      },
      medicineTracker: {
        english: 'Medicines',
        hindi: 'दवाइयां',
        punjabi: 'ਦਵਾਈਆਂ'
      },
      profile: {
        english: 'Profile',
        hindi: 'प्रोफाइल',
        punjabi: 'ਪ੍ਰੋਫਾਈਲ'
      },
      logout: {
        english: 'Logout',
        hindi: 'लॉग आउट',
        punjabi: 'ਲੌਗ ਆਊਟ'
      },
      user: {
        english: 'User',
        hindi: 'उपयोगकर्ता',
        punjabi: 'ਯੂਜ਼ਰ'
      },
      doctor: {
        english: 'Doctor',
        hindi: 'डॉक्टर',
        punjabi: 'ਡਾਕਟਰ'
      },
      pharmacy: {
        english: 'Pharmacy',
        hindi: 'फार्मेसी',
        punjabi: 'ਫਾਰਮੇਸੀ'
      },
      healthDept: {
        english: 'Health Dept',
        hindi: 'स्वास्थ्य विभाग',
        punjabi: 'ਸਿਹਤ ਵਿਭਾਗ'
      },
      stockManagement: {
        english: 'Stock Management',
        hindi: 'स्टॉक प्रबंधन',
        punjabi: 'ਸਟਾਕ ਪ੍ਰਬੰਧਨ'
      },
      medicineRequests: {
        english: 'Medicine Requests',
        hindi: 'दवा अनुरोध',
        punjabi: 'ਦਵਾਈ ਬੇਨਤੀਆਂ'
      },
      supplyChain: {
        english: 'Supply Chain',
        hindi: 'आपूर्ति श्रृंखला',
        punjabi: 'ਸਪਲਾਈ ਚੇਨ'
      },
      reports: {
        english: 'Reports',
        hindi: 'रिपोर्ट',
        punjabi: 'ਰਿਪੋਰਟਾਂ'
      },
      districtHealth: {
        english: 'District Health',
        hindi: 'जिला स्वास्थ्य',
        punjabi: 'ਜ਼ਿਲ੍ਹਾ ਸਿਹਤ'
      },
      resourceAllocation: {
        english: 'Resources',
        hindi: 'संसाधन',
        punjabi: 'ਸਰੋਤ'
      },
      healthWorkers: {
        english: 'Health Workers',
        hindi: 'स्वास्थ्य कर्मचारी',
        punjabi: 'ਸਿਹਤ ਕਰਮਚਾਰੀ'
      },
      analytics: {
        english: 'Analytics',
        hindi: 'विश्लेषण',
        punjabi: 'ਵਿਸ਼ਲੇਸ਼ਣ'
      }
    };
    return translations[id]?.[currentLanguage] || translations[id]?.['english'];
  };
  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'doctor':
        return 'bg-green-100 text-green-800';
      case 'pharmacy':
        return 'bg-purple-100 text-purple-800';
      case 'healthDept':
        return 'bg-amber-100 text-amber-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };
  return <header className="bg-blue-700 text-white shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <img src="https://cdn-icons-png.flaticon.com/512/2966/2966327.png" alt="HealthConnect Logo" className="h-8 w-8 mr-2" />
            <h1 className="text-xl font-bold">
              {currentLanguage === 'english' && 'HealthConnect'}
              {currentLanguage === 'hindi' && 'हेल्थकनेक्ट'}
              {currentLanguage === 'punjabi' && 'ਹੈਲਥਕਨੈਕਟ'}
            </h1>
          </div>
          <div className="flex items-center">
            <LanguageSelector currentLanguage={currentLanguage} setCurrentLanguage={setCurrentLanguage} />
            {currentUser && <div className="relative ml-4">
                <button className="flex items-center space-x-1 bg-blue-800 hover:bg-blue-900 px-3 py-1.5 rounded-md" onClick={() => setUserMenuOpen(!userMenuOpen)}>
                  <UserIcon size={16} className="mr-1" />
                  <span className="max-w-[100px] truncate">
                    {currentUser.username}
                  </span>
                  <span className={`text-xs px-1.5 py-0.5 rounded-full ${getRoleBadgeColor(currentUser.role)}`}>
                    {getTranslatedLabel(currentUser.role)}
                  </span>
                </button>
                {userMenuOpen && <div className="absolute right-0 mt-1 bg-white text-gray-800 shadow-lg rounded-md overflow-hidden z-10 w-48">
                    <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">
                      {getTranslatedLabel('profile')}
                    </button>
                    <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600 flex items-center" onClick={onLogout}>
                      <LogOutIcon size={16} className="mr-2" />
                      {getTranslatedLabel('logout')}
                    </button>
                  </div>}
              </div>}
            <button className="ml-4 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
              <MenuIcon size={24} />
            </button>
          </div>
        </div>
        {/* Desktop Navigation */}
        <nav className="hidden md:flex mt-4 space-x-6">
          {navigationItems.map(item => <button key={item.id} onClick={() => setCurrentPage(item.id)} className={`flex items-center px-3 py-2 rounded-md transition-colors ${currentPage === item.id ? 'bg-blue-800 text-white' : 'text-blue-100 hover:bg-blue-600'}`}>
              {item.icon}
              <span className="ml-2">{getTranslatedLabel(item.id)}</span>
            </button>)}
        </nav>
        {/* Mobile Navigation */}
        {menuOpen && <nav className="md:hidden mt-4 flex flex-col space-y-2">
            {navigationItems.map(item => <button key={item.id} onClick={() => {
          setCurrentPage(item.id);
          setMenuOpen(false);
        }} className={`flex items-center px-3 py-2 rounded-md transition-colors ${currentPage === item.id ? 'bg-blue-800 text-white' : 'text-blue-100 hover:bg-blue-600'}`}>
                {item.icon}
                <span className="ml-2">{getTranslatedLabel(item.id)}</span>
              </button>)}
          </nav>}
      </div>
    </header>;
}