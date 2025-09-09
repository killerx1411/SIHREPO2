import React from 'react';
import { ShoppingBagIcon, TruckIcon, UsersIcon, PackageIcon, SearchIcon, PlusIcon, AlertOctagonIcon, UserIcon, CalendarIcon, BellIcon, CheckCircleIcon, ClipboardIcon, BarChart4Icon, PanelLeftIcon, ShieldIcon } from 'lucide-react';
interface PharmacyDashboardProps {
  setCurrentPage: (page: string) => void;
  language: string;
}
export function PharmacyDashboard({
  setCurrentPage,
  language
}: PharmacyDashboardProps) {
  const getTranslatedText = (key: string) => {
    const translations: Record<string, Record<string, string>> = {
      welcome: {
        english: 'Welcome, Sangrur Medical Store',
        hindi: 'स्वागत है, संगरूर मेडिकल स्टोर',
        punjabi: 'ਜੀ ਆਇਆਂ ਨੂੰ, ਸੰਗਰੂਰ ਮੈਡੀਕਲ ਸਟੋਰ'
      },
      subtitle: {
        english: 'Manage inventory and orders',
        hindi: 'इन्वेंटरी और ऑर्डर प्रबंधित करें',
        punjabi: 'ਇਨਵੈਂਟਰੀ ਅਤੇ ਆਰਡਰ ਦਾ ਪ੍ਰਬੰਧਨ ਕਰੋ'
      },
      inventory: {
        english: 'Inventory',
        hindi: 'इन्वेंटरी',
        punjabi: 'ਇਨਵੈਂਟਰੀ'
      },
      orders: {
        english: 'Orders',
        hindi: 'ऑर्डर',
        punjabi: 'ਆਰਡਰ'
      },
      customers: {
        english: 'Customers',
        hindi: 'ग्राहक',
        punjabi: 'ਗਾਹਕ'
      },
      deliveries: {
        english: 'Deliveries',
        hindi: 'डिलीवरी',
        punjabi: 'ਡਿਲੀਵਰੀ'
      },
      lowStock: {
        english: 'Low Stock Alert',
        hindi: 'कम स्टॉक अलर्ट',
        punjabi: 'ਘੱਟ ਸਟਾਕ ਅਲਰਟ'
      },
      outOfStock: {
        english: 'Out of Stock',
        hindi: 'स्टॉक ख़त्म',
        punjabi: 'ਸਟਾਕ ਖਤਮ'
      },
      recentOrders: {
        english: 'Recent Orders',
        hindi: 'हाल के ऑर्डर',
        punjabi: 'ਹਾਲੀਆ ਆਰਡਰ'
      },
      topSelling: {
        english: 'Top Selling Medicines',
        hindi: 'सबसे अधिक बिकने वाली दवाएं',
        punjabi: 'ਸਭ ਤੋਂ ਵੱਧ ਵਿਕਣ ਵਾਲੀਆਂ ਦਵਾਈਆਂ'
      },
      orderID: {
        english: 'Order ID',
        hindi: 'ऑर्डर आईडी',
        punjabi: 'ਆਰਡਰ ਆਈਡੀ'
      },
      customer: {
        english: 'Customer',
        hindi: 'ग्राहक',
        punjabi: 'ਗਾਹਕ'
      },
      date: {
        english: 'Date',
        hindi: 'तारीख',
        punjabi: 'ਤਾਰੀਖ'
      },
      amount: {
        english: 'Amount',
        hindi: 'राशि',
        punjabi: 'ਰਕਮ'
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
      searchMedicines: {
        english: 'Search medicines...',
        hindi: 'दवाइयां खोजें...',
        punjabi: 'ਦਵਾਈਆਂ ਖੋਜੋ...'
      },
      addMedicine: {
        english: 'Add Medicine',
        hindi: 'दवा जोड़ें',
        punjabi: 'ਦਵਾਈ ਸ਼ਾਮਲ ਕਰੋ'
      },
      medicineName: {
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
        english: 'Stock',
        hindi: 'स्टॉक',
        punjabi: 'ਸਟਾਕ'
      },
      price: {
        english: 'Price',
        hindi: 'कीमत',
        punjabi: 'ਕੀਮਤ'
      },
      sos: {
        english: 'SOS Emergency',
        hindi: 'आपातकालीन सहायता',
        punjabi: 'ਐਮਰਜੈਂਸੀ ਸਹਾਇਤਾ'
      },
      pending: {
        english: 'Pending',
        hindi: 'लंबित',
        punjabi: 'ਬਕਾਇਆ'
      },
      delivered: {
        english: 'Delivered',
        hindi: 'पहुंचा दिया गया',
        punjabi: 'ਪਹੁੰਚਾਇਆ ਗਿਆ'
      },
      processing: {
        english: 'Processing',
        hindi: 'प्रोसेसिंग',
        punjabi: 'ਪ੍ਰੋਸੈਸਿੰਗ'
      },
      tablets: {
        english: 'Tablets',
        hindi: 'टैबलेट',
        punjabi: 'ਟੈਬਲੇਟ'
      },
      syrup: {
        english: 'Syrup',
        hindi: 'सिरप',
        punjabi: 'ਸਿਰਪ'
      },
      injection: {
        english: 'Injection',
        hindi: 'इंजेक्शन',
        punjabi: 'ਇੰਜੈਕਸ਼ਨ'
      },
      viewAll: {
        english: 'View All',
        hindi: 'सभी देखें',
        punjabi: 'ਸਾਰੇ ਦੇਖੋ'
      }
    };
    return translations[key]?.[language] || translations[key]?.['english'];
  };
  // Sample data
  const recentOrders = [{
    id: 'ORD-10045',
    customer: 'Rahul Singh',
    date: '15 May 2023',
    amount: '₹650',
    status: 'pending'
  }, {
    id: 'ORD-10044',
    customer: 'Priya Sharma',
    date: '14 May 2023',
    amount: '₹1,200',
    status: 'delivered'
  }, {
    id: 'ORD-10043',
    customer: 'Ajay Patel',
    date: '13 May 2023',
    amount: '₹450',
    status: 'processing'
  }];
  const medicines = [{
    id: 'MED-001',
    name: 'Paracetamol',
    category: 'tablets',
    stock: 120,
    price: '₹45'
  }, {
    id: 'MED-002',
    name: 'Amoxicillin',
    category: 'tablets',
    stock: 85,
    price: '₹120'
  }, {
    id: 'MED-003',
    name: 'Cough Syrup',
    category: 'syrup',
    stock: 32,
    price: '₹95'
  }, {
    id: 'MED-004',
    name: 'Insulin',
    category: 'injection',
    stock: 45,
    price: '₹350'
  }, {
    id: 'MED-005',
    name: 'Vitamin D3',
    category: 'tablets',
    stock: 10,
    price: '₹180'
  }];
  const stats = [{
    id: 'inventory',
    label: getTranslatedText('inventory'),
    value: '245',
    icon: <PackageIcon size={20} className="text-purple-600" />,
    bgColor: 'bg-purple-50',
    iconBgColor: 'bg-purple-100'
  }, {
    id: 'orders',
    label: getTranslatedText('orders'),
    value: '18',
    icon: <ShoppingBagIcon size={20} className="text-blue-600" />,
    bgColor: 'bg-blue-50',
    iconBgColor: 'bg-blue-100'
  }, {
    id: 'customers',
    label: getTranslatedText('customers'),
    value: '156',
    icon: <UsersIcon size={20} className="text-green-600" />,
    bgColor: 'bg-green-50',
    iconBgColor: 'bg-green-100'
  }, {
    id: 'deliveries',
    label: getTranslatedText('deliveries'),
    value: '12',
    icon: <TruckIcon size={20} className="text-amber-600" />,
    bgColor: 'bg-amber-50',
    iconBgColor: 'bg-amber-100'
  }];
  const getOrderStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
            {getTranslatedText('pending')}
          </span>;
      case 'delivered':
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
            {getTranslatedText('delivered')}
          </span>;
      case 'processing':
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
            {getTranslatedText('processing')}
          </span>;
      default:
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
            {status}
          </span>;
    }
  };
  const getStockStatusBadge = (stock: number) => {
    if (stock <= 0) {
      return <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
          {getTranslatedText('outOfStock')}
        </span>;
    } else if (stock < 15) {
      return <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
          {getTranslatedText('lowStock')}
        </span>;
    } else {
      return <span className="text-sm text-gray-900">{stock}</span>;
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
        <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                {getTranslatedText('welcome')}
              </h1>
              <p className="text-purple-100 text-lg">
                {getTranslatedText('subtitle')}
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <div className="flex space-x-2">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2 flex items-center">
                  <BellIcon size={20} className="text-white" />
                  <span className="ml-1 text-sm bg-red-500 text-white rounded-full h-5 w-5 flex items-center justify-center">
                    5
                  </span>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2">
                  <BarChart4Icon size={20} className="text-white" />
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
      {/* Recent Orders */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">
            {getTranslatedText('recentOrders')}
          </h2>
          <button onClick={() => setCurrentPage('medicineTracker')} className="text-purple-600 hover:text-purple-800 flex items-center">
            {getTranslatedText('viewAll')}
          </button>
        </div>
        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {getTranslatedText('orderID')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {getTranslatedText('customer')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {getTranslatedText('date')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {getTranslatedText('amount')}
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
                {recentOrders.map(order => <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {order.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                          <UserIcon className="h-5 w-5 text-gray-500" />
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">
                            {order.customer}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <CalendarIcon size={16} className="text-gray-400 mr-2" />
                        <span className="text-sm text-gray-900">
                          {order.date}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {order.amount}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getOrderStatusBadge(order.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-purple-600 hover:text-purple-900" onClick={() => setCurrentPage('medicineTracker')}>
                        {getTranslatedText('viewDetails')}
                      </button>
                    </td>
                  </tr>)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {/* Inventory */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">
            {getTranslatedText('inventory')}
          </h2>
          <div className="flex space-x-2">
            <div className="relative">
              <input type="text" placeholder={getTranslatedText('searchMedicines')} className="pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all" />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon size={16} className="text-gray-400" />
              </div>
            </div>
            <button className="bg-purple-600 hover:bg-purple-700 text-white rounded-lg px-3 py-1.5 text-sm flex items-center">
              <PlusIcon size={16} className="mr-1" />
              {getTranslatedText('addMedicine')}
            </button>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {getTranslatedText('medicineName')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {getTranslatedText('category')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {getTranslatedText('stock')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {getTranslatedText('price')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {getTranslatedText('action')}
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {medicines.map(medicine => <tr key={medicine.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center">
                          <PackageIcon className="h-4 w-4 text-purple-600" />
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">
                            {medicine.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {medicine.id}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {getTranslatedText(medicine.category)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStockStatusBadge(medicine.stock)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {medicine.price}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-purple-600 hover:text-purple-900 mr-3" onClick={() => setCurrentPage('medicineTracker')}>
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