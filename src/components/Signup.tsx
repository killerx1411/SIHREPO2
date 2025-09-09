import React, { useState } from 'react';
import { UserIcon, LockIcon, MailIcon, PhoneIcon, ArrowRightIcon, BadgeIcon, StethoscopeIcon, HospitalIcon, BuildingIcon, ShieldIcon, MapPinIcon, GraduationCapIcon, CalendarIcon, CheckCircleIcon, XIcon, EyeIcon, EyeOffIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
interface SignupProps {
  language: string;
  switchToLogin: () => void;
}
export function Signup({
  language,
  switchToLogin
}: SignupProps) {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [mobile, setMobile] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [registrationId, setRegistrationId] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [experience, setExperience] = useState('');
  const [address, setAddress] = useState('');
  const [district, setDistrict] = useState('');
  const [position, setPosition] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const {
    signup,
    isLoading,
    error: authError
  } = useAuth();
  const getTranslatedText = (key: string) => {
    const translations: Record<string, Record<string, string>> = {
      title: {
        english: 'Create an Account',
        hindi: 'खाता बनाएं',
        punjabi: 'ਖਾਤਾ ਬਣਾਓ'
      },
      subtitle: {
        english: 'Join HealthConnect for better healthcare access',
        hindi: 'बेहतर स्वास्थ्य सेवा पहुंच के लिए हेल्थकनेक्ट से जुड़ें',
        punjabi: 'ਬਿਹਤਰ ਸਿਹਤ ਸੰਭਾਲ ਪਹੁੰਚ ਲਈ ਹੈਲਥਕਨੈਕਟ ਨਾਲ ਜੁੜੋ'
      },
      fullName: {
        english: 'Full Name',
        hindi: 'पूरा नाम',
        punjabi: 'ਪੂਰਾ ਨਾਮ'
      },
      username: {
        english: 'Username',
        hindi: 'उपयोगकर्ता नाम',
        punjabi: 'ਯੂਜ਼ਰਨੇਮ'
      },
      email: {
        english: 'Email Address',
        hindi: 'ईमेल पता',
        punjabi: 'ਈਮੇਲ ਪਤਾ'
      },
      mobile: {
        english: 'Mobile Number',
        hindi: 'मोबाइल नंबर',
        punjabi: 'ਮੋਬਾਈਲ ਨੰਬਰ'
      },
      password: {
        english: 'Password',
        hindi: 'पासवर्ड',
        punjabi: 'ਪਾਸਵਰਡ'
      },
      confirmPassword: {
        english: 'Confirm Password',
        hindi: 'पासवर्ड की पुष्टि करें',
        punjabi: 'ਪਾਸਵਰਡ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ'
      },
      signupButton: {
        english: 'Create Account',
        hindi: 'खाता बनाएं',
        punjabi: 'ਖਾਤਾ ਬਣਾਓ'
      },
      processing: {
        english: 'Processing...',
        hindi: 'प्रोसेसिंग...',
        punjabi: 'ਪ੍ਰੋਸੈਸਿੰਗ...'
      },
      haveAccount: {
        english: 'Already have an account?',
        hindi: 'पहले से ही खाता है?',
        punjabi: 'ਪਹਿਲਾਂ ਤੋਂ ਹੀ ਖਾਤਾ ਹੈ?'
      },
      loginNow: {
        english: 'Login now',
        hindi: 'अभी लॉगिन करें',
        punjabi: 'ਹੁਣੇ ਲੌਗਇਨ ਕਰੋ'
      },
      selectRole: {
        english: 'Select Role',
        hindi: 'भूमिका चुनें',
        punjabi: 'ਭੂਮਿਕਾ ਚੁਣੋ'
      },
      user: {
        english: 'User / Patient',
        hindi: 'उपयोगकर्ता / रोगी',
        punjabi: 'ਯੂਜ਼ਰ / ਮਰੀਜ਼'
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
        english: 'Punjab Health Department',
        hindi: 'पंजाब स्वास्थ्य विभाग',
        punjabi: 'ਪੰਜਾਬ ਸਿਹਤ ਵਿਭਾਗ'
      },
      passwordMismatch: {
        english: 'Passwords do not match',
        hindi: 'पासवर्ड मेल नहीं खाते',
        punjabi: 'ਪਾਸਵਰਡ ਮੇਲ ਨਹੀਂ ਖਾਂਦੇ'
      },
      requiredFields: {
        english: 'Please fill all required fields',
        hindi: 'कृपया सभी आवश्यक फ़ील्ड भरें',
        punjabi: 'ਕਿਰਪਾ ਕਰਕੇ ਸਾਰੇ ਲੋੜੀਂਦੇ ਖੇਤਰ ਭਰੋ'
      },
      termsAndConditions: {
        english: 'I agree to the Terms and Conditions',
        hindi: 'मैं नियम और शर्तों से सहमत हूं',
        punjabi: 'ਮੈਂ ਨਿਯਮ ਅਤੇ ਸ਼ਰਤਾਂ ਨਾਲ ਸਹਿਮਤ ਹਾਂ'
      },
      licenseNumber: {
        english: 'Medical License Number',
        hindi: 'चिकित्सा लाइसेंस संख्या',
        punjabi: 'ਮੈਡੀਕਲ ਲਾਇਸੰਸ ਨੰਬਰ'
      },
      specialization: {
        english: 'Specialization',
        hindi: 'विशेषज्ञता',
        punjabi: 'ਵਿਸ਼ੇਸ਼ਤਾ'
      },
      experience: {
        english: 'Years of Experience',
        hindi: 'अनुभव के वर्ष',
        punjabi: 'ਤਜਰਬੇ ਦੇ ਸਾਲ'
      },
      registrationId: {
        english: 'Pharmacy Registration ID',
        hindi: 'फार्मेसी पंजीकरण आईडी',
        punjabi: 'ਫਾਰਮੇਸੀ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਆਈਡੀ'
      },
      address: {
        english: 'Pharmacy Address',
        hindi: 'फार्मेसी का पता',
        punjabi: 'ਫਾਰਮੇਸੀ ਦਾ ਪਤਾ'
      },
      departmentId: {
        english: 'Department Official ID',
        hindi: 'विभाग आधिकारिक आईडी',
        punjabi: 'ਵਿਭਾਗ ਅਧਿਕਾਰੀ ਆਈਡੀ'
      },
      district: {
        english: 'District',
        hindi: 'जिला',
        punjabi: 'ਜ਼ਿਲ੍ਹਾ'
      },
      position: {
        english: 'Official Position',
        hindi: 'आधिकारिक पद',
        punjabi: 'ਅਧਿਕਾਰਤ ਅਹੁਦਾ'
      },
      personalInfo: {
        english: 'Personal Information',
        hindi: 'व्यक्तिगत जानकारी',
        punjabi: 'ਨਿੱਜੀ ਜਾਣਕਾਰੀ'
      },
      accountInfo: {
        english: 'Account Information',
        hindi: 'खाता जानकारी',
        punjabi: 'ਖਾਤਾ ਜਾਣਕਾਰੀ'
      },
      professionalInfo: {
        english: 'Professional Information',
        hindi: 'पेशेवर जानकारी',
        punjabi: 'ਪੇਸ਼ੇਵਰ ਜਾਣਕਾਰੀ'
      },
      nextStep: {
        english: 'Next Step',
        hindi: 'अगला कदम',
        punjabi: 'ਅਗਲਾ ਕਦਮ'
      },
      prevStep: {
        english: 'Previous Step',
        hindi: 'पिछला कदम',
        punjabi: 'ਪਿਛਲਾ ਕਦਮ'
      },
      step: {
        english: 'Step',
        hindi: 'कदम',
        punjabi: 'ਕਦਮ'
      },
      of: {
        english: 'of',
        hindi: 'का',
        punjabi: 'ਦਾ'
      },
      acceptTerms: {
        english: 'Please accept the terms and conditions',
        hindi: 'कृपया नियम और शर्तें स्वीकार करें',
        punjabi: 'ਕਿਰਪਾ ਕਰਕੇ ਨਿਯਮ ਅਤੇ ਸ਼ਰਤਾਂ ਨੂੰ ਸਵੀਕਾਰ ਕਰੋ'
      }
    };
    return translations[key]?.[language] || translations[key]?.['english'];
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!termsAccepted) {
      setError(getTranslatedText('acceptTerms'));
      return;
    }
    setError('');
    // Basic validation
    if (!name || !username || !password || !confirmPassword || !mobile) {
      setError(getTranslatedText('requiredFields'));
      return;
    }
    if (password !== confirmPassword) {
      setError(getTranslatedText('passwordMismatch'));
      return;
    }
    // Role-specific validation
    if (role === 'doctor' && !licenseNumber) {
      setError(getTranslatedText('requiredFields'));
      return;
    }
    if (role === 'pharmacy' && !registrationId) {
      setError(getTranslatedText('requiredFields'));
      return;
    }
    if (role === 'healthDept' && !departmentId) {
      setError(getTranslatedText('requiredFields'));
      return;
    }
    // Create user data object based on role
    const userData = {
      name,
      username,
      password,
      mobile,
      role,
      ...(role === 'doctor' && {
        licenseNumber,
        specialization,
        experience
      }),
      ...(role === 'pharmacy' && {
        registrationId,
        address
      }),
      ...(role === 'healthDept' && {
        departmentId,
        district,
        position
      })
    };
    // Call signup function from auth context
    await signup(userData);
  };
  const getRoleIcon = () => {
    switch (role) {
      case 'doctor':
        return <StethoscopeIcon size={24} className="text-green-600" />;
      case 'pharmacy':
        return <HospitalIcon size={24} className="text-purple-600" />;
      case 'healthDept':
        return <BuildingIcon size={24} className="text-amber-600" />;
      default:
        return <UserIcon size={24} className="text-blue-600" />;
    }
  };
  const getRoleColor = () => {
    switch (role) {
      case 'doctor':
        return 'from-green-500 to-green-700';
      case 'pharmacy':
        return 'from-purple-500 to-purple-700';
      case 'healthDept':
        return 'from-amber-500 to-amber-700';
      default:
        return 'from-blue-500 to-blue-700';
    }
  };
  const handleNextStep = () => {
    if (currentStep === 1) {
      if (!name || !mobile) {
        setError(getTranslatedText('requiredFields'));
        return;
      }
      setError('');
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (!username || !password || !confirmPassword) {
        setError(getTranslatedText('requiredFields'));
        return;
      }
      if (password !== confirmPassword) {
        setError(getTranslatedText('passwordMismatch'));
        return;
      }
      setError('');
      setCurrentStep(3);
    }
  };
  const handlePrevStep = () => {
    setError('');
    setCurrentStep(currentStep - 1);
  };
  return <div className="w-full max-w-xl mx-auto p-6">
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="relative">
            <div className="h-24 w-24 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl shadow-lg flex items-center justify-center transform transition-transform hover:scale-105">
              <img src="https://cdn-icons-png.flaticon.com/512/2966/2966327.png" alt="HealthConnect Logo" className="h-14 w-14" />
            </div>
            <div className="absolute -bottom-3 -right-3 bg-white p-2 rounded-full shadow-md">
              {getRoleIcon()}
            </div>
          </div>
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2 mt-4">
          {getTranslatedText('title')}
        </h1>
        <p className="text-gray-600">{getTranslatedText('subtitle')}</p>
      </div>
      <div className="bg-white rounded-xl shadow-lg p-6 relative overflow-hidden backdrop-blur-sm">
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-blue-100 to-transparent opacity-50 rounded-bl-full"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-blue-100 to-transparent opacity-50 rounded-tr-full"></div>
        {/* Progress indicator */}
        <div className="mb-6 relative z-10">
          <div className="flex justify-between items-center mb-2">
            <div className="text-sm text-gray-500">
              {getTranslatedText('step')} {currentStep}{' '}
              {getTranslatedText('of')} 3
            </div>
            <div className="text-sm font-medium text-blue-600">
              {currentStep === 1 && getTranslatedText('personalInfo')}
              {currentStep === 2 && getTranslatedText('accountInfo')}
              {currentStep === 3 && getTranslatedText('professionalInfo')}
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div className={`h-2.5 rounded-full bg-gradient-to-r ${getRoleColor()}`} style={{
            width: `${currentStep / 3 * 100}%`
          }}></div>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="relative z-10">
          <div className="mb-6">
            <div className="flex flex-wrap -mx-2">
              <div className="w-1/2 px-2 mb-4">
                <button type="button" className={`w-full py-3 px-3 rounded-lg transition-all ${role === 'user' ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'} flex items-center justify-center`} onClick={() => setRole('user')}>
                  <UserIcon size={18} className="mr-2" />
                  {getTranslatedText('user')}
                </button>
              </div>
              <div className="w-1/2 px-2 mb-4">
                <button type="button" className={`w-full py-3 px-3 rounded-lg transition-all ${role === 'doctor' ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'} flex items-center justify-center`} onClick={() => setRole('doctor')}>
                  <StethoscopeIcon size={18} className="mr-2" />
                  {getTranslatedText('doctor')}
                </button>
              </div>
              <div className="w-1/2 px-2">
                <button type="button" className={`w-full py-3 px-3 rounded-lg transition-all ${role === 'pharmacy' ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'} flex items-center justify-center`} onClick={() => setRole('pharmacy')}>
                  <HospitalIcon size={18} className="mr-2" />
                  {getTranslatedText('pharmacy')}
                </button>
              </div>
              <div className="w-1/2 px-2">
                <button type="button" className={`w-full py-3 px-3 rounded-lg transition-all ${role === 'healthDept' ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'} flex items-center justify-center`} onClick={() => setRole('healthDept')}>
                  <BuildingIcon size={18} className="mr-2" />
                  {getTranslatedText('healthDept')}
                </button>
              </div>
            </div>
          </div>
          {/* Step 1: Personal Information */}
          {currentStep === 1 && <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-gray-700 text-sm font-medium mb-2">
                  {getTranslatedText('fullName')}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <UserIcon size={18} className="text-gray-500" />
                  </div>
                  <input id="name" type="text" value={name} onChange={e => setName(e.target.value)} className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-white/80 backdrop-blur-sm" placeholder={getTranslatedText('fullName')} />
                </div>
              </div>
              <div>
                <label htmlFor="mobile" className="block text-gray-700 text-sm font-medium mb-2">
                  {getTranslatedText('mobile')}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <PhoneIcon size={18} className="text-gray-500" />
                  </div>
                  <input id="mobile" type="tel" value={mobile} onChange={e => setMobile(e.target.value)} className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-white/80 backdrop-blur-sm" placeholder={getTranslatedText('mobile')} />
                </div>
              </div>
            </div>}
          {/* Step 2: Account Information */}
          {currentStep === 2 && <div className="space-y-4">
              <div>
                <label htmlFor="username" className="block text-gray-700 text-sm font-medium mb-2">
                  {role === 'user' || role === 'doctor' ? getTranslatedText('username') : getTranslatedText('email')}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    {role === 'user' || role === 'doctor' ? <UserIcon size={18} className="text-gray-500" /> : <MailIcon size={18} className="text-gray-500" />}
                  </div>
                  <input id="username" type={role === 'user' || role === 'doctor' ? 'text' : 'email'} value={username} onChange={e => setUsername(e.target.value)} className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-white/80 backdrop-blur-sm" placeholder={role === 'user' || role === 'doctor' ? getTranslatedText('username') : getTranslatedText('email')} />
                </div>
              </div>
              <div>
                <label htmlFor="password" className="block text-gray-700 text-sm font-medium mb-2">
                  {getTranslatedText('password')}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <LockIcon size={18} className="text-gray-500" />
                  </div>
                  <input id="password" type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-white/80 backdrop-blur-sm" placeholder={getTranslatedText('password')} />
                  <button type="button" className="absolute inset-y-0 right-0 pr-3 flex items-center" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOffIcon size={18} className="text-gray-500" /> : <EyeIcon size={18} className="text-gray-500" />}
                  </button>
                </div>
              </div>
              <div>
                <label htmlFor="confirmPassword" className="block text-gray-700 text-sm font-medium mb-2">
                  {getTranslatedText('confirmPassword')}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <LockIcon size={18} className="text-gray-500" />
                  </div>
                  <input id="confirmPassword" type={showConfirmPassword ? 'text' : 'password'} value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-white/80 backdrop-blur-sm" placeholder={getTranslatedText('confirmPassword')} />
                  <button type="button" className="absolute inset-y-0 right-0 pr-3 flex items-center" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? <EyeOffIcon size={18} className="text-gray-500" /> : <EyeIcon size={18} className="text-gray-500" />}
                  </button>
                </div>
              </div>
            </div>}
          {/* Step 3: Professional Information */}
          {currentStep === 3 && <div className="space-y-4">
              {role === 'doctor' && <>
                  <div>
                    <label htmlFor="licenseNumber" className="block text-gray-700 text-sm font-medium mb-2">
                      {getTranslatedText('licenseNumber')}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <BadgeIcon size={18} className="text-gray-500" />
                      </div>
                      <input id="licenseNumber" type="text" value={licenseNumber} onChange={e => setLicenseNumber(e.target.value)} className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-all bg-white/80 backdrop-blur-sm" placeholder={getTranslatedText('licenseNumber')} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="specialization" className="block text-gray-700 text-sm font-medium mb-2">
                      {getTranslatedText('specialization')}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <GraduationCapIcon size={18} className="text-gray-500" />
                      </div>
                      <input id="specialization" type="text" value={specialization} onChange={e => setSpecialization(e.target.value)} className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-all bg-white/80 backdrop-blur-sm" placeholder={getTranslatedText('specialization')} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="experience" className="block text-gray-700 text-sm font-medium mb-2">
                      {getTranslatedText('experience')}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <CalendarIcon size={18} className="text-gray-500" />
                      </div>
                      <input id="experience" type="number" value={experience} onChange={e => setExperience(e.target.value)} className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-all bg-white/80 backdrop-blur-sm" placeholder={getTranslatedText('experience')} />
                    </div>
                  </div>
                </>}
              {role === 'pharmacy' && <>
                  <div>
                    <label htmlFor="registrationId" className="block text-gray-700 text-sm font-medium mb-2">
                      {getTranslatedText('registrationId')}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <BadgeIcon size={18} className="text-gray-500" />
                      </div>
                      <input id="registrationId" type="text" value={registrationId} onChange={e => setRegistrationId(e.target.value)} className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all bg-white/80 backdrop-blur-sm" placeholder={getTranslatedText('registrationId')} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="address" className="block text-gray-700 text-sm font-medium mb-2">
                      {getTranslatedText('address')}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <MapPinIcon size={18} className="text-gray-500" />
                      </div>
                      <input id="address" type="text" value={address} onChange={e => setAddress(e.target.value)} className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all bg-white/80 backdrop-blur-sm" placeholder={getTranslatedText('address')} />
                    </div>
                  </div>
                </>}
              {role === 'healthDept' && <>
                  <div>
                    <label htmlFor="departmentId" className="block text-gray-700 text-sm font-medium mb-2">
                      {getTranslatedText('departmentId')}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <ShieldIcon size={18} className="text-gray-500" />
                      </div>
                      <input id="departmentId" type="text" value={departmentId} onChange={e => setDepartmentId(e.target.value)} className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all bg-white/80 backdrop-blur-sm" placeholder={getTranslatedText('departmentId')} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="district" className="block text-gray-700 text-sm font-medium mb-2">
                      {getTranslatedText('district')}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <MapPinIcon size={18} className="text-gray-500" />
                      </div>
                      <input id="district" type="text" value={district} onChange={e => setDistrict(e.target.value)} className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all bg-white/80 backdrop-blur-sm" placeholder={getTranslatedText('district')} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="position" className="block text-gray-700 text-sm font-medium mb-2">
                      {getTranslatedText('position')}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <BadgeIcon size={18} className="text-gray-500" />
                      </div>
                      <input id="position" type="text" value={position} onChange={e => setPosition(e.target.value)} className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all bg-white/80 backdrop-blur-sm" placeholder={getTranslatedText('position')} />
                    </div>
                  </div>
                </>}
              <div className="mt-4">
                <label className="flex items-center">
                  <input type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" checked={termsAccepted} onChange={e => setTermsAccepted(e.target.checked)} />
                  <span className="ml-2 text-sm text-gray-600">
                    {getTranslatedText('termsAndConditions')}
                  </span>
                </label>
              </div>
            </div>}
          {(error || authError) && <div className="mt-4 text-center text-red-600 text-sm bg-red-50 p-2 rounded-lg border border-red-100 animate-pulse">
              {error || authError}
            </div>}
          <div className="mt-6 flex justify-between">
            {currentStep > 1 ? <button type="button" onClick={handlePrevStep} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                {getTranslatedText('prevStep')}
              </button> : <div></div>}
            {currentStep < 3 ? <button type="button" onClick={handleNextStep} className={`px-4 py-2 rounded-lg text-white bg-gradient-to-r ${getRoleColor()} hover:shadow-md transition-all`}>
                {getTranslatedText('nextStep')}
              </button> : <button type="submit" disabled={isLoading} className={`px-4 py-2 rounded-lg text-white bg-gradient-to-r ${getRoleColor()} hover:shadow-md transition-all flex items-center`}>
                {isLoading ? <>
                    <span className="mr-2">
                      {getTranslatedText('processing')}
                    </span>
                    <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  </> : <>
                    {getTranslatedText('signupButton')}
                    <ArrowRightIcon size={16} className="ml-2" />
                  </>}
              </button>}
          </div>
        </form>
        <div className="mt-6 border-t pt-4 text-center">
          <p className="text-gray-600">
            {getTranslatedText('haveAccount')}{' '}
            <button onClick={switchToLogin} className="text-blue-600 hover:underline font-medium">
              {getTranslatedText('loginNow')}
            </button>
          </p>
        </div>
      </div>
    </div>;
}