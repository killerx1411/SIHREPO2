import React, { useEffect, useState, createContext, useContext } from 'react';
// Define types for our data
type Medicine = {
  id: string;
  name: string;
  category: string;
  description?: string;
  price?: number;
  stock?: number;
  manufacturer?: string;
};
type Pharmacy = {
  id: string;
  name: string;
  address: string;
  contact: string;
  distance?: string;
  medicines: Record<string, 'inStock' | 'lowStock' | 'outOfStock'>;
};
type MedicineRequest = {
  id: string;
  medicine: string;
  quantity: number;
  requestedBy: string;
  status: 'pending' | 'approved' | 'rejected' | 'delivered';
  requestDate: string;
  hospital?: string;
  urgency?: 'low' | 'medium' | 'high';
};
type SupplyChainItem = {
  id: string;
  supplier: string;
  medicines: string[];
  status: 'ordered' | 'shipped' | 'delivered';
  estimatedDelivery: string;
  trackingNumber?: string;
};
type DemandAlert = {
  id: string;
  medicine: string;
  location: string;
  demandIncrease: string;
  date: string;
  priority: 'low' | 'medium' | 'high';
};
type DataContextType = {
  medicines: Medicine[];
  pharmacies: Pharmacy[];
  medicineRequests: MedicineRequest[];
  supplyChain: SupplyChainItem[];
  demandAlerts: DemandAlert[];
  loading: boolean;
  error: string | null;
  updateMedicineStock: (medicineId: string, pharmacyId: string, status: 'inStock' | 'lowStock' | 'outOfStock') => void;
  updateMedicineRequest: (requestId: string, status: 'pending' | 'approved' | 'rejected' | 'delivered') => void;
  addMedicineRequest: (request: Omit<MedicineRequest, 'id'>) => void;
};
// Create the context
const DataContext = createContext<DataContextType | undefined>(undefined);
// Mock data generator functions
const generateMedicines = (language: string): Medicine[] => {
  const baseNames = [{
    en: 'Metformin 500mg',
    hi: 'मेटफॉर्मिन 500mg',
    pa: 'ਮੇਟਫੋਰਮਿਨ 500mg',
    cat: 'Diabetes'
  }, {
    en: 'Amlodipine 5mg',
    hi: 'एम्लोडिपिन 5mg',
    pa: 'ਐਮਲੋਡੀਪੀਨ 5mg',
    cat: 'Blood Pressure'
  }, {
    en: 'Insulin Glargine',
    hi: 'इंसुलिन ग्लारजिन',
    pa: 'ਇਨਸੁਲਿਨ ਗਲਾਰਜਿਨ',
    cat: 'Diabetes'
  }, {
    en: 'Paracetamol 500mg',
    hi: 'पैरासिटामोल 500mg',
    pa: 'ਪੈਰਾਸੀਟਾਮੋਲ 500mg',
    cat: 'Pain Relief'
  }, {
    en: 'Atorvastatin 10mg',
    hi: 'एटोरवास्टेटिन 10mg',
    pa: 'ਐਟੋਰਵਾਸਟੇਟਿਨ 10mg',
    cat: 'Cholesterol'
  }, {
    en: 'Losartan 50mg',
    hi: 'लोसार्टन 50mg',
    pa: 'ਲੋਸਾਰਟਨ 50mg',
    cat: 'Blood Pressure'
  }, {
    en: 'Omeprazole 20mg',
    hi: 'ओमेप्राजोल 20mg',
    pa: 'ਓਮੇਪ੍ਰਾਜ਼ੋਲ 20mg',
    cat: 'Acid Reflux'
  }];
  const categoryTranslations = {
    Diabetes: {
      en: 'Diabetes',
      hi: 'मधुमेह',
      pa: 'ਸ਼ੂਗਰ'
    },
    'Blood Pressure': {
      en: 'Blood Pressure',
      hi: 'रक्तचाप',
      pa: 'ਬਲੱਡ ਪ੍ਰੈਸ਼ਰ'
    },
    'Pain Relief': {
      en: 'Pain Relief',
      hi: 'दर्द निवारक',
      pa: 'ਦਰਦ ਨਿਵਾਰਕ'
    },
    Cholesterol: {
      en: 'Cholesterol',
      hi: 'कोलेस्ट्रॉल',
      pa: 'ਕੋਲੇਸਟ੍ਰੋਲ'
    },
    'Acid Reflux': {
      en: 'Acid Reflux',
      hi: 'एसिड रिफ्लक्स',
      pa: 'ਐਸਿਡ ਰਿਫਲਕਸ'
    }
  };
  const lang = language === 'hindi' ? 'hi' : language === 'punjabi' ? 'pa' : 'en';
  return baseNames.map((item, index) => ({
    id: `med-${index + 1}`,
    name: item[lang as keyof typeof item],
    category: categoryTranslations[item.cat as keyof typeof categoryTranslations][lang],
    stock: Math.floor(Math.random() * 100),
    price: Math.floor(Math.random() * 500) + 50
  }));
};
const generatePharmacies = (language: string): Pharmacy[] => {
  const baseNames = [{
    en: 'City Medical Store',
    hi: 'सिटी मेडिकल स्टोर',
    pa: 'ਸਿਟੀ ਮੈਡੀਕਲ ਸਟੋਰ',
    distance: '0.8'
  }, {
    en: 'Sangrur Pharmacy',
    hi: 'संगरूर फार्मेसी',
    pa: 'ਸੰਗਰੂਰ ਫਾਰਮੇਸੀ',
    distance: '1.5'
  }, {
    en: 'Village Health Center',
    hi: 'गाँव स्वास्थ्य केंद्र',
    pa: 'ਪਿੰਡ ਸਿਹਤ ਕੇਂਦਰ',
    distance: '2.3'
  }];
  const lang = language === 'hindi' ? 'hi' : language === 'punjabi' ? 'pa' : 'en';
  return baseNames.map((item, index) => {
    const medicineStock: Record<string, 'inStock' | 'lowStock' | 'outOfStock'> = {};
    // Generate random stock status for each medicine
    for (let i = 1; i <= 7; i++) {
      const statuses = ['inStock', 'lowStock', 'outOfStock'];
      medicineStock[`med-${i}`] = statuses[Math.floor(Math.random() * statuses.length)] as 'inStock' | 'lowStock' | 'outOfStock';
    }
    return {
      id: `pharm-${index + 1}`,
      name: item[lang as keyof typeof item],
      address: `${Math.floor(Math.random() * 100) + 1} Main Street, Sangrur, Punjab`,
      contact: `+91 ${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      distance: item.distance,
      medicines: medicineStock
    };
  });
};
const generateMedicineRequests = (language: string): MedicineRequest[] => {
  const hospitals = [{
    en: 'Sangrur General Hospital',
    hi: 'संगरूर जनरल अस्पताल',
    pa: 'ਸੰਗਰੂਰ ਜਨਰਲ ਹਸਪਤਾਲ'
  }, {
    en: 'Punjab Medical Center',
    hi: 'पंजाब मेडिकल सेंटर',
    pa: 'ਪੰਜਾਬ ਮੈਡੀਕਲ ਸੈਂਟਰ'
  }, {
    en: 'Rural Health Clinic',
    hi: 'ग्रामीण स्वास्थ्य क्लिनिक',
    pa: 'ਪੇਂਡੂ ਸਿਹਤ ਕਲੀਨਿਕ'
  }];
  const medicineNames = [{
    en: 'Metformin 500mg',
    hi: 'मेटफॉर्मिन 500mg',
    pa: 'ਮੇਟਫੋਰਮਿਨ 500mg'
  }, {
    en: 'Insulin Glargine',
    hi: 'इंसुलिन ग्लारजिन',
    pa: 'ਇਨਸੁਲਿਨ ਗਲਾਰਜਿਨ'
  }, {
    en: 'Amlodipine 5mg',
    hi: 'एम्लोडिपिन 5mg',
    pa: 'ਐਮਲੋਡੀਪੀਨ 5mg'
  }, {
    en: 'Paracetamol 500mg',
    hi: 'पैरासिटामोल 500mg',
    pa: 'ਪੈਰਾਸੀਟਾਮੋਲ 500mg'
  }];
  const lang = language === 'hindi' ? 'hi' : language === 'punjabi' ? 'pa' : 'en';
  const requests: MedicineRequest[] = [];
  for (let i = 0; i < 8; i++) {
    const requestDate = new Date();
    requestDate.setDate(requestDate.getDate() - Math.floor(Math.random() * 10));
    const hospital = hospitals[Math.floor(Math.random() * hospitals.length)];
    const medicine = medicineNames[Math.floor(Math.random() * medicineNames.length)];
    const statuses = ['pending', 'approved', 'rejected', 'delivered'];
    const urgencies = ['low', 'medium', 'high'];
    requests.push({
      id: `req-${i + 1}`,
      medicine: medicine[lang as keyof typeof medicine],
      quantity: Math.floor(Math.random() * 50) + 10,
      requestedBy: hospital[lang as keyof typeof hospital],
      status: statuses[Math.floor(Math.random() * statuses.length)] as 'pending' | 'approved' | 'rejected' | 'delivered',
      requestDate: requestDate.toISOString().split('T')[0],
      hospital: hospital[lang as keyof typeof hospital],
      urgency: urgencies[Math.floor(Math.random() * urgencies.length)] as 'low' | 'medium' | 'high'
    });
  }
  return requests;
};
const generateSupplyChain = (language: string): SupplyChainItem[] => {
  const suppliers = [{
    en: 'National Pharmaceuticals',
    hi: 'नेशनल फार्मास्युटिकल्स',
    pa: 'ਨੈਸ਼ਨਲ ਫਾਰਮਾਸਿਊਟੀਕਲਜ਼'
  }, {
    en: 'Punjab Medical Supplies',
    hi: 'पंजाब मेडिकल सप्लाई',
    pa: 'ਪੰਜਾਬ ਮੈਡੀਕਲ ਸਪਲਾਈਜ਼'
  }, {
    en: 'Healthcare Distributors',
    hi: 'हेल्थकेयर डिस्ट्रीब्यूटर्स',
    pa: 'ਹੈਲਥਕੇਅਰ ਡਿਸਟ੍ਰੀਬਿਊਟਰਜ਼'
  }];
  const medicineNames = [{
    en: 'Metformin 500mg',
    hi: 'मेटफॉर्मिन 500mg',
    pa: 'ਮੇਟਫੋਰਮਿਨ 500mg'
  }, {
    en: 'Insulin Glargine',
    hi: 'इंसुलिन ग्लारजिन',
    pa: 'ਇਨਸੁਲਿਨ ਗਲਾਰਜਿਨ'
  }, {
    en: 'Amlodipine 5mg',
    hi: 'एम्लोडिपिन 5mg',
    pa: 'ਐਮਲੋਡੀਪੀਨ 5mg'
  }, {
    en: 'Paracetamol 500mg',
    hi: 'पैरासिटामोल 500mg',
    pa: 'ਪੈਰਾਸੀਟਾਮੋਲ 500mg'
  }];
  const lang = language === 'hindi' ? 'hi' : language === 'punjabi' ? 'pa' : 'en';
  const items: SupplyChainItem[] = [];
  for (let i = 0; i < 5; i++) {
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + Math.floor(Math.random() * 14) + 1);
    const supplier = suppliers[Math.floor(Math.random() * suppliers.length)];
    const statuses = ['ordered', 'shipped', 'delivered'];
    // Randomly select 1-3 medicines for this order
    const orderMedicines: string[] = [];
    const numMeds = Math.floor(Math.random() * 3) + 1;
    for (let j = 0; j < numMeds; j++) {
      const med = medicineNames[Math.floor(Math.random() * medicineNames.length)];
      orderMedicines.push(med[lang as keyof typeof med]);
    }
    items.push({
      id: `supply-${i + 1}`,
      supplier: supplier[lang as keyof typeof supplier],
      medicines: orderMedicines,
      status: statuses[Math.floor(Math.random() * statuses.length)] as 'ordered' | 'shipped' | 'delivered',
      estimatedDelivery: deliveryDate.toISOString().split('T')[0],
      trackingNumber: `TRK${Math.floor(Math.random() * 1000000)}`
    });
  }
  return items;
};
const generateDemandAlerts = (language: string): DemandAlert[] => {
  const locations = [{
    en: 'Sangrur District',
    hi: 'संगरूर जिला',
    pa: 'ਸੰਗਰੂਰ ਜ਼ਿਲ੍ਹਾ'
  }, {
    en: 'Patiala Region',
    hi: 'पटियाला क्षेत्र',
    pa: 'ਪਟਿਆਲਾ ਖੇਤਰ'
  }, {
    en: 'Ludhiana Area',
    hi: 'लुधियाना क्षेत्र',
    pa: 'ਲੁਧਿਆਣਾ ਖੇਤਰ'
  }];
  const medicineNames = [{
    en: 'Metformin 500mg',
    hi: 'मेटफॉर्मिन 500mg',
    pa: 'ਮੇਟਫੋਰਮਿਨ 500mg'
  }, {
    en: 'Insulin Glargine',
    hi: 'इंसुलिन ग्लारजिन',
    pa: 'ਇਨਸੁਲਿਨ ਗਲਾਰਜਿਨ'
  }, {
    en: 'Amlodipine 5mg',
    hi: 'एम्लोडिपिन 5mg',
    pa: 'ਐਮਲੋਡੀਪੀਨ 5mg'
  }, {
    en: 'Paracetamol 500mg',
    hi: 'पैरासिटामोल 500mg',
    pa: 'ਪੈਰਾਸੀਟਾਮੋਲ 500mg'
  }];
  const lang = language === 'hindi' ? 'hi' : language === 'punjabi' ? 'pa' : 'en';
  const alerts: DemandAlert[] = [];
  for (let i = 0; i < 5; i++) {
    const alertDate = new Date();
    alertDate.setDate(alertDate.getDate() - Math.floor(Math.random() * 5));
    const location = locations[Math.floor(Math.random() * locations.length)];
    const medicine = medicineNames[Math.floor(Math.random() * medicineNames.length)];
    const priorities = ['low', 'medium', 'high'];
    const increases = ['15%', '25%', '40%', '50%', '75%'];
    alerts.push({
      id: `alert-${i + 1}`,
      medicine: medicine[lang as keyof typeof medicine],
      location: location[lang as keyof typeof location],
      demandIncrease: increases[Math.floor(Math.random() * increases.length)],
      date: alertDate.toISOString().split('T')[0],
      priority: priorities[Math.floor(Math.random() * priorities.length)] as 'low' | 'medium' | 'high'
    });
  }
  return alerts;
};
export const DataProvider: React.FC<{
  children: React.ReactNode;
  language: string;
}> = ({
  children,
  language
}) => {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [pharmacies, setPharmacies] = useState<Pharmacy[]>([]);
  const [medicineRequests, setMedicineRequests] = useState<MedicineRequest[]>([]);
  const [supplyChain, setSupplyChain] = useState<SupplyChainItem[]>([]);
  const [demandAlerts, setDemandAlerts] = useState<DemandAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // Load data based on language
  useEffect(() => {
    setLoading(true);
    try {
      // Simulate API call delay
      setTimeout(() => {
        setMedicines(generateMedicines(language));
        setPharmacies(generatePharmacies(language));
        setMedicineRequests(generateMedicineRequests(language));
        setSupplyChain(generateSupplyChain(language));
        setDemandAlerts(generateDemandAlerts(language));
        setLoading(false);
      }, 800);
    } catch (err) {
      setError('Failed to load data');
      setLoading(false);
    }
  }, [language]);
  // Update medicine stock status
  const updateMedicineStock = (medicineId: string, pharmacyId: string, status: 'inStock' | 'lowStock' | 'outOfStock') => {
    setPharmacies(prevPharmacies => prevPharmacies.map(pharmacy => {
      if (pharmacy.id === pharmacyId) {
        return {
          ...pharmacy,
          medicines: {
            ...pharmacy.medicines,
            [medicineId]: status
          }
        };
      }
      return pharmacy;
    }));
  };
  // Update medicine request status
  const updateMedicineRequest = (requestId: string, status: 'pending' | 'approved' | 'rejected' | 'delivered') => {
    setMedicineRequests(prevRequests => prevRequests.map(request => {
      if (request.id === requestId) {
        return {
          ...request,
          status
        };
      }
      return request;
    }));
  };
  // Add new medicine request
  const addMedicineRequest = (request: Omit<MedicineRequest, 'id'>) => {
    const newRequest: MedicineRequest = {
      ...request,
      id: `req-${Date.now()}`
    };
    setMedicineRequests(prevRequests => [...prevRequests, newRequest]);
  };
  return <DataContext.Provider value={{
    medicines,
    pharmacies,
    medicineRequests,
    supplyChain,
    demandAlerts,
    loading,
    error,
    updateMedicineStock,
    updateMedicineRequest,
    addMedicineRequest
  }}>
      {children}
    </DataContext.Provider>;
};
export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};