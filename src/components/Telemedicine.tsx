import React, { useEffect, useState } from 'react';
import { VideoIcon, MicIcon, PhoneIcon, MicOffIcon, VideoOffIcon, ClipboardIcon, PackageIcon, ArrowRightIcon, CheckIcon, CalendarIcon, ClockIcon, UserIcon, XIcon } from 'lucide-react';
interface TelemedicineProps {
  language: string;
  isOnline: boolean;
  setCurrentPage?: (page: string) => void;
}
export function Telemedicine({
  language,
  isOnline,
  setCurrentPage
}: TelemedicineProps) {
  const [view, setView] = useState<'landing' | 'doctorSelection' | 'timeSlotSelection' | 'confirmation' | 'videoCall' | 'completed'>('landing');
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [callDuration, setCallDuration] = useState('00:00');
  const [countdown, setCountdown] = useState(3);
  const [prescription, setPrescription] = useState<{
    doctor: string;
    date: string;
    medicines: Array<{
      name: string;
      dosage: string;
      frequency: string;
      duration: string;
    }>;
  } | null>(null);
  // Mock doctors data
  const doctors = [{
    id: '1',
    name: 'Dr. Rajesh Kumar',
    specialization: 'General Physician',
    experience: '8 years exp.',
    rating: 4.8,
    available: true,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80'
  }, {
    id: '2',
    name: 'Dr. Priya Sharma',
    specialization: 'General Physician',
    experience: '12 years exp.',
    rating: 4.9,
    available: true,
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80'
  }, {
    id: '3',
    name: 'Dr. Amit Singh',
    specialization: 'General Physician',
    experience: '6 years exp.',
    rating: 4.7,
    available: false,
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80'
  }];
  // Mock time slots
  const timeSlots = ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM'];
  // For video call duration timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (view === 'videoCall') {
      let seconds = 0;
      timer = setInterval(() => {
        seconds++;
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        setCallDuration(`${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [view]);
  // Countdown effect for prescription redirect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (view === 'completed' && countdown > 0) {
      timer = setInterval(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    } else if (countdown === 0) {
      handleFindMedicines();
    }
    return () => clearInterval(timer);
  }, [view, countdown]);
  const getTranslatedText = (key: string) => {
    const translations: Record<string, Record<string, string>> = {
      title: {
        english: 'Consult Doctor',
        hindi: 'डॉक्टर से परामर्श',
        punjabi: 'ਡਾਕਟਰ ਨਾਲ ਸਲਾਹ'
      },
      subtitle: {
        english: 'Book an appointment with our general physicians',
        hindi: 'हमारे सामान्य चिकित्सकों के साथ अपॉइंटमेंट बुक करें',
        punjabi: 'ਸਾਡੇ ਜਨਰਲ ਫਿਜ਼ੀਸ਼ੀਅਨਾਂ ਨਾਲ ਅਪਾਇੰਟਮੈਂਟ ਬੁੱਕ ਕਰੋ'
      },
      howItWorks: {
        english: 'How it works',
        hindi: 'यह कैसे काम करता है',
        punjabi: 'ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ'
      },
      bookAppointment: {
        english: 'Book Appointment',
        hindi: 'अपॉइंटमेंट बुक करें',
        punjabi: 'ਅਪਾਇੰਟਮੈਂਟ ਬੁੱਕ ਕਰੋ'
      },
      selectTime: {
        english: 'Select Time',
        hindi: 'समय चुनें',
        punjabi: 'ਸਮਾਂ ਚੁਣੋ'
      },
      videoCall: {
        english: 'Video Call',
        hindi: 'वीडियो कॉल',
        punjabi: 'ਵੀਡੀਓ ਕਾਲ'
      },
      getPrescription: {
        english: 'Get Prescription',
        hindi: 'नुस्खा प्राप्त करें',
        punjabi: 'ਨੁਸਖਾ ਪ੍ਰਾਪਤ ਕਰੋ'
      },
      chooseDoctor: {
        english: 'Choose your preferred doctor',
        hindi: 'अपने पसंदी�ा डॉक्टर को चुनें',
        punjabi: 'ਆਪਣੇ ਪਸੰਦੀਦਾ ਡਾਕਟਰ ਨੂੰ ਚੁਣੋ'
      },
      pickTimeSlot: {
        english: 'Pick available time slot',
        hindi: 'उपलब्ध समय स्लॉट चुनें',
        punjabi: 'ਉਪਲਬਧ ਸਮਾਂ ਸਲਾਟ ਚੁਣੋ'
      },
      consultWithDoctor: {
        english: 'Consult with doctor',
        hindi: 'डॉक्टर से परामर्श करें',
        punjabi: 'ਡਾਕਟਰ ਨਾਲ ਸਲਾਹ-ਮਸ਼ਵਰਾ ਕਰੋ'
      },
      receiveDigitalPrescription: {
        english: 'Receive digital prescription',
        hindi: 'डिजिटल नुस्खा प्राप्त करें',
        punjabi: 'ਡਿਜੀਟਲ ਨੁਸਖਾ ਪ੍ਰਾਪਤ ਕਰੋ'
      },
      startConsultation: {
        english: 'Start your consultation journey with our qualified general physicians',
        hindi: 'हमारे योग्य सामान्य चिकित्सकों के साथ अपनी परामर्श यात्रा शुरू करें',
        punjabi: 'ਸਾਡੇ ਯੋਗ ਜਨਰਲ ਫਿਜ਼ੀਸ਼ੀਅਨਾਂ ਨਾਲ ਆਪਣੀ ਸਲਾਹ-ਮਸ਼ਵਰਾ ਯਾਤਰਾ ਸ਼ੁਰੂ ਕਰੋ'
      },
      selectDoctor: {
        english: 'Select Doctor',
        hindi: 'डॉक्टर चुनें',
        punjabi: 'ਡਾਕਟਰ ਚੁਣੋ'
      },
      timeSlot: {
        english: 'Time Slot',
        hindi: 'समय स्लॉट',
        punjabi: 'ਸਮਾਂ ਸਲਾਟ'
      },
      confirmation: {
        english: 'Confirmation',
        hindi: 'पुष्टिकरण',
        punjabi: 'ਪੁਸ਼ਟੀਕਰਨ'
      },
      availableGeneralPhysicians: {
        english: 'Available General Physicians',
        hindi: 'उपलब्ध सामान्य चिकित्सक',
        punjabi: 'ਉਪਲਬਧ ਜਨਰਲ ਫਿਜ਼ੀਸ਼ੀਅਨ'
      },
      selectTimeSlot: {
        english: 'Select Time Slot',
        hindi: 'समय स्लॉट चुनें',
        punjabi: 'ਸਮਾਂ ਸਲਾਟ ਚੁਣੋ'
      },
      available: {
        english: 'Available',
        hindi: 'उपलब्ध',
        punjabi: 'ਉਪਲਬਧ'
      },
      notAvailable: {
        english: 'Not Available',
        hindi: 'उपलब्ध नहीं',
        punjabi: 'ਉਪਲਬਧ ਨਹੀਂ'
      },
      next: {
        english: 'Next',
        hindi: 'अगला',
        punjabi: 'ਅਗਲਾ'
      },
      back: {
        english: 'Back',
        hindi: 'पीछे',
        punjabi: 'ਪਿੱਛੇ'
      },
      connecting: {
        english: 'Connecting to doctor...',
        hindi: 'डॉक्टर से कनेक्ट हो रहा है...',
        punjabi: 'ਡਾਕਟਰ ਨਾਲ ਕਨੈਕਟ ਕਰ ਰਿਹਾ ਹੈ...'
      },
      connectingTo: {
        english: 'Connecting to',
        hindi: 'से कनेक्ट हो रहा है',
        punjabi: 'ਨਾਲ ਕਨੈਕਟ ਕਰ ਰਿਹਾ ਹੈ'
      },
      callCompleted: {
        english: 'Call Completed',
        hindi: 'कॉल समाप्त',
        punjabi: 'ਕਾਲ ਪੂਰੀ ਹੋਈ'
      },
      consultationWith: {
        english: 'Your consultation with',
        hindi: 'आपका परामर्श',
        punjabi: 'ਤੁਹਾਡੀ ਸਲਾਹ-ਮਸ਼ਵਰਾ'
      },
      hasEnded: {
        english: 'has ended.',
        hindi: 'समाप्त हो गया है।',
        punjabi: 'ਖਤਮ ਹੋ ਗਿਆ ਹੈ।'
      },
      yourPrescriptionIsReady: {
        english: 'Your prescription is ready',
        hindi: 'आपका नुस्खा तैयार है',
        punjabi: 'ਤੁਹਾਡਾ ਨੁਸਖਾ ਤਿਆਰ ਹੈ'
      },
      prescription: {
        english: 'Prescription',
        hindi: 'नुस्खा',
        punjabi: 'ਨੁਸਖਾ'
      },
      medicine: {
        english: 'Medicine',
        hindi: 'दवा',
        punjabi: 'ਦਵਾਈ'
      },
      dosage: {
        english: 'Dosage',
        hindi: 'खुराक',
        punjabi: 'ਖੁਰਾਕ'
      },
      duration: {
        english: 'Duration',
        hindi: 'अवधि',
        punjabi: 'ਅਵਧੀ'
      },
      redirectingTo: {
        english: 'Redirecting to Medicine Tracker in',
        hindi: 'मेडिसिन ट्रैकर पर रीडायरेक्ट किया जा रहा है',
        punjabi: 'ਮੈਡੀਸਨ ਟਰੈਕਰ ਤੇ ਰੀਡਾਇਰੈਕਟ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ'
      },
      seconds: {
        english: 'seconds...',
        hindi: 'सेकंड...',
        punjabi: 'ਸਕਿੰਟ...'
      },
      findMedicines: {
        english: 'Find Medicines',
        hindi: 'दवाएँ खोजें',
        punjabi: 'ਦਵਾਈਆਂ ਲੱਭੋ'
      },
      connection: {
        english: 'Connection',
        hindi: 'कनेक्शन',
        punjabi: 'ਕਨੈਕਸ਼ਨ'
      },
      connecting: {
        english: 'Connecting',
        hindi: 'कनेक्ट हो रहा है',
        punjabi: 'ਕਨੈਕਟ ਕਰ ਰਿਹਾ ਹੈ'
      },
      audioQuality: {
        english: 'Audio Quality',
        hindi: 'ऑडियो गुणवत्ता',
        punjabi: 'ਆਡੀਓ ਕੁਆਲਟੀ'
      },
      emergency: {
        english: 'Emergency: If this is a medical emergency, please hang up and call 108 immediately.',
        hindi: 'आपातकालीन: अगर यह चिकित्सा आपातकाल है, तो कृपया कॉल काट दें और तुरंत 108 पर कॉल करें।',
        punjabi: 'ਐਮਰਜੈਂਸੀ: ਜੇ ਇਹ ਮੈਡੀਕਲ ਐਮਰਜੈਂਸੀ ਹੈ, ਤਾਂ ਕਿਰਪਾ ਕਰਕੇ ਕਾਲ ਕੱਟ ਕੇ ਤੁਰੰਤ 108 ਤੇ ਕਾਲ ਕਰੋ।'
      },
      chooseFromAvailable: {
        english: 'Choose from our available general physicians',
        hindi: 'हमारे उपलब्ध सामान्य चिकित्सकों में से चुनें',
        punjabi: 'ਸਾਡੇ ਉਪਲਬਧ ਜਨਰਲ ਫਿਜ਼ੀਸ਼ੀਅਨਾਂ ਵਿੱਚੋਂ ਚੁਣੋ'
      },
      bookAppointmentTitle: {
        english: 'Book Appointment',
        hindi: 'अपॉइंटमेंट बुक करें',
        punjabi: 'ਅਪਾਇੰਟਮੈਂਟ ਬੁੱਕ ਕਰੋ'
      }
    };
    return translations[key]?.[language] || translations[key]?.['english'];
  };
  const startVideoCall = () => {
    setView('videoCall');
    // In a real app, this would initiate the WebRTC connection
    // Simulate a call that ends after some time
    setTimeout(() => {
      endCall();
    }, 10000); // Simulate a 10-second call for demo purposes
  };
  const endCall = () => {
    setView('completed');
    setIsMicMuted(false);
    setIsVideoOff(false);
    // Generate a mock prescription
    setPrescription({
      doctor: selectedDoctor?.name || 'Dr. Sharma',
      date: new Date().toLocaleDateString(),
      medicines: [{
        name: 'Paracetamol 500mg',
        dosage: '1 tablet three times a day',
        frequency: '',
        duration: '5 days'
      }, {
        name: 'Cetirizine 10mg',
        dosage: '1 tablet at night',
        frequency: '',
        duration: '3 days'
      }, {
        name: 'Vitamin C 500mg',
        dosage: '1 tablet daily',
        frequency: '',
        duration: '15 days'
      }]
    });
  };
  const handleFindMedicines = () => {
    if (setCurrentPage) {
      setCurrentPage('medicineTracker');
    }
  };
  const handleDoctorSelect = (doctor: Doctor) => {
    if (doctor.available) {
      setSelectedDoctor(doctor);
      setView('timeSlotSelection');
    }
  };
  const handleTimeSlotSelect = (timeSlot: string) => {
    setSelectedTimeSlot(timeSlot);
    setView('confirmation');
  };
  const confirmAppointment = () => {
    startVideoCall();
  };
  const renderLandingView = () => <div className="container mx-auto max-w-4xl">
      <div className="flex justify-center mb-6">
        <div className="bg-blue-50 rounded-full p-6">
          <UserIcon size={32} className="text-blue-600" />
        </div>
      </div>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          {getTranslatedText('title')}
        </h1>
        <p className="text-gray-600">{getTranslatedText('subtitle')}</p>
      </div>
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold mb-6">
          {getTranslatedText('howItWorks')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="flex flex-col items-center text-center">
            <div className="bg-blue-100 rounded-full p-4 mb-4">
              <CalendarIcon size={24} className="text-blue-600" />
            </div>
            <h3 className="font-medium mb-1">
              1. {getTranslatedText('bookAppointment')}
            </h3>
            <p className="text-sm text-gray-500">
              {getTranslatedText('chooseDoctor')}
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="bg-green-100 rounded-full p-4 mb-4">
              <ClockIcon size={24} className="text-green-600" />
            </div>
            <h3 className="font-medium mb-1">
              2. {getTranslatedText('selectTime')}
            </h3>
            <p className="text-sm text-gray-500">
              {getTranslatedText('pickTimeSlot')}
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="bg-purple-100 rounded-full p-4 mb-4">
              <VideoIcon size={24} className="text-purple-600" />
            </div>
            <h3 className="font-medium mb-1">
              3. {getTranslatedText('videoCall')}
            </h3>
            <p className="text-sm text-gray-500">
              {getTranslatedText('consultWithDoctor')}
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="bg-amber-100 rounded-full p-4 mb-4">
              <ClipboardIcon size={24} className="text-amber-600" />
            </div>
            <h3 className="font-medium mb-1">
              4. {getTranslatedText('getPrescription')}
            </h3>
            <p className="text-sm text-gray-500">
              {getTranslatedText('receiveDigitalPrescription')}
            </p>
          </div>
        </div>
      </div>
      <div className="flex justify-center mb-6">
        <button onClick={() => setView('doctorSelection')} className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg flex items-center justify-center shadow-md">
          <CalendarIcon size={20} className="mr-2" />
          {getTranslatedText('bookAppointment')}
        </button>
      </div>
      <p className="text-center text-gray-600">
        {getTranslatedText('startConsultation')}
      </p>
    </div>;
  const renderDoctorSelectionView = () => <div className="container mx-auto max-w-4xl">
      <div className="text-center mb-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          {getTranslatedText('bookAppointmentTitle')}
        </h1>
        <p className="text-gray-600">
          {getTranslatedText('chooseFromAvailable')}
        </p>
      </div>
      <div className="flex justify-center mb-8">
        <div className="flex items-center space-x-2">
          <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center">
            1
          </div>
          <span className="font-medium text-blue-600">
            {getTranslatedText('selectDoctor')}
          </span>
          <span className="border-t-2 border-gray-300 w-8"></span>
          <div className="bg-gray-300 text-gray-600 rounded-full w-8 h-8 flex items-center justify-center">
            2
          </div>
          <span className="text-gray-500">{getTranslatedText('timeSlot')}</span>
          <span className="border-t-2 border-gray-300 w-8"></span>
          <div className="bg-gray-300 text-gray-600 rounded-full w-8 h-8 flex items-center justify-center">
            3
          </div>
          <span className="text-gray-500">
            {getTranslatedText('confirmation')}
          </span>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold mb-6">
          {getTranslatedText('availableGeneralPhysicians')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {doctors.map(doctor => <div key={doctor.id} onClick={() => handleDoctorSelect(doctor)} className={`border rounded-lg p-6 flex flex-col items-center text-center cursor-pointer transition-all ${doctor.available ? 'hover:shadow-lg hover:border-blue-300' : 'opacity-60 cursor-not-allowed'} ${selectedDoctor?.id === doctor.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}>
              <div className="w-24 h-24 rounded-full overflow-hidden mb-4">
                <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-semibold text-lg">{doctor.name}</h3>
              <p className="text-blue-600">{doctor.specialization}</p>
              <div className="flex items-center mt-2 mb-3">
                <p className="text-gray-600 mr-3">{doctor.experience}</p>
                <div className="flex items-center">
                  <span className="text-yellow-500 mr-1">★</span>
                  <span>{doctor.rating}</span>
                </div>
              </div>
              <span className={`px-4 py-1 rounded-full text-sm ${doctor.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {doctor.available ? getTranslatedText('available') : getTranslatedText('notAvailable')}
              </span>
            </div>)}
        </div>
      </div>
      <div className="flex justify-center">
        <button onClick={() => setView('landing')} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-6 rounded-lg mr-4">
          {getTranslatedText('back')}
        </button>
        <button onClick={() => selectedDoctor && setView('timeSlotSelection')} disabled={!selectedDoctor} className={`flex items-center ${selectedDoctor ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'} font-medium py-2 px-6 rounded-lg`}>
          <ClockIcon size={20} className="mr-2" />
          {getTranslatedText('selectTimeSlot')}
        </button>
      </div>
    </div>;
  const renderTimeSlotSelectionView = () => {
    const today = new Date();
    const formattedDate = today.toLocaleDateString(language === 'english' ? 'en-US' : language === 'hindi' ? 'hi-IN' : 'pa-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    return <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-4">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {getTranslatedText('bookAppointmentTitle')}
          </h1>
          <p className="text-gray-600">
            {getTranslatedText('chooseFromAvailable')}
          </p>
        </div>
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-2">
            <div className="bg-gray-300 text-gray-600 rounded-full w-8 h-8 flex items-center justify-center">
              1
            </div>
            <span className="text-gray-500">
              {getTranslatedText('selectDoctor')}
            </span>
            <span className="border-t-2 border-gray-300 w-8"></span>
            <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center">
              2
            </div>
            <span className="font-medium text-blue-600">
              {getTranslatedText('timeSlot')}
            </span>
            <span className="border-t-2 border-gray-300 w-8"></span>
            <div className="bg-gray-300 text-gray-600 rounded-full w-8 h-8 flex items-center justify-center">
              3
            </div>
            <span className="text-gray-500">
              {getTranslatedText('confirmation')}
            </span>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">{formattedDate}</h2>
            {selectedDoctor && <div className="flex items-center">
                <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
                  <img src={selectedDoctor.image} alt={selectedDoctor.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-medium">{selectedDoctor.name}</p>
                  <p className="text-sm text-gray-600">
                    {selectedDoctor.specialization}
                  </p>
                </div>
              </div>}
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {timeSlots.map(slot => <button key={slot} onClick={() => handleTimeSlotSelect(slot)} className={`py-2 px-1 rounded-md text-center border ${selectedTimeSlot === slot ? 'bg-blue-100 border-blue-500 text-blue-700' : 'border-gray-300 hover:border-blue-300 hover:bg-blue-50'}`}>
                {slot}
              </button>)}
          </div>
        </div>
        <div className="flex justify-center">
          <button onClick={() => setView('doctorSelection')} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-6 rounded-lg mr-4">
            {getTranslatedText('back')}
          </button>
          <button onClick={() => selectedTimeSlot && setView('confirmation')} disabled={!selectedTimeSlot} className={`${selectedTimeSlot ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'} font-medium py-2 px-6 rounded-lg`}>
            {getTranslatedText('next')}
          </button>
        </div>
      </div>;
  };
  const renderConfirmationView = () => {
    return <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-4">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {getTranslatedText('bookAppointmentTitle')}
          </h1>
          <p className="text-gray-600">
            {getTranslatedText('chooseFromAvailable')}
          </p>
        </div>
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-2">
            <div className="bg-gray-300 text-gray-600 rounded-full w-8 h-8 flex items-center justify-center">
              1
            </div>
            <span className="text-gray-500">
              {getTranslatedText('selectDoctor')}
            </span>
            <span className="border-t-2 border-gray-300 w-8"></span>
            <div className="bg-gray-300 text-gray-600 rounded-full w-8 h-8 flex items-center justify-center">
              2
            </div>
            <span className="text-gray-500">
              {getTranslatedText('timeSlot')}
            </span>
            <span className="border-t-2 border-gray-300 w-8"></span>
            <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center">
              3
            </div>
            <span className="font-medium text-blue-600">
              {getTranslatedText('confirmation')}
            </span>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-6 text-center">
            {language === 'english' ? 'Appointment Details' : language === 'hindi' ? 'अपॉइंटमेंट विवरण' : 'ਅਪਾਇੰਟਮੈਂਟ ਵੇਰਵੇ'}
          </h2>
          {selectedDoctor && <div className="flex flex-col md:flex-row items-center justify-between p-4 border border-gray-200 rounded-lg mb-6">
              <div className="flex items-center mb-4 md:mb-0">
                <div className="w-16 h-16 rounded-full overflow-hidden mr-4">
                  <img src={selectedDoctor.image} alt={selectedDoctor.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">
                    {selectedDoctor.name}
                  </h3>
                  <p className="text-blue-600">
                    {selectedDoctor.specialization}
                  </p>
                  <div className="flex items-center mt-1">
                    <span className="text-yellow-500 mr-1">★</span>
                    <span>{selectedDoctor.rating}</span>
                  </div>
                </div>
              </div>
              <div className="text-center md:text-right">
                <p className="font-medium text-gray-800">
                  {new Date().toLocaleDateString(language === 'english' ? 'en-US' : language === 'hindi' ? 'hi-IN' : 'pa-IN', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
                </p>
                <p className="text-lg text-blue-600 font-semibold mt-1">
                  {selectedTimeSlot}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {language === 'english' ? 'Video Consultation' : language === 'hindi' ? 'वीडियो परामर्श' : 'ਵੀਡੀਓ ਸਲਾਹ-ਮਸ਼ਵਰਾ'}
                </p>
              </div>
            </div>}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
            <p className="text-blue-800">
              {language === 'english' ? 'By confirming this appointment, you agree to our terms and conditions. The doctor will connect with you via video call at the scheduled time.' : language === 'hindi' ? 'इस अपॉइंटमेंट की पुष्टि करके, आप हमारे नियमों और शर्तों से सहमत होते हैं। डॉक्टर निर्धारित समय पर वीडियो कॉल के माध्यम से आपसे जुड़ेंगे।' : 'ਇਸ ਅਪਾਇੰਟਮੈਂਟ ਦੀ ਪੁਸ਼ਟੀ ਕਰਕੇ, ਤੁਸੀਂ ਸਾਡੇ ਨਿਯਮਾਂ ਅਤੇ ਸ਼ਰਤਾਂ ਨਾਲ ਸਹਿਮਤ ਹੁੰਦੇ ਹੋ। ਡਾਕਟਰ ਨਿਰਧਾਰਤ ਸਮੇਂ ਤੇ ਵੀਡੀਓ ਕਾਲ ਰਾਹੀਂ ਤੁਹਾਡੇ ਨਾਲ ਜੁੜੇਗਾ।'}
            </p>
          </div>
        </div>
        <div className="flex justify-center">
          <button onClick={() => setView('timeSlotSelection')} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-6 rounded-lg mr-4">
            {getTranslatedText('back')}
          </button>
          <button onClick={confirmAppointment} className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg">
            {language === 'english' ? 'Confirm & Connect' : language === 'hindi' ? 'पुष्टि करें और कनेक्ट करें' : 'ਪੁਸ਼ਟੀ ਕਰੋ ਅਤੇ ਕਨੈਕਟ ਕਰੋ'}
          </button>
        </div>
      </div>;
  };
  const renderVideoCallView = () => <div className="bg-gray-900 min-h-screen flex flex-col">
      <div className="p-4 text-white text-center">
        <h1 className="text-xl font-medium">
          {getTranslatedText('connectingTo')}{' '}
          {selectedDoctor?.name || 'Dr. Priya Sharma'}...
        </h1>
        <div className="bg-yellow-500 text-xs rounded-full px-3 py-1 inline-flex items-center mt-2">
          <span className="animate-ping absolute h-2 w-2 rounded-full bg-yellow-300 opacity-75"></span>
          <span className="relative">{getTranslatedText('connecting')}</span>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl bg-gray-800 rounded-lg overflow-hidden relative">
          <div className="aspect-video w-full flex items-center justify-center">
            <div className="flex flex-col items-center">
              <div className="bg-gray-700 rounded-full p-6 mb-4">
                <VideoIcon size={48} className="text-gray-400" />
              </div>
              <p className="text-gray-400">{getTranslatedText('connecting')}</p>
            </div>
          </div>
          {/* Self view */}
          <div className="absolute bottom-4 right-4 w-1/4 h-1/4 bg-blue-600 rounded-lg overflow-hidden">
            <div className="w-full h-full flex items-center justify-center text-white font-medium">
              You
            </div>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="flex justify-center space-x-4 mb-6">
          <button onClick={() => setIsMicMuted(!isMicMuted)} className={`p-4 rounded-full ${isMicMuted ? 'bg-gray-700' : 'bg-gray-600'}`} aria-label="Toggle Microphone">
            {isMicMuted ? <MicOffIcon size={24} className="text-white" /> : <MicIcon size={24} className="text-white" />}
          </button>
          <button onClick={() => setIsVideoOff(!isVideoOff)} className={`p-4 rounded-full ${isVideoOff ? 'bg-gray-700' : 'bg-gray-600'}`} aria-label="Toggle Video">
            {isVideoOff ? <VideoOffIcon size={24} className="text-white" /> : <VideoIcon size={24} className="text-white" />}
          </button>
          <button onClick={endCall} className="p-4 rounded-full bg-red-600" aria-label="End Call">
            <PhoneIcon size={24} className="text-white" />
          </button>
        </div>
        <div className="bg-white rounded-lg p-4">
          <div className="grid grid-cols-3 text-center">
            <div>
              <p className="text-gray-500 text-sm">
                {language === 'english' ? 'Duration' : language === 'hindi' ? 'अवधि' : 'ਅਵਧੀ'}
              </p>
              <p className="font-medium">{callDuration}</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">
                {getTranslatedText('connection')}
              </p>
              <p className="font-medium text-yellow-600">
                {getTranslatedText('connecting')}
              </p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">
                {getTranslatedText('audioQuality')}
              </p>
              <p className="font-medium text-green-600">HD</p>
            </div>
          </div>
        </div>
        <div className="mt-4 bg-red-50 border border-red-200 text-red-800 p-3 rounded-lg text-sm text-center">
          {getTranslatedText('emergency')}
        </div>
      </div>
    </div>;
  const renderCompletedView = () => <div className="container mx-auto max-w-4xl py-8">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center bg-green-100 rounded-full p-4 mb-4">
          <CheckIcon size={32} className="text-green-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          {getTranslatedText('callCompleted')}
        </h1>
        <p className="text-gray-600">
          {getTranslatedText('consultationWith')} {prescription?.doctor}{' '}
          {getTranslatedText('hasEnded')}
        </p>
      </div>
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <div className="flex items-center mb-4">
          <ClipboardIcon size={24} className="text-blue-600 mr-3" />
          <h2 className="text-xl font-semibold text-gray-800">
            {getTranslatedText('yourPrescriptionIsReady')}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100">
                <th className="text-left p-3 font-medium">
                  {getTranslatedText('medicine')}
                </th>
                <th className="text-left p-3 font-medium">
                  {getTranslatedText('dosage')}
                </th>
                <th className="text-left p-3 font-medium">
                  {getTranslatedText('duration')}
                </th>
              </tr>
            </thead>
            <tbody>
              {prescription?.medicines.map((medicine, index) => <tr key={index} className="border-t border-gray-200">
                  <td className="p-3 text-blue-700">{medicine.name}</td>
                  <td className="p-3">{medicine.dosage}</td>
                  <td className="p-3">{medicine.duration}</td>
                </tr>)}
            </tbody>
          </table>
        </div>
        <p className="text-center mt-4 text-gray-600">
          {getTranslatedText('redirectingTo')} {countdown}{' '}
          {getTranslatedText('seconds')}
        </p>
      </div>
      <div className="flex justify-center">
        <button onClick={handleFindMedicines} className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg flex items-center">
          <PackageIcon size={20} className="mr-2" />
          {getTranslatedText('findMedicines')}
        </button>
      </div>
    </div>;
  // Main render function
  return <div className="w-full min-h-screen bg-gray-50">
      {view === 'landing' && renderLandingView()}
      {view === 'doctorSelection' && renderDoctorSelectionView()}
      {view === 'timeSlotSelection' && renderTimeSlotSelectionView()}
      {view === 'confirmation' && renderConfirmationView()}
      {view === 'videoCall' && renderVideoCallView()}
      {view === 'completed' && renderCompletedView()}
    </div>;
}
// TypeScript interface for doctor
interface Doctor {
  id: string;
  name: string;
  specialization: string;
  experience: string;
  rating: number;
  available: boolean;
  image: string;
}