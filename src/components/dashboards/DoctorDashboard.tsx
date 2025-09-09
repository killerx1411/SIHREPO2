import React from 'react';
import { UsersIcon, CalendarIcon, ClipboardIcon, MessageCircleIcon, PlusIcon, SearchIcon, CheckIcon, XIcon, AlertOctagonIcon, UserIcon, ClockIcon, PhoneIcon, VideoIcon, ActivityIcon, FileTextIcon, PanelLeftIcon, BellIcon } from 'lucide-react';
interface DoctorDashboardProps {
  setCurrentPage: (page: string) => void;
  language: string;
}
export function DoctorDashboard({
  setCurrentPage,
  language
}: DoctorDashboardProps) {
  const getTranslatedText = (key: string) => {
    const translations: Record<string, Record<string, string>> = {
      welcome: {
        english: 'Welcome, Dr. Kumar',
        hindi: 'स्वागत है, डॉ. कुमार',
        punjabi: 'ਜੀ ਆਇਆਂ ਨੂੰ, ਡਾ. ਕੁਮਾਰ'
      },
      subtitle: {
        english: 'Manage your patients and appointments',
        hindi: 'अपने मरीजों और अपॉइंटमेंट का प्रबंधन करें',
        punjabi: 'ਆਪਣੇ ਮਰੀਜ਼ਾਂ ਅਤੇ ਮੁਲਾਕਾਤਾਂ ਦਾ ਪ੍ਰਬੰਧਨ ਕਰੋ'
      },
      todayAppointments: {
        english: "Today's Appointments",
        hindi: 'आज की अपॉइंटमेंट',
        punjabi: 'ਅੱਜ ਦੀਆਂ ਮੁਲਾਕਾਤਾਂ'
      },
      patientsList: {
        english: 'Patients List',
        hindi: 'मरीजों की सूची',
        punjabi: 'ਮਰੀਜ਼ਾਂ ਦੀ ਸੂਚੀ'
      },
      consultations: {
        english: 'Consultations',
        hindi: 'परामर्श',
        punjabi: 'ਸਲਾਹ-ਮਸ਼ਵਰੇ'
      },
      prescriptions: {
        english: 'Prescriptions',
        hindi: 'प्रिस्क्रिप्शन',
        punjabi: 'ਨੁਸਖ਼ੇ'
      },
      pending: {
        english: 'Pending',
        hindi: 'लंबित',
        punjabi: 'ਬਕਾਇਆ'
      },
      completed: {
        english: 'Completed',
        hindi: 'पूर्ण',
        punjabi: 'ਪੂਰਾ ਹੋਇਆ'
      },
      cancelled: {
        english: 'Cancelled',
        hindi: 'रद्द',
        punjabi: 'ਰੱਦ ਕੀਤਾ'
      },
      upcomingAppointment: {
        english: 'Upcoming Appointment',
        hindi: 'आगामी अपॉइंटमेंट',
        punjabi: 'ਆਉਣ ਵਾਲੀ ਮੁਲਾਕਾਤ'
      },
      patient: {
        english: 'Patient',
        hindi: 'मरीज',
        punjabi: 'ਮਰੀਜ਼'
      },
      time: {
        english: 'Time',
        hindi: 'समय',
        punjabi: 'ਸਮਾਂ'
      },
      type: {
        english: 'Type',
        hindi: 'प्रकार',
        punjabi: 'ਕਿਸਮ'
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
      searchPatients: {
        english: 'Search patients...',
        hindi: 'मरीजों की खोज करें...',
        punjabi: 'ਮਰੀਜ਼ਾਂ ਦੀ ਖੋਜ ਕਰੋ...'
      },
      addPatient: {
        english: 'Add Patient',
        hindi: 'मरीज जोड़ें',
        punjabi: 'ਮਰੀਜ਼ ਸ਼ਾਮਲ ਕਰੋ'
      },
      patientName: {
        english: 'Patient Name',
        hindi: 'मरीज का नाम',
        punjabi: 'ਮਰੀਜ਼ ਦਾ ਨਾਮ'
      },
      patientId: {
        english: 'Patient ID',
        hindi: 'मरीज आईडी',
        punjabi: 'ਮਰੀਜ਼ ਆਈਡੀ'
      },
      lastVisit: {
        english: 'Last Visit',
        hindi: 'अंतिम विज़िट',
        punjabi: 'ਆਖਰੀ ਵਿਜ਼ਿਟ'
      },
      contact: {
        english: 'Contact',
        hindi: 'संपर्क',
        punjabi: 'ਸੰਪਰਕ'
      },
      sos: {
        english: 'SOS Emergency',
        hindi: 'आपातकालीन सहायता',
        punjabi: 'ਐਮਰਜੈਂਸੀ ਸਹਾਇਤਾ'
      },
      startConsultation: {
        english: 'Start Consultation',
        hindi: 'परामर्श शुरू करें',
        punjabi: 'ਸਲਾਹ-ਮਸ਼ਵਰਾ ਸ਼ੁਰੂ ਕਰੋ'
      },
      inPerson: {
        english: 'In-person',
        hindi: 'व्यक्तिगत',
        punjabi: 'ਵਿਅਕਤੀਗਤ'
      },
      video: {
        english: 'Video',
        hindi: 'वीडियो',
        punjabi: 'ਵੀਡੀਓ'
      },
      phone: {
        english: 'Phone',
        hindi: 'फोन',
        punjabi: 'ਫ਼ੋਨ'
      },
      accept: {
        english: 'Accept',
        hindi: 'स्वीकार करें',
        punjabi: 'ਸਵੀਕਾਰ ਕਰੋ'
      },
      reject: {
        english: 'Reject',
        hindi: 'अस्वीकार करें',
        punjabi: 'ਅਸਵੀਕਾਰ ਕਰੋ'
      }
    };
    return translations[key]?.[language] || translations[key]?.['english'];
  };
  // Sample data
  const upcomingAppointments = [{
    id: 1,
    patientName: 'Rahul Singh',
    patientId: 'P-10045',
    time: '10:30 AM',
    type: 'inPerson',
    status: 'pending'
  }, {
    id: 2,
    patientName: 'Priya Sharma',
    patientId: 'P-10046',
    time: '11:15 AM',
    type: 'video',
    status: 'pending'
  }, {
    id: 3,
    patientName: 'Ajay Patel',
    patientId: 'P-10047',
    time: '12:00 PM',
    type: 'phone',
    status: 'pending'
  }];
  const patients = [{
    id: 'P-10045',
    name: 'Rahul Singh',
    lastVisit: '10 May 2023',
    contact: '+91 98765 43210'
  }, {
    id: 'P-10046',
    name: 'Priya Sharma',
    lastVisit: '5 May 2023',
    contact: '+91 98765 43211'
  }, {
    id: 'P-10047',
    name: 'Ajay Patel',
    lastVisit: '1 May 2023',
    contact: '+91 98765 43212'
  }, {
    id: 'P-10048',
    name: 'Neha Gupta',
    lastVisit: '28 Apr 2023',
    contact: '+91 98765 43213'
  }];
  const stats = [{
    id: 'appointments',
    label: getTranslatedText('todayAppointments'),
    value: '8',
    icon: <CalendarIcon size={20} className="text-blue-600" />,
    bgColor: 'bg-blue-50',
    iconBgColor: 'bg-blue-100'
  }, {
    id: 'patients',
    label: getTranslatedText('patientsList'),
    value: '124',
    icon: <UsersIcon size={20} className="text-green-600" />,
    bgColor: 'bg-green-50',
    iconBgColor: 'bg-green-100'
  }, {
    id: 'consultations',
    label: getTranslatedText('consultations'),
    value: '96',
    icon: <MessageCircleIcon size={20} className="text-purple-600" />,
    bgColor: 'bg-purple-50',
    iconBgColor: 'bg-purple-100'
  }, {
    id: 'prescriptions',
    label: getTranslatedText('prescriptions'),
    value: '153',
    icon: <ClipboardIcon size={20} className="text-amber-600" />,
    bgColor: 'bg-amber-50',
    iconBgColor: 'bg-amber-100'
  }];
  const getAppointmentTypeIcon = (type: string) => {
    switch (type) {
      case 'inPerson':
        return <UserIcon size={16} className="text-blue-600" />;
      case 'video':
        return <VideoIcon size={16} className="text-green-600" />;
      case 'phone':
        return <PhoneIcon size={16} className="text-purple-600" />;
      default:
        return <UserIcon size={16} className="text-blue-600" />;
    }
  };
  const getAppointmentStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
            {getTranslatedText('pending')}
          </span>;
      case 'completed':
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
            {getTranslatedText('completed')}
          </span>;
      case 'cancelled':
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
            {getTranslatedText('cancelled')}
          </span>;
      default:
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
            {status}
          </span>;
    }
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
        <div className="bg-gradient-to-r from-green-600 to-green-800 text-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                {getTranslatedText('welcome')}
              </h1>
              <p className="text-green-100 text-lg">
                {getTranslatedText('subtitle')}
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <div className="flex space-x-2">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2 flex items-center">
                  <BellIcon size={20} className="text-white" />
                  <span className="ml-1 text-sm bg-red-500 text-white rounded-full h-5 w-5 flex items-center justify-center">
                    2
                  </span>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2">
                  <FileTextIcon size={20} className="text-white" />
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2">
                  <PanelLeftIcon size={20} className="text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map(stat => <div key={stat.id} className={`${stat.bgColor} rounded-xl shadow-md p-4 border border-gray-100 transition-all hover:shadow-lg`}>
            <div className="flex items-center justify-between mb-2">
              <div className={`${stat.iconBgColor} p-2 rounded-full`}>
                {stat.icon}
              </div>
              <span className="text-2xl font-bold">{stat.value}</span>
            </div>
            <p className="text-sm text-gray-600">{stat.label}</p>
          </div>)}
      </div>
      {/* Upcoming Appointments */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">
            {getTranslatedText('todayAppointments')}
          </h2>
          <button onClick={() => setCurrentPage('telemedicine')} className="bg-green-600 hover:bg-green-700 text-white rounded-lg px-3 py-1.5 text-sm flex items-center">
            <PlusIcon size={16} className="mr-1" />
            {getTranslatedText('startConsultation')}
          </button>
        </div>
        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {getTranslatedText('patient')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {getTranslatedText('time')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {getTranslatedText('type')}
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
                {upcomingAppointments.map(appointment => <tr key={appointment.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                          <UserIcon className="h-6 w-6 text-gray-500" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {appointment.patientName}
                          </div>
                          <div className="text-sm text-gray-500">
                            {appointment.patientId}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <ClockIcon size={16} className="text-gray-400 mr-2" />
                        <span className="text-sm text-gray-900">
                          {appointment.time}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {getAppointmentTypeIcon(appointment.type)}
                        <span className="ml-1.5 text-sm text-gray-900">
                          {getTranslatedText(appointment.type)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getAppointmentStatusBadge(appointment.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button className="text-green-600 hover:text-green-900 bg-green-100 rounded-full p-1" title={getTranslatedText('accept')}>
                          <CheckIcon size={16} />
                        </button>
                        <button className="text-red-600 hover:text-red-900 bg-red-100 rounded-full p-1" title={getTranslatedText('reject')}>
                          <XIcon size={16} />
                        </button>
                        <button className="text-blue-600 hover:text-blue-900" onClick={() => setCurrentPage('telemedicine')}>
                          {getTranslatedText('viewDetails')}
                        </button>
                      </div>
                    </td>
                  </tr>)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {/* Patients List */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">
            {getTranslatedText('patientsList')}
          </h2>
          <div className="flex space-x-2">
            <div className="relative">
              <input type="text" placeholder={getTranslatedText('searchPatients')} className="pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-all" />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon size={16} className="text-gray-400" />
              </div>
            </div>
            <button className="bg-green-600 hover:bg-green-700 text-white rounded-lg px-3 py-1.5 text-sm flex items-center">
              <PlusIcon size={16} className="mr-1" />
              {getTranslatedText('addPatient')}
            </button>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {getTranslatedText('patientName')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {getTranslatedText('patientId')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {getTranslatedText('lastVisit')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {getTranslatedText('contact')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {getTranslatedText('action')}
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {patients.map(patient => <tr key={patient.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                          <UserIcon className="h-6 w-6 text-gray-500" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {patient.name}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {patient.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {patient.lastVisit}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {patient.contact}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900" onClick={() => setCurrentPage('healthRecords')}>
                        {getTranslatedText('viewDetails')}
                      </button>
                    </td>
                  </tr>)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>;
}