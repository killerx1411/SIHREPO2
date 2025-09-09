import React, { useState } from 'react';
import { UsersIcon, BarChart4Icon, MapPinIcon, TruckIcon, SearchIcon, AlertOctagonIcon, UserIcon, CalendarIcon, LineChartIcon, PieChartIcon, ActivityIcon, BuildingIcon, ArrowUpIcon, ArrowDownIcon, BellIcon, FileTextIcon, PanelLeftIcon, ShieldIcon, HomeIcon, StethoscopeIcon, HospitalIcon, PackageIcon, BarChartIcon, HeartIcon, AlertCircleIcon, PlusIcon, DatabaseIcon, FileBarChart2Icon, MapIcon, ClipboardIcon, LayersIcon, UserPlusIcon, ChartBarIcon } from 'lucide-react';
interface HealthDeptDashboardProps {
  setCurrentPage: (page: string) => void;
  language: string;
}
export function HealthDeptDashboard({
  setCurrentPage,
  language
}: HealthDeptDashboardProps) {
  const [activeView, setActiveView] = useState('dashboard');
  const [activeSubView, setActiveSubView] = useState('doctorManagement');
  const getTranslatedText = (key: string) => {
    const translations: Record<string, Record<string, string>> = {
      welcome: {
        english: 'Welcome, Punjab Health Department',
        hindi: 'स्वागत है, पंजाब स्वास्थ्य विभाग',
        punjabi: 'ਜੀ ਆਇਆਂ ਨੂੰ, ਪੰਜਾਬ ਸਿਹਤ ਵਿਭਾਗ'
      },
      subtitle: {
        english: 'Health monitoring and administration dashboard',
        hindi: 'स्वास्थ्य निगरानी और प्रशासन डैशबोर्ड',
        punjabi: 'ਸਿਹਤ ਨਿਗਰਾਨੀ ਅਤੇ ਪ੍ਰਸ਼ਾਸਨ ਡੈਸ਼ਬੋਰਡ'
      },
      registeredUsers: {
        english: 'Registered Users',
        hindi: 'पंजीकृत उपयोगकर्ता',
        punjabi: 'ਰਜਿਸਟਰਡ ਯੂਜ਼ਰ'
      },
      activeDoctors: {
        english: 'Active Doctors',
        hindi: 'सक्रिय डॉक्टर',
        punjabi: 'ਸਰਗਰਮ ਡਾਕਟਰ'
      },
      healthFacilities: {
        english: 'Health Facilities',
        hindi: 'स्वास्थ्य सुविधाएँ',
        punjabi: 'ਸਿਹਤ ਸਹੂਲਤਾਂ'
      },
      healthVans: {
        english: 'Health Vans',
        hindi: 'स्वास्थ्य वैन',
        punjabi: 'ਸਿਹਤ ਵੈਨ'
      },
      healthMetrics: {
        english: 'Health Metrics',
        hindi: 'स्वास्थ्य मेट्रिक्स',
        punjabi: 'ਸਿਹਤ ਮੈਟ੍ਰਿਕਸ'
      },
      consultations: {
        english: 'Consultations',
        hindi: 'परामर्श',
        punjabi: 'ਸਲਾਹ-ਮਸ਼ਵਰੇ'
      },
      diseaseOutbreak: {
        english: 'Disease Outbreak Monitoring',
        hindi: 'रोग प्रकोप निगरानी',
        punjabi: 'ਬਿਮਾਰੀ ਦੇ ਪ੍ਰਕੋਪ ਦੀ ਨਿਗਰਾਨੀ'
      },
      medicineAvailability: {
        english: 'Medicine Availability',
        hindi: 'दवा उपलब्धता',
        punjabi: 'ਦਵਾਈ ਦੀ ਉਪਲਬਧਤਾ'
      },
      district: {
        english: 'District',
        hindi: 'जिला',
        punjabi: 'ਜ਼ਿਲ੍ਹਾ'
      },
      cases: {
        english: 'Cases',
        hindi: 'मामले',
        punjabi: 'ਕੇਸ'
      },
      trend: {
        english: 'Trend',
        hindi: 'प्रवृत्ति',
        punjabi: 'ਰੁਝਾਨ'
      },
      status: {
        english: 'Status',
        hindi: 'स्थिति',
        punjabi: 'ਸਥਿਤੀ'
      },
      action: {
        english: 'Action',
        hindi: 'कार्रवाई',
        punjabi: 'ਕਾਰਵਾਈ'
      },
      viewDetails: {
        english: 'View Details',
        hindi: 'विवरण देखें',
        punjabi: 'ਵੇਰਵੇ ਵੇਖੋ'
      },
      searchDistricts: {
        english: 'Search districts...',
        hindi: 'जिले खोजें...',
        punjabi: 'ਜ਼ਿਲ੍ਹੇ ਖੋਜੋ...'
      },
      upcomingHealthVanVisits: {
        english: 'Upcoming Health Van Visits',
        hindi: 'आगामी स्वास्थ्य वैन यात्राएं',
        punjabi: 'ਆਉਣ ਵਾਲੀਆਂ ਸਿਹਤ ਵੈਨ ਯਾਤਰਾਵਾਂ'
      },
      location: {
        english: 'Location',
        hindi: 'स्थान',
        punjabi: 'ਸਥਾਨ'
      },
      date: {
        english: 'Date',
        hindi: 'तिथि',
        punjabi: 'ਤਾਰੀਖ'
      },
      team: {
        english: 'Team',
        hindi: 'टीम',
        punjabi: 'ਟੀਮ'
      },
      sos: {
        english: 'SOS Emergency',
        hindi: 'आपातकालीन सहायता',
        punjabi: 'ਐਮਰਜੈਂਸੀ ਸਹਾਇਤਾ'
      },
      increasing: {
        english: 'Increasing',
        hindi: 'बढ़ रहा है',
        punjabi: 'ਵਧ ਰਿਹਾ ਹੈ'
      },
      decreasing: {
        english: 'Decreasing',
        hindi: 'घट रहा है',
        punjabi: 'ਘਟ ਰਿਹਾ ਹੈ'
      },
      stable: {
        english: 'Stable',
        hindi: 'स्थिर',
        punjabi: 'ਸਥਿਰ'
      },
      alert: {
        english: 'Alert',
        hindi: 'अलर्ट',
        punjabi: 'ਅਲਰਟ'
      },
      normal: {
        english: 'Normal',
        hindi: 'सामान्य',
        punjabi: 'ਸਧਾਰਨ'
      },
      critical: {
        english: 'Critical',
        hindi: 'गंभीर',
        punjabi: 'ਗੰਭੀਰ'
      },
      viewAll: {
        english: 'View All',
        hindi: 'सभी देखें',
        punjabi: 'ਸਾਰੇ ਦੇਖੋ'
      },
      thisMonth: {
        english: 'This Month',
        hindi: 'इस महीने',
        punjabi: 'ਇਸ ਮਹੀਨੇ'
      },
      lastMonth: {
        english: 'Last Month',
        hindi: 'पिछले महीने',
        punjabi: 'ਪਿਛਲੇ ਮਹੀਨੇ'
      },
      dashboard: {
        english: 'Dashboard',
        hindi: 'डैशबोर्ड',
        punjabi: 'ਡੈਸ਼ਬੋਰਡ'
      },
      doctorManagement: {
        english: 'Doctor Management',
        hindi: 'डॉक्टर प्रबंधन',
        punjabi: 'ਡਾਕਟਰ ਪ੍ਰਬੰਧਨ'
      },
      diseaseMonitoring: {
        english: 'Disease Monitoring',
        hindi: 'रोग निगरानी',
        punjabi: 'ਬਿਮਾਰੀ ਨਿਗਰਾਨੀ'
      },
      medicineSupplyChain: {
        english: 'Medicine Supply Chain',
        hindi: 'दवा आपूर्ति श्रृंखला',
        punjabi: 'ਦਵਾਈ ਸਪਲਾਈ ਚੇਨ'
      },
      reportsAnalytics: {
        english: 'Reports & Analytics',
        hindi: 'रिपोर्ट और विश्लेषण',
        punjabi: 'ਰਿਪੋਰਟਾਂ ਅਤੇ ਵਿਸ਼ਲੇਸ਼ਣ'
      },
      communityOutreach: {
        english: 'Community Outreach',
        hindi: 'सामुदायिक पहुंच',
        punjabi: 'ਕਮਿਊਨਿਟੀ ਆਊਟਰੀਚ'
      },
      doctorsList: {
        english: 'Doctors List',
        hindi: 'डॉक्टरों की सूची',
        punjabi: 'ਡਾਕਟਰਾਂ ਦੀ ਸੂਚੀ'
      },
      shiftAssignment: {
        english: 'Shift Assignment',
        hindi: 'शिफ्ट असाइनमेंट',
        punjabi: 'ਸ਼ਿਫਟ ਅਸਾਈਨਮੈਂਟ'
      },
      onboarding: {
        english: 'Onboarding',
        hindi: 'ऑनबोर्डिंग',
        punjabi: 'ਓਨਬੋਰਡਿੰਗ'
      },
      hospitals: {
        english: 'Hospitals',
        hindi: 'अस्पताल',
        punjabi: 'ਹਸਪਤਾਲ'
      },
      primaryHealthCenters: {
        english: 'Primary Health Centers',
        hindi: 'प्राथमिक स्वास्थ्य केंद्र',
        punjabi: 'ਪ੍ਰਾਇਮਰੀ ਹੈਲਥ ਸੈਂਟਰ'
      },
      mobileHealthVans: {
        english: 'Mobile Health Vans',
        hindi: 'मोबाइल स्वास्थ्य वैन',
        punjabi: 'ਮੋਬਾਈਲ ਹੈਲਥ ਵੈਨ'
      },
      outbreakAlerts: {
        english: 'Outbreak Alerts',
        hindi: 'प्रकोप अलर्ट',
        punjabi: 'ਪ੍ਰਕੋਪ ਅਲਰਟ'
      },
      vaccinationDrives: {
        english: 'Vaccination Drives',
        hindi: 'टीकाकरण अभियान',
        punjabi: 'ਟੀਕਾਕਰਨ ਮੁਹਿੰਮਾਂ'
      },
      stockManagement: {
        english: 'Stock Management',
        hindi: 'स्टॉक प्रबंधन',
        punjabi: 'ਸਟਾਕ ਪ੍ਰਬੰਧਨ'
      },
      shortages: {
        english: 'Shortages',
        hindi: 'कमियां',
        punjabi: 'ਘਾਟ'
      },
      pharmacyUpdates: {
        english: 'Pharmacy Updates',
        hindi: 'फार्मेसी अपडेट',
        punjabi: 'ਫਾਰਮੇਸੀ ਅਪਡੇਟ'
      },
      monthlyReports: {
        english: 'Monthly Reports',
        hindi: 'मासिक रिपोर्ट',
        punjabi: 'ਮਹੀਨਾਵਾਰ ਰਿਪੋਰਟਾਂ'
      },
      exportData: {
        english: 'Export Data',
        hindi: 'डेटा निर्यात',
        punjabi: 'ਡੇਟਾ ਐਕਸਪੋਰਟ'
      },
      sanitationPrograms: {
        english: 'Sanitation Programs',
        hindi: 'स्वच्छता कार्यक्रम',
        punjabi: 'ਸਫਾਈ ਪ੍ਰੋਗਰਾਮ'
      },
      awarenessPrograms: {
        english: 'Awareness Programs',
        hindi: 'जागरूकता कार्यक्रम',
        punjabi: 'ਜਾਗਰੂਕਤਾ ਪ੍ਰੋਗਰਾਮ'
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
      },
      diseaseType: {
        english: 'Disease Type',
        hindi: 'रोग का प्रकार',
        punjabi: 'ਬਿਮਾਰੀ ਦਾ ਪ੍ਰਕਾਰ'
      },
      resourceType: {
        english: 'Resource Type',
        hindi: 'संसाधन प्रकार',
        punjabi: 'ਸਰੋਤ ਦਾ ਪ੍ਰਕਾਰ'
      },
      quantity: {
        english: 'Quantity',
        hindi: 'मात्रा',
        punjabi: 'ਮਾਤਰਾ'
      },
      allocatedTo: {
        english: 'Allocated To',
        hindi: 'आवंटित',
        punjabi: 'ਨੂੰ ਅਲਾਟ ਕੀਤਾ'
      },
      lastUpdated: {
        english: 'Last Updated',
        hindi: 'अंतिम अपडेट',
        punjabi: 'ਆਖਰੀ ਅਪਡੇਟ'
      },
      workerName: {
        english: 'Worker Name',
        hindi: 'कर्मचारी का नाम',
        punjabi: 'ਕਰਮਚਾਰੀ ਦਾ ਨਾਮ'
      },
      role: {
        english: 'Role',
        hindi: 'भूमिका',
        punjabi: 'ਭੂਮਿਕਾ'
      },
      currentAssignment: {
        english: 'Current Assignment',
        hindi: 'वर्तमान कार्य',
        punjabi: 'ਮੌਜੂਦਾ ਕੰਮ'
      },
      experience: {
        english: 'Experience',
        hindi: 'अनुभव',
        punjabi: 'ਤਜਰਬਾ'
      },
      contact: {
        english: 'Contact',
        hindi: 'संपर्क',
        punjabi: 'ਸੰਪਰਕ'
      },
      districtHealthOverview: {
        english: 'District Health Overview',
        hindi: 'जिला स्वास्थ्य अवलोकन',
        punjabi: 'ਜ਼ਿਲ੍ਹਾ ਸਿਹਤ ਓਵਰਵਿਊ'
      },
      resourcesManagement: {
        english: 'Resources Management',
        hindi: 'संसाधन प्रबंधन',
        punjabi: 'ਸਰੋਤ ਪ੍ਰਬੰਧਨ'
      },
      healthWorkersManagement: {
        english: 'Health Workers Management',
        hindi: 'स्वास्थ्य कर्मचारी प्रबंधन',
        punjabi: 'ਸਿਹਤ ਕਰਮਚਾਰੀ ਪ੍ਰਬੰਧਨ'
      },
      analyticsAndReports: {
        english: 'Analytics & Reports',
        hindi: 'विश्लेषण और रिपोर्ट',
        punjabi: 'ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਰਿਪੋਰਟਾਂ'
      },
      respiratoryDisease: {
        english: 'Respiratory (15%)',
        hindi: 'श्वसन (15%)',
        punjabi: 'ਸਾਹ ਪ੍ਰਣਾਲੀ (15%)'
      },
      waterborneDisease: {
        english: 'Waterborne (30%)',
        hindi: 'जल जनित (30%)',
        punjabi: 'ਪਾਣੀ ਨਾਲ ਫੈਲਣ ਵਾਲੇ (30%)'
      },
      vectorborneDisease: {
        english: 'Vector-borne (35%)',
        hindi: 'वेक्टर जनित (35%)',
        punjabi: 'ਵੈਕਟਰ-ਜਨਿਤ (35%)'
      },
      otherDiseases: {
        english: 'Others (20%)',
        hindi: 'अन्य (20%)',
        punjabi: 'ਹੋਰ (20%)'
      },
      searchWorkers: {
        english: 'Search workers...',
        hindi: 'कर्मचारी खोजें...',
        punjabi: 'ਕਰਮਚਾਰੀ ਖੋਜੋ...'
      },
      searchResources: {
        english: 'Search resources...',
        hindi: 'संसाधन खोजें...',
        punjabi: 'ਸਰੋਤ ਖੋਜੋ...'
      },
      addDistrict: {
        english: 'Add District',
        hindi: 'जिला जोड़ें',
        punjabi: 'ਜ਼ਿਲ੍ਹਾ ਜੋੜੋ'
      },
      addResource: {
        english: 'Add Resource',
        hindi: 'संसाधन जोड़ें',
        punjabi: 'ਸਰੋਤ ਜੋੜੋ'
      },
      addWorker: {
        english: 'Add Worker',
        hindi: 'कर्मचारी जोड़ें',
        punjabi: 'ਕਰਮਚਾਰੀ ਜੋੜੋ'
      },
      generateReport: {
        english: 'Generate Report',
        hindi: 'रिपोर्ट बनाएं',
        punjabi: 'ਰਿਪੋਰਟ ਬਣਾਓ'
      },
      downloadPDF: {
        english: 'Download PDF',
        hindi: 'पीडीएफ डाउनलोड करें',
        punjabi: 'ਪੀਡੀਐਫ ਡਾਊਨਲੋਡ ਕਰੋ'
      },
      generateNewReport: {
        english: 'Generate New Report',
        hindi: 'नई रिपोर्ट बनाएं',
        punjabi: 'ਨਵੀਂ ਰਿਪੋਰਟ ਬਣਾਓ'
      },
      availableReports: {
        english: 'Available Reports',
        hindi: 'उपलब्ध रिपोर्ट',
        punjabi: 'ਉਪਲਬਧ ਰਿਪੋਰਟਾਂ'
      },
      monthlyConsultations: {
        english: 'Monthly Consultations',
        hindi: 'मासिक परामर्श',
        punjabi: 'ਮਹੀਨਾਵਾਰ ਸਲਾਹ-ਮਸ਼ਵਰੇ'
      },
      diseaseDistribution: {
        english: 'Disease Distribution',
        hindi: 'रोग वितरण',
        punjabi: 'ਬਿਮਾਰੀ ਦੀ ਵੰਡ'
      },
      edit: {
        english: 'Edit',
        hindi: 'संपादित करें',
        punjabi: 'ਸੰਪਾਦਿਤ ਕਰੋ'
      },
      escalate: {
        english: 'Escalate',
        hindi: 'बढ़ावा दें',
        punjabi: 'ਵਧਾਓ'
      },
      order: {
        english: 'Order',
        hindi: 'आदेश',
        punjabi: 'ਆਰਡਰ'
      },
      updateStock: {
        english: 'Update Stock',
        hindi: 'स्टॉक अपडेट करें',
        punjabi: 'ਸਟਾਕ ਅਪਡੇਟ ਕਰੋ'
      },
      generated: {
        english: 'Generated on',
        hindi: 'पर उत्पन्न',
        punjabi: 'ਨੂੰ ਬਣਾਇਆ ਗਿਆ'
      }
    };
    return translations[key]?.[language] || translations[key]?.['english'];
  };
  // Sample data
  const diseaseOutbreaks = [{
    id: 'DSO-001',
    district: getTranslatedText('district') === 'District' ? 'Sangrur' : 'ਸੰਗਰੂਰ',
    disease: language === 'punjabi' ? 'ਡੇਂਗੂ' : language === 'hindi' ? 'डेंगू' : 'Dengue',
    cases: 24,
    trend: 'increasing',
    status: 'alert'
  }, {
    id: 'DSO-002',
    district: getTranslatedText('district') === 'District' ? 'Ludhiana' : 'ਲੁਧਿਆਣਾ',
    disease: language === 'punjabi' ? 'ਮਲੇਰੀਆ' : language === 'hindi' ? 'मलेरिया' : 'Malaria',
    cases: 18,
    trend: 'stable',
    status: 'normal'
  }, {
    id: 'DSO-003',
    district: getTranslatedText('district') === 'District' ? 'Amritsar' : 'ਅੰਮ੍ਰਿਤਸਰ',
    disease: language === 'punjabi' ? 'ਟਾਈਫਾਈਡ' : language === 'hindi' ? 'टाइफाइड' : 'Typhoid',
    cases: 12,
    trend: 'decreasing',
    status: 'normal'
  }, {
    id: 'DSO-004',
    district: getTranslatedText('district') === 'District' ? 'Patiala' : 'ਪਟਿਆਲਾ',
    disease: language === 'punjabi' ? 'ਹੈਜ਼ਾ' : language === 'hindi' ? 'हैजा' : 'Cholera',
    cases: 8,
    trend: 'increasing',
    status: 'alert'
  }];
  const healthVanVisits = [{
    id: 'VAN-001',
    location: language === 'punjabi' ? 'ਸੰਗਰੂਰ ਪਿੰਡ' : language === 'hindi' ? 'संगरूर गांव' : 'Sangrur Village',
    date: language === 'punjabi' ? '18 ਮਈ 2023' : language === 'hindi' ? '18 मई 2023' : '18 May 2023',
    team: language === 'punjabi' ? 'ਟੀਮ ੳ' : language === 'hindi' ? 'टीम ए' : 'Team A'
  }, {
    id: 'VAN-002',
    location: language === 'punjabi' ? 'ਲੁਧਿਆਣਾ ਪੇਂਡੂ' : language === 'hindi' ? 'लुधियाना ग्रामीण' : 'Ludhiana Rural',
    date: language === 'punjabi' ? '20 ਮਈ 2023' : language === 'hindi' ? '20 मई 2023' : '20 May 2023',
    team: language === 'punjabi' ? 'ਟੀਮ ਅ' : language === 'hindi' ? 'टीम बी' : 'Team B'
  }, {
    id: 'VAN-003',
    location: language === 'punjabi' ? 'ਅੰਮ੍ਰਿਤਸਰ ਬਾਹਰੀ' : language === 'hindi' ? 'अमृतसर बाहरी' : 'Amritsar Outskirts',
    date: language === 'punjabi' ? '22 ਮਈ 2023' : language === 'hindi' ? '22 मई 2023' : '22 May 2023',
    team: language === 'punjabi' ? 'ਟੀਮ ੲ' : language === 'hindi' ? 'टीम सी' : 'Team C'
  }];
  const stats = [{
    id: 'registeredUsers',
    label: getTranslatedText('registeredUsers'),
    value: '15,842',
    change: '+12%',
    icon: <UsersIcon size={20} className="text-blue-600" />,
    bgColor: 'bg-blue-50',
    iconBgColor: 'bg-blue-100',
    changeColor: 'text-green-600'
  }, {
    id: 'activeDoctors',
    label: getTranslatedText('activeDoctors'),
    value: '243',
    change: '+5%',
    icon: <UserIcon size={20} className="text-green-600" />,
    bgColor: 'bg-green-50',
    iconBgColor: 'bg-green-100',
    changeColor: 'text-green-600'
  }, {
    id: 'healthFacilities',
    label: getTranslatedText('healthFacilities'),
    value: '86',
    change: '+2%',
    icon: <BuildingIcon size={20} className="text-purple-600" />,
    bgColor: 'bg-purple-50',
    iconBgColor: 'bg-purple-100',
    changeColor: 'text-green-600'
  }, {
    id: 'healthVans',
    label: getTranslatedText('healthVans'),
    value: '32',
    change: '0%',
    icon: <TruckIcon size={20} className="text-amber-600" />,
    bgColor: 'bg-amber-50',
    iconBgColor: 'bg-amber-100',
    changeColor: 'text-gray-600'
  }];
  // Sample data for doctor management
  const doctors = [{
    id: 'DOC-001',
    name: language === 'punjabi' ? 'ਡਾ. ਰਾਜੇਸ਼ ਕੁਮਾਰ' : language === 'hindi' ? 'डॉ. राजेश कुमार' : 'Dr. Rajesh Kumar',
    specialization: language === 'punjabi' ? 'ਕਾਰਡੀਓਲੋਜਿਸਟ' : language === 'hindi' ? 'कार्डियोलॉजिस्ट' : 'Cardiologist',
    status: 'Available',
    shift: language === 'punjabi' ? 'ਸਵੇਰ' : language === 'hindi' ? 'सुबह' : 'Morning',
    location: language === 'punjabi' ? 'ਸੰਗਰੂਰ ਜ਼ਿਲ੍ਹਾ ਹਸਪਤਾਲ' : language === 'hindi' ? 'संगरूर जिला अस्पताल' : 'Sangrur District Hospital'
  }, {
    id: 'DOC-002',
    name: language === 'punjabi' ? 'ਡਾ. ਪ੍ਰਿਯਾ ਸ਼ਰਮਾ' : language === 'hindi' ? 'डॉ. प्रिया शर्मा' : 'Dr. Priya Sharma',
    specialization: language === 'punjabi' ? 'ਬਾਲ ਰੋਗ ਮਾਹਿਰ' : language === 'hindi' ? 'बाल रोग विशेषज्ञ' : 'Pediatrician',
    status: 'On Leave',
    shift: language === 'punjabi' ? 'ਸ਼ਾਮ' : language === 'hindi' ? 'शाम' : 'Evening',
    location: language === 'punjabi' ? 'ਲੁਧਿਆਣਾ ਪੀਐਚਸੀ' : language === 'hindi' ? 'लुधियाना पीएचसी' : 'Ludhiana PHC'
  }, {
    id: 'DOC-003',
    name: language === 'punjabi' ? 'ਡਾ. ਅਜੈ ਸਿੰਘ' : language === 'hindi' ? 'डॉ. अजय सिंह' : 'Dr. Ajay Singh',
    specialization: language === 'punjabi' ? 'ਜਨਰਲ ਫਿਜੀਸ਼ੀਅਨ' : language === 'hindi' ? 'जनरल फिजिशियन' : 'General Physician',
    status: 'Available',
    shift: language === 'punjabi' ? 'ਰਾਤ' : language === 'hindi' ? 'रात' : 'Night',
    location: language === 'punjabi' ? 'ਅੰਮ੍ਰਿਤਸਰ ਜ਼ਿਲ੍ਹਾ ਹਸਪਤਾਲ' : language === 'hindi' ? 'अमृतसर जिला अस्पताल' : 'Amritsar District Hospital'
  }, {
    id: 'DOC-004',
    name: language === 'punjabi' ? 'ਡਾ. ਨੇਹਾ ਗੁਪਤਾ' : language === 'hindi' ? 'डॉ. नेहा गुप्ता' : 'Dr. Neha Gupta',
    specialization: language === 'punjabi' ? 'ਗਾਇਨੋਕੋਲੋਜਿਸਟ' : language === 'hindi' ? 'स्त्री रोग विशेषज्ञ' : 'Gynecologist',
    status: 'Available',
    shift: language === 'punjabi' ? 'ਸਵੇਰ' : language === 'hindi' ? 'सुबह' : 'Morning',
    location: language === 'punjabi' ? 'ਪਟਿਆਲਾ ਪੀਐਚਸੀ' : language === 'hindi' ? 'पटियाला पीएचसी' : 'Patiala PHC'
  }];
  // Sample data for district health
  const districts = [{
    id: 'DST-001',
    name: language === 'punjabi' ? 'ਅੰਮ੍ਰਿਤਸਰ' : language === 'hindi' ? 'अमृतसर' : 'Amritsar',
    population: '2,490,656',
    healthCenters: 24,
    activeCases: 156,
    vaccination: '78%',
    status: 'normal'
  }, {
    id: 'DST-002',
    name: language === 'punjabi' ? 'ਲੁਧਿਆਣਾ' : language === 'hindi' ? 'लुधियाना' : 'Ludhiana',
    population: '3,498,739',
    healthCenters: 36,
    activeCases: 203,
    vaccination: '82%',
    status: 'alert'
  }, {
    id: 'DST-003',
    name: language === 'punjabi' ? 'ਪਟਿਆਲਾ' : language === 'hindi' ? 'पटियाला' : 'Patiala',
    population: '1,895,686',
    healthCenters: 18,
    activeCases: 89,
    vaccination: '75%',
    status: 'normal'
  }, {
    id: 'DST-004',
    name: language === 'punjabi' ? 'ਜਲੰਧਰ' : language === 'hindi' ? 'जालंधर' : 'Jalandhar',
    population: '2,193,590',
    healthCenters: 22,
    activeCases: 127,
    vaccination: '80%',
    status: 'normal'
  }, {
    id: 'DST-005',
    name: language === 'punjabi' ? 'ਸੰਗਰੂਰ' : language === 'hindi' ? 'संगरूर' : 'Sangrur',
    population: '1,654,408',
    healthCenters: 16,
    activeCases: 178,
    vaccination: '68%',
    status: 'critical'
  }];
  // Sample data for resources
  const resources = [{
    id: 'RES-001',
    name: language === 'punjabi' ? 'ਵੈਕਸੀਨ ਡੋਜ਼' : language === 'hindi' ? 'वैक्सीन डोज' : 'Vaccine Doses',
    type: language === 'punjabi' ? 'ਮੈਡੀਕਲ ਸਪਲਾਈ' : language === 'hindi' ? 'चिकित्सा आपूर्ति' : 'Medical Supply',
    quantity: '45,600',
    allocatedTo: language === 'punjabi' ? 'ਸਾਰੇ ਜ਼ਿਲ੍ਹੇ' : language === 'hindi' ? 'सभी जिले' : 'All Districts',
    lastUpdated: language === 'punjabi' ? '2 ਦਿਨ ਪਹਿਲਾਂ' : language === 'hindi' ? '2 दिन पहले' : '2 days ago',
    status: 'Adequate'
  }, {
    id: 'RES-002',
    name: language === 'punjabi' ? 'ਵੈਂਟੀਲੇਟਰ' : language === 'hindi' ? 'वेंटिलेटर' : 'Ventilators',
    type: language === 'punjabi' ? 'ਮੈਡੀਕਲ ਉਪਕਰਣ' : language === 'hindi' ? 'चिकित्सा उपकरण' : 'Medical Equipment',
    quantity: '156',
    allocatedTo: language === 'punjabi' ? 'ਜ਼ਿਲ੍ਹਾ ਹਸਪਤਾਲ' : language === 'hindi' ? 'जिला अस्पताल' : 'District Hospitals',
    lastUpdated: language === 'punjabi' ? '1 ਹਫ਼ਤਾ ਪਹਿਲਾਂ' : language === 'hindi' ? '1 सप्ताह पहले' : '1 week ago',
    status: 'Low'
  }, {
    id: 'RES-003',
    name: language === 'punjabi' ? 'ਪੀਪੀਈ ਕਿੱਟ' : language === 'hindi' ? 'पीपीई किट' : 'PPE Kits',
    type: language === 'punjabi' ? 'ਸੁਰੱਖਿਆ ਉਪਕਰਣ' : language === 'hindi' ? 'सुरक्षा उपकरण' : 'Safety Equipment',
    quantity: '8,900',
    allocatedTo: language === 'punjabi' ? 'ਸਾਰੇ ਸਿਹਤ ਕੇਂਦਰ' : language === 'hindi' ? 'सभी स्वास्थ्य केंद्र' : 'All Health Centers',
    lastUpdated: language === 'punjabi' ? '3 ਦਿਨ ਪਹਿਲਾਂ' : language === 'hindi' ? '3 दिन पहले' : '3 days ago',
    status: 'Adequate'
  }, {
    id: 'RES-004',
    name: language === 'punjabi' ? 'ਐਂਬੂਲੈਂਸ' : language === 'hindi' ? 'एंबुलेंस' : 'Ambulances',
    type: language === 'punjabi' ? 'ਵਾਹਨ' : language === 'hindi' ? 'वाहन' : 'Vehicle',
    quantity: '78',
    allocatedTo: language === 'punjabi' ? 'ਸਾਰੇ ਜ਼ਿਲ੍ਹੇ' : language === 'hindi' ? 'सभी जिले' : 'All Districts',
    lastUpdated: language === 'punjabi' ? '5 ਦਿਨ ਪਹਿਲਾਂ' : language === 'hindi' ? '5 दिन पहले' : '5 days ago',
    status: 'Critical Low'
  }, {
    id: 'RES-005',
    name: language === 'punjabi' ? 'ਆਕਸੀਜਨ ਕੰਸੰਟ੍ਰੇਟਰ' : language === 'hindi' ? 'ऑक्सीजन कंसंट्रेटर' : 'Oxygen Concentrators',
    type: language === 'punjabi' ? 'ਮੈਡੀਕਲ ਉਪਕਰਣ' : language === 'hindi' ? 'चिकित्सा उपकरण' : 'Medical Equipment',
    quantity: '325',
    allocatedTo: language === 'punjabi' ? 'ਪ੍ਰਾਇਮਰੀ ਹੈਲਥ ਸੈਂਟਰ' : language === 'hindi' ? 'प्राथमिक स्वास्थ्य केंद्र' : 'Primary Health Centers',
    lastUpdated: language === 'punjabi' ? '2 ਦਿਨ ਪਹਿਲਾਂ' : language === 'hindi' ? '2 दिन पहले' : '2 days ago',
    status: 'Low'
  }];
  // Sample data for health workers
  const healthWorkers = [{
    id: 'HW-001',
    name: language === 'punjabi' ? 'ਸੁਰਿੰਦਰ ਕੌਰ' : language === 'hindi' ? 'सुरिंदर कौर' : 'Surinder Kaur',
    role: language === 'punjabi' ? 'ਐਏਐਨਐਮ' : language === 'hindi' ? 'एएनएम' : 'ANM',
    assignment: language === 'punjabi' ? 'ਲੁਧਿਆਣਾ ਪੀਐਚਸੀ' : language === 'hindi' ? 'लुधियाना पीएचसी' : 'Ludhiana PHC',
    experience: '8 years',
    contact: '99XXX-XXXXX',
    status: 'Active'
  }, {
    id: 'HW-002',
    name: language === 'punjabi' ? 'ਅਮਰਜੀਤ ਸਿੰਘ' : language === 'hindi' ? 'अमरजीत सिंह' : 'Amarjeet Singh',
    role: language === 'punjabi' ? 'ਆਸ਼ਾ ਵਰਕਰ' : language === 'hindi' ? 'आशा कार्यकर्ता' : 'ASHA Worker',
    assignment: language === 'punjabi' ? 'ਅੰਮ੍ਰਿਤਸਰ ਰੂਰਲ' : language === 'hindi' ? 'अमृतसर ग्रामीण' : 'Amritsar Rural',
    experience: '5 years',
    contact: '98XXX-XXXXX',
    status: 'On Leave'
  }, {
    id: 'HW-003',
    name: language === 'punjabi' ? 'ਰਾਜਿੰਦਰ ਕੁਮਾਰ' : language === 'hindi' ? 'राजिंदर कुमार' : 'Rajinder Kumar',
    role: language === 'punjabi' ? 'ਮਲਟੀਪਰਪਸ ਹੈਲਥ ਵਰਕਰ' : language === 'hindi' ? 'बहुउद्देश्यीय स्वास्थ्य कार्यकर्ता' : 'Multipurpose Health Worker',
    assignment: language === 'punjabi' ? 'ਪਟਿਆਲਾ ਸਬ-ਸੈਂਟਰ' : language === 'hindi' ? 'पटियाला उप-केंद्र' : 'Patiala Sub-Center',
    experience: '12 years',
    contact: '94XXX-XXXXX',
    status: 'Active'
  }, {
    id: 'HW-004',
    name: language === 'punjabi' ? 'ਨੀਲਮ ਸ਼ਰਮਾ' : language === 'hindi' ? 'नीलम शर्मा' : 'Neelam Sharma',
    role: language === 'punjabi' ? 'ਸਟਾਫ ਨਰਸ' : language === 'hindi' ? 'स्टाफ नर्स' : 'Staff Nurse',
    assignment: language === 'punjabi' ? 'ਸੰਗਰੂਰ ਜ਼ਿਲ੍ਹਾ ਹਸਪਤਾਲ' : language === 'hindi' ? 'संगरूर जिला अस्पताल' : 'Sangrur District Hospital',
    experience: '7 years',
    contact: '95XXX-XXXXX',
    status: 'Active'
  }, {
    id: 'HW-005',
    name: language === 'punjabi' ? 'ਹਰਪ੍ਰੀਤ ਸਿੰਘ' : language === 'hindi' ? 'हरप्रीत सिंह' : 'Harpreet Singh',
    role: language === 'punjabi' ? 'ਲੈਬ ਟੈਕਨੀਸ਼ੀਅਨ' : language === 'hindi' ? 'लैब टेक्निशियन' : 'Lab Technician',
    assignment: language === 'punjabi' ? 'ਜਲੰਧਰ ਸੀਐਚਸੀ' : language === 'hindi' ? 'जालंधर सीएचसी' : 'Jalandhar CHC',
    experience: '4 years',
    contact: '97XXX-XXXXX',
    status: 'Active'
  }];
  // Sample data for health facilities
  const facilities = [{
    id: 'FAC-001',
    name: language === 'punjabi' ? 'ਸੰਗਰੂਰ ਜ਼ਿਲ੍ਹਾ ਹਸਪਤਾਲ' : language === 'hindi' ? 'संगरूर जिला अस्पताल' : 'Sangrur District Hospital',
    type: language === 'punjabi' ? 'ਹਸਪਤਾਲ' : language === 'hindi' ? 'अस्पताल' : 'Hospital',
    beds: 120,
    doctors: 35,
    staff: 150
  }, {
    id: 'FAC-002',
    name: language === 'punjabi' ? 'ਲੁਧਿਆਣਾ ਪ੍ਰਾਇਮਰੀ ਹੈਲਥ ਸੈਂਟਰ' : language === 'hindi' ? 'लुधियाना प्राथमिक स्वास्थ्य केंद्र' : 'Ludhiana Primary Health Center',
    type: language === 'punjabi' ? 'ਪੀਐਚਸੀ' : language === 'hindi' ? 'पीएचसी' : 'PHC',
    beds: 45,
    doctors: 12,
    staff: 40
  }, {
    id: 'FAC-003',
    name: language === 'punjabi' ? 'ਅੰਮ੍ਰਿਤਸਰ ਮੋਬਾਈਲ ਹੈਲਥ ਯੂਨਿਟ' : language === 'hindi' ? 'अमृतसर मोबाइल स्वास्थ्य इकाई' : 'Amritsar Mobile Health Unit',
    type: language === 'punjabi' ? 'ਮੋਬਾਈਲ ਵੈਨ' : language === 'hindi' ? 'मोबाइल वैन' : 'Mobile Van',
    capacity: language === 'punjabi' ? '5 ਪਿੰਡਾਂ ਨੂੰ ਸੇਵਾ ਦਿੰਦੀ ਹੈ' : language === 'hindi' ? '5 गांवों को सेवा देता है' : 'Serves 5 villages',
    doctors: 2,
    staff: 8
  }];
  // Sample data for medicine supply
  const medicineSupply = [{
    id: 'MED-001',
    name: language === 'punjabi' ? 'ਪੈਰਾਸੀਟਾਮੋਲ' : language === 'hindi' ? 'पैरासिटामोल' : 'Paracetamol',
    stock: 'Adequate',
    demand: language === 'punjabi' ? 'ਉੱਚ' : language === 'hindi' ? 'उच्च' : 'High',
    suppliers: 3
  }, {
    id: 'MED-002',
    name: language === 'punjabi' ? 'ਇੰਸੁਲਿਨ' : language === 'hindi' ? 'इंसुलिन' : 'Insulin',
    stock: 'Low',
    demand: language === 'punjabi' ? 'ਉੱਚ' : language === 'hindi' ? 'उच्च' : 'High',
    suppliers: 2
  }, {
    id: 'MED-003',
    name: language === 'punjabi' ? 'ਐਂਟੀਬਾਇਓਟਿਕਸ' : language === 'hindi' ? 'एंटीबायोटिक्स' : 'Antibiotics',
    stock: 'Adequate',
    demand: language === 'punjabi' ? 'ਮੱਧਮ' : language === 'hindi' ? 'मध्यम' : 'Medium',
    suppliers: 4
  }, {
    id: 'MED-004',
    name: language === 'punjabi' ? 'ਵੈਕਸੀਨ' : language === 'hindi' ? 'वैक्सीन' : 'Vaccines',
    stock: 'Critical Low',
    demand: language === 'punjabi' ? 'ਬਹੁਤ ਉੱਚ' : language === 'hindi' ? 'बहुत उच्च' : 'Very High',
    suppliers: 1
  }];
  // Sample data for community programs
  const communityPrograms = [{
    id: 'PRG-001',
    name: language === 'punjabi' ? 'ਪਿੰਡ ਸਫਾਈ ਮੁਹਿੰਮ' : language === 'hindi' ? 'गांव स्वच्छता अभियान' : 'Village Sanitation Drive',
    location: language === 'punjabi' ? 'ਸੰਗਰੂਰ ਜ਼ਿਲ੍ਹਾ' : language === 'hindi' ? 'संगरूर जिला' : 'Sangrur District',
    date: language === 'punjabi' ? '25 ਮਈ 2023' : language === 'hindi' ? '25 मई 2023' : '25 May 2023',
    status: 'Upcoming'
  }, {
    id: 'PRG-002',
    name: language === 'punjabi' ? 'ਡੇਂਗੂ ਜਾਗਰੂਕਤਾ ਮੁਹਿੰਮ' : language === 'hindi' ? 'डेंगू जागरूकता अभियान' : 'Dengue Awareness Campaign',
    location: language === 'punjabi' ? 'ਲੁਧਿਆਣਾ ਜ਼ਿਲ੍ਹਾ' : language === 'hindi' ? 'लुधियाना जिला' : 'Ludhiana District',
    date: language === 'punjabi' ? '18 ਮਈ 2023' : language === 'hindi' ? '18 मई 2023' : '18 May 2023',
    status: 'Active'
  }, {
    id: 'PRG-003',
    name: language === 'punjabi' ? 'ਮਾਤਾ ਸਿਹਤ ਵਰਕਸ਼ਾਪ' : language === 'hindi' ? 'मातृ स्वास्थ्य कार्यशाला' : 'Maternal Health Workshop',
    location: language === 'punjabi' ? 'ਅੰਮ੍ਰਿਤਸਰ ਜ਼ਿਲ੍ਹਾ' : language === 'hindi' ? 'अमृतसर जिला' : 'Amritsar District',
    date: language === 'punjabi' ? '10 ਮਈ 2023' : language === 'hindi' ? '10 मई 2023' : '10 May 2023',
    status: 'Completed'
  }];
  // Sample reports data
  const reports = [{
    id: 'RPT-001',
    name: language === 'punjabi' ? 'ਮਈ 2023 ਸਿਹਤ ਰਿਪੋਰਟ' : language === 'hindi' ? 'मई 2023 स्वास्थ्य रिपोर्ट' : 'May 2023 Health Report',
    date: language === 'punjabi' ? '31 ਮਈ, 2023' : language === 'hindi' ? '31 मई, 2023' : 'May 31, 2023'
  }, {
    id: 'RPT-002',
    name: language === 'punjabi' ? 'ਅਪ੍ਰੈਲ 2023 ਸਿਹਤ ਰਿਪੋਰਟ' : language === 'hindi' ? 'अप्रैल 2023 स्वास्थ्य रिपोर्ट' : 'April 2023 Health Report',
    date: language === 'punjabi' ? '30 ਅਪ੍ਰੈਲ, 2023' : language === 'hindi' ? '30 अप्रैल, 2023' : 'April 30, 2023'
  }, {
    id: 'RPT-003',
    name: language === 'punjabi' ? 'Q1 2023 ਸਾਰ' : language === 'hindi' ? 'Q1 2023 सारांश' : 'Q1 2023 Summary',
    date: language === 'punjabi' ? '31 ਮਾਰਚ, 2023' : language === 'hindi' ? '31 मार्च, 2023' : 'March 31, 2023'
  }];
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing':
        return <ArrowUpIcon size={16} className="text-red-600" />;
      case 'decreasing':
        return <ArrowDownIcon size={16} className="text-green-600" />;
      case 'stable':
        return <ActivityIcon size={16} className="text-blue-600" />;
      default:
        return <ActivityIcon size={16} className="text-gray-600" />;
    }
  };
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'alert':
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
            {getTranslatedText('alert')}
          </span>;
      case 'normal':
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
            {getTranslatedText('normal')}
          </span>;
      case 'critical':
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
            {getTranslatedText('critical')}
          </span>;
      case 'Available':
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
            {language === 'punjabi' ? 'ਉਪਲਬਧ' : language === 'hindi' ? 'उपलब्ध' : 'Available'}
          </span>;
      case 'On Leave':
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-amber-100 text-amber-800">
            {language === 'punjabi' ? 'ਛੁੱਟੀ ਤੇ' : language === 'hindi' ? 'अवकाश पर' : 'On Leave'}
          </span>;
      case 'Adequate':
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
            {language === 'punjabi' ? 'ਪਰਯਾਪਤ' : language === 'hindi' ? 'पर्याप्त' : 'Adequate'}
          </span>;
      case 'Low':
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
            {language === 'punjabi' ? 'ਘੱਟ' : language === 'hindi' ? 'कम' : 'Low'}
          </span>;
      case 'Critical Low':
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
            {language === 'punjabi' ? 'ਨਾਜ਼ੁਕ ਘੱਟ' : language === 'hindi' ? 'अति कम' : 'Critical Low'}
          </span>;
      case 'Upcoming':
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
            {language === 'punjabi' ? 'ਆਉਣ ਵਾਲਾ' : language === 'hindi' ? 'आगामी' : 'Upcoming'}
          </span>;
      case 'Active':
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
            {language === 'punjabi' ? 'ਸਕਿਰਿਆ' : language === 'hindi' ? 'सक्रिय' : 'Active'}
          </span>;
      case 'Completed':
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
            {language === 'punjabi' ? 'ਪੂਰਾ ਹੋਇਆ' : language === 'hindi' ? 'पूरा हुआ' : 'Completed'}
          </span>;
      default:
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
            {status}
          </span>;
    }
  };
  // Sub-navbar items based on the uploaded image
  const subNavItems = [{
    id: 'doctorManagement',
    label: getTranslatedText('doctorManagement'),
    icon: <StethoscopeIcon size={18} />
  }, {
    id: 'healthFacilities',
    label: getTranslatedText('healthFacilities'),
    icon: <HospitalIcon size={18} />
  }, {
    id: 'diseaseMonitoring',
    label: getTranslatedText('diseaseMonitoring'),
    icon: <AlertCircleIcon size={18} />
  }, {
    id: 'medicineSupplyChain',
    label: getTranslatedText('medicineSupplyChain'),
    icon: <TruckIcon size={18} />
  }, {
    id: 'reportsAnalytics',
    label: getTranslatedText('reportsAnalytics'),
    icon: <BarChartIcon size={18} />
  }, {
    id: 'communityOutreach',
    label: getTranslatedText('communityOutreach'),
    icon: <HeartIcon size={18} />
  }];
  // Render content based on both active view (from top navbar) and subview (from sub-navbar)
  const renderContent = () => {
    // First determine which main section to show based on activeView
    switch (activeView) {
      case 'dashboard':
        return renderDashboard();
      case 'districtHealth':
        return renderDistrictHealth();
      case 'resourceAllocation':
        return renderResourceAllocation();
      case 'healthWorkers':
        return renderHealthWorkers();
      case 'analytics':
        return renderAnalytics();
      default:
        // If we're on the dashboard, also consider the subview
        return renderDashboard();
    }
  };
  // Dashboard view - now integrates subviews
  const renderDashboard = () => {
    // Determine which subview to render
    switch (activeSubView) {
      case 'doctorManagement':
        return renderDoctorManagement();
      case 'healthFacilities':
        return renderHealthFacilities();
      case 'diseaseMonitoring':
        return renderDiseaseMonitoring();
      case 'medicineSupplyChain':
        return renderMedicineSupplyChain();
      case 'reportsAnalytics':
        return renderReportsAnalytics();
      case 'communityOutreach':
        return renderCommunityOutreach();
      default:
        return renderDoctorManagement();
    }
  };
  // Doctor Management subview
  const renderDoctorManagement = () => {
    return <>
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map(stat => <div key={stat.id} className={`${stat.bgColor} rounded-xl shadow-md p-4 border border-gray-100 transition-all hover:shadow-lg`}>
              <div className="flex items-center justify-between mb-2">
                <div className={`${stat.iconBgColor} p-2 rounded-full`}>
                  {stat.icon}
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold">{stat.value}</span>
                  <span className={`text-xs ml-1 ${stat.changeColor}`}>
                    {stat.change}
                  </span>
                </div>
              </div>
              <p className="text-sm text-gray-600">{stat.label}</p>
              <div className="mt-2 text-xs">
                <span className="text-gray-500">
                  {getTranslatedText('thisMonth')} vs{' '}
                  {getTranslatedText('lastMonth')}
                </span>
              </div>
            </div>)}
        </div>
        {/* Doctor Management Content */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">
              {getTranslatedText('doctorManagement')}
            </h2>
            <button className="bg-green-600 hover:bg-green-700 text-white rounded-lg px-4 py-2 text-sm flex items-center">
              <PlusIcon size={16} className="mr-1" />
              {language === 'english' ? 'Add Doctor' : language === 'hindi' ? 'डॉक्टर जोड़ें' : 'ਡਾਕਟਰ ਜੋੜੋ'}
            </button>
          </div>
          <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {language === 'english' ? 'Doctor' : language === 'hindi' ? 'डॉक्टर' : 'ਡਾਕਟਰ'}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {language === 'english' ? 'Specialization' : language === 'hindi' ? 'विशेषज्ञता' : 'ਮਾਹਿਰਤਾ'}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {language === 'english' ? 'Status' : language === 'hindi' ? 'स्थिति' : 'ਸਥਿਤੀ'}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {language === 'english' ? 'Shift' : language === 'hindi' ? 'शिफ्ट' : 'ਸ਼ਿਫਟ'}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {language === 'english' ? 'Location' : language === 'hindi' ? 'स्थान' : 'ਸਥਾਨ'}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('action')}
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {doctors.map(doctor => <tr key={doctor.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                            <StethoscopeIcon className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="ml-3">
                            <div className="text-sm font-medium text-gray-900">
                              {doctor.name}
                            </div>
                            <div className="text-xs text-gray-500">
                              {doctor.id}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {doctor.specialization}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(doctor.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {doctor.shift}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {doctor.location}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button className="text-green-600 hover:text-green-900 mr-3">
                          {getTranslatedText('edit')}
                        </button>
                        <button className="text-blue-600 hover:text-blue-900">
                          {getTranslatedText('viewDetails')}
                        </button>
                      </td>
                    </tr>)}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </>;
  };
  // Health Facilities subview
  const renderHealthFacilities = () => {
    return <>
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">
              {getTranslatedText('healthFacilities')}
            </h2>
            <button className="bg-purple-600 hover:bg-purple-700 text-white rounded-lg px-4 py-2 text-sm flex items-center">
              <PlusIcon size={16} className="mr-1" />
              {language === 'english' ? 'Add Facility' : language === 'hindi' ? 'सुविधा जोड़ें' : 'ਸਹੂਲਤ ਜੋੜੋ'}
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {facilities.map(facility => <div key={facility.id} className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center mb-3">
                  <div className="flex-shrink-0 h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                    <HospitalIcon className="h-5 w-5 text-purple-600" />
                  </div>
                  <div className="ml-3">
                    <div className="text-md font-medium text-gray-900">
                      {facility.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {facility.id} - {facility.type}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div className="flex flex-col">
                    <span className="text-gray-500 text-xs">
                      {language === 'english' ? 'Beds' : language === 'hindi' ? 'बेड' : 'ਬੈੱਡ'}
                    </span>
                    <span className="font-medium">{facility.beds}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-gray-500 text-xs">
                      {language === 'english' ? 'Doctors' : language === 'hindi' ? 'डॉक्टर' : 'ਡਾਕਟਰ'}
                    </span>
                    <span className="font-medium">{facility.doctors}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-gray-500 text-xs">
                      {language === 'english' ? 'Staff' : language === 'hindi' ? 'स्टाफ' : 'ਸਟਾਫ'}
                    </span>
                    <span className="font-medium">{facility.staff}</span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-100 flex justify-end">
                  <button className="text-purple-600 hover:text-purple-800 text-sm">
                    {getTranslatedText('viewDetails')}
                  </button>
                </div>
              </div>)}
          </div>
        </div>
      </>;
  };
  // Disease Monitoring subview
  const renderDiseaseMonitoring = () => {
    return <>
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">
              {getTranslatedText('diseaseOutbreak')}
            </h2>
            <div className="flex space-x-2">
              <div className="relative">
                <input type="text" placeholder={getTranslatedText('searchDistricts')} className="pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all" />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <SearchIcon size={16} className="text-gray-400" />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('district')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('diseaseType')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('cases')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('trend')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('status')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('action')}
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {diseaseOutbreaks.map(outbreak => <tr key={outbreak.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center">
                            <MapPinIcon className="h-4 w-4 text-amber-600" />
                          </div>
                          <div className="ml-3">
                            <div className="text-sm font-medium text-gray-900">
                              {outbreak.district}
                            </div>
                            <div className="text-xs text-gray-500">
                              {outbreak.id}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {outbreak.disease}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {outbreak.cases}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {getTrendIcon(outbreak.trend)}
                          <span className="ml-1.5 text-sm text-gray-900">
                            {getTranslatedText(outbreak.trend)}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(outbreak.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button className="text-amber-600 hover:text-amber-900 mr-3">
                          {getTranslatedText('escalate')}
                        </button>
                        <button className="text-blue-600 hover:text-blue-900">
                          {getTranslatedText('viewDetails')}
                        </button>
                      </td>
                    </tr>)}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </>;
  };
  // Medicine Supply Chain subview
  const renderMedicineSupplyChain = () => {
    return <>
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">
              {getTranslatedText('medicineSupplyChain')}
            </h2>
            <button className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 text-sm flex items-center">
              <PlusIcon size={16} className="mr-1" />
              {language === 'english' ? 'Add Medicine' : language === 'hindi' ? 'दवा जोड़ें' : 'ਦਵਾਈ ਜੋੜੋ'}
            </button>
          </div>
          <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 mb-6">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {language === 'english' ? 'Medicine' : language === 'hindi' ? 'दवा' : 'ਦਵਾਈ'}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {language === 'english' ? 'Stock' : language === 'hindi' ? 'स्टॉक' : 'ਸਟਾਕ'}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {language === 'english' ? 'Demand' : language === 'hindi' ? 'मांग' : 'ਮੰਗ'}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {language === 'english' ? 'Suppliers' : language === 'hindi' ? 'आपूर्तिकर्ता' : 'ਸਪਲਾਇਰ'}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('action')}
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {medicineSupply.map(medicine => <tr key={medicine.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                            <PackageIcon className="h-4 w-4 text-blue-600" />
                          </div>
                          <div className="ml-3">
                            <div className="text-sm font-medium text-gray-900">
                              {medicine.name}
                            </div>
                            <div className="text-xs text-gray-500">
                              {medicine.id}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(medicine.stock)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {medicine.demand}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {medicine.suppliers}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button className="text-blue-600 hover:text-blue-900 mr-3">
                          {getTranslatedText('order')}
                        </button>
                        <button className="text-blue-600 hover:text-blue-900">
                          {getTranslatedText('viewDetails')}
                        </button>
                      </td>
                    </tr>)}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </>;
  };
  // Reports & Analytics subview
  const renderReportsAnalytics = () => {
    return <>
        <div className="mb-6">
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              {getTranslatedText('analyticsAndReports')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-xl shadow-md p-5 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-gray-800">
                    {getTranslatedText('monthlyConsultations')}
                  </h3>
                  <LineChartIcon size={20} className="text-blue-600" />
                </div>
                <div className="h-60 flex items-center justify-center">
                  <div className="w-full h-48 bg-blue-50 rounded-lg flex items-end justify-around px-2">
                    <div className="h-[40%] bg-blue-500 w-6 rounded-t-md"></div>
                    <div className="h-[60%] bg-blue-500 w-6 rounded-t-md"></div>
                    <div className="h-[50%] bg-blue-500 w-6 rounded-t-md"></div>
                    <div className="h-[70%] bg-blue-500 w-6 rounded-t-md"></div>
                    <div className="h-[55%] bg-blue-500 w-6 rounded-t-md"></div>
                    <div className="h-[80%] bg-blue-500 w-6 rounded-t-md"></div>
                    <div className="h-[65%] bg-blue-500 w-6 rounded-t-md"></div>
                    <div className="h-[75%] bg-blue-500 w-6 rounded-t-md"></div>
                    <div className="h-[90%] bg-blue-500 w-6 rounded-t-md"></div>
                    <div className="h-[60%] bg-blue-500 w-6 rounded-t-md"></div>
                    <div className="h-[70%] bg-blue-500 w-6 rounded-t-md"></div>
                    <div className="h-[85%] bg-blue-500 w-6 rounded-t-md"></div>
                  </div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 px-2 mt-2">
                  <span>
                    {language === 'punjabi' ? 'ਜਨ' : language === 'hindi' ? 'जन' : 'Jan'}
                  </span>
                  <span>
                    {language === 'punjabi' ? 'ਫਰ' : language === 'hindi' ? 'फर' : 'Feb'}
                  </span>
                  <span>
                    {language === 'punjabi' ? 'ਮਾਰ' : language === 'hindi' ? 'मार्च' : 'Mar'}
                  </span>
                  <span>
                    {language === 'punjabi' ? 'ਅਪ੍ਰੈ' : language === 'hindi' ? 'अप्रै' : 'Apr'}
                  </span>
                  <span>
                    {language === 'punjabi' ? 'ਮਈ' : language === 'hindi' ? 'मई' : 'May'}
                  </span>
                  <span>
                    {language === 'punjabi' ? 'ਜੂਨ' : language === 'hindi' ? 'जून' : 'Jun'}
                  </span>
                  <span>
                    {language === 'punjabi' ? 'ਜੁਲਾ' : language === 'hindi' ? 'जुला' : 'Jul'}
                  </span>
                  <span>
                    {language === 'punjabi' ? 'ਅਗ' : language === 'hindi' ? 'अग' : 'Aug'}
                  </span>
                  <span>
                    {language === 'punjabi' ? 'ਸਤੰ' : language === 'hindi' ? 'सित' : 'Sep'}
                  </span>
                  <span>
                    {language === 'punjabi' ? 'ਅਕਤੂ' : language === 'hindi' ? 'अक्टू' : 'Oct'}
                  </span>
                  <span>
                    {language === 'punjabi' ? 'ਨਵੰ' : language === 'hindi' ? 'नव' : 'Nov'}
                  </span>
                  <span>
                    {language === 'punjabi' ? 'ਦਸੰ' : language === 'hindi' ? 'दिस' : 'Dec'}
                  </span>
                </div>
                <div className="mt-4 text-center">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    {getTranslatedText('downloadPDF')}
                  </button>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-md p-5 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-gray-800">
                    {getTranslatedText('diseaseDistribution')}
                  </h3>
                  <PieChartIcon size={20} className="text-green-600" />
                </div>
                <div className="h-60 flex items-center justify-center">
                  <div className="relative w-48 h-48">
                    <div className="absolute inset-0 rounded-full bg-blue-500 opacity-20"></div>
                    <div className="absolute inset-0 rounded-full bg-blue-500" style={{
                    clipPath: 'polygon(50% 50%, 0 0, 50% 0)'
                  }}></div>
                    <div className="absolute inset-0 rounded-full bg-green-500" style={{
                    clipPath: 'polygon(50% 50%, 50% 0, 100% 0, 100% 50%)'
                  }}></div>
                    <div className="absolute inset-0 rounded-full bg-purple-500" style={{
                    clipPath: 'polygon(50% 50%, 100% 50%, 100% 100%, 50% 100%)'
                  }}></div>
                    <div className="absolute inset-0 rounded-full bg-red-500" style={{
                    clipPath: 'polygon(50% 50%, 50% 100%, 0 100%, 0 50%)'
                  }}></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-white w-24 h-24 rounded-full flex items-center justify-center">
                        <span className="text-lg font-semibold">2023</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                    <span className="text-sm">
                      {getTranslatedText('respiratoryDisease')}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-sm">
                      {getTranslatedText('waterborneDisease')}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
                    <span className="text-sm">
                      {getTranslatedText('vectorborneDisease')}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                    <span className="text-sm">
                      {getTranslatedText('otherDiseases')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-700">
                {getTranslatedText('availableReports')}
              </h3>
              <button className="bg-green-600 hover:bg-green-700 text-white rounded-lg px-4 py-2 text-sm flex items-center">
                <FileTextIcon size={16} className="mr-1" />
                {getTranslatedText('generateNewReport')}
              </button>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {reports.map(report => <div key={report.id} className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                    <div className="flex items-center mb-2">
                      <FileTextIcon size={20} className="text-blue-600 mr-2" />
                      <h4 className="font-medium">{report.name}</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      {getTranslatedText('generated')}: {report.date}
                    </p>
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                      {getTranslatedText('downloadPDF')}
                    </button>
                  </div>)}
              </div>
            </div>
          </div>
        </div>
      </>;
  };
  // Community Outreach subview
  const renderCommunityOutreach = () => {
    return <>
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">
              {getTranslatedText('communityOutreach')}
            </h2>
            <button className="bg-amber-600 hover:bg-amber-700 text-white rounded-lg px-4 py-2 text-sm flex items-center">
              <PlusIcon size={16} className="mr-1" />
              {language === 'english' ? 'New Program' : language === 'hindi' ? 'नया कार्यक्रम' : 'ਨਵਾਂ ਪ੍ਰੋਗਰਾਮ'}
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {communityPrograms.map(program => <div key={program.id} className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center">
                      <HeartIcon className="h-5 w-5 text-amber-600" />
                    </div>
                    <div className="ml-3">
                      <div className="text-md font-medium text-gray-900">
                        {program.name}
                      </div>
                      <div className="text-xs text-gray-500">{program.id}</div>
                    </div>
                  </div>
                  {getStatusBadge(program.status)}
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex flex-col">
                    <span className="text-gray-500 text-xs">
                      {getTranslatedText('location')}
                    </span>
                    <span className="font-medium">{program.location}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-gray-500 text-xs">
                      {getTranslatedText('date')}
                    </span>
                    <span className="font-medium">{program.date}</span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-100 flex justify-end">
                  <button className="text-amber-600 hover:text-amber-800 text-sm">
                    {getTranslatedText('viewDetails')}
                  </button>
                </div>
              </div>)}
          </div>
          <div className="bg-white rounded-xl shadow-md p-5 border border-gray-200">
            <h3 className="font-medium text-gray-800 mb-4">
              {language === 'english' ? 'Upcoming Health Van Visits' : language === 'hindi' ? 'आगामी स्वास्थ्य वैन यात्राएं' : 'ਆਉਣ ਵਾਲੀਆਂ ਸਿਹਤ ਵੈਨ ਯਾਤਰਾਵਾਂ'}
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('location')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('date')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('team')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('action')}
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {healthVanVisits.map(visit => <tr key={visit.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center">
                            <MapPinIcon className="h-4 w-4 text-amber-600" />
                          </div>
                          <div className="ml-3">
                            <div className="text-sm font-medium text-gray-900">
                              {visit.location}
                            </div>
                            <div className="text-xs text-gray-500">
                              {visit.id}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <CalendarIcon size={16} className="text-gray-400 mr-2" />
                          <span className="text-sm text-gray-900">
                            {visit.date}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {visit.team}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button className="text-amber-600 hover:text-amber-900">
                          {getTranslatedText('viewDetails')}
                        </button>
                      </td>
                    </tr>)}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </>;
  };
  // District Health view
  const renderDistrictHealth = () => {
    return <>
        <div className="mb-6">
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              {getTranslatedText('districtHealthOverview')}
            </h2>
            <div className="flex justify-between items-center mb-4">
              <div className="relative">
                <input type="text" placeholder={getTranslatedText('searchDistricts')} className="pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all" />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <SearchIcon size={16} className="text-gray-400" />
                </div>
              </div>
              <button className="bg-amber-600 hover:bg-amber-700 text-white rounded-lg px-4 py-2 text-sm flex items-center">
                <PlusIcon size={16} className="mr-1" />
                {getTranslatedText('addDistrict')}
              </button>
            </div>
            <div className="mb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {districts.slice(0, 3).map(district => <div key={district.id} className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center">
                        <MapPinIcon className="h-5 w-5 text-amber-600" />
                      </div>
                      <div className="ml-3">
                        <div className="text-md font-medium text-gray-900">
                          {district.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          {district.id}
                        </div>
                      </div>
                    </div>
                    {getStatusBadge(district.status)}
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex flex-col">
                      <span className="text-gray-500 text-xs">
                        {language === 'punjabi' ? 'ਆਬਾਦੀ' : language === 'hindi' ? 'जनसंख्या' : 'Population'}
                      </span>
                      <span className="font-medium">{district.population}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-gray-500 text-xs">
                        {language === 'punjabi' ? 'ਸਿਹਤ ਕੇਂਦਰ' : language === 'hindi' ? 'स्वास्थ्य केंद्र' : 'Health Centers'}
                      </span>
                      <span className="font-medium">
                        {district.healthCenters}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-gray-500 text-xs">
                        {language === 'punjabi' ? 'ਸਰਗਰਮ ਕੇਸ' : language === 'hindi' ? 'सक्रिय मामले' : 'Active Cases'}
                      </span>
                      <span className="font-medium">
                        {district.activeCases}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-gray-500 text-xs">
                        {language === 'punjabi' ? 'ਟੀਕਾਕਰਨ' : language === 'hindi' ? 'टीकाकरण' : 'Vaccination'}
                      </span>
                      <span className="font-medium">
                        {district.vaccination}
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-100 flex justify-end">
                    <button className="text-amber-600 hover:text-amber-800 text-sm">
                      {getTranslatedText('viewDetails')}
                    </button>
                  </div>
                </div>)}
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('district')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {language === 'punjabi' ? 'ਆਬਾਦੀ' : language === 'hindi' ? 'जनसंख्या' : 'Population'}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {language === 'punjabi' ? 'ਸਿਹਤ ਕੇਂਦਰ' : language === 'hindi' ? 'स्वास्थ्य केंद्र' : 'Health Centers'}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {language === 'punjabi' ? 'ਸਰਗਰਮ ਕੇਸ' : language === 'hindi' ? 'सक्रिय मामले' : 'Active Cases'}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('status')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('action')}
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {districts.map(district => <tr key={district.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center">
                            <MapPinIcon className="h-4 w-4 text-amber-600" />
                          </div>
                          <div className="ml-3">
                            <div className="text-sm font-medium text-gray-900">
                              {district.name}
                            </div>
                            <div className="text-xs text-gray-500">
                              {district.id}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {district.population}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {district.healthCenters}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {district.activeCases}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(district.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button className="text-amber-600 hover:text-amber-900 mr-3">
                          {getTranslatedText('edit')}
                        </button>
                        <button className="text-blue-600 hover:text-blue-900">
                          {getTranslatedText('viewDetails')}
                        </button>
                      </td>
                    </tr>)}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </>;
  };
  // Resource Allocation view
  const renderResourceAllocation = () => {
    return <>
        <div className="mb-6">
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              {getTranslatedText('resourcesManagement')}
            </h2>
            <div className="flex justify-between items-center mb-4">
              <div className="relative">
                <input type="text" placeholder={getTranslatedText('searchResources')} className="pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <SearchIcon size={16} className="text-gray-400" />
                </div>
              </div>
              <button className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 text-sm flex items-center">
                <PlusIcon size={16} className="mr-1" />
                {getTranslatedText('addResource')}
              </button>
            </div>
            <div className="mb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {resources.slice(0, 3).map(resource => <div key={resource.id} className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <LayersIcon className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="ml-3">
                        <div className="text-md font-medium text-gray-900">
                          {resource.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          {resource.id}
                        </div>
                      </div>
                    </div>
                    {getStatusBadge(resource.status)}
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex flex-col">
                      <span className="text-gray-500 text-xs">
                        {getTranslatedText('resourceType')}
                      </span>
                      <span className="font-medium">{resource.type}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-gray-500 text-xs">
                        {getTranslatedText('quantity')}
                      </span>
                      <span className="font-medium">{resource.quantity}</span>
                    </div>
                    <div className="flex flex-col col-span-2">
                      <span className="text-gray-500 text-xs">
                        {getTranslatedText('allocatedTo')}
                      </span>
                      <span className="font-medium">
                        {resource.allocatedTo}
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-100 flex justify-end">
                    <button className="text-blue-600 hover:text-blue-800 text-sm">
                      {getTranslatedText('viewDetails')}
                    </button>
                  </div>
                </div>)}
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {language === 'punjabi' ? 'ਸਰੋਤ' : language === 'hindi' ? 'संसाधन' : 'Resource'}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('resourceType')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('quantity')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('allocatedTo')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('status')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('action')}
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {resources.map(resource => <tr key={resource.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                            <LayersIcon className="h-4 w-4 text-blue-600" />
                          </div>
                          <div className="ml-3">
                            <div className="text-sm font-medium text-gray-900">
                              {resource.name}
                            </div>
                            <div className="text-xs text-gray-500">
                              {resource.id}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {resource.type}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {resource.quantity}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {resource.allocatedTo}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(resource.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button className="text-blue-600 hover:text-blue-900 mr-3">
                          {getTranslatedText('updateStock')}
                        </button>
                        <button className="text-blue-600 hover:text-blue-900">
                          {getTranslatedText('viewDetails')}
                        </button>
                      </td>
                    </tr>)}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </>;
  };
  // Health Workers view
  const renderHealthWorkers = () => {
    return <>
        <div className="mb-6">
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              {getTranslatedText('healthWorkersManagement')}
            </h2>
            <div className="flex justify-between items-center mb-4">
              <div className="relative">
                <input type="text" placeholder={getTranslatedText('searchWorkers')} className="pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-all" />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <SearchIcon size={16} className="text-gray-400" />
                </div>
              </div>
              <button className="bg-green-600 hover:bg-green-700 text-white rounded-lg px-4 py-2 text-sm flex items-center">
                <UserPlusIcon size={16} className="mr-1" />
                {getTranslatedText('addWorker')}
              </button>
            </div>
            <div className="mb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {healthWorkers.slice(0, 3).map(worker => <div key={worker.id} className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                        <UserIcon className="h-5 w-5 text-green-600" />
                      </div>
                      <div className="ml-3">
                        <div className="text-md font-medium text-gray-900">
                          {worker.name}
                        </div>
                        <div className="text-xs text-gray-500">{worker.id}</div>
                      </div>
                    </div>
                    {getStatusBadge(worker.status)}
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex flex-col">
                      <span className="text-gray-500 text-xs">
                        {getTranslatedText('role')}
                      </span>
                      <span className="font-medium">{worker.role}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-gray-500 text-xs">
                        {getTranslatedText('experience')}
                      </span>
                      <span className="font-medium">{worker.experience}</span>
                    </div>
                    <div className="flex flex-col col-span-2">
                      <span className="text-gray-500 text-xs">
                        {getTranslatedText('currentAssignment')}
                      </span>
                      <span className="font-medium">{worker.assignment}</span>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-100 flex justify-end">
                    <button className="text-green-600 hover:text-green-800 text-sm">
                      {getTranslatedText('viewDetails')}
                    </button>
                  </div>
                </div>)}
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('workerName')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('role')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('currentAssignment')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('experience')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('status')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {getTranslatedText('action')}
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {healthWorkers.map(worker => <tr key={worker.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                            <UserIcon className="h-4 w-4 text-green-600" />
                          </div>
                          <div className="ml-3">
                            <div className="text-sm font-medium text-gray-900">
                              {worker.name}
                            </div>
                            <div className="text-xs text-gray-500">
                              {worker.id}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {worker.role}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {worker.assignment}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {worker.experience}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(worker.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button className="text-green-600 hover:text-green-900 mr-3">
                          {getTranslatedText('edit')}
                        </button>
                        <button className="text-blue-600 hover:text-blue-900">
                          {getTranslatedText('viewDetails')}
                        </button>
                      </td>
                    </tr>)}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </>;
  };
  // Analytics view
  const renderAnalytics = () => {
    return <>
        <div className="mb-6">
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              {getTranslatedText('analyticsAndReports')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-xl shadow-md p-5 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-gray-800">
                    {getTranslatedText('monthlyConsultations')}
                  </h3>
                  <LineChartIcon size={20} className="text-blue-600" />
                </div>
                <div className="h-60 flex items-center justify-center">
                  <div className="w-full h-48 bg-blue-50 rounded-lg flex items-end justify-around px-2">
                    <div className="h-[40%] bg-blue-500 w-6 rounded-t-md"></div>
                    <div className="h-[60%] bg-blue-500 w-6 rounded-t-md"></div>
                    <div className="h-[50%] bg-blue-500 w-6 rounded-t-md"></div>
                    <div className="h-[70%] bg-blue-500 w-6 rounded-t-md"></div>
                    <div className="h-[55%] bg-blue-500 w-6 rounded-t-md"></div>
                    <div className="h-[80%] bg-blue-500 w-6 rounded-t-md"></div>
                    <div className="h-[65%] bg-blue-500 w-6 rounded-t-md"></div>
                    <div className="h-[75%] bg-blue-500 w-6 rounded-t-md"></div>
                    <div className="h-[90%] bg-blue-500 w-6 rounded-t-md"></div>
                    <div className="h-[60%] bg-blue-500 w-6 rounded-t-md"></div>
                    <div className="h-[70%] bg-blue-500 w-6 rounded-t-md"></div>
                    <div className="h-[85%] bg-blue-500 w-6 rounded-t-md"></div>
                  </div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 px-2 mt-2">
                  <span>
                    {language === 'punjabi' ? 'ਜਨ' : language === 'hindi' ? 'जन' : 'Jan'}
                  </span>
                  <span>
                    {language === 'punjabi' ? 'ਫਰ' : language === 'hindi' ? 'फर' : 'Feb'}
                  </span>
                  <span>
                    {language === 'punjabi' ? 'ਮਾਰ' : language === 'hindi' ? 'मार्च' : 'Mar'}
                  </span>
                  <span>
                    {language === 'punjabi' ? 'ਅਪ੍ਰੈ' : language === 'hindi' ? 'अप्रै' : 'Apr'}
                  </span>
                  <span>
                    {language === 'punjabi' ? 'ਮਈ' : language === 'hindi' ? 'मई' : 'May'}
                  </span>
                  <span>
                    {language === 'punjabi' ? 'ਜੂਨ' : language === 'hindi' ? 'जून' : 'Jun'}
                  </span>
                  <span>
                    {language === 'punjabi' ? 'ਜੁਲਾ' : language === 'hindi' ? 'जुला' : 'Jul'}
                  </span>
                  <span>
                    {language === 'punjabi' ? 'ਅਗ' : language === 'hindi' ? 'अग' : 'Aug'}
                  </span>
                  <span>
                    {language === 'punjabi' ? 'ਸਤੰ' : language === 'hindi' ? 'सित' : 'Sep'}
                  </span>
                  <span>
                    {language === 'punjabi' ? 'ਅਕਤੂ' : language === 'hindi' ? 'अक्टू' : 'Oct'}
                  </span>
                  <span>
                    {language === 'punjabi' ? 'ਨਵੰ' : language === 'hindi' ? 'नव' : 'Nov'}
                  </span>
                  <span>
                    {language === 'punjabi' ? 'ਦਸੰ' : language === 'hindi' ? 'दिस' : 'Dec'}
                  </span>
                </div>
                <div className="mt-4 text-center">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    {getTranslatedText('downloadPDF')}
                  </button>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-md p-5 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-gray-800">
                    {getTranslatedText('diseaseDistribution')}
                  </h3>
                  <PieChartIcon size={20} className="text-green-600" />
                </div>
                <div className="h-60 flex items-center justify-center">
                  <div className="relative w-48 h-48">
                    <div className="absolute inset-0 rounded-full bg-blue-500 opacity-20"></div>
                    <div className="absolute inset-0 rounded-full bg-blue-500" style={{
                    clipPath: 'polygon(50% 50%, 0 0, 50% 0)'
                  }}></div>
                    <div className="absolute inset-0 rounded-full bg-green-500" style={{
                    clipPath: 'polygon(50% 50%, 50% 0, 100% 0, 100% 50%)'
                  }}></div>
                    <div className="absolute inset-0 rounded-full bg-purple-500" style={{
                    clipPath: 'polygon(50% 50%, 100% 50%, 100% 100%, 50% 100%)'
                  }}></div>
                    <div className="absolute inset-0 rounded-full bg-red-500" style={{
                    clipPath: 'polygon(50% 50%, 50% 100%, 0 100%, 0 50%)'
                  }}></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-white w-24 h-24 rounded-full flex items-center justify-center">
                        <span className="text-lg font-semibold">2023</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                    <span className="text-sm">
                      {getTranslatedText('respiratoryDisease')}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-sm">
                      {getTranslatedText('waterborneDisease')}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
                    <span className="text-sm">
                      {getTranslatedText('vectorborneDisease')}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                    <span className="text-sm">
                      {getTranslatedText('otherDiseases')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-700">
                {getTranslatedText('availableReports')}
              </h3>
              <button className="bg-green-600 hover:bg-green-700 text-white rounded-lg px-4 py-2 text-sm flex items-center">
                <FileTextIcon size={16} className="mr-1" />
                {getTranslatedText('generateNewReport')}
              </button>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {reports.map(report => <div key={report.id} className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                    <div className="flex items-center mb-2">
                      <FileTextIcon size={20} className="text-blue-600 mr-2" />
                      <h4 className="font-medium">{report.name}</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      {getTranslatedText('generated')}: {report.date}
                    </p>
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                      {getTranslatedText('downloadPDF')}
                    </button>
                  </div>)}
              </div>
            </div>
          </div>
        </div>
      </>;
  };
  return <div className="container mx-auto px-4 relative">
      {/* SOS Button - Fixed position */}
      <div className="fixed right-4 top-1/2 transform -translate-y-1/2 z-50">
        <button className="bg-gradient-to-r from-red-500 to-red-700 text-white rounded-full shadow-lg p-3 flex items-center justify-center transition-all hover:shadow-xl hover:scale-105 group" onClick={() => alert('Emergency services contacted!')} aria-label={getTranslatedText('sos')}>
          <AlertOctagonIcon size={24} />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-linear">
            <span className="pl-2">{getTranslatedText('sos')}</span>
          </span>
        </button>
      </div>
      <div className="mb-8">
        <div className="bg-gradient-to-r from-amber-600 to-amber-800 text-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                {getTranslatedText('welcome')}
              </h1>
              <p className="text-amber-100 text-lg">
                {getTranslatedText('subtitle')}
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <div className="flex space-x-2">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2 flex items-center">
                  <BellIcon size={20} className="text-white" />
                  <span className="ml-1 text-sm bg-red-500 text-white rounded-full h-5 w-5 flex items-center justify-center">
                    4
                  </span>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2">
                  <ShieldIcon size={20} className="text-white" />
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2">
                  <PanelLeftIcon size={20} className="text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Sub-Navigation Bar (matching the uploaded image) */}
      <div className="bg-white rounded-xl shadow-md overflow-x-auto mb-6">
        <div className="flex p-1">
          {subNavItems.map(item => <button key={item.id} onClick={() => setActiveSubView(item.id)} className={`flex items-center px-4 py-3 rounded-lg transition-colors whitespace-nowrap ${activeSubView === item.id ? 'bg-amber-100 text-amber-800' : 'text-gray-600 hover:bg-gray-100'}`}>
              <span className={`mr-2 ${activeSubView === item.id ? 'text-amber-600' : ''}`}>
                {item.icon}
              </span>
              <span className="font-medium">{item.label}</span>
            </button>)}
        </div>
      </div>
      {/* Content Area */}
      {renderContent()}
    </div>;
}