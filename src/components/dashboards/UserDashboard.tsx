import React from 'react';
import { VideoIcon, MessageCircleIcon, FileTextIcon, PackageIcon, CalendarIcon, AlertCircleIcon, TruckIcon, UsersIcon, HelpCircleIcon, AlertOctagonIcon, BookOpenIcon, HeartIcon, PlusIcon, ActivityIcon, ShieldIcon, ClipboardIcon, BellIcon, StethoscopeIcon } from 'lucide-react';
interface UserDashboardProps {
  setCurrentPage: (page: string) => void;
  language: string;
}
export function UserDashboard({
  setCurrentPage,
  language
}: UserDashboardProps) {
  const getTranslatedText = (key: string) => {
    const translations: Record<string, Record<string, string>> = {
      welcome: {
        english: 'Welcome to HealthConnect',
        hindi: 'हेल्थकनेक्ट में आपका स्वागत है',
        punjabi: 'ਹੈਲਥਕਨੈਕਟ ਵਿੱਚ ਤੁਹਾਡਾ ਸਵਾਗਤ ਹੈ'
      },
      subtitle: {
        english: 'Your rural healthcare companion',
        hindi: 'आपका ग्रामीण स्वास्थ्य सेवा साथी',
        punjabi: 'ਤੁਹਾਡਾ ਪੇਂਡੂ ਸਿਹਤ ਸੰਭਾਲ ਸਾਥੀ'
      },
      consult: {
        english: 'Consult Doctor',
        hindi: 'डॉक्टर से परामर्श',
        punjabi: 'ਡਾਕਟਰ ਨਾਲ ਸਲਾਹ'
      },
      symptoms: {
        english: 'Check Symptoms',
        hindi: 'लक्षण जांचें',
        punjabi: 'ਲੱਛਣ ਜਾਂਚੋ'
      },
      records: {
        english: 'Health Records',
        hindi: 'स्वास्थ्य रिकॉर्ड',
        punjabi: 'ਸਿਹਤ ਰਿਕਾਰਡ'
      },
      medicines: {
        english: 'Find Medicines',
        hindi: 'दवाइयां खोजें',
        punjabi: 'ਦਵਾਈਆਂ ਲੱਭੋ'
      },
      upcomingVisit: {
        english: 'Upcoming Health Van Visit',
        hindi: 'आगामी स्वास्थ्य वैन यात्रा',
        punjabi: 'ਆਉਣ ਵਾਲੀ ਸਿਹਤ ਵੈਨ ਦੀ ਯਾਤਰਾ'
      },
      village: {
        english: 'Sangrur Village',
        hindi: 'संगरूर गांव',
        punjabi: 'ਸੰਗਰੂਰ ਪਿੰਡ'
      },
      date: {
        english: 'May 15, 2023 • 9:00 AM - 2:00 PM',
        hindi: '15 मई, 2023 • सुबह 9:00 - दोपहर 2:00',
        punjabi: '15 ਮਈ, 2023 • ਸਵੇਰੇ 9:00 - ਦੁਪਹਿਰ 2:00'
      },
      alert: {
        english: 'Medicine Alert',
        hindi: 'दवा अलर्ट',
        punjabi: 'ਦਵਾਈ ਅਲਰਟ'
      },
      insulin: {
        english: 'Insulin now available at Sangrur Medical Store',
        hindi: 'संगरूर मेडिकल स्टोर पर इंसुलिन अब उपलब्ध है',
        punjabi: 'ਸੰਗਰੂਰ ਮੈਡੀਕਲ ਸਟੋਰ ਤੇ ਇਨਸੁਲਿਨ ਹੁਣ ਉਪਲਬਧ ਹੈ'
      },
      health: {
        english: 'Health Education',
        hindi: 'स्वास्थ्य शिक्षा',
        punjabi: 'ਸਿਹਤ ਸਿੱਖਿਆ'
      },
      videos: {
        english: 'Watch videos on diabetes management',
        hindi: 'मधुमेह प्रबंधन पर वीडियो देखें',
        punjabi: 'ਸ਼ੂਗਰ ਪ੍ਰਬੰਧਨ ਤੇ ਵੀਡੀਓ ਦੇਖੋ'
      },
      community: {
        english: 'Community Health',
        hindi: 'सामुदायिक स्वास्थ्य',
        punjabi: 'ਭਾਈਚਾਰਕ ਸਿਹਤ'
      },
      workers: {
        english: 'Connect with ASHA workers in your area',
        hindi: 'अपने क्षेत्र में आशा कार्यकर्ताओं से जुड़ें',
        punjabi: 'ਆਪਣੇ ਖੇਤਰ ਵਿੱਚ ਆਸ਼ਾ ਵਰਕਰਾਂ ਨਾਲ ਜੁੜੋ'
      },
      sos: {
        english: 'SOS Emergency',
        hindi: 'आपातकालीन सहायता',
        punjabi: 'ਐਮਰਜੈਂਸੀ ਸਹਾਇਤਾ'
      },
      guide: {
        english: 'App Guide',
        hindi: 'ऐप गाइड',
        punjabi: 'ਐਪ ਗਾਈਡ'
      },
      healthInfo: {
        english: 'Health Information',
        hindi: 'स्वास्थ्य जानकारी',
        punjabi: 'ਸਿਹਤ ਜਾਣਕਾਰੀ'
      },
      viewAll: {
        english: 'View All',
        hindi: 'सभी देखें',
        punjabi: 'ਸਾਰੇ ਦੇਖੋ'
      },
      healthStats: {
        english: 'Your Health Stats',
        hindi: 'आपके स्वास्थ्य आंकड़े',
        punjabi: 'ਤੁਹਾਡੇ ਸਿਹਤ ਅੰਕੜੇ'
      },
      appointments: {
        english: 'Your Appointments',
        hindi: 'आपकी अपॉइंटमेंट',
        punjabi: 'ਤੁਹਾਡੀਆਂ ਮੁਲਾਕਾਤਾਂ'
      },
      upcomingAppointment: {
        english: 'Upcoming Appointment',
        hindi: 'आगामी अपॉइंटमेंट',
        punjabi: 'ਆਉਣ ਵਾਲੀ ਮੁਲਾਕਾਤ'
      },
      drName: {
        english: 'Dr. Rajesh Kumar',
        hindi: 'डॉ. राजेश कुमार',
        punjabi: 'ਡਾ. ਰਾਜੇਸ਼ ਕੁਮਾਰ'
      },
      appointmentTime: {
        english: 'May 18, 2023 • 10:30 AM',
        hindi: '18 मई, 2023 • सुबह 10:30',
        punjabi: '18 ਮਈ, 2023 • ਸਵੇਰੇ 10:30'
      },
      specialization: {
        english: 'Cardiologist',
        hindi: 'हृदय रोग विशेषज्ञ',
        punjabi: 'ਹਿਰਦੇ ਦੇ ਮਾਹਰ'
      },
      bloodPressure: {
        english: 'Blood Pressure',
        hindi: 'रक्तचाप',
        punjabi: 'ਬਲੱਡ ਪ੍ਰੈਸ਼ਰ'
      },
      bloodSugar: {
        english: 'Blood Sugar',
        hindi: 'रक्त शर्करा',
        punjabi: 'ਬਲੱਡ ਸ਼ੂਗਰ'
      },
      heartRate: {
        english: 'Heart Rate',
        hindi: 'हृदय गति',
        punjabi: 'ਦਿਲ ਦੀ ਧੜਕਣ'
      },
      bpValue: {
        english: '120/80 mmHg',
        hindi: '120/80 mmHg',
        punjabi: '120/80 mmHg'
      },
      bpStatus: {
        english: 'Normal',
        hindi: 'सामान्य',
        punjabi: 'ਸਧਾਰਨ'
      },
      sugarValue: {
        english: '100 mg/dL',
        hindi: '100 mg/dL',
        punjabi: '100 mg/dL'
      },
      sugarStatus: {
        english: 'Normal',
        hindi: 'सामान्य',
        punjabi: 'ਸਧਾਰਨ'
      },
      heartValue: {
        english: '72 bpm',
        hindi: '72 bpm',
        punjabi: '72 bpm'
      },
      heartStatus: {
        english: 'Normal',
        hindi: 'सामान्य',
        punjabi: 'ਸਧਾਰਨ'
      },
      schedule: {
        english: 'Schedule an Appointment',
        hindi: 'अपॉइंटमेंट शेड्यूल करें',
        punjabi: 'ਮੁਲਾਕਾਤ ਸ਼ੈਡਿਊਲ ਕਰੋ'
      },
      bookAppointment: {
        english: 'Book Appointment',
        hindi: 'अपॉइंटमेंट बुक करें',
        punjabi: 'ਮੁਲਾਕਾਤ ਬੁੱਕ ਕਰੋ'
      }
    };
    return translations[key]?.[language] || translations[key]?.['english'];
  };
  const mainFeatures = [{
    id: 'telemedicine',
    label: getTranslatedText('consult'),
    icon: <VideoIcon size={32} className="text-blue-600" />,
    bgColor: 'bg-gradient-to-br from-blue-50 to-blue-100',
    borderColor: 'border-blue-200',
    hoverColor: 'hover:shadow-lg hover:border-blue-300'
  }, {
    id: 'symptomChecker',
    label: getTranslatedText('symptoms'),
    icon: <MessageCircleIcon size={32} className="text-green-600" />,
    bgColor: 'bg-gradient-to-br from-green-50 to-green-100',
    borderColor: 'border-green-200',
    hoverColor: 'hover:shadow-lg hover:border-green-300'
  }, {
    id: 'healthRecords',
    label: getTranslatedText('records'),
    icon: <FileTextIcon size={32} className="text-purple-600" />,
    bgColor: 'bg-gradient-to-br from-purple-50 to-purple-100',
    borderColor: 'border-purple-200',
    hoverColor: 'hover:shadow-lg hover:border-purple-300'
  }, {
    id: 'medicineTracker',
    label: getTranslatedText('medicines'),
    icon: <PackageIcon size={32} className="text-red-600" />,
    bgColor: 'bg-gradient-to-br from-red-50 to-red-100',
    borderColor: 'border-red-200',
    hoverColor: 'hover:shadow-lg hover:border-red-300'
  }];
  const healthInfo = [{
    id: 'upcomingVisit',
    title: getTranslatedText('upcomingVisit'),
    content: <div className="flex items-center">
          <div className="mr-3 bg-blue-100 p-2 rounded-full">
            <TruckIcon size={24} className="text-blue-600" />
          </div>
          <div>
            <p className="font-medium">{getTranslatedText('village')}</p>
            <p className="text-sm text-gray-600">{getTranslatedText('date')}</p>
          </div>
        </div>,
    bgColor: 'bg-gradient-to-br from-blue-50 to-blue-100',
    borderColor: 'border-blue-200'
  }, {
    id: 'medicineAlert',
    title: getTranslatedText('alert'),
    content: <div className="flex items-center">
          <div className="mr-3 bg-red-100 p-2 rounded-full">
            <AlertCircleIcon size={24} className="text-red-600" />
          </div>
          <p>{getTranslatedText('insulin')}</p>
        </div>,
    bgColor: 'bg-gradient-to-br from-red-50 to-red-100',
    borderColor: 'border-red-200'
  }, {
    id: 'healthEducation',
    title: getTranslatedText('health'),
    content: <div className="flex items-center">
          <div className="mr-3 bg-green-100 p-2 rounded-full">
            <CalendarIcon size={24} className="text-green-600" />
          </div>
          <p>{getTranslatedText('videos')}</p>
        </div>,
    bgColor: 'bg-gradient-to-br from-green-50 to-green-100',
    borderColor: 'border-green-200'
  }, {
    id: 'communityHealth',
    title: getTranslatedText('community'),
    content: <div className="flex items-center">
          <div className="mr-3 bg-purple-100 p-2 rounded-full">
            <UsersIcon size={24} className="text-purple-600" />
          </div>
          <p>{getTranslatedText('workers')}</p>
        </div>,
    bgColor: 'bg-gradient-to-br from-purple-50 to-purple-100',
    borderColor: 'border-purple-200'
  }];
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
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                {getTranslatedText('welcome')}
              </h1>
              <p className="text-blue-100 text-lg">
                {getTranslatedText('subtitle')}
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <div className="flex space-x-2">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2 flex items-center">
                  <BellIcon size={20} className="text-white" />
                  <span className="ml-1 text-sm bg-red-500 text-white rounded-full h-5 w-5 flex items-center justify-center">
                    3
                  </span>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2">
                  <ClipboardIcon size={20} className="text-white" />
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2">
                  <ShieldIcon size={20} className="text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Health Stats */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          {getTranslatedText('healthStats')}
        </h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl shadow-md p-4 transition-all hover:shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium text-gray-700">
                {getTranslatedText('bloodPressure')}
              </h3>
              <div className="bg-blue-100 p-1.5 rounded-full">
                <ActivityIcon size={18} className="text-blue-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-800">
              {getTranslatedText('bpValue')}
            </p>
            <p className="text-sm text-green-600 font-medium">
              {getTranslatedText('bpStatus')}
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl shadow-md p-4 transition-all hover:shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium text-gray-700">
                {getTranslatedText('bloodSugar')}
              </h3>
              <div className="bg-green-100 p-1.5 rounded-full">
                <ActivityIcon size={18} className="text-green-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-800">
              {getTranslatedText('sugarValue')}
            </p>
            <p className="text-sm text-green-600 font-medium">
              {getTranslatedText('sugarStatus')}
            </p>
          </div>
          <div className="bg-gradient-to-br from-red-50 to-red-100 border border-red-200 rounded-xl shadow-md p-4 transition-all hover:shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium text-gray-700">
                {getTranslatedText('heartRate')}
              </h3>
              <div className="bg-red-100 p-1.5 rounded-full">
                <ActivityIcon size={18} className="text-red-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-800">
              {getTranslatedText('heartValue')}
            </p>
            <p className="text-sm text-green-600 font-medium">
              {getTranslatedText('heartStatus')}
            </p>
          </div>
        </div>
      </div>
      {/* Appointments */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">
            {getTranslatedText('appointments')}
          </h2>
          <button className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-3 py-1.5 text-sm flex items-center">
            <PlusIcon size={16} className="mr-1" />
            {getTranslatedText('bookAppointment')}
          </button>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl shadow-md p-5 hover:shadow-lg transition-all">
          <div className="flex items-start">
            <div className="bg-blue-100 p-3 rounded-full mr-4">
              <StethoscopeIcon size={24} className="text-blue-600" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium text-gray-800 mb-1">
                    {getTranslatedText('upcomingAppointment')}
                  </h3>
                  <p className="text-lg font-semibold text-gray-900">
                    {getTranslatedText('drName')}
                  </p>
                  <p className="text-sm text-gray-600">
                    {getTranslatedText('specialization')}
                  </p>
                </div>
                <div className="text-right">
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium rounded-full px-2.5 py-1">
                    {getTranslatedText('appointmentTime')}
                  </span>
                </div>
              </div>
              <div className="mt-3 flex justify-between">
                <button className="text-blue-600 text-sm font-medium hover:underline">
                  {language === 'english' ? 'Reschedule' : language === 'hindi' ? 'पुनर्निर्धारित करें' : 'ਮੁੜ ਨਿਰਧਾਰਿਤ ਕਰੋ'}
                </button>
                <button className="text-red-600 text-sm font-medium hover:underline">
                  {language === 'english' ? 'Cancel' : language === 'hindi' ? 'रद्द करें' : 'ਰੱਦ ਕਰੋ'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Main Features */}
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        {language === 'english' ? 'Main Features' : language === 'hindi' ? 'मुख्य सुविधाएँ' : 'ਮੁੱਖ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ'}
      </h2>
      <div className="grid grid-cols-2 gap-6 mb-8">
        {mainFeatures.map(feature => <button key={feature.id} onClick={() => setCurrentPage(feature.id)} className={`${feature.bgColor} ${feature.borderColor} border-2 rounded-xl shadow-md p-6 flex flex-col items-center justify-center ${feature.hoverColor} transition-all transform hover:translate-y-[-2px]`}>
            <div className="mb-3">{feature.icon}</div>
            <span className="text-lg font-medium text-center">
              {feature.label}
            </span>
          </button>)}
      </div>
      {/* App Guide */}
      <div className="mb-8">
        <button onClick={() => setCurrentPage('guide')} className="w-full bg-gradient-to-br from-amber-50 to-amber-100 border-2 border-amber-200 hover:border-amber-300 rounded-xl shadow-md p-6 flex items-center justify-center transition-all hover:shadow-lg transform hover:translate-y-[-2px]">
          <BookOpenIcon size={32} className="text-amber-600 mr-3" />
          <span className="text-lg font-medium">
            {getTranslatedText('guide')}
          </span>
        </button>
      </div>
      {/* Health Information Section */}
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800">
          {getTranslatedText('healthInfo')}
        </h2>
        <button className="text-blue-600 hover:text-blue-800 flex items-center">
          {getTranslatedText('viewAll')}
          <HeartIcon size={16} className="ml-1" />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {healthInfo.map(item => <div key={item.id} className={`${item.bgColor} ${item.borderColor} border-2 rounded-xl shadow-md p-5 hover:shadow-lg transition-all transform hover:translate-y-[-2px]`}>
            <h3 className="font-medium text-gray-800 mb-3">{item.title}</h3>
            {item.content}
          </div>)}
      </div>
    </div>;
}