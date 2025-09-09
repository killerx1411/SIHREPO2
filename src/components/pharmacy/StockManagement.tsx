import React, { useState } from 'react';
import { SearchIcon, CheckCircleIcon, AlertCircleIcon, XCircleIcon, EditIcon, SaveIcon, XIcon, FilterIcon, PackageIcon, ArrowUpDownIcon, RefreshCwIcon } from 'lucide-react';
import { useData } from '../../context/DataContext';
interface StockManagementProps {
  language: string;
  isOnline: boolean;
}
export function StockManagement({
  language,
  isOnline
}: StockManagementProps) {
  const {
    medicines,
    pharmacies,
    updateMedicineStock,
    loading
  } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'stock'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [editingMedicine, setEditingMedicine] = useState<string | null>(null);
  const [editingStock, setEditingStock] = useState<number>(0);
  const getTranslatedText = (key: string) => {
    const translations: Record<string, Record<string, string>> = {
      title: {
        english: 'Stock Management',
        hindi: 'स्टॉक प्रबंधन',
        punjabi: 'ਸਟਾਕ ਪ੍ਰਬੰਧਨ'
      },
      subtitle: {
        english: 'Update and monitor medicine availability in real-time',
        hindi: 'रीयल-टाइम में दवा उपलब्धता अपडेट और मॉनिटर करें',
        punjabi: 'ਰੀਅਲ-ਟਾਈਮ ਵਿੱਚ ਦਵਾਈ ਦੀ ਉਪਲਬਧਤਾ ਨੂੰ ਅੱਪਡੇਟ ਅਤੇ ਮਾਨੀਟਰ ਕਰੋ'
      },
      search: {
        english: 'Search medicines...',
        hindi: 'दवाइयां खोजें...',
        punjabi: 'ਦਵਾਈਆਂ ਖੋਜੋ...'
      },
      allCategories: {
        english: 'All Categories',
        hindi: 'सभी श्रेणियां',
        punjabi: 'ਸਾਰੀਆਂ ਸ਼੍ਰੇਣੀਆਂ'
      },
      name: {
        english: 'Medicine Name',
        hindi: 'दवा का नाम',
        punjabi: 'ਦਵਾਈ ਦਾ ਨਾਮ'
      },
      category: {
        english: 'Category',
        hindi: 'श्रेणी',
        punjabi: 'ਸ਼੍ਰੇਣੀ'
      },
      stock: {
        english: 'Current Stock',
        hindi: 'वर्तमान स्टॉक',
        punjabi: 'ਮੌਜੂਦਾ ਸਟਾਕ'
      },
      status: {
        english: 'Status',
        hindi: 'स्थिति',
        punjabi: 'ਸਥਿਤੀ'
      },
      actions: {
        english: 'Actions',
        hindi: 'कार्रवाई',
        punjabi: 'ਕਾਰਵਾਈਆਂ'
      },
      inStock: {
        english: 'In Stock',
        hindi: 'स्टॉक में',
        punjabi: 'ਸਟਾਕ ਵਿੱਚ'
      },
      lowStock: {
        english: 'Low Stock',
        hindi: 'कम स्टॉक',
        punjabi: 'ਘੱਟ ਸਟਾਕ'
      },
      outOfStock: {
        english: 'Out of Stock',
        hindi: 'स्टॉक ख़त्म',
        punjabi: 'ਸਟਾਕ ਖਤਮ'
      },
      edit: {
        english: 'Edit',
        hindi: 'संपादित करें',
        punjabi: 'ਸੰਪਾਦਿਤ ਕਰੋ'
      },
      save: {
        english: 'Save',
        hindi: 'सहेजें',
        punjabi: 'ਸੰਭਾਲੋ'
      },
      cancel: {
        english: 'Cancel',
        hindi: 'रद्द करें',
        punjabi: 'ਰੱਦ ਕਰੋ'
      },
      filter: {
        english: 'Filter',
        hindi: 'फ़िल्टर',
        punjabi: 'ਫਿਲਟਰ'
      },
      sort: {
        english: 'Sort',
        hindi: 'क्रमबद्ध करें',
        punjabi: 'ਕ੍ਰਮਬੱਧ ਕਰੋ'
      },
      offline: {
        english: 'You are currently offline. Changes will be saved when you reconnect.',
        hindi: 'आप वर्तमान में ऑफलाइन हैं। परिवर्तन तब सहेजे जाएंगे जब आप फिर से कनेक्ट करेंगे।',
        punjabi: 'ਤੁਸੀਂ ਇਸ ਸਮੇਂ ਆਫਲਾਈਨ ਹੋ। ਤਬਦੀਲੀਆਂ ਨੂੰ ਉਦੋਂ ਸੰਭਾਲਿਆ ਜਾਵੇਗਾ ਜਦੋਂ ਤੁਸੀਂ ਦੁਬਾਰਾ ਕਨੈਕਟ ਕਰੋਗੇ।'
      },
      loading: {
        english: 'Loading stock data...',
        hindi: 'स्टॉक डेटा लोड हो रहा है...',
        punjabi: 'ਸਟਾਕ ਡਾਟਾ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...'
      },
      refresh: {
        english: 'Refresh',
        hindi: 'रीफ्रेश',
        punjabi: 'ਰਿਫਰੈਸ਼'
      },
      lastUpdated: {
        english: 'Last updated:',
        hindi: 'आखिरी अपडेट:',
        punjabi: 'ਆਖਰੀ ਅਪਡੇਟ:'
      }
    };
    return translations[key]?.[language] || translations[key]?.['english'];
  };
  // Get unique categories from medicines
  const categories = ['all', ...new Set(medicines.map(med => med.category))];
  // Get the pharmacy data (using first pharmacy for demo purposes)
  const pharmacy = pharmacies[0];
  // Filter and sort medicines
  const filteredMedicines = medicines.filter(medicine => {
    const matchesSearch = medicine.name.toLowerCase().includes(searchQuery.toLowerCase()) || medicine.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || medicine.category === categoryFilter;
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    if (sortBy === 'name') {
      return sortOrder === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
    } else {
      const stockA = a.stock || 0;
      const stockB = b.stock || 0;
      return sortOrder === 'asc' ? stockA - stockB : stockB - stockA;
    }
  });
  const handleSort = (field: 'name' | 'stock') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };
  const handleEditStock = (medicineId: string, currentStock: number) => {
    setEditingMedicine(medicineId);
    setEditingStock(currentStock);
  };
  const handleSaveStock = (medicineId: string) => {
    // Determine stock status based on quantity
    let status: 'inStock' | 'lowStock' | 'outOfStock' = 'inStock';
    if (editingStock <= 0) {
      status = 'outOfStock';
    } else if (editingStock < 10) {
      status = 'lowStock';
    }
    // Update stock in data context
    updateMedicineStock(medicineId, pharmacy.id, status);
    // Exit edit mode
    setEditingMedicine(null);
  };
  const getStockStatus = (medicineId: string): 'inStock' | 'lowStock' | 'outOfStock' => {
    return pharmacy?.medicines[medicineId] || 'outOfStock';
  };
  const getStatusIcon = (status: 'inStock' | 'lowStock' | 'outOfStock') => {
    switch (status) {
      case 'inStock':
        return <CheckCircleIcon size={18} className="text-green-500" />;
      case 'lowStock':
        return <AlertCircleIcon size={18} className="text-amber-500" />;
      case 'outOfStock':
        return <XCircleIcon size={18} className="text-red-500" />;
    }
  };
  const getStatusClass = (status: 'inStock' | 'lowStock' | 'outOfStock') => {
    switch (status) {
      case 'inStock':
        return 'bg-green-100 text-green-800';
      case 'lowStock':
        return 'bg-amber-100 text-amber-800';
      case 'outOfStock':
        return 'bg-red-100 text-red-800';
    }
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
          {/* Category Filter */}
          <div className="relative">
            <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} className="appearance-none bg-white rounded-lg shadow-md py-3 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="all">{getTranslatedText('allCategories')}</option>
              {categories.filter(cat => cat !== 'all').map(category => <option key={category} value={category}>
                    {category}
                  </option>)}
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
          {/* Refresh Button */}
          <button className="bg-blue-600 text-white rounded-lg shadow-md py-3 px-4 flex items-center justify-center hover:bg-blue-700 transition-colors" onClick={() => {
          // This would trigger a refresh of stock data in a real application
          // For demo purposes, we'll just show an alert
          alert('Stock data refreshed');
        }}>
            <RefreshCwIcon size={18} className="mr-2" />
            {getTranslatedText('refresh')}
          </button>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-4 border-b flex justify-between items-center">
          <h3 className="font-medium text-gray-800">
            {pharmacy?.name || 'Pharmacy'}
          </h3>
          <span className="text-sm text-gray-500">
            {getTranslatedText('lastUpdated')} {new Date().toLocaleTimeString()}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <button className="flex items-center" onClick={() => handleSort('name')}>
                    {getTranslatedText('name')}
                    {sortBy === 'name' && <ArrowUpDownIcon size={16} className="ml-1" />}
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {getTranslatedText('category')}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <button className="flex items-center" onClick={() => handleSort('stock')}>
                    {getTranslatedText('stock')}
                    {sortBy === 'stock' && <ArrowUpDownIcon size={16} className="ml-1" />}
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {getTranslatedText('status')}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {getTranslatedText('actions')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredMedicines.map(medicine => {
              const status = getStockStatus(medicine.id);
              return <tr key={medicine.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <PackageIcon size={18} className="text-blue-500 mr-2" />
                        <div>
                          <div className="font-medium text-gray-800">
                            {medicine.name}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {medicine.category}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {editingMedicine === medicine.id ? <input type="number" min="0" value={editingStock} onChange={e => setEditingStock(parseInt(e.target.value) || 0)} className="w-20 border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500" /> : <span className="text-sm text-gray-600">
                          {medicine.stock || 0} units
                        </span>}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusClass(status)}`}>
                        {getStatusIcon(status)}
                        <span className="ml-1">
                          {getTranslatedText(status)}
                        </span>
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {editingMedicine === medicine.id ? <div className="flex space-x-2">
                          <button onClick={() => handleSaveStock(medicine.id)} className="text-blue-600 hover:text-blue-800" aria-label={getTranslatedText('save')}>
                            <SaveIcon size={18} />
                          </button>
                          <button onClick={() => setEditingMedicine(null)} className="text-gray-600 hover:text-gray-800" aria-label={getTranslatedText('cancel')}>
                            <XIcon size={18} />
                          </button>
                        </div> : <button onClick={() => handleEditStock(medicine.id, medicine.stock || 0)} className="text-blue-600 hover:text-blue-800" aria-label={getTranslatedText('edit')}>
                          <EditIcon size={18} />
                        </button>}
                    </td>
                  </tr>;
            })}
              {filteredMedicines.length === 0 && <tr>
                  <td colSpan={5} className="px-6 py-4 text-center text-gray-500">
                    No medicines found matching your criteria
                  </td>
                </tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>;
}