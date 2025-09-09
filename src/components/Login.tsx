import React, { useState } from 'react';
import { UserIcon, LockIcon, ArrowRightIcon, BadgeIcon, BuildingIcon, GlobeIcon, StethoscopeIcon, ShieldIcon, PhoneIcon, MailIcon, HospitalIcon, CheckCircleIcon, XIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
interface LoginProps {
  language: string;
  switchToSignup: () => void;
}
export function Login({
  language,
  switchToSignup
}: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [registrationId, setRegistrationId] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const {
    login,
    isLoading,
    error: authError
  } = useAuth();
  const [error, setError] = useState('');
  const getTranslatedText = (key: string) => {
    const translations: Record<string, Record<string, string>> = {
      title: {
        english: 'Login to HealthConnect',
        hindi: 'हेल्थकनेक्ट में लॉगिन करें',
        punjabi: 'ਹੈਲਥਕਨੈਕਟ ਵਿੱਚ ਲੌਗਇਨ ਕਰੋ'
      },
      subtitle: {
        english: 'Access your health services account',
        hindi: 'अपने स्वास्थ्य सेवा खाते तक पहुंचें',
        punjabi: 'ਆਪਣੇ ਸਿਹਤ ਸੇਵਾਵਾਂ ਖਾਤੇ ਤੱਕ ਪਹੁੰਚ ਕਰੋ'
      },
      username: {
        english: 'Username or Mobile Number',
        hindi: 'उपयोगकर्ता नाम या मोबाइल नंबर',
        punjabi: 'ਯੂਜ਼ਰਨੇਮ ਜਾਂ ਮੋਬਾਈਲ ਨੰਬਰ'
      },
      email: {
        english: 'Email Address',
        hindi: 'ईमेल पता',
        punjabi: 'ਈਮੇਲ ਪਤਾ'
      },
      password: {
        english: 'Password',
        hindi: 'पासवर्ड',
        punjabi: 'ਪਾਸਵਰਡ'
      },
      loginButton: {
        english: 'Login',
        hindi: 'लॉगिन करें',
        punjabi: 'ਲੌਗਇਨ ਕਰੋ'
      },
      loggingIn: {
        english: 'Logging in...',
        hindi: 'लॉग इन हो रहा है...',
        punjabi: 'ਲੌਗ ਇਨ ਕਰ ਰਿਹਾ ਹੈ...'
      },
      forgotPassword: {
        english: 'Forgot Password?',
        hindi: 'पासवर्ड भूल गए?',
        punjabi: 'ਪਾਸਵਰਡ ਭੁੱਲ ਗਏ?'
      },
      noAccount: {
        english: "Don't have an account?",
        hindi: 'खाता नहीं है?',
        punjabi: 'ਖਾਤਾ ਨਹੀਂ ਹੈ?'
      },
      signupNow: {
        english: 'Sign up now',
        hindi: 'अभी साइन अप करें',
        punjabi: 'ਹੁਣੇ ਸਾਈਨ ਅੱਪ ਕਰੋ'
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
      invalidCredentials: {
        english: 'Invalid username or password',
        hindi: 'अमान्य उपयोगकर्ता नाम या पासवर्ड',
        punjabi: 'ਅਵੈਧ ਯੂਜ਼ਰਨੇਮ ਜਾਂ ਪਾਸਵਰਡ'
      },
      licenseNumber: {
        english: 'Medical License Number',
        hindi: 'चिकित्सा लाइसेंस संख्या',
        punjabi: 'ਮੈਡੀਕਲ ਲਾਇਸੰਸ ਨੰਬਰ'
      },
      registrationId: {
        english: 'Pharmacy Registration ID',
        hindi: 'फार्मेसी पंजीकरण आईडी',
        punjabi: 'ਫਾਰਮੇਸੀ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਆਈਡੀ'
      },
      departmentId: {
        english: 'Department Official ID',
        hindi: 'विभाग आधिकारिक आईडी',
        punjabi: 'ਵਿਭਾਗ ਅਧਿਕਾਰੀ ਆਈਡੀ'
      },
      showPassword: {
        english: 'Show password',
        hindi: 'पासवर्ड दिखाएं',
        punjabi: 'ਪਾਸਵਰਡ ਦਿਖਾਓ'
      },
      hidePassword: {
        english: 'Hide password',
        hindi: 'पासवर्ड छिपाएं',
        punjabi: 'ਪਾਸਵਰਡ ਛੁਪਾਓ'
      }
    };
    return translations[key]?.[language] || translations[key]?.['english'];
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    // Validate based on role
    if (role === 'user') {
      if (!username.trim() || !password.trim()) {
        setError(getTranslatedText('invalidCredentials'));
        return;
      }
      await login(username, password, role, {});
    } else if (role === 'doctor') {
      if (!username.trim() || !password.trim() || !licenseNumber.trim()) {
        setError(getTranslatedText('invalidCredentials'));
        return;
      }
      await login(username, password, role, {
        licenseNumber
      });
    } else if (role === 'pharmacy') {
      if (!username.trim() || !password.trim() || !registrationId.trim()) {
        setError(getTranslatedText('invalidCredentials'));
        return;
      }
      await login(username, password, role, {
        registrationId
      });
    } else if (role === 'healthDept') {
      if (!username.trim() || !password.trim() || !departmentId.trim()) {
        setError(getTranslatedText('invalidCredentials'));
        return;
      }
      await login(username, password, role, {
        departmentId
      });
    }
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
  return <div className="w-full max-w-md mx-auto p-6">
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
          <div className="mb-4">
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
          {role === 'doctor' && <div className="mb-4">
              <label htmlFor="licenseNumber" className="block text-gray-700 text-sm font-medium mb-2">
                {getTranslatedText('licenseNumber')}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <BadgeIcon size={18} className="text-gray-500" />
                </div>
                <input id="licenseNumber" type="text" value={licenseNumber} onChange={e => setLicenseNumber(e.target.value)} className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-all bg-white/80 backdrop-blur-sm" placeholder={getTranslatedText('licenseNumber')} />
              </div>
            </div>}
          {role === 'pharmacy' && <div className="mb-4">
              <label htmlFor="registrationId" className="block text-gray-700 text-sm font-medium mb-2">
                {getTranslatedText('registrationId')}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <BadgeIcon size={18} className="text-gray-500" />
                </div>
                <input id="registrationId" type="text" value={registrationId} onChange={e => setRegistrationId(e.target.value)} className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all bg-white/80 backdrop-blur-sm" placeholder={getTranslatedText('registrationId')} />
              </div>
            </div>}
          {role === 'healthDept' && <div className="mb-4">
              <label htmlFor="departmentId" className="block text-gray-700 text-sm font-medium mb-2">
                {getTranslatedText('departmentId')}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <ShieldIcon size={18} className="text-gray-500" />
                </div>
                <input id="departmentId" type="text" value={departmentId} onChange={e => setDepartmentId(e.target.value)} className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all bg-white/80 backdrop-blur-sm" placeholder={getTranslatedText('departmentId')} />
              </div>
            </div>}
          <div className="mb-6">
            <label htmlFor="password" className="block text-gray-700 text-sm font-medium mb-2">
              {getTranslatedText('password')}
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <LockIcon size={18} className="text-gray-500" />
              </div>
              <input id="password" type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-white/80 backdrop-blur-sm" placeholder={getTranslatedText('password')} />
              <button type="button" className="absolute inset-y-0 right-0 pr-3 flex items-center" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? getTranslatedText('hidePassword') : getTranslatedText('showPassword')}>
                {showPassword ? <XIcon size={18} className="text-gray-500" /> : <CheckCircleIcon size={18} className="text-gray-500" />}
              </button>
            </div>
          </div>
          {(error || authError) && <div className="mb-4 text-center text-red-600 text-sm bg-red-50 p-2 rounded-lg border border-red-100 animate-pulse">
              {error || authError}
            </div>}
          <button type="submit" disabled={isLoading} className={`w-full py-3 px-4 rounded-lg flex items-center justify-center text-white font-medium shadow-lg transition-all transform hover:translate-y-[-2px] bg-gradient-to-r ${getRoleColor()} relative overflow-hidden`}>
            {isLoading ? <>
                <span className="animate-pulse">
                  {getTranslatedText('loggingIn')}
                </span>
                <div className="absolute bottom-0 left-0 h-1 bg-white/30 animate-[width_2s_ease-in-out_infinite] w-full"></div>
              </> : <>
                {getTranslatedText('loginButton')}
                <ArrowRightIcon size={18} className="ml-2" />
              </>}
          </button>
        </form>
        <div className="mt-4 text-center">
          <a href="#" className="text-sm text-blue-600 hover:underline">
            {getTranslatedText('forgotPassword')}
          </a>
        </div>
        <div className="mt-6 border-t pt-4 text-center">
          <p className="text-gray-600">
            {getTranslatedText('noAccount')}{' '}
            <button onClick={switchToSignup} className="text-blue-600 hover:underline font-medium">
              {getTranslatedText('signupNow')}
            </button>
          </p>
        </div>
      </div>
    </div>;
}