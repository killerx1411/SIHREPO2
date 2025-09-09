import React from 'react';
import { VideoIcon, MessageCircleIcon, FileTextIcon, PackageIcon, CalendarIcon, AlertCircleIcon, TruckIcon, UsersIcon, HelpCircleIcon, AlertOctagonIcon, BookOpenIcon, HeartIcon } from 'lucide-react';
interface DashboardProps {
  setCurrentPage: (page: string) => void;
  language: string;
}
export function Dashboard({
  setCurrentPage,
  language
}: DashboardProps) {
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
      }
    };
    return translations[key]?.[language] || translations[key]?.['english'];
  };
  const mainFeatures = [{
    id: 'telemedicine',
    label: getTranslatedText('consult'),
    icon: <VideoIcon size={32} className="text-blue-600" />,
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    hoverColor: 'hover:bg-blue-100'
  }, {
    id: 'symptomChecker',
    label: getTranslatedText('symptoms'),
    icon: <MessageCircleIcon size={32} className="text-green-600" />,
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    hoverColor: 'hover:bg-green-100'
  }, {
    id: 'healthRecords',
    label: getTranslatedText('records'),
    icon: <FileTextIcon size={32} className="text-purple-600" />,
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    hoverColor: 'hover:bg-purple-100'
  }, {
    id: 'medicineTracker',
    label: getTranslatedText('medicines'),
    icon: <PackageIcon size={32} className="text-red-600" />,
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    hoverColor: 'hover:bg-red-100'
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
    bgColor: 'bg-blue-50',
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
    bgColor: 'bg-red-50',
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
    bgColor: 'bg-green-50',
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
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200'
  }];
  return <div className="container mx-auto px-4">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          {getTranslatedText('welcome')}
        </h1>
        <p className="text-gray-600 text-lg">{getTranslatedText('subtitle')}</p>
      </div>

      {/* SOS Button */}
      <div className="mb-8">
        <button className="w-full bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-lg p-4 flex items-center justify-center transition-all hover:shadow-xl" onClick={() => alert('Emergency services contacted!')}>
          <AlertOctagonIcon size={28} className="mr-2" />
          <span className="text-xl font-bold">{getTranslatedText('sos')}</span>
        </button>
      </div>

      {/* Main Features */}
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        {language === 'english' ? 'Main Features' : language === 'hindi' ? 'मुख्य सुविधाएँ' : 'ਮੁੱਖ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ'}
      </h2>
      <div className="grid grid-cols-2 gap-6 mb-8">
        {mainFeatures.map(feature => <button key={feature.id} onClick={() => setCurrentPage(feature.id)} className={`${feature.bgColor} ${feature.borderColor} border-2 rounded-xl shadow-md p-6 flex flex-col items-center justify-center ${feature.hoverColor} transition-all hover:shadow-lg`}>
            <div className="mb-3">{feature.icon}</div>
            <span className="text-lg font-medium text-center">
              {feature.label}
            </span>
          </button>)}
      </div>

      {/* App Guide */}
      <div className="mb-8">
        <button onClick={() => setCurrentPage('guide')} className="w-full bg-amber-50 border-2 border-amber-200 hover:bg-amber-100 rounded-xl shadow-md p-6 flex items-center justify-center transition-all hover:shadow-lg">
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
        {healthInfo.map(item => <div key={item.id} className={`${item.bgColor} ${item.borderColor} border-2 rounded-xl shadow-md p-5 hover:shadow-lg transition-all`}>
            <h3 className="font-medium text-gray-800 mb-3">{item.title}</h3>
            {item.content}
          </div>)}
      </div>
    </div>;
}