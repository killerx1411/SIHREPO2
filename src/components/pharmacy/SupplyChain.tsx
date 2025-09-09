import React, { useState } from 'react';
import { TruckIcon, PackageIcon, SearchIcon, AlertCircleIcon, ArrowUpDownIcon, FilterIcon, MapPinIcon, CheckIcon, ClockIcon, BoxIcon, ExternalLinkIcon } from 'lucide-react';
import { useData } from '../../context/DataContext';
interface SupplyChainProps {
  language: string;
  isOnline: boolean;
}
export function SupplyChain({
  language,
  isOnline
}: SupplyChainProps) {
  const {
    supplyChain,
    loading
  } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'supplier'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedDelivery, setSelectedDelivery] = useState<string | null>(null);
  const getTranslatedText = (key: string) => {
    const translations: Record<string, Record<string, string>> = {
      title: {
        english: 'Supply Chain Status',
        hindi: 'आपूर्ति श्रृंखला स्थिति',
        punjabi: 'ਸਪਲਾਈ ਚੇਨ ਸਥਿਤੀ'
      },
      subtitle: {
        english: 'Track deliveries and pending orders',
        hindi: 'डिलीवरी और लंबित ऑर्डर ट्रैक करें',
        punjabi: 'ਡਿਲੀਵਰੀ ਅਤੇ ਬਕਾਇਆ ਆਰਡਰਾਂ ਨੂੰ ਟਰੈਕ ਕਰੋ'
      },
      search: {
        english: 'Search deliveries...',
        hindi: 'डिलीवरी खोजें...',
        punjabi: 'ਡਿਲੀਵਰੀ ਖੋਜੋ...'
      },
      allStatuses: {
        english: 'All Statuses',
        hindi: 'सभी स्थितियां',
        punjabi: 'ਸਾਰੀਆਂ ਸਥਿਤੀਆਂ'
      },
      ordered: {
        english: 'Ordered',
        hindi: 'ऑर्डर किया गया',
        punjabi: 'ਆਰਡਰ ਕੀਤਾ'
      },
      shipped: {
        english: 'Shipped',
        hindi: 'भेज दिया गया',
        punjabi: 'ਭੇਜਿਆ ਗਿਆ'
      },
      delivered: {
        english: 'Delivered',
        hindi: 'वितरित',
        punjabi: 'ਪਹੁੰਚਾਇਆ ਗਿਆ'
      },
      orderId: {
        english: 'Order ID',
        hindi: 'ऑर्डर आईडी',
        punjabi: 'ਆਰਡਰ ਆਈਡੀ'
      },
      supplier: {
        english: 'Supplier',
        hindi: 'आपूर्तिकर्ता',
        punjabi: 'ਸਪਲਾਇਰ'
      },
      medicines: {
        english: 'Medicines',
        hindi: 'दवाइयां',
        punjabi: 'ਦਵਾਈਆਂ'
      },
      status: {
        english: 'Status',
        hindi: 'स्थिति',
        punjabi: 'ਸਥਿਤੀ'
      },
      estimatedDelivery: {
        english: 'Est. Delivery',
        hindi: 'अनुमानित डिलीवरी',
        punjabi: 'ਅੰਦਾਜ਼ਨ ਡਿਲੀਵਰੀ'
      },
      actions: {
        english: 'Actions',
        hindi: 'कार्रवाई',
        punjabi: 'ਕਾਰਵਾਈਆਂ'
      },
      trackOrder: {
        english: 'Track Order',
        hindi: 'ऑर्डर ट्रैक करें',
        punjabi: 'ਆਰਡਰ ਟਰੈਕ ਕਰੋ'
      },
      viewDetails: {
        english: 'View Details',
        hindi: 'विवरण देखें',
        punjabi: 'ਵੇਰਵੇ ਵੇਖੋ'
      },
      close: {
        english: 'Close',
        hindi: 'बंद करें',
        punjabi: 'ਬੰਦ ਕਰੋ'
      },
      trackingNumber: {
        english: 'Tracking Number',
        hindi: 'ट्रैकिंग नंबर',
        punjabi: 'ਟਰੈਕਿੰਗ ਨੰਬਰ'
      },
      orderDetails: {
        english: 'Order Details',
        hindi: 'ऑर्डर विवरण',
        punjabi: 'ਆਰਡਰ ਵੇਰਵੇ'
      },
      currentLocation: {
        english: 'Current Location',
        hindi: 'वर्तमान स्थान',
        punjabi: 'ਮੌਜੂਦਾ ਸਥਾਨ'
      },
      deliveryStatus: {
        english: 'Delivery Status',
        hindi: 'डिलीवरी स्थिति',
        punjabi: 'ਡਿਲੀਵਰੀ ਸਥਿਤੀ'
      },
      offline: {
        english: 'You are currently offline. Some information may not be up to date.',
        hindi: 'आप वर्तमान में ऑफलाइन हैं। कुछ जानकारी अप टू डेट नहीं हो सकती है।',
        punjabi: 'ਤੁਸੀਂ ਇਸ ਸਮੇਂ ਆਫਲਾਈਨ ਹੋ। ਕੁਝ ਜਾਣਕਾਰੀ ਅੱਪ ਟੂ ਡੇਟ ਨਹੀਂ ਹੋ ਸਕਦੀ ਹੈ।'
      },
      loading: {
        english: 'Loading supply chain data...',
        hindi: 'आपूर्ति श्रृंखला डेटा लोड हो रहा है...',
        punjabi: 'ਸਪਲਾਈ ਚੇਨ ਡਾਟਾ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...'
      }
    };
    return translations[key]?.[language] || translations[key]?.['english'];
  };
  // Filter and sort supply chain items
  const filteredItems = supplyChain.filter(item => {
    const matchesSearch = item.supplier.toLowerCase().includes(searchQuery.toLowerCase()) || item.medicines.some(med => med.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  }).sort((a, b) => {
    if (sortBy === 'date') {
      const dateA = new Date(a.estimatedDelivery).getTime();
      const dateB = new Date(b.estimatedDelivery).getTime();
      return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    } else {
      return sortOrder === 'asc' ? a.supplier.localeCompare(b.supplier) : b.supplier.localeCompare(a.supplier);
    }
  });
  const handleSort = (field: 'date' | 'supplier') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ordered':
        return <ClockIcon size={18} className="text-blue-500" />;
      case 'shipped':
        return <TruckIcon size={18} className="text-amber-500" />;
      case 'delivered':
        return <CheckIcon size={18} className="text-green-500" />;
    }
  };
  const getStatusClass = (status: string) => {
    switch (status) {
      case 'ordered':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-amber-100 text-amber-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
    }
  };
  const getSelectedDelivery = () => {
    return supplyChain.find(item => item.id === selectedDelivery);
  };
  if (loading) {
    return <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">{getTranslatedText('loading')}</p>
        </div>
      </div>;
  }
  return <div className="container mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {getTranslatedText('title')}
        </h2>
        <p className="text-gray-600">{getTranslatedText('subtitle')}</p>
      </div>
      {!isOnline && <div className="mb-4 bg-amber-50 border border-amber-200 rounded-lg p-3 text-amber-800 flex items-center">
          <AlertCircleIcon size={20} className="mr-2 flex-shrink-0" />
          <p>{getTranslatedText('offline')}</p>
        </div>}
      <div className="flex flex-col md:flex-row justify-between mb-6 gap-4">
        {/* Search */}
        <div className="relative flex-grow max-w-md">
          <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder={getTranslatedText('search')} className="w-full bg-white rounded-lg shadow-md py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon size={18} className="text-gray-400" />
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Status Filter */}
          <div className="relative">
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="appearance-none bg-white rounded-lg shadow-md py-3 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="all">{getTranslatedText('allStatuses')}</option>
              <option value="ordered">{getTranslatedText('ordered')}</option>
              <option value="shipped">{getTranslatedText('shipped')}</option>
              <option value="delivered">
                {getTranslatedText('delivered')}
              </option>
            </select>
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FilterIcon size={18} className="text-gray-400" />
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-4 border-b">
          <h3 className="font-medium text-gray-800">
            {getTranslatedText('title')}
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {getTranslatedText('orderId')}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <button className="flex items-center" onClick={() => handleSort('supplier')}>
                    {getTranslatedText('supplier')}
                    {sortBy === 'supplier' && <ArrowUpDownIcon size={16} className="ml-1" />}
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {getTranslatedText('medicines')}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {getTranslatedText('status')}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <button className="flex items-center" onClick={() => handleSort('date')}>
                    {getTranslatedText('estimatedDelivery')}
                    {sortBy === 'date' && <ArrowUpDownIcon size={16} className="ml-1" />}
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {getTranslatedText('actions')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredItems.map(item => <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {item.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-800">
                      {item.supplier}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {item.medicines.map((med, index) => <span key={index} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                          <PackageIcon size={12} className="mr-1" />
                          {med}
                        </span>)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusClass(item.status)}`}>
                      {getStatusIcon(item.status)}
                      <span className="ml-1">
                        {getTranslatedText(item.status)}
                      </span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {item.estimatedDelivery}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <button onClick={() => setSelectedDelivery(item.id)} className="text-blue-600 hover:text-blue-800" aria-label={getTranslatedText('viewDetails')}>
                      <ExternalLinkIcon size={18} />
                    </button>
                  </td>
                </tr>)}
              {filteredItems.length === 0 && <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                    No supply chain items found matching your criteria
                  </td>
                </tr>}
            </tbody>
          </table>
        </div>
      </div>
      {/* Delivery Details Modal */}
      {selectedDelivery && <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-lg">
            <div className="p-4 border-b flex justify-between items-center">
              <h3 className="font-medium text-gray-800">
                {getTranslatedText('orderDetails')}
              </h3>
              <button onClick={() => setSelectedDelivery(null)} className="text-gray-500 hover:text-gray-700">
                <XIcon size={20} />
              </button>
            </div>
            <div className="p-6">
              {getSelectedDelivery() && <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">
                      {getTranslatedText('orderId')}:
                    </span>
                    <span className="font-medium">
                      {getSelectedDelivery()?.id}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">
                      {getTranslatedText('supplier')}:
                    </span>
                    <span className="font-medium">
                      {getSelectedDelivery()?.supplier}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">
                      {getTranslatedText('status')}:
                    </span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusClass(getSelectedDelivery()?.status || '')}`}>
                      {getStatusIcon(getSelectedDelivery()?.status || '')}
                      <span className="ml-1">
                        {getTranslatedText(getSelectedDelivery()?.status || '')}
                      </span>
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">
                      {getTranslatedText('estimatedDelivery')}:
                    </span>
                    <span className="font-medium">
                      {getSelectedDelivery()?.estimatedDelivery}
                    </span>
                  </div>
                  {getSelectedDelivery()?.trackingNumber && <div className="flex justify-between items-center">
                      <span className="text-gray-600">
                        {getTranslatedText('trackingNumber')}:
                      </span>
                      <span className="font-medium">
                        {getSelectedDelivery()?.trackingNumber}
                      </span>
                    </div>}
                  <div className="border-t pt-4">
                    <h4 className="font-medium text-gray-800 mb-3">
                      {getTranslatedText('medicines')}
                    </h4>
                    <div className="space-y-2">
                      {getSelectedDelivery()?.medicines.map((med, index) => <div key={index} className="flex items-center bg-gray-50 p-2 rounded-md">
                          <PackageIcon size={16} className="text-blue-500 mr-2" />
                          <span>{med}</span>
                        </div>)}
                    </div>
                  </div>
                  {getSelectedDelivery()?.status === 'shipped' && <div className="border-t pt-4">
                      <h4 className="font-medium text-gray-800 mb-3">
                        {getTranslatedText('currentLocation')}
                      </h4>
                      <div className="bg-gray-50 p-4 rounded-md flex items-start">
                        <MapPinIcon size={20} className="text-red-500 mr-2 flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="font-medium">
                            {language === 'english' ? 'In Transit - Ludhiana Distribution Center' : language === 'hindi' ? 'परिवहन में - लुधियाना वितरण केंद्र' : 'ਟ੍ਰਾਂਜ਼ਿਟ ਵਿੱਚ - ਲੁਧਿਆਣਾ ਵੰਡ ਕੇਂਦਰ'}
                          </div>
                          <div className="text-sm text-gray-600 mt-1">
                            {language === 'english' ? 'Expected at your location tomorrow' : language === 'hindi' ? 'कल आपके स्थान पर पहुंचने की उम्मीद है' : 'ਕੱਲ੍ਹ ਤੁਹਾਡੇ ਸਥਾਨ ਤੇ ਪਹੁੰਚਣ ਦੀ ਉਮੀਦ ਹੈ'}
                          </div>
                        </div>
                      </div>
                    </div>}
                </div>}
              <div className="mt-6 flex justify-end">
                <button onClick={() => setSelectedDelivery(null)} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  {getTranslatedText('close')}
                </button>
              </div>
            </div>
          </div>
        </div>}
    </div>;
}