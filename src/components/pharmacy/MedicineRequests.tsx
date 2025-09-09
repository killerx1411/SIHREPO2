import React, { useState } from 'react';
import { AlertCircleIcon, CheckIcon, XIcon, TruckIcon, FilterIcon, SearchIcon, ArrowUpDownIcon, ClipboardListIcon, ClockIcon, CheckCircleIcon, XCircleIcon, PlusIcon } from 'lucide-react';
import { useData } from '../../context/DataContext';
interface MedicineRequestsProps {
  language: string;
  isOnline: boolean;
}
export function MedicineRequests({
  language,
  isOnline
}: MedicineRequestsProps) {
  const {
    medicineRequests,
    updateMedicineRequest,
    addMedicineRequest,
    loading
  } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'urgency'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [showNewRequestForm, setShowNewRequestForm] = useState(false);
  const [newRequest, setNewRequest] = useState({
    medicine: '',
    quantity: 1,
    requestedBy: '',
    hospital: '',
    urgency: 'medium' as 'low' | 'medium' | 'high'
  });
  const getTranslatedText = (key: string) => {
    const translations: Record<string, Record<string, string>> = {
      title: {
        english: 'Medicine Requests',
        hindi: 'दवा अनुरोध',
        punjabi: 'ਦਵਾਈ ਬੇਨਤੀਆਂ'
      },
      subtitle: {
        english: 'Manage medicine requests from hospitals and patients',
        hindi: 'अस्पतालों और रोगियों से दवा अनुरोधों का प्रबंधन करें',
        punjabi: 'ਹਸਪਤਾਲਾਂ ਅਤੇ ਮਰੀਜ਼ਾਂ ਤੋਂ ਦਵਾਈ ਬੇਨਤੀਆਂ ਦਾ ਪ੍ਰਬੰਧਨ ਕਰੋ'
      },
      search: {
        english: 'Search requests...',
        hindi: 'अनुरोध खोजें...',
        punjabi: 'ਬੇਨਤੀਆਂ ਖੋਜੋ...'
      },
      allStatuses: {
        english: 'All Statuses',
        hindi: 'सभी स्थितियां',
        punjabi: 'ਸਾਰੀਆਂ ਸਥਿਤੀਆਂ'
      },
      pending: {
        english: 'Pending',
        hindi: 'लंबित',
        punjabi: 'ਬਕਾਇਆ'
      },
      approved: {
        english: 'Approved',
        hindi: 'स्वीकृत',
        punjabi: 'ਮਨਜ਼ੂਰ'
      },
      rejected: {
        english: 'Rejected',
        hindi: 'अस्वीकृत',
        punjabi: 'ਰੱਦ'
      },
      delivered: {
        english: 'Delivered',
        hindi: 'वितरित',
        punjabi: 'ਪਹੁੰਚਾਇਆ'
      },
      requestId: {
        english: 'Request ID',
        hindi: 'अनुरोध आईडी',
        punjabi: 'ਬੇਨਤੀ ਆਈਡੀ'
      },
      medicine: {
        english: 'Medicine',
        hindi: 'दवा',
        punjabi: 'ਦਵਾਈ'
      },
      quantity: {
        english: 'Quantity',
        hindi: 'मात्रा',
        punjabi: 'ਮਾਤਰਾ'
      },
      requestedBy: {
        english: 'Requested By',
        hindi: 'अनुरोधकर्ता',
        punjabi: 'ਬੇਨਤੀ ਕਰਤਾ'
      },
      date: {
        english: 'Date',
        hindi: 'तारीख',
        punjabi: 'ਤਾਰੀਖ'
      },
      status: {
        english: 'Status',
        hindi: 'स्थिति',
        punjabi: 'ਸਥਿਤੀ'
      },
      urgency: {
        english: 'Urgency',
        hindi: 'तात्कालिकता',
        punjabi: 'ਤੁਰੰਤਤਾ'
      },
      actions: {
        english: 'Actions',
        hindi: 'कार्रवाई',
        punjabi: 'ਕਾਰਵਾਈਆਂ'
      },
      approve: {
        english: 'Approve',
        hindi: 'स्वीकृत करें',
        punjabi: 'ਮਨਜ਼ੂਰ'
      },
      reject: {
        english: 'Reject',
        hindi: 'अस्वीकार करें',
        punjabi: 'ਰੱਦ ਕਰੋ'
      },
      markDelivered: {
        english: 'Mark Delivered',
        hindi: 'वितरित चिह्नित करें',
        punjabi: 'ਪਹੁੰਚਾਇਆ ਮਾਰਕ ਕਰੋ'
      },
      offline: {
        english: 'You are currently offline. Changes will be saved when you reconnect.',
        hindi: 'आप वर्तमान में ऑफलाइन हैं। परिवर्तन तब सहेजे जाएंगे जब आप फिर से कनेक्ट करेंगे।',
        punjabi: 'ਤੁਸੀਂ ਇਸ ਸਮੇਂ ਆਫਲਾਈਨ ਹੋ। ਤਬਦੀਲੀਆਂ ਨੂੰ ਉਦੋਂ ਸੰਭਾਲਿਆ ਜਾਵੇਗਾ ਜਦੋਂ ਤੁਸੀਂ ਦੁਬਾਰਾ ਕਨੈਕਟ ਕਰੋਗੇ।'
      },
      loading: {
        english: 'Loading requests...',
        hindi: 'अनुरोध लोड हो रहे हैं...',
        punjabi: 'ਬੇਨਤੀਆਂ ਲੋਡ ਹੋ ਰਹੀਆਂ ਹਨ...'
      },
      newRequest: {
        english: 'New Request',
        hindi: 'नया अनुरोध',
        punjabi: 'ਨਵੀਂ ਬੇਨਤੀ'
      },
      hospital: {
        english: 'Hospital',
        hindi: 'अस्पताल',
        punjabi: 'ਹਸਪਤਾਲ'
      },
      submit: {
        english: 'Submit Request',
        hindi: 'अनुरोध जमा करें',
        punjabi: 'ਬੇਨਤੀ ਜਮ੍ਹਾ ਕਰੋ'
      },
      cancel: {
        english: 'Cancel',
        hindi: 'रद्द करें',
        punjabi: 'ਰੱਦ ਕਰੋ'
      },
      low: {
        english: 'Low',
        hindi: 'कम',
        punjabi: 'ਘੱਟ'
      },
      medium: {
        english: 'Medium',
        hindi: 'मध्यम',
        punjabi: 'ਮੱਧਮ'
      },
      high: {
        english: 'High',
        hindi: 'उच्च',
        punjabi: 'ਉੱਚ'
      },
      addRequest: {
        english: 'Add Request',
        hindi: 'अनुरोध जोड़ें',
        punjabi: 'ਬੇਨਤੀ ਸ਼ਾਮਲ ਕਰੋ'
      },
      medicineNamePlaceholder: {
        english: 'Enter medicine name',
        hindi: 'दवा का नाम दर्ज करें',
        punjabi: 'ਦਵਾਈ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ'
      },
      hospitalPlaceholder: {
        english: 'Enter hospital name',
        hindi: 'अस्पताल का नाम दर्ज करें',
        punjabi: 'ਹਸਪਤਾਲ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ'
      },
      requestedByPlaceholder: {
        english: 'Enter requester name',
        hindi: 'अनुरोधकर्ता का नाम दर्ज करें',
        punjabi: 'ਬੇਨਤੀਕਰਤਾ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ'
      }
    };
    return translations[key]?.[language] || translations[key]?.['english'];
  };
  // Filter and sort requests
  const filteredRequests = medicineRequests.filter(request => {
    const matchesSearch = request.medicine.toLowerCase().includes(searchQuery.toLowerCase()) || request.requestedBy.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    return matchesSearch && matchesStatus;
  }).sort((a, b) => {
    if (sortBy === 'date') {
      const dateA = new Date(a.requestDate).getTime();
      const dateB = new Date(b.requestDate).getTime();
      return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    } else {
      const urgencyOrder = {
        high: 3,
        medium: 2,
        low: 1
      };
      const urgencyA = urgencyOrder[a.urgency || 'medium'];
      const urgencyB = urgencyOrder[b.urgency || 'medium'];
      return sortOrder === 'asc' ? urgencyA - urgencyB : urgencyB - urgencyA;
    }
  });
  const handleSort = (field: 'date' | 'urgency') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };
  const handleStatusUpdate = (requestId: string, status: 'pending' | 'approved' | 'rejected' | 'delivered') => {
    updateMedicineRequest(requestId, status);
  };
  const handleSubmitNewRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRequest.medicine || !newRequest.requestedBy || !newRequest.hospital) {
      return;
    }
    const today = new Date().toISOString().split('T')[0];
    addMedicineRequest({
      medicine: newRequest.medicine,
      quantity: newRequest.quantity,
      requestedBy: newRequest.requestedBy,
      hospital: newRequest.hospital,
      urgency: newRequest.urgency,
      status: 'pending',
      requestDate: today
    });
    // Reset form
    setNewRequest({
      medicine: '',
      quantity: 1,
      requestedBy: '',
      hospital: '',
      urgency: 'medium'
    });
    setShowNewRequestForm(false);
  };
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <ClockIcon size={18} className="text-blue-500" />;
      case 'approved':
        return <CheckCircleIcon size={18} className="text-green-500" />;
      case 'rejected':
        return <XCircleIcon size={18} className="text-red-500" />;
      case 'delivered':
        return <div size={18} className="text-purple-500" />;
    }
  };
  const getStatusClass = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-blue-100 text-blue-800';
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'delivered':
        return 'bg-purple-100 text-purple-800';
    }
  };
  const getUrgencyClass = (urgency?: string) => {
    switch (urgency) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-amber-100 text-amber-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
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
          {/* Status Filter */}
          <div className="relative">
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="appearance-none bg-white rounded-lg shadow-md py-3 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="all">{getTranslatedText('allStatuses')}</option>
              <option value="pending">{getTranslatedText('pending')}</option>
              <option value="approved">{getTranslatedText('approved')}</option>
              <option value="rejected">{getTranslatedText('rejected')}</option>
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
          {/* Add New Request Button */}
          <button className="bg-blue-600 text-white rounded-lg shadow-md py-3 px-4 flex items-center justify-center hover:bg-blue-700 transition-colors" onClick={() => setShowNewRequestForm(true)}>
            <PlusIcon size={18} className="mr-2" />
            {getTranslatedText('addRequest')}
          </button>
        </div>
      </div>
      {/* New Request Form */}
      {showNewRequestForm && <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-lg">
            <div className="p-4 border-b flex justify-between items-center">
              <h3 className="font-medium text-gray-800">
                {getTranslatedText('newRequest')}
              </h3>
              <button onClick={() => setShowNewRequestForm(false)} className="text-gray-500 hover:text-gray-700">
                <XIcon size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmitNewRequest} className="p-4">
              <div className="space-y-4">
                <div>
                  <label htmlFor="medicine" className="block text-sm font-medium text-gray-700 mb-1">
                    {getTranslatedText('medicine')} *
                  </label>
                  <input id="medicine" type="text" required value={newRequest.medicine} onChange={e => setNewRequest({
                ...newRequest,
                medicine: e.target.value
              })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder={getTranslatedText('medicineNamePlaceholder')} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
                      {getTranslatedText('quantity')} *
                    </label>
                    <input id="quantity" type="number" min="1" required value={newRequest.quantity} onChange={e => setNewRequest({
                  ...newRequest,
                  quantity: parseInt(e.target.value) || 1
                })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label htmlFor="urgency" className="block text-sm font-medium text-gray-700 mb-1">
                      {getTranslatedText('urgency')} *
                    </label>
                    <select id="urgency" value={newRequest.urgency} onChange={e => setNewRequest({
                  ...newRequest,
                  urgency: e.target.value as 'low' | 'medium' | 'high'
                })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="low">{getTranslatedText('low')}</option>
                      <option value="medium">
                        {getTranslatedText('medium')}
                      </option>
                      <option value="high">{getTranslatedText('high')}</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="hospital" className="block text-sm font-medium text-gray-700 mb-1">
                    {getTranslatedText('hospital')} *
                  </label>
                  <input id="hospital" type="text" required value={newRequest.hospital} onChange={e => setNewRequest({
                ...newRequest,
                hospital: e.target.value
              })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder={getTranslatedText('hospitalPlaceholder')} />
                </div>
                <div>
                  <label htmlFor="requestedBy" className="block text-sm font-medium text-gray-700 mb-1">
                    {getTranslatedText('requestedBy')} *
                  </label>
                  <input id="requestedBy" type="text" required value={newRequest.requestedBy} onChange={e => setNewRequest({
                ...newRequest,
                requestedBy: e.target.value
              })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder={getTranslatedText('requestedByPlaceholder')} />
                </div>
              </div>
              <div className="mt-6 flex justify-end space-x-3">
                <button type="button" onClick={() => setShowNewRequestForm(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                  {getTranslatedText('cancel')}
                </button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  {getTranslatedText('submit')}
                </button>
              </div>
            </form>
          </div>
        </div>}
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
                  {getTranslatedText('requestId')}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {getTranslatedText('medicine')}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {getTranslatedText('requestedBy')}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <button className="flex items-center" onClick={() => handleSort('date')}>
                    {getTranslatedText('date')}
                    {sortBy === 'date' && <ArrowUpDownIcon size={16} className="ml-1" />}
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {getTranslatedText('status')}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <button className="flex items-center" onClick={() => handleSort('urgency')}>
                    {getTranslatedText('urgency')}
                    {sortBy === 'urgency' && <ArrowUpDownIcon size={16} className="ml-1" />}
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {getTranslatedText('actions')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredRequests.map(request => <tr key={request.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {request.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <ClipboardListIcon size={18} className="text-blue-500 mr-2" />
                      <div>
                        <div className="font-medium text-gray-800">
                          {request.medicine}
                        </div>
                        <div className="text-xs text-gray-500">
                          Qty: {request.quantity}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    <div>{request.requestedBy}</div>
                    {request.hospital && <div className="text-xs text-gray-500">
                        {request.hospital}
                      </div>}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {request.requestDate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusClass(request.status)}`}>
                      {getStatusIcon(request.status)}
                      <span className="ml-1">
                        {getTranslatedText(request.status)}
                      </span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getUrgencyClass(request.urgency)}`}>
                      {getTranslatedText(request.urgency || 'medium')}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      {request.status === 'pending' && <>
                          <button onClick={() => handleStatusUpdate(request.id, 'approved')} className="text-green-600 hover:text-green-800" aria-label={getTranslatedText('approve')}>
                            <CheckIcon size={18} />
                          </button>
                          <button onClick={() => handleStatusUpdate(request.id, 'rejected')} className="text-red-600 hover:text-red-800" aria-label={getTranslatedText('reject')}>
                            <XIcon size={18} />
                          </button>
                        </>}
                      {request.status === 'approved' && <button onClick={() => handleStatusUpdate(request.id, 'delivered')} className="text-purple-600 hover:text-purple-800" aria-label={getTranslatedText('markDelivered')}>
                          <TruckIcon size={18} />
                        </button>}
                    </div>
                  </td>
                </tr>)}
              {filteredRequests.length === 0 && <tr>
                  <td colSpan={7} className="px-6 py-4 text-center text-gray-500">
                    No requests found matching your criteria
                  </td>
                </tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>;
}