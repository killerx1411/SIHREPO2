import React, { useEffect, useState, useRef } from 'react';
import { SendIcon, BotIcon, UserIcon, RefreshCwIcon, ImageIcon, XIcon, VideoIcon, ArrowRightIcon } from 'lucide-react';
interface SymptomCheckerProps {
  language: string;
  isOnline: boolean;
  setCurrentPage?: (page: string) => void;
}
export function SymptomChecker({
  language,
  isOnline,
  setCurrentPage
}: SymptomCheckerProps) {
  const [messages, setMessages] = useState<Array<{
    type: 'user' | 'bot';
    text: string;
    image?: string;
  }>>([{
    type: 'bot',
    text: getInitialMessage()
  }]);
  const [inputValue, setInputValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showImageUpload, setShowImageUpload] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [showConsultButton, setShowConsultButton] = useState(false);
  const [aiRecommendation, setAiRecommendation] = useState<'self-care' | 'consult-doctor' | 'emergency' | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  function scrollToBottom() {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  }
  function getTranslatedText(key: string) {
    const translations: Record<string, Record<string, string>> = {
      title: {
        english: 'AI Symptom Checker',
        hindi: 'एआई लक्षण जांचकर्ता',
        punjabi: 'ਏਆਈ ਲੱਛਣ ਚੈੱਕਰ'
      },
      subtitle: {
        english: 'Describe your symptoms to get preliminary guidance',
        hindi: 'प्रारंभिक मार्गदर्शन प्राप्त करने के लिए अपने लक्षणों का वर्णन करें',
        punjabi: 'ਮੁੱਢਲੀ ਸੇਧ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਆਪਣੇ ਲੱਛਣਾਂ ਦਾ ਵਰਣਨ ਕਰੋ'
      },
      placeholder: {
        english: 'Type your symptoms here...',
        hindi: 'अपने लक्षण यहां टाइप करें...',
        punjabi: 'ਆਪਣੇ ਲੱਛਣ ਇੱਥੇ ਟਾਈਪ ਕਰੋ...'
      },
      send: {
        english: 'Send',
        hindi: 'भेजें',
        punjabi: 'ਭੇਜੋ'
      },
      offline: {
        english: 'You are currently offline. Your messages will be processed when you reconnect.',
        hindi: 'आप वर्तमान में ऑफलाइन हैं। आपके संदेशों को तब संसाधित किया जाएगा जब आप फिर से कनेक्ट करेंगे।',
        punjabi: 'ਤੁਸੀਂ ਇਸ ਸਮੇਂ ਆਫਲਾਈਨ ਹੋ। ਤੁਹਾਡੇ ਸੁਨੇਹੇ ਉਦੋਂ ਪ੍ਰੋਸੈਸ ਕੀਤੇ ਜਾਣਗੇ ਜਦੋਂ ਤੁਸੀਂ ਦੁਬਾਰਾ ਕਨੈਕਟ ਕਰੋਗੇ।'
      },
      restart: {
        english: 'Restart Conversation',
        hindi: 'बातचीत पुनः आरंभ करें',
        punjabi: 'ਗੱਲਬਾਤ ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ'
      },
      uploadImage: {
        english: 'Upload Image',
        hindi: 'छवि अपलोड करें',
        punjabi: 'ਚਿੱਤਰ ਅਪਲੋਡ ਕਰੋ'
      },
      addPhoto: {
        english: 'Add Photo',
        hindi: 'फोटो जोड़ें',
        punjabi: 'ਫੋਟੋ ਸ਼ਾਮਲ ਕਰੋ'
      },
      removePhoto: {
        english: 'Remove Photo',
        hindi: 'फोटो हटाएं',
        punjabi: 'ਫੋਟੋ ਹਟਾਓ'
      },
      photoUploaded: {
        english: 'Photo uploaded successfully',
        hindi: 'फोटो सफलतापूर्वक अपलोड की गई',
        punjabi: 'ਫੋਟੋ ਸਫਲਤਾਪੂਰਵਕ ਅਪਲੋਡ ਕੀਤੀ ਗਈ'
      },
      photoTip: {
        english: 'Share photos of visible symptoms or medical reports',
        hindi: 'दिखाई देने वाले लक्षणों या चिकित्सा रिपोर्ट की तस्वीरें साझा करें',
        punjabi: 'ਦਿਖਾਈ ਦੇਣ ਵਾਲੇ ਲੱਛਣਾं ਜਾਂ ਮੈਡੀਕਲ ਰਿਪੋਰਟਾਂ ਦੀਆਂ ਤਸਵੀਰਾं ਸਾਂਝੀਆਂ ਕਰੋ'
      },
      consultDoctor: {
        english: 'Consult Doctor',
        hindi: 'डॉक्टर से परामर्श करें',
        punjabi: 'ਡਾਕਟਰ ਨਾਲ ਸਲਾਹ-ਮਸ਼ਵਰਾ ਕਰੋ'
      },
      emergencyServices: {
        english: 'Contact Emergency Services',
        hindi: 'आपातकालीन सेवाओं से संपर्क करें',
        punjabi: 'ਐਮਰਜੈਂਸੀ ਸੇਵਾਵਾਂ ਨਾਲ ਸੰਪਰਕ ਕਰੋ'
      },
      selfCare: {
        english: 'Self-Care Instructions',
        hindi: 'स्व-देखभाल निर्देश',
        punjabi: 'ਸਵੈ-ਦੇਖਭਾਲ ਨਿਰਦੇਸ਼'
      },
      basedonSymptoms: {
        english: 'Based on your symptoms, we recommend:',
        hindi: 'आपके लक्षणों के आधार पर, हम अनुशंसा करते हैं:',
        punjabi: 'ਤੁਹਾਡੇ ਲੱਛਣਾं ਦੇ ਆਧਾਰ ਤੇ, ਅਸੀਂ ਸਿਫਾਰਸ਼ ਕਰਦੇ ਹਾਂ:'
      }
    };
    return translations[key]?.[language] || translations[key]?.['english'];
  }
  function getInitialMessage() {
    const initialMessages = {
      english: "Hello! I'm your AI health assistant. Please describe your symptoms, and I'll try to provide some preliminary guidance. You can also share photos of visible symptoms or medical reports. Remember, this is not a replacement for professional medical advice.",
      hindi: 'नमस्ते! मैं आपका एआई स्वास्थ्य सहायक हूं। कृपया अपने लक्षणों का वर्णन करें, और मैं कुछ प्रारंभिक मार्गदर्शन प्रदान करने की कोशिश करूंगा। आप दिखाई देने वाले लक्षणों या चिकित्सा रिपोर्ट की तस्वीरें भी साझा कर सकते हैं। याद रखें, यह पेशेवर चिकित्सा सलाह का विकल्प नहीं है।',
      punjabi: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਤੁਹਾਡਾ ਏਆਈ ਸਿਹਤ ਸਹਾਇਕ ਹਾਂ। ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੇ ਲੱਛਣਾਂ ਦਾ ਵਰਣਨ ਕਰੋ, ਅਤੇ ਮੈਂ ਕੁਝ ਮੁੱਢਲੀ ਸੇਧ ਪ੍ਰਦਾਨ ਕਰਨ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰਾਂਗਾ। ਤੁਸੀਂ ਦਿਖਾਈ ਦੇਣ ਵਾਲੇ ਲੱਛਣਾं ਜਾਂ ਮੈਡੀਕਲ ਰਿਪੋਰਟਾਂ ਦੀਆਂ ਤਸਵੀਰਾਂ ਵੀ ਸਾਂਝੀਆਂ ਕਰ ਸਕਦੇ ਹੋ। ਯਾਦ ਰੱਖੋ, ਇਹ ਪੇਸ਼ੇਵਰ ਡਾਕਟਰੀ ਸਲਾਹ ਦਾ ਬਦਲ ਨਹੀਂ ਹੈ।'
    };
    return initialMessages[language] || initialMessages.english;
  }
  const handleSendMessage = () => {
    if (!inputValue.trim() && !previewImage) return;
    // Add user message
    setMessages(prev => [...prev, {
      type: 'user',
      text: inputValue || getTranslatedText('photoUploaded'),
      image: previewImage || undefined
    }]);
    setInputValue('');
    setPreviewImage(null);
    setIsProcessing(true);
    // Simulate AI response (in a real app, this would call an API)
    setTimeout(() => {
      const {
        botResponse,
        recommendation
      } = generateBotResponse(inputValue);
      setMessages(prev => [...prev, {
        type: 'bot',
        text: botResponse
      }]);
      setIsProcessing(false);
      setShowConsultButton(true);
      setAiRecommendation(recommendation);
    }, 1500);
  };
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  const restartConversation = () => {
    setMessages([{
      type: 'bot',
      text: getInitialMessage()
    }]);
    setPreviewImage(null);
    setShowConsultButton(false);
    setAiRecommendation(null);
  };
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewImage(reader.result as string);
    };
    reader.readAsDataURL(file);
    // Reset the input value so the same file can be selected again
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
  const triggerImageUpload = () => {
    fileInputRef.current?.click();
  };
  const removePreviewImage = () => {
    setPreviewImage(null);
  };
  const handleConsultDoctor = () => {
    if (setCurrentPage) {
      setCurrentPage('telemedicine');
    }
  };
  // This is a simplified mock response generator
  // In a real app, this would be a call to a medical AI API
  const generateBotResponse = (input: string): {
    botResponse: string;
    recommendation: 'self-care' | 'consult-doctor' | 'emergency' | null;
  } => {
    const lowerInput = input.toLowerCase();
    // Very simple response logic based on keywords
    if (language === 'english') {
      if (previewImage) {
        return {
          botResponse: 'Thank you for sharing the image. Based on what I can see, it would be best to consult with a healthcare professional. Would you like to schedule a telemedicine consultation?',
          recommendation: 'consult-doctor'
        };
      } else if (lowerInput.includes('chest pain') || lowerInput.includes('difficulty breathing') || lowerInput.includes('severe') || lowerInput.includes('emergency')) {
        return {
          botResponse: 'Your symptoms suggest a potentially serious condition that requires immediate medical attention. Please contact emergency services or go to the nearest emergency room.',
          recommendation: 'emergency'
        };
      } else if (lowerInput.includes('fever') || lowerInput.includes('temperature') || lowerInput.includes('cough') && lowerInput.includes('persistent') || lowerInput.includes('headache') && lowerInput.includes('severe')) {
        return {
          botResponse: 'It sounds like you might have a condition that requires medical attention. I recommend consulting with a doctor for proper diagnosis and treatment. Would you like to schedule a telemedicine consultation?',
          recommendation: 'consult-doctor'
        };
      } else if (lowerInput.includes('headache') || lowerInput.includes('cold') || lowerInput.includes('minor')) {
        return {
          botResponse: 'Based on your symptoms, this appears to be a minor condition. Rest, stay hydrated, and consider over-the-counter medications for symptom relief. If your symptoms worsen or persist for more than a few days, please consult a doctor.',
          recommendation: 'self-care'
        };
      } else {
        return {
          botResponse: "Thank you for sharing your symptoms. Based on what you've described, it would be best to consult with a healthcare professional for proper diagnosis and treatment. Would you like to schedule a telemedicine consultation?",
          recommendation: 'consult-doctor'
        };
      }
    } else if (language === 'hindi') {
      // Hindi responses (simplified version)
      if (previewImage) {
        return {
          botResponse: 'छवि साझा करने के लिए धन्यवाद। जो मैं देख सकता हूं, उसके आधार पर, स्वास्थ्य देखभाल पेशेवर से परामर्श करना सबसे अच्छा होगा। क्या आप टेलीमेडिसिन परामर्श शेड्यूल करना चाहेंगे?',
          recommendation: 'consult-doctor'
        };
      } else if (lowerInput.includes('सीने में दर्द') || lowerInput.includes('सांस लेने में कठिनाई') || lowerInput.includes('गंभीर') || lowerInput.includes('आपातकालीन')) {
        return {
          botResponse: 'आपके लक्षण एक संभावित गंभीर स्थिति का संकेत देते हैं जिसके लिए तत्काल चिकित्सा ध्यान देने की आवश्यकता है। कृपया आपातकालीन सेवाओं से संपर्क करें या निकटतम आपातकालीन कक्ष में जाएं।',
          recommendation: 'emergency'
        };
      } else {
        return {
          botResponse: 'अपने लक्षण साझा करने के लिए धन्यवाद। आपके द्वारा वर्णित के आधार पर, उचित निदान और उपचार के लिए स्वास्थ्य देखभाल पेशेवर से परामर्श करना सबसे अच्छा होगा। क्या आप टेलीमेडिसिन परामर्श शेड्यूल करना चाहेंगे?',
          recommendation: 'consult-doctor'
        };
      }
    } else if (language === 'punjabi') {
      // Punjabi responses (simplified version)
      if (previewImage) {
        return {
          botResponse: "ਤਸਵੀਰ ਸਾਂਝੀ ਕਰਨ ਲਈ ਧੰਨਵਾਦ। ਜੋ ਮੈਂ ਦੇਖ ਸਕਦਾ ਹਾਂ, ਉਸ ਦੇ ਆਧਾਰ 'ਤੇ, ਸਿਹਤ ਸੰਭਾਲ ਪੇਸ਼ੇਵਰ ਨਾਲ ਸਲਾਹ ਕਰਨਾ ਸਭ ਤੋਂ ਵਧੀਆ ਹੋਵੇਗਾ। ਕੀ ਤੁਸੀਂ ਟੈਲੀਮੈਡੀਸਨ ਸਲਾਹ-ਮਸ਼ਵਰਾ ਸ਼ੈਡਿਊਲ ਕਰਨਾ ਚਾਹੋਗੇ?",
          recommendation: 'consult-doctor'
        };
      } else {
        return {
          botResponse: "ਆਪਣੇ ਲੱਛਣ ਸਾਂਝੇ ਕਰਨ ਲਈ ਧੰਨਵਾਦ। ਤੁਹਾਡੇ ਦੁਆਰਾ ਦੱਸੇ ਗਏ ਦੇ ਆਧਾਰ 'ਤੇ, ਸਹੀ ਨਿਦਾਨ ਅਤੇ ਇਲਾਜ ਲਈ ਸਿਹਤ ਸੰਭਾਲ ਪੇਸ਼ੇਵਰ ਨਾਲ ਸਲਾਹ ਕਰਨਾ ਸਭ ਤੋਂ ਵਧੀਆ ਹੋਵੇਗਾ। ਕੀ ਤੁਸੀਂ ਟੈਲੀਮੈਡੀਸਨ ਸਲਾਹ-ਮਸ਼ਵਰਾ ਸ਼ੈਡਿਊਲ ਕਰਨਾ ਚਾਹੋਗੇ?",
          recommendation: 'consult-doctor'
        };
      }
    } else {
      return {
        botResponse: "Thank you for sharing your symptoms. Based on what you've described, it would be best to consult with a healthcare professional for proper diagnosis and treatment. Would you like to schedule a telemedicine consultation?",
        recommendation: 'consult-doctor'
      };
    }
  };
  return <div className="container mx-auto max-w-2xl flex flex-col h-full">
      <div className="text-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {getTranslatedText('title')}
        </h2>
        <p className="text-gray-600">{getTranslatedText('subtitle')}</p>
        <p className="text-sm text-blue-600 mt-1">
          {getTranslatedText('photoTip')}
        </p>
      </div>
      {!isOnline && <div className="mb-4 bg-amber-50 border border-amber-200 rounded-lg p-3 text-amber-800">
          {getTranslatedText('offline')}
        </div>}
      <div className="flex-1 bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
        <div className="p-4 flex-1 overflow-y-auto max-h-[400px]">
          {messages.map((message, index) => <div key={index} className={`flex mb-4 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex max-w-[80%] ${message.type === 'user' ? 'bg-blue-600 text-white rounded-tl-lg rounded-tr-lg rounded-bl-lg' : 'bg-gray-100 text-gray-800 rounded-tl-lg rounded-tr-lg rounded-br-lg'} p-3`}>
                <div className="mr-2 mt-1">
                  {message.type === 'user' ? <UserIcon size={16} className={message.type === 'user' ? 'text-white' : 'text-gray-600'} /> : <BotIcon size={16} className="text-blue-600" />}
                </div>
                <div>
                  <div>{message.text}</div>
                  {message.image && <div className="mt-2">
                      <img src={message.image} alt="Uploaded symptom" className="max-w-full rounded-md mt-2 max-h-48 object-contain" />
                    </div>}
                </div>
              </div>
            </div>)}
          {isProcessing && <div className="flex justify-start mb-4">
              <div className="bg-gray-100 text-gray-800 rounded-lg p-3 flex items-center">
                <BotIcon size={16} className="text-blue-600 mr-2" />
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{
                animationDelay: '0.2s'
              }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{
                animationDelay: '0.4s'
              }}></div>
                </div>
              </div>
            </div>}
          {/* Recommendation buttons */}
          {showConsultButton && aiRecommendation && <div className="flex justify-start mb-4">
              <div className="bg-blue-50 border border-blue-200 text-gray-800 rounded-lg p-4 w-full">
                <p className="font-medium mb-3">
                  {getTranslatedText('basedonSymptoms')}
                </p>
                {aiRecommendation === 'emergency' && <button className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-md flex items-center justify-center mb-2" onClick={() => alert('Contacting emergency services...')}>
                    <AlertCircleIcon size={18} className="mr-2" />
                    {getTranslatedText('emergencyServices')}
                  </button>}
                {(aiRecommendation === 'consult-doctor' || aiRecommendation === 'emergency') && <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md flex items-center justify-center mb-2" onClick={handleConsultDoctor}>
                    <VideoIcon size={18} className="mr-2" />
                    {getTranslatedText('consultDoctor')}
                    <ArrowRightIcon size={16} className="ml-2" />
                  </button>}
                {aiRecommendation === 'self-care' && <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md flex items-center justify-center" onClick={() => alert('Showing self-care instructions...')}>
                    <HeartIcon size={18} className="mr-2" />
                    {getTranslatedText('selfCare')}
                  </button>}
              </div>
            </div>}
          <div ref={messagesEndRef} />
        </div>
        {/* Preview image */}
        {previewImage && <div className="px-3 pt-2">
            <div className="relative inline-block">
              <img src={previewImage} alt="Preview" className="h-20 w-auto rounded-md object-cover" />
              <button onClick={removePreviewImage} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1" aria-label={getTranslatedText('removePhoto')}>
                <XIcon size={14} />
              </button>
            </div>
          </div>}
        <div className="border-t p-3 flex items-center">
          <button onClick={restartConversation} className="mr-2 text-gray-500 hover:text-gray-700" aria-label={getTranslatedText('restart')}>
            <RefreshCwIcon size={20} />
          </button>
          <button onClick={triggerImageUpload} className="mr-2 text-gray-500 hover:text-gray-700" aria-label={getTranslatedText('addPhoto')}>
            <ImageIcon size={20} />
          </button>
          <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" aria-label={getTranslatedText('uploadImage')} />
          <textarea value={inputValue} onChange={e => setInputValue(e.target.value)} onKeyPress={handleKeyPress} placeholder={getTranslatedText('placeholder')} className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" rows={1} />
          <button onClick={handleSendMessage} disabled={!inputValue.trim() && !previewImage || isProcessing} className={`ml-2 p-2 rounded-full ${!inputValue.trim() && !previewImage || isProcessing ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'}`} aria-label={getTranslatedText('send')}>
            <SendIcon size={18} />
          </button>
        </div>
      </div>
    </div>;
}
// Add missing HeartIcon for the self-care button
function HeartIcon(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={props.size || 24} height={props.size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>;
}