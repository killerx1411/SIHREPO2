import React from 'react';
import { WifiOffIcon } from 'lucide-react';
interface OfflineIndicatorProps {
  language: string;
}
export function OfflineIndicator({
  language
}: OfflineIndicatorProps) {
  const getMessage = () => {
    switch (language) {
      case 'hindi':
        return 'आप ऑफलाइन हैं। कुछ सुविधाएँ सीमित हो सकती हैं।';
      case 'punjabi':
        return 'ਤੁਸੀਂ ਆਫਲਾਈਨ ਹੋ। ਕੁਝ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਸੀਮਿਤ ਹੋ ਸਕਦੀਆਂ ਹਨ।';
      default:
        return 'You are offline. Some features may be limited.';
    }
  };
  return <div className="bg-amber-500 text-white px-4 py-2 flex items-center justify-center">
      <WifiOffIcon size={18} className="mr-2" />
      <p>{getMessage()}</p>
    </div>;
}