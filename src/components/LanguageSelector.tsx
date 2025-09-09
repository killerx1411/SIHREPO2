import React, { useState } from 'react';
import { GlobeIcon } from 'lucide-react';
interface LanguageSelectorProps {
  currentLanguage: string;
  setCurrentLanguage: (language: string) => void;
}
export function LanguageSelector({
  currentLanguage,
  setCurrentLanguage
}: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const languages = [{
    id: 'english',
    label: 'English'
  }, {
    id: 'hindi',
    label: 'हिंदी'
  }, {
    id: 'punjabi',
    label: 'ਪੰਜਾਬੀ'
  }];
  return <div className="relative">
      <button className="flex items-center bg-blue-800 hover:bg-blue-900 px-3 py-1.5 rounded-md" onClick={() => setIsOpen(!isOpen)}>
        <GlobeIcon size={16} className="mr-2" />
        <span>
          {languages.find(lang => lang.id === currentLanguage)?.label || 'English'}
        </span>
      </button>
      {isOpen && <div className="absolute right-0 mt-1 bg-white text-gray-800 shadow-lg rounded-md overflow-hidden z-10">
          {languages.map(language => <button key={language.id} className="block w-full text-left px-4 py-2 hover:bg-gray-100" onClick={() => {
        setCurrentLanguage(language.id);
        setIsOpen(false);
      }}>
              {language.label}
            </button>)}
        </div>}
    </div>;
}