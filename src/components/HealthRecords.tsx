import React, { useState } from 'react';
import { FileTextIcon, UserIcon, CalendarIcon, HeartIcon, ActivityIcon, PlusIcon, QrCodeIcon, DownloadIcon, CloudIcon, CloudOffIcon } from 'lucide-react';
interface HealthRecordsProps {
  language: string;
  isOnline: boolean;
}
export function HealthRecords({
  language,
  isOnline
}: HealthRecordsProps) {
  const [activeTab, setActiveTab] = useState('records');
  const [showQRCode, setShowQRCode] = useState(false);
  const getTranslatedText = (key: string) => {
    const translations: Record<string, Record<string, string>> = {
      title: {
        english: 'Health Records',
        hindi: 'स्वास्थ्य रिकॉर्ड',
        punjabi: 'ਸਿਹਤ ਰਿਕਾਰਡ'
      },
      subtitle: {
        english: 'Access your medical history securely',
        hindi: 'अपने चिकित्सा इतिहास तक सुरक्षित रूप से पहुंचें',
        punjabi: 'ਆਪਣੇ ਮੈਡੀਕਲ ਇਤਿਹਾਸ ਤੱਕ ਸੁਰੱਖਿਅਤ ਪਹੁੰਚ'
      },
      records: {
        english: 'My Records',
        hindi: 'मेरे रिकॉर्ड',
        punjabi: 'ਮੇਰੇ ਰਿਕਾਰਡ'
      },
      qrCode: {
        english: 'My QR Code',
        hindi: 'मेरा क्यूआर कोड',
        punjabi: 'ਮੇਰਾ ਕਿਊਆਰ ਕੋਡ'
      },
      syncStatus: {
        english: 'Sync Status',
        hindi: 'सिंक स्थिति',
        punjabi: 'ਸਿੰਕ ਸਥਿਤੀ'
      },
      showQR: {
        english: 'Show QR Code',
        hindi: 'क्यूआर कोड दिखाएं',
        punjabi: 'ਕਿਊਆਰ ਕੋਡ ਦਿਖਾਓ'
      },
      scanInstructions: {
        english: 'Show this QR code to your healthcare provider for quick access to your records',
        hindi: 'अपने रिकॉर्ड तक त्वरित पहुंच के लिए इस क्यूआर कोड को अपने स्वास्थ्य सेवा प्रदाता को दिखाएं',
        punjabi: 'आपਣੇ ਰਿਕਾਰਡਾं ਤੱਕ ਤੇਜ਼ੀ ਨਾਲ ਪਹੁੰਚ ਲਈ ਇਹ ਕਿਊਆਰ ਕੋਡ ਆਪਣੇ ਸਿਹਤ ਸੰਭਾਲ ਪ੍ਰਦਾਤਾ ਨੂੰ ਦਿਖਾਓ'
      },
      lastSync: {
        english: 'Last synced:',
        hindi: 'आखिरी सिंक:',
        punjabi: 'ਆਖਰੀ ਸਿੰਕ:'
      },
      syncNow: {
        english: 'Sync Now',
        hindi: 'अभी सिंक करें',
        punjabi: 'ਹੁਣੇ ਸਿੰਕ ਕਰੋ'
      },
      offlineMode: {
        english: 'Offline Mode',
        hindi: 'ऑफलाइन मोड',
        punjabi: 'ਆਫਲਾਈਨ ਮੋਡ'
      },
      offlineDescription: {
        english: 'Your records are stored securely on your device and will sync when you reconnect.',
        hindi: 'आपके रिकॉर्ड आपके डिवाइस पर सुरक्षित रूप से संग्रहीत हैं और जब आप फिर से कनेक्ट करेंगे तब सिंक होंगे।',
        punjabi: 'ਤੁਹਾਡੇ ਰਿਕਾਰਡ ਤੁਹਾਡੇ ਡਿਵਾਈਸ ਤੇ ਸੁਰੱਖਿਅਤ ਢੰਗ ਨਾਲ ਸਟੋਰ ਕੀਤੇ ਗਏ ਹਨ ਅਤੇ ਜਦੋਂ ਤੁਸੀਂ ਦੁਬਾਰਾ ਕਨੈਕਟ ਕਰੋਗੇ ਤਾਂ ਸਿੰਕ ਹੋਣਗੇ'
      },
      addRecord: {
        english: 'Add Record',
        hindi: 'रिकॉर्ड जोड़ें',
        punjabi: 'ਰਿਕਾਰਡ ਸ਼ਾਮਲ ਕਰੋ'
      },
      downloadRecord: {
        english: 'Download',
        hindi: 'डाउनलोड',
        punjabi: 'ਡਾਊਨਲੋਡ'
      },
      name: {
        english: 'Name:',
        hindi: 'नाम:',
        punjabi: 'ਨਾਮ:'
      },
      age: {
        english: 'Age:',
        hindi: 'उम्र:',
        punjabi: 'ਉਮਰ:'
      },
      bloodGroup: {
        english: 'Blood Group:',
        hindi: 'रक्त समूह:',
        punjabi: 'ਬਲੱਡ ਗਰੁੱਪ:'
      },
      allergies: {
        english: 'Allergies:',
        hindi: 'एलर्जी:',
        punjabi: 'ਐਲਰਜੀ:'
      },
      conditions: {
        english: 'Conditions:',
        hindi: 'स्थितियां:',
        punjabi: 'ਸਥਿਤੀਆਂ:'
      }
    };
    return translations[key]?.[language] || translations[key]?.['english'];
  };
  // Mock patient data
  const patientData = {
    name: language === 'english' ? 'Rajinder Singh' : language === 'hindi' ? 'रजिंदर सिंह' : 'ਰਜਿੰਦਰ ਸਿੰਘ',
    age: '45',
    bloodGroup: 'B+',
    allergies: language === 'english' ? 'Penicillin' : language === 'hindi' ? 'पेनिसिलिन' : 'ਪੈਨੀਸਿਲਿन',
    conditions: language === 'english' ? 'Hypertension, Type 2 Diabetes' : language === 'hindi' ? 'उच्च रक्तचाप, टाइप 2 मधुमेह' : 'ਹਾਈਪਰਟੈਨਸ਼ਨ, ਟਾਈਪ 2 ਸ਼ੂਗਰ'
  };
  // Mock medical records
  const medicalRecords = [{
    id: 1,
    type: language === 'english' ? 'Doctor Visit' : language === 'hindi' ? 'डॉक्टर विज़िट' : 'ਡਾਕਟਰ ਵਿਜ਼ਿਟ',
    date: '12/04/2023',
    provider: language === 'english' ? 'Dr. Sharma' : language === 'hindi' ? 'डॉ. शर्मा' : 'ਡਾ. ਸ਼ਰਮਾ',
    description: language === 'english' ? 'Routine checkup' : language === 'hindi' ? 'नियमित जांच' : 'ਨਿਯਮਤ ਜਾਂਚ'
  }, {
    id: 2,
    type: language === 'english' ? 'Lab Test' : language === 'hindi' ? 'लैब टेस्ट' : 'ਲੈਬ ਟੈਸਟ',
    date: '15/03/2023',
    provider: language === 'english' ? 'City Hospital' : language === 'hindi' ? 'सिटी अस्पताल' : 'ਸਿਟੀ ਹਸਪਤਾਲ',
    description: language === 'english' ? 'Blood sugar test' : language === 'hindi' ? 'रक्त शर्करा परीक्षण' : 'ਬਲੱਡ ਸ਼ੂਗਰ ਟੈਸਟ'
  }, {
    id: 3,
    type: language === 'english' ? 'Prescription' : language === 'hindi' ? 'नुस्खा' : 'ਨੁਸਖਾ',
    date: '05/02/2023',
    provider: language === 'english' ? 'Dr. Kaur' : language === 'hindi' ? 'डॉ. कौर' : 'ਡਾ. ਕੌਰ',
    description: language === 'english' ? 'Metformin 500mg' : language === 'hindi' ? 'मेटफॉर्मिन 500mg' : 'ਮੇਟਫੋਰਮਿन 500mg'
  }];
  const renderRecordsTab = () => <div>
      <div className="bg-white rounded-lg shadow-md p-4 mb-4">
        <h3 className="text-lg font-medium text-gray-800 mb-3">
          {language === 'english' ? 'Patient Information' : language === 'hindi' ? 'मरीज़ की जानकारी' : 'ਮਰੀਜ਼ ਦੀ ਜਾਣਕਾਰੀ'}
        </h3>
        <div className="space-y-2">
          <div className="flex">
            <span className="font-medium w-32">
              {getTranslatedText('name')}
            </span>
            <span>{patientData.name}</span>
          </div>
          <div className="flex">
            <span className="font-medium w-32">{getTranslatedText('age')}</span>
            <span>{patientData.age}</span>
          </div>
          <div className="flex">
            <span className="font-medium w-32">
              {getTranslatedText('bloodGroup')}
            </span>
            <span>{patientData.bloodGroup}</span>
          </div>
          <div className="flex">
            <span className="font-medium w-32">
              {getTranslatedText('allergies')}
            </span>
            <span>{patientData.allergies}</span>
          </div>
          <div className="flex">
            <span className="font-medium w-32">
              {getTranslatedText('conditions')}
            </span>
            <span>{patientData.conditions}</span>
          </div>
        </div>
      </div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-medium text-gray-800">
          {language === 'english' ? 'Medical Records' : language === 'hindi' ? 'चिकित्सा रिकॉर्ड' : 'ਮੈਡੀਕਲ ਰਿਕਾਰਡ'}
        </h3>
        <button className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md text-sm">
          <PlusIcon size={16} className="mr-1" />
          {getTranslatedText('addRecord')}
        </button>
      </div>
      <div className="space-y-3">
        {medicalRecords.map(record => <div key={record.id} className="bg-white rounded-lg shadow-md p-4 flex justify-between items-center">
            <div>
              <div className="flex items-center mb-1">
                <FileTextIcon size={16} className="text-blue-600 mr-2" />
                <span className="font-medium">{record.type}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600 mb-1">
                <CalendarIcon size={14} className="mr-1" />
                <span>{record.date}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600 mb-1">
                <UserIcon size={14} className="mr-1" />
                <span>{record.provider}</span>
              </div>
              <div className="text-sm">{record.description}</div>
            </div>
            <button className="text-blue-600 hover:text-blue-800">
              <DownloadIcon size={18} />
            </button>
          </div>)}
      </div>
    </div>;
  const renderQRCodeTab = () => <div className="flex flex-col items-center text-center">
      {showQRCode ? <>
          <div className="bg-white p-6 rounded-lg shadow-md mb-4">
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=PatientID:12345" alt="Patient QR Code" className="w-48 h-48" />
          </div>
          <p className="text-gray-600 max-w-md mb-4">
            {getTranslatedText('scanInstructions')}
          </p>
          <button onClick={() => setShowQRCode(false)} className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-md">
            {language === 'english' ? 'Hide QR Code' : language === 'hindi' ? 'क्यूआर कोड छिपाएं' : 'ਕਿਊਆਰ ਕੋਡ ਛੁਪਾਓ'}
          </button>
        </> : <>
          <div className="bg-blue-100 rounded-full p-6 mb-4">
            <QrCodeIcon size={48} className="text-blue-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-800 mb-2">
            {language === 'english' ? 'Access Your Records Quickly' : language === 'hindi' ? 'अपने रिकॉर्ड तक जल्दी पहुंचें' : 'ਆਪਣੇ ਰਿਕਾਰਡਾਂ ਤੱਕ ਜਲਦੀ ਪਹੁੰਚੋ'}
          </h3>
          <p className="text-gray-600 max-w-md mb-4">
            {language === 'english' ? 'Generate a QR code that healthcare providers can scan to access your medical records.' : language === 'hindi' ? 'एक क्यूआर कोड जनरेट करें जिसे स्वास्थ्य सेवा प्रदाता आपके चिकित्सा रिकॉर्ड तक पहुंचने के लिए स्कैन कर सकते हैं।' : 'ਇੱਕ ਕਿਊਆਰ ਕੋਡ ਬਣਾਓ ਜਿਸਨੂੰ ਸਿਹਤ ਸੰਭਾਲ ਪ੍ਰਦਾਤਾ ਤੁਹਾਡੇ ਮੈਡੀਕਲ ਰਿਕਾਰਡਾਂ ਤੱਕ ਪਹੁੰਚਣ ਲਈ ਸਕੈਨ ਕਰ ਸਕਦੇ ਹਨ।'}
          </p>
          <button onClick={() => setShowQRCode(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md">
            {getTranslatedText('showQR')}
          </button>
        </>}
    </div>;
  const renderSyncTab = () => <div>
      <div className="bg-white rounded-lg shadow-md p-6 mb-4 text-center">
        {isOnline ? <>
            <div className="bg-green-100 rounded-full p-4 inline-block mb-4">
              <CloudIcon size={32} className="text-green-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">
              {language === 'english' ? 'Records Up to Date' : language === 'hindi' ? 'रिकॉर्ड अप टू डेट हैं' : 'ਰਿਕਾਰਡ ਅੱਪ ਟੂ ਡੇਟ ਹਨ'}
            </h3>
            <p className="text-gray-600 mb-4">
              {getTranslatedText('lastSync')}{' '}
              <span className="font-medium">
                {language === 'english' ? 'Today, 10:45 AM' : language === 'hindi' ? 'आज, सुबह 10:45 बजे' : 'ਅੱਜ, ਸਵੇਰੇ 10:45 ਵਜੇ'}
              </span>
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md">
              {getTranslatedText('syncNow')}
            </button>
          </> : <>
            <div className="bg-amber-100 rounded-full p-4 inline-block mb-4">
              <CloudOffIcon size={32} className="text-amber-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">
              {getTranslatedText('offlineMode')}
            </h3>
            <p className="text-gray-600 mb-4">
              {getTranslatedText('offlineDescription')}
            </p>
            <p className="text-gray-600 mb-4">
              {getTranslatedText('lastSync')}{' '}
              <span className="font-medium">
                {language === 'english' ? 'Yesterday, 5:30 PM' : language === 'hindi' ? 'कल, शाम 5:30 बजे' : 'ਕੱਲ, ਸ਼ਾਮ 5:30 ਵਜੇ'}
              </span>
            </p>
            <button className="bg-gray-400 cursor-not-allowed text-white px-4 py-2 rounded-md">
              {getTranslatedText('syncNow')}
            </button>
          </>}
      </div>
      <div className="bg-white rounded-lg shadow-md p-4">
        <h3 className="font-medium text-gray-800 mb-3">
          {language === 'english' ? 'Sync Settings' : language === 'hindi' ? 'सिंक सेटिंग्स' : 'ਸਿੰਕ ਸੈਟਿੰਗਜ਼'}
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">
                {language === 'english' ? 'Auto-sync when connected' : language === 'hindi' ? 'कनेक्ट होने पर ऑटो-सिंक' : 'ਕਨੈਕਟ ਹੋਣ ਤੇ ਆਟੋ-ਸਿੰਕ'}
              </p>
              <p className="text-sm text-gray-600">
                {language === 'english' ? 'Automatically sync records when internet is available' : language === 'hindi' ? 'इंटरनेट उपलब्ध होने पर स्वचालित रूप से रिकॉर्ड सिंक करें' : 'ਇੰਟਰਨੈੱਟ ਉਪਲਬਧ ਹੋਣ ਤੇ ਆਪਣੇ ਆਪ ਰਿਕਾਰਡ ਸਿੰਕ ਕਰੋ'}
              </p>
            </div>
            <div className="relative inline-block w-12 h-6 bg-gray-200 rounded-full cursor-pointer">
              <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200 transform translate-x-6"></div>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">
                {language === 'english' ? 'Sync media files on Wi-Fi only' : language === 'hindi' ? 'केवल वाई-फाई पर मीडिया फाइलें सिंक करें' : 'ਸਿਰਫ਼ ਵਾਈ-ਫਾਈ ਤੇ ਮੀਡੀਆ ਫਾਈਲਾਂ ਸਿੰਕ ਕਰੋ'}
              </p>
              <p className="text-sm text-gray-600">
                {language === 'english' ? 'Save data by syncing large files only on Wi-Fi' : language === 'hindi' ? 'केवल वाई-फाई पर बड़ी फाइलों को सिंक करके डेटा बचाएं' : 'ਸਿਰਫ਼ ਵਾਈ-ਫਾਈ ਤੇ ਵੱਡੀਆਂ ਫਾਈਲਾਂ ਨੂੰ ਸਿੰਕ ਕਰਕੇ ਡੇਟਾ ਬਚਾਓ'}
              </p>
            </div>
            <div className="relative inline-block w-12 h-6 bg-blue-600 rounded-full cursor-pointer">
              <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200 transform translate-x-6"></div>
            </div>
          </div>
        </div>
      </div>
    </div>;
  return <div className="container mx-auto max-w-2xl">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {getTranslatedText('title')}
        </h2>
        <p className="text-gray-600">{getTranslatedText('subtitle')}</p>
      </div>
      <div className="bg-white rounded-lg shadow-md mb-6">
        <div className="flex border-b">
          <button className={`flex-1 py-3 text-center ${activeTab === 'records' ? 'text-blue-600 border-b-2 border-blue-600 font-medium' : 'text-gray-600 hover:text-gray-800'}`} onClick={() => setActiveTab('records')}>
            <FileTextIcon size={18} className="inline-block mr-1" />
            {getTranslatedText('records')}
          </button>
          <button className={`flex-1 py-3 text-center ${activeTab === 'qrCode' ? 'text-blue-600 border-b-2 border-blue-600 font-medium' : 'text-gray-600 hover:text-gray-800'}`} onClick={() => setActiveTab('qrCode')}>
            <QrCodeIcon size={18} className="inline-block mr-1" />
            {getTranslatedText('qrCode')}
          </button>
          <button className={`flex-1 py-3 text-center ${activeTab === 'sync' ? 'text-blue-600 border-b-2 border-blue-600 font-medium' : 'text-gray-600 hover:text-gray-800'}`} onClick={() => setActiveTab('sync')}>
            <CloudIcon size={18} className="inline-block mr-1" />
            {getTranslatedText('syncStatus')}
          </button>
        </div>
        <div className="p-4">
          {activeTab === 'records' && renderRecordsTab()}
          {activeTab === 'qrCode' && renderQRCodeTab()}
          {activeTab === 'sync' && renderSyncTab()}
        </div>
      </div>
    </div>;
}