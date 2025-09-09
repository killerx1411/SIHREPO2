import React, { useState } from 'react';
import { BookOpenIcon, VideoIcon, MessageCircleIcon, FileTextIcon, PackageIcon, AlertOctagonIcon, ChevronRightIcon, ChevronDownIcon, HomeIcon } from 'lucide-react';
interface GuideProps {
  language: string;
  setCurrentPage: (page: string) => void;
}
export function Guide({
  language,
  setCurrentPage
}: GuideProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>('dashboard');
  const getTranslatedText = (key: string) => {
    const translations: Record<string, Record<string, string>> = {
      title: {
        english: 'HealthConnect App Guide',
        hindi: 'हेल्थकनेक्ट ऐप गाइड',
        punjabi: 'ਹੈਲਥਕਨੈਕਟ ਐਪ ਗਾਈਡ'
      },
      subtitle: {
        english: 'Learn how to use all features of the app',
        hindi: 'ऐप की सभी सुविधाओं का उपयोग करना सीखें',
        punjabi: 'ਐਪ ਦੀਆਂ ਸਾਰੀਆਂ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਦੀ ਵਰਤੋਂ ਕਰਨਾ ਸਿੱਖੋ'
      },
      dashboard: {
        english: 'Dashboard',
        hindi: 'डैशबोर्ड',
        punjabi: 'ਡੈਸ਼ਬੋਰਡ'
      },
      dashboardDesc: {
        english: 'The Dashboard is your home screen where you can access all main features and see important health information.',
        hindi: 'डैशबोर्ड आपकी होम स्क्रीन है जहां आप सभी मुख्य सुविधाओं तक पहुंच सकते हैं और महत्वपूर्ण स्वास्थ्य जानकारी देख सकते हैं।',
        punjabi: 'ਡੈਸ਼ਬੋਰਡ ਤੁਹਾਡੀ ਹੋਮ ਸਕ੍ਰੀਨ ਹੈ ਜਿੱਥੇ ਤੁਸੀਂ ਸਾਰੀਆਂ ਮੁੱਖ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਤੱਕ ਪਹੁੰਚ ਸਕਦੇ ਹੋ ਅਤੇ ਮਹੱਤਵਪੂਰਨ ਸਿਹਤ ਜਾਣਕਾਰੀ ਦੇਖ ਸਕਦੇ ਹੋ।'
      },
      telemedicine: {
        english: 'Consult Doctor',
        hindi: 'डॉक्टर से परामर्श',
        punjabi: 'ਡਾਕਟਰ ਨਾਲ ਸਲਾਹ'
      },
      telemedicineDesc: {
        english: 'Connect with doctors via video or audio calls. You can discuss your health concerns from the comfort of your home.',
        hindi: 'वीडियो या ऑडियो कॉल के माध्यम से डॉक्टरों से जुड़ें। आप अपने घर के आराम से अपनी स्वास्थ्य चिंताओं पर चर्चा कर सकते हैं।',
        punjabi: 'ਵੀਡੀਓ ਜਾਂ ਆਡੀਓ ਕਾਲਾਂ ਰਾਹੀਂ ਡਾਕਟਰਾਂ ਨਾਲ ਜੁੜੋ। ਤੁਸੀਂ ਆਪਣੇ ਘਰ ਦੀ ਸੁਵਿਧਾ ਤੋਂ ਆਪਣੀਆਂ ਸਿਹਤ ਚਿੰਤਾਵਾਂ ਬਾਰੇ ਚਰਚਾ ਕਰ ਸਕਦੇ ਹੋ।'
      },
      symptomChecker: {
        english: 'Symptom Checker',
        hindi: 'लक्षण जांचकर्ता',
        punjabi: 'ਲੱਛਣ ਚੈੱਕਰ'
      },
      symptomCheckerDesc: {
        english: 'Describe your symptoms to our AI assistant to get preliminary guidance. You can also upload photos of visible symptoms.',
        hindi: 'प्रारंभिक मार्गदर्शन प्राप्त करने के लिए हमारे AI सहायक को अपने लक्षणों का वर्णन करें। आप दृश्यमान लक्षणों की तस्वीरें भी अपलोड कर सकते हैं।',
        punjabi: 'ਮੁੱਢਲੀ ਸੇਧ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਸਾਡੇ AI ਸਹਾਇਕ ਨੂੰ ਆਪਣੇ ਲੱਛਣਾਂ ਦਾ ਵਰਣਨ ਕਰੋ। ਤੁਸੀਂ ਦਿਖਾਈ ਦੇਣ ਵਾਲੇ ਲੱਛਣਾਂ ਦੀਆਂ ਤਸਵੀਰਾਂ ਵੀ ਅਪਲੋਡ ਕਰ ਸਕਦੇ ਹੋ।'
      },
      healthRecords: {
        english: 'Health Records',
        hindi: 'स्वास्थ्य रिकॉर्ड',
        punjabi: 'ਸਿਹਤ ਰਿਕਾਰਡ'
      },
      healthRecordsDesc: {
        english: 'Access and manage your medical history, test results, and prescriptions. You can also generate a QR code for healthcare providers.',
        hindi: 'अपने चिकित्सा इतिहास, परीक्षण परिणामों और नुस्खों तक पहुंचें और उन्हें प्रबंधित करें। आप स्वास्थ्य सेवा प्रदाताओं के लिए एक QR कोड भी जनरेट कर सकते हैं।',
        punjabi: 'ਆਪਣੇ ਮੈਡੀਕਲ ਇਤਿਹਾਸ, ਟੈਸਟ ਨਤੀਜਿਆਂ, ਅਤੇ ਨੁਸਖਿਆਂ ਤੱਕ ਪਹੁੰਚ ਅਤੇ ਪ੍ਰਬੰਧਨ ਕਰੋ। ਤੁਸੀਂ ਸਿਹਤ ਸੰਭਾਲ ਪ੍ਰਦਾਤਾਵਾਂ ਲਈ QR ਕੋਡ ਵੀ ਬਣਾ ਸਕਦੇ ਹੋ।'
      },
      medicineTracker: {
        english: 'Medicine Tracker',
        hindi: 'दवा ट्रैकर',
        punjabi: 'ਦਵਾਈ ਟਰੈਕਰ'
      },
      medicineTrackerDesc: {
        english: 'Find medicines at nearby pharmacies and check their availability. You can set alerts for when out-of-stock medicines become available.',
        hindi: 'आस-पास के फार्मेसियों में दवाएं खोजें और उनकी उपलब्धता की जांच करें। आप स्टॉक से बाहर दवाइयों के उपलब्ध होने पर अलर्ट सेट कर सकते हैं।',
        punjabi: 'àŋařiťžť žeťžřšŸś žaśť žaťžśť žaŽřťžŵ žařšŸśŸ, žaťžřšŸ źťŵť ŽťžźŘŸś ſřťžśŸś.'
      },
      sos: {
        english: 'SOS Emergency',
        hindi: 'आपातकालीन सहायता',
        punjabi: 'ਐਮਰਜੈਂਸੀ ਸਹਾਇਤਾ'
      },
      sosDesc: {
        english: 'In case of emergency, press the SOS button on the dashboard to alert emergency services and your emergency contacts.',
        hindi: 'आपात स्थिति में, आपातकालीन सेवाओं और आपके आपातकालीन संपर्कों को सतर्क करने के लिए डैशबोर्ड पर SOS बटन दबाएं।',
        punjabi: 'Mõjí best čiel čes FooBar'
      },
      healthInfo: {
        english: 'Health Information',
        hindi: 'स्वास्थ्य जानकारी',
        punjabi: 'ਸਿਹਤ ਜਾਣਕਾਰੀ'
      },
      healthInfoDesc: {
        english: 'Access important health information including upcoming health van visits, medicine alerts, health education resources, and community health services.',
        hindi: 'आगामी स्वास्थ्य वैन यात्राओं, दवा अलर्ट, स्वास्थ्य शिक्षा संसाधनों और सामुदायिक स्वास्थ्य सेवाओं सहित महत्वपूर्ण स्वास्थ्य जानकारी तक पहुंचें।',
        punjabi: 'ਆਉਣ ਵਾਲੀਆਂ ਸਿਹਤ ਵੈਨ ਯਾਤਰਾਵਾਂ, ਦਵਾਈ ਅਲਰਟ, ਸਿਹਤ ਸਿੱਖਿਆ ਸਰੋਤਾਂ, ਅਤੇ ਭਾਈਚਾਰਕ ਸਿਹਤ ਸੇਵਾਵਾਂ ਸਮੇਤ ਮਹੱਤਵਪੂਰਨ ਸਿਹਤ ਜਾਣਕਾਰੀ ਤੱਕ ਪਹੁੰਚ ਕਰੋ।'
      },
      language: {
        english: 'Language Settings',
        hindi: 'भाषा सेटिंग्स',
        punjabi: 'ਭਾਸ਼ਾ ਸੈਟਿੰਗਜ਼'
      },
      languageDesc: {
        english: 'Change the app language between English, Hindi, and Punjabi using the language selector in the top-right corner.',
        hindi: 'ऊपरी-दाएं कोने में भाषा चयनकर्ता का उपयोग करके ऐप की भाषा को अंग्रेजी, हिंदी और पंजाबी के बीच बदलें।',
        punjabi: 'ਸਿਖਰ-ਸੱਜੇ ਕੋਨੇ ਵਿੱਚ ਭਾਸ਼ਾ ਚੋਣਕਾਰ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਐਪ ਦੀ ਭਾਸ਼ਾ ਨੂੰ ਅੰਗਰੇਜ਼ੀ, ਹਿੰਦੀ, ਅਤੇ ਪੰਜਾਬੀ ਵਿਚਕਾਰ ਬਦਲੋ।'
      },
      backToDashboard: {
        english: 'Back to Dashboard',
        hindi: 'डैशबोर्ड पर वापस जाएं',
        punjabi: "ਡੈਸ਼ਬੋਰਡ ', ਤੇ, ਵਾਪਸ, ਜਾਓ, '"
      }
    };
    return translations[key]?.[language] || translations[key]?.['english'];
  };
  const guideItems = [{
    id: 'dashboard',
    title: getTranslatedText('dashboard'),
    description: getTranslatedText('dashboardDesc'),
    icon: <HomeIcon size={24} className="text-blue-600" />
  }, {
    id: 'telemedicine',
    title: getTranslatedText('telemedicine'),
    description: getTranslatedText('telemedicineDesc'),
    icon: <VideoIcon size={24} className="text-blue-600" />
  }, {
    id: 'symptomChecker',
    title: getTranslatedText('symptomChecker'),
    description: getTranslatedText('symptomCheckerDesc'),
    icon: <MessageCircleIcon size={24} className="text-green-600" />
  }, {
    id: 'healthRecords',
    title: getTranslatedText('healthRecords'),
    description: getTranslatedText('healthRecordsDesc'),
    icon: <FileTextIcon size={24} className="text-purple-600" />
  }, {
    id: 'medicineTracker',
    title: getTranslatedText('medicineTracker'),
    description: getTranslatedText('medicineTrackerDesc'),
    icon: <PackageIcon size={24} className="text-red-600" />
  }, {
    id: 'sos',
    title: getTranslatedText('sos'),
    description: getTranslatedText('sosDesc'),
    icon: <AlertOctagonIcon size={24} className="text-red-600" />
  }, {
    id: 'healthInfo',
    title: getTranslatedText('healthInfo'),
    description: getTranslatedText('healthInfoDesc'),
    icon: <BookOpenIcon size={24} className="text-amber-600" />
  }, {
    id: 'language',
    title: getTranslatedText('language'),
    description: getTranslatedText('languageDesc'),
    icon: <BookOpenIcon size={24} className="text-teal-600" />
  }];
  return <div className="container mx-auto max-w-3xl px-4">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          {getTranslatedText('title')}
        </h1>
        <p className="text-gray-600 text-lg">{getTranslatedText('subtitle')}</p>
      </div>
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="space-y-4">
          {guideItems.map(item => <div key={item.id} className="border-b border-gray-200 pb-4 last:border-0 last:pb-0">
              <button onClick={() => setExpandedSection(expandedSection === item.id ? null : item.id)} className="w-full flex items-center justify-between py-2">
                <div className="flex items-center">
                  <div className="mr-3 bg-gray-100 p-2 rounded-full">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-medium text-gray-800">
                    {item.title}
                  </h3>
                </div>
                {expandedSection === item.id ? <ChevronDownIcon size={20} className="text-gray-500" /> : <ChevronRightIcon size={20} className="text-gray-500" />}
              </button>
              {expandedSection === item.id && <div className="mt-2 ml-12 text-gray-600">
                  <p>{item.description}</p>
                  {item.id !== 'dashboard' && <button onClick={() => setCurrentPage(item.id)} className="mt-3 text-blue-600 hover:text-blue-800 flex items-center">
                      {language === 'english' ? 'Go to ' : language === 'hindi' ? 'जाएं ' : 'ਜਾਓ '}
                      {item.title} →
                    </button>}
                </div>}
            </div>)}
        </div>
      </div>
      <div className="text-center">
        <button onClick={() => setCurrentPage('dashboard')} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center mx-auto">
          <HomeIcon size={20} className="mr-2" />
          {getTranslatedText('backToDashboard')}
        </button>
      </div>
    </div>;
}