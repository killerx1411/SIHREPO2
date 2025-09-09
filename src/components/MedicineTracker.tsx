import React, { useEffect, useState } from 'react';
import { SearchIcon, ShoppingCartIcon, PlusIcon, MinusIcon, TrashIcon, ClipboardIcon, MapPinIcon, CheckIcon, XIcon, ArrowRightIcon, CameraIcon, FilterIcon } from 'lucide-react';
interface MedicineTrackerProps {
  language: string;
  isOnline: boolean;
}
interface Medicine {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  prescriptionRequired: boolean;
  inStock: boolean;
}
interface CartItem {
  medicineId: string;
  name: string;
  price: number;
  quantity: number;
}
export function MedicineTracker({
  language,
  isOnline
}: MedicineTrackerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'search' | 'prescription' | 'cart'>('search');
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showPrescriptionUpload, setShowPrescriptionUpload] = useState(false);
  const [prescriptionImage, setPrescriptionImage] = useState<string | null>(null);
  const [prescriptionUploaded, setPrescriptionUploaded] = useState(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [selectedPharmacy, setSelectedPharmacy] = useState<string | null>(null);
  // Fetch medicines on component mount
  useEffect(() => {
    // In a real app, this would be an API call
    const mockMedicines: Medicine[] = [{
      id: '1',
      name: 'Paracetamol 500mg',
      category: 'Pain Relief',
      price: 25,
      description: 'Pain relief and fever reducer',
      prescriptionRequired: false,
      inStock: true
    }, {
      id: '2',
      name: 'Cetirizine 10mg',
      category: 'Allergy',
      price: 45,
      description: 'Antihistamine for allergies',
      prescriptionRequired: false,
      inStock: true
    }, {
      id: '3',
      name: 'Vitamin C 500mg',
      category: 'Vitamins',
      price: 120,
      description: 'Immune system support',
      prescriptionRequired: false,
      inStock: true
    }, {
      id: '4',
      name: 'Ibuprofen 400mg',
      category: 'Pain Relief',
      price: 35,
      description: 'Anti-inflammatory pain relief',
      prescriptionRequired: false,
      inStock: true
    }, {
      id: '5',
      name: 'Omeprazole 20mg',
      category: 'Digestive',
      price: 70,
      description: 'Acid reflux treatment',
      prescriptionRequired: true,
      inStock: true
    }, {
      id: '6',
      name: 'Multivitamin Tablets',
      category: 'Vitamins',
      price: 180,
      description: 'Complete vitamin supplement',
      prescriptionRequired: false,
      inStock: true
    }];
    setMedicines(mockMedicines);
  }, []);
  const getTranslatedText = (key: string) => {
    const translations: Record<string, Record<string, string>> = {
      title: {
        english: 'Medicine Finder',
        hindi: 'दवा खोजक',
        punjabi: 'ਦਵਾਈ ਲੱਭਣ ਵਾਲਾ'
      },
      search: {
        english: 'Search',
        hindi: 'खोज',
        punjabi: 'ਖੋਜ'
      },
      prescription: {
        english: 'Prescription',
        hindi: 'नुस्खा',
        punjabi: 'ਨੁਸਖਾ'
      },
      cart: {
        english: 'Cart',
        hindi: 'कार्ट',
        punjabi: 'ਕਾਰਟ'
      },
      searchPlaceholder: {
        english: 'Search for medicines...',
        hindi: 'दवाओं के लिए खोजें...',
        punjabi: 'ਦਵਾਈਆਂ ਲਈ ਖੋਜੋ...'
      },
      uploadPrescription: {
        english: 'Upload Prescription',
        hindi: 'नुस्खा अपलोड करें',
        punjabi: 'ਨੁਸਖਾ ਅਪਲੋਡ ਕਰੋ'
      },
      addToCart: {
        english: 'Add to Cart',
        hindi: 'कार्ट में जोड़ें',
        punjabi: 'ਕਾਰਟ ਵਿੱਚ ਪਾਓ'
      },
      inStock: {
        english: 'In Stock',
        hindi: 'स्टॉक में',
        punjabi: 'ਸਟਾਕ ਵਿੱਚ'
      },
      outOfStock: {
        english: 'Out of Stock',
        hindi: 'स्टॉक ख़त्म',
        punjabi: 'ਸਟਾਕ ਖਤਮ'
      },
      prescriptionRequired: {
        english: 'Prescription Required',
        hindi: 'नुस्खे की आवश्यकता है',
        punjabi: 'ਨੁਸਖੇ ਦੀ ਲੋੜ ਹੈ'
      },
      uploadImage: {
        english: 'Upload Image',
        hindi: 'छवि अपलोड करें',
        punjabi: 'ਚਿੱਤਰ ਅਪਲੋਡ ਕਰੋ'
      },
      takePhoto: {
        english: 'Take Photo',
        hindi: 'फोटो लें',
        punjabi: 'ਫੋਟੋ ਲਓ'
      },
      uploadPrescriptionDesc: {
        english: 'Upload your prescription to order medicines',
        hindi: 'दवाइयां ऑर्डर करने के लिए अपना नुस्खा अपलोड करें',
        punjabi: 'ਦਵਾਈਆं ਦਾ ਆਰਡਰ ਦੇਣ ਲਈ ਆਪਣਾ ਨੁਸਖਾ ਅਪਲੋਡ ਕਰੋ'
      },
      prescriptionUploaded: {
        english: 'Prescription Uploaded',
        hindi: 'नुस्खा अपलोड किया गया',
        punjabi: 'ਨੁਸਖਾ ਅਪਲੋਡ ਕੀਤਾ ਗਿਆ'
      },
      findPharmacy: {
        english: 'Find Pharmacy',
        hindi: 'फार्मेसी खोजें',
        punjabi: 'ਫਾਰਮੇਸੀ ਲੱਭੋ'
      },
      yourCart: {
        english: 'Your Cart',
        hindi: 'आपका कार्ट',
        punjabi: 'ਤੁਹਾਡਾ ਕਾਰਟ'
      },
      emptyCart: {
        english: 'Your cart is empty',
        hindi: 'आपका कार्ट खाली है',
        punjabi: 'ਤੁਹਾਡਾ ਕਾਰਟ ਖਾਲੀ ਹੈ'
      },
      total: {
        english: 'Total',
        hindi: 'कुल',
        punjabi: 'ਕੁੱਲ'
      },
      checkout: {
        english: 'Checkout',
        hindi: 'चेकआउट',
        punjabi: 'ਚੈਕਆਉਟ'
      },
      selectPharmacy: {
        english: 'Select Pharmacy',
        hindi: 'फार्मेसी चुनें',
        punjabi: 'ਫਾਰਮੇਸੀ ਚੁਣੋ'
      },
      pharmacyDistance: {
        english: 'Distance',
        hindi: 'दूरी',
        punjabi: 'ਦੂਰੀ'
      },
      placeOrder: {
        english: 'Place Order',
        hindi: 'ऑर्डर करें',
        punjabi: 'ਆਰਡਰ ਕਰੋ'
      },
      cancel: {
        english: 'Cancel',
        hindi: 'रद्द करें',
        punjabi: 'ਰੱਦ ਕਰੋ'
      },
      orderPlaced: {
        english: 'Order Placed Successfully',
        hindi: 'ऑर्डर सफलतापूर्वक किया गया',
        punjabi: 'ਆਰਡਰ ਸਫਲਤਾਪੂਰਵਕ ਕੀਤਾ ਗਿਆ'
      },
      orderConfirmation: {
        english: 'Your order has been placed. You can pick up your medicines from the selected pharmacy.',
        hindi: 'आपका ऑर्डर किया गया है। आप अपनी दवाएं चुनी गई फार्मेसी से ले सकते हैं।',
        punjabi: 'ਤੁਹਾਡਾ ਆਰਡਰ ਕੀਤਾ ਗਿਆ ਹੈ। ਤੁਸੀਂ ਆਪਣੀਆं ਦਵਾਈਆं ਚੁਣੀ ਗਈ ਫਾਰਮੇਸੀ ਤੋਂ ਲੈ ਸਕਦੇ ਹੋ।'
      },
      backToSearch: {
        english: 'Back to Search',
        hindi: 'खोज पर वापस जाएं',
        punjabi: 'ਖੋਜ ਤੇ ਵਾਪਸ ਜਾਓ'
      },
      medicinesFromPrescription: {
        english: 'Medicines from your prescription',
        hindi: 'आपके नुस्खे से दवाएं',
        punjabi: 'ਤੁਹਾਡੇ ਨੁਸਖੇ ਤੋਂ ਦਵਾਈਆं'
      }
    };
    return translations[key]?.[language] || translations[key]?.['english'];
  };
  const filteredMedicines = searchQuery ? medicines.filter(med => med.name.toLowerCase().includes(searchQuery.toLowerCase()) || med.category.toLowerCase().includes(searchQuery.toLowerCase())) : medicines;
  const addToCart = (medicine: Medicine) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.medicineId === medicine.id);
      if (existingItem) {
        return prevCart.map(item => item.medicineId === medicine.id ? {
          ...item,
          quantity: item.quantity + 1
        } : item);
      } else {
        return [...prevCart, {
          medicineId: medicine.id,
          name: medicine.name,
          price: medicine.price,
          quantity: 1
        }];
      }
    });
    // Show the cart tab after adding an item
    setActiveTab('cart');
  };
  const updateQuantity = (medicineId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      setCart(prevCart => prevCart.filter(item => item.medicineId !== medicineId));
    } else {
      setCart(prevCart => prevCart.map(item => item.medicineId === medicineId ? {
        ...item,
        quantity: newQuantity
      } : item));
    }
  };
  const removeFromCart = (medicineId: string) => {
    setCart(prevCart => prevCart.filter(item => item.medicineId !== medicineId));
  };
  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };
  const handlePrescriptionUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setPrescriptionImage(reader.result as string);
      setPrescriptionUploaded(true);
      // In a real app, this would send the prescription to the server for processing
      // For now, we'll simulate adding medicines from the prescription to the cart
      setTimeout(() => {
        // Add medicines from the mock prescription
        const prescriptionMedicines = [{
          id: '1',
          name: 'Paracetamol 500mg',
          category: 'Pain Relief',
          price: 25,
          description: 'Pain relief and fever reducer',
          prescriptionRequired: false,
          inStock: true
        }, {
          id: '2',
          name: 'Cetirizine 10mg',
          category: 'Allergy',
          price: 45,
          description: 'Antihistamine for allergies',
          prescriptionRequired: false,
          inStock: true
        }, {
          id: '3',
          name: 'Vitamin C 500mg',
          category: 'Vitamins',
          price: 120,
          description: 'Immune system support',
          prescriptionRequired: false,
          inStock: true
        }];
        prescriptionMedicines.forEach(medicine => {
          addToCart(medicine);
        });
      }, 1000);
    };
    reader.readAsDataURL(file);
  };
  const handleCheckout = () => {
    setShowCheckoutModal(true);
  };
  const handlePlaceOrder = () => {
    // In a real app, this would send the order to the server
    setShowCheckoutModal(false);
    setCart([]);
    // Show success message
    alert(getTranslatedText('orderPlaced'));
    setActiveTab('search');
  };
  const renderSearchTab = () => <div>
      <div className="relative mb-6">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <SearchIcon size={18} className="text-gray-400" />
        </div>
        <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-2.5" placeholder={getTranslatedText('searchPlaceholder')} />
        {searchQuery && <button className="absolute inset-y-0 right-0 flex items-center pr-3" onClick={() => setSearchQuery('')}>
            <XIcon size={18} className="text-gray-400" />
          </button>}
      </div>
      <div className="flex justify-between items-center mb-4">
        <div className="flex space-x-2">
          <button className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
            All
          </button>
          <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
            Pain Relief
          </button>
          <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
            Vitamins
          </button>
        </div>
        <button className="text-gray-500 hover:text-gray-700">
          <FilterIcon size={18} />
        </button>
      </div>
      {filteredMedicines.length > 0 ? <div className="grid grid-cols-1 gap-4">
          {filteredMedicines.map(medicine => <div key={medicine.id} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm flex justify-between">
              <div>
                <div className="flex items-center mb-1">
                  <h3 className="font-medium text-gray-900">{medicine.name}</h3>
                  {medicine.prescriptionRequired && <span className="bg-blue-100 text-blue-800 text-xs font-medium ml-2 px-2 py-0.5 rounded">
                      {getTranslatedText('prescriptionRequired')}
                    </span>}
                </div>
                <p className="text-sm text-gray-500 mb-2">
                  {medicine.category}
                </p>
                <p className="text-lg font-bold text-gray-900">
                  ₹{medicine.price}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {medicine.description}
                </p>
              </div>
              <div className="flex flex-col items-end justify-between">
                <span className={`text-xs font-medium px-2 py-0.5 rounded ${medicine.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {medicine.inStock ? getTranslatedText('inStock') : getTranslatedText('outOfStock')}
                </span>
                <button onClick={() => addToCart(medicine)} disabled={!medicine.inStock || medicine.prescriptionRequired && !prescriptionUploaded} className={`mt-2 flex items-center justify-center px-3 py-1.5 text-sm font-medium rounded-md ${!medicine.inStock || medicine.prescriptionRequired && !prescriptionUploaded ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                  <PlusIcon size={16} className="mr-1" />
                  {getTranslatedText('addToCart')}
                </button>
              </div>
            </div>)}
        </div> : <div className="text-center py-8">
          <p className="text-gray-500">
            No medicines found. Try a different search term.
          </p>
        </div>}
    </div>;
  const renderPrescriptionTab = () => <div>
      {!prescriptionUploaded ? <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
          <div className="mb-4">
            <div className="inline-flex items-center justify-center bg-blue-100 rounded-full p-3">
              <ClipboardIcon size={24} className="text-blue-600" />
            </div>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {getTranslatedText('uploadPrescription')}
          </h3>
          <p className="text-gray-500 mb-4">
            {getTranslatedText('uploadPrescriptionDesc')}
          </p>
          <div className="flex justify-center space-x-3">
            <label className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center">
              <input type="file" accept="image/*" onChange={handlePrescriptionUpload} className="hidden" />
              <CameraIcon size={18} className="mr-2" />
              {getTranslatedText('uploadImage')}
            </label>
          </div>
        </div> : <div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center mb-6">
            <div className="bg-green-100 rounded-full p-2 mr-3">
              <CheckIcon size={20} className="text-green-600" />
            </div>
            <div>
              <h3 className="font-medium text-green-800">
                {getTranslatedText('prescriptionUploaded')}
              </h3>
              <p className="text-green-600 text-sm">
                Your prescription has been processed
              </p>
            </div>
          </div>
          {prescriptionImage && <div className="mb-6">
              <img src={prescriptionImage} alt="Prescription" className="w-full h-auto max-h-64 object-contain rounded-lg border border-gray-200" />
            </div>}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-3">
              {getTranslatedText('medicinesFromPrescription')}
            </h3>
            <div className="space-y-3">
              {cart.map(item => <div key={item.medicineId} className="flex justify-between items-center bg-white border border-gray-200 rounded-lg p-3">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500">
                      ₹{item.price} × {item.quantity}
                    </p>
                  </div>
                  <div className="flex items-center">
                    <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-0.5 rounded mr-2">
                      {getTranslatedText('inStock')}
                    </span>
                    <button onClick={() => setActiveTab('cart')} className="text-blue-600 hover:text-blue-800">
                      <ArrowRightIcon size={16} />
                    </button>
                  </div>
                </div>)}
            </div>
          </div>
          <div className="mt-6">
            <button onClick={() => setActiveTab('cart')} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md flex items-center justify-center">
              <ShoppingCartIcon size={18} className="mr-2" />
              {getTranslatedText('checkout')}
            </button>
          </div>
        </div>}
    </div>;
  const renderCartTab = () => <div>
      <h3 className="text-lg font-medium text-gray-900 mb-4">
        {getTranslatedText('yourCart')}
      </h3>
      {cart.length > 0 ? <div>
          <div className="space-y-4 mb-6">
            {cart.map(item => <div key={item.medicineId} className="flex justify-between items-center bg-white border border-gray-200 rounded-lg p-3">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-500">₹{item.price}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <button onClick={() => updateQuantity(item.medicineId, item.quantity - 1)} className="bg-gray-200 hover:bg-gray-300 rounded-full p-1">
                    <MinusIcon size={16} />
                  </button>
                  <span className="w-6 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.medicineId, item.quantity + 1)} className="bg-gray-200 hover:bg-gray-300 rounded-full p-1">
                    <PlusIcon size={16} />
                  </button>
                  <button onClick={() => removeFromCart(item.medicineId)} className="ml-2 text-red-500 hover:text-red-700">
                    <TrashIcon size={16} />
                  </button>
                </div>
              </div>)}
          </div>
          <div className="border-t border-gray-200 pt-4 mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-500">Subtotal</span>
              <span>₹{getTotalPrice()}</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-500">Delivery Fee</span>
              <span>₹0</span>
            </div>
            <div className="flex justify-between items-center font-bold">
              <span>{getTranslatedText('total')}</span>
              <span>₹{getTotalPrice()}</span>
            </div>
          </div>
          <button onClick={handleCheckout} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-md flex items-center justify-center">
            <ShoppingCartIcon size={18} className="mr-2" />
            {getTranslatedText('checkout')}
          </button>
        </div> : <div className="text-center py-8">
          <div className="inline-flex items-center justify-center bg-gray-100 rounded-full p-3 mb-3">
            <ShoppingCartIcon size={24} className="text-gray-400" />
          </div>
          <p className="text-gray-500">{getTranslatedText('emptyCart')}</p>
          <button onClick={() => setActiveTab('search')} className="mt-4 text-blue-600 hover:text-blue-800">
            {getTranslatedText('backToSearch')}
          </button>
        </div>}
    </div>;
  const renderCheckoutModal = () => {
    const pharmacies = [{
      id: '1',
      name: 'City Medical Store',
      address: '123 Main Street, Sangrur',
      distance: '0.8 km'
    }, {
      id: '2',
      name: 'Health Pharmacy',
      address: '456 Park Avenue, Sangrur',
      distance: '1.5 km'
    }, {
      id: '3',
      name: 'Medicare Chemist',
      address: '789 Market Road, Sangrur',
      distance: '3.2 km'
    }];
    return <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              {getTranslatedText('selectPharmacy')}
            </h3>
            <div className="space-y-4 mb-6">
              {pharmacies.map(pharmacy => <div key={pharmacy.id} onClick={() => setSelectedPharmacy(pharmacy.id)} className={`border rounded-lg p-4 cursor-pointer ${selectedPharmacy === pharmacy.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-medium">{pharmacy.name}</h4>
                      <p className="text-sm text-gray-500 mt-1">
                        {pharmacy.address}
                      </p>
                    </div>
                    <div>
                      <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-0.5 rounded-full flex items-center">
                        <MapPinIcon size={12} className="mr-1" />
                        {pharmacy.distance}
                      </span>
                    </div>
                  </div>
                </div>)}
            </div>
            <div className="flex space-x-3">
              <button onClick={() => setShowCheckoutModal(false)} className="flex-1 border border-gray-300 text-gray-700 hover:bg-gray-100 py-2 px-4 rounded-md">
                {getTranslatedText('cancel')}
              </button>
              <button onClick={handlePlaceOrder} disabled={!selectedPharmacy} className={`flex-1 ${!selectedPharmacy ? 'bg-gray-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'} text-white py-2 px-4 rounded-md`}>
                {getTranslatedText('placeOrder')}
              </button>
            </div>
          </div>
        </div>
      </div>;
  };
  return <div className="container mx-auto max-w-2xl">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {getTranslatedText('title')}
        </h2>
      </div>
      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-6">
        <button onClick={() => setActiveTab('search')} className={`flex-1 py-2 px-4 text-center ${activeTab === 'search' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
          {getTranslatedText('search')}
        </button>
        <button onClick={() => setActiveTab('prescription')} className={`flex-1 py-2 px-4 text-center ${activeTab === 'prescription' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
          {getTranslatedText('prescription')}
        </button>
        <button onClick={() => setActiveTab('cart')} className={`flex-1 py-2 px-4 text-center relative ${activeTab === 'cart' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
          {getTranslatedText('cart')}
          {cart.length > 0 && <span className="absolute top-1 right-4 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {cart.length}
            </span>}
        </button>
      </div>
      {/* Tab content */}
      {activeTab === 'search' && renderSearchTab()}
      {activeTab === 'prescription' && renderPrescriptionTab()}
      {activeTab === 'cart' && renderCartTab()}
      {/* Checkout modal */}
      {showCheckoutModal && renderCheckoutModal()}
    </div>;
}