import React, { useEffect, useState } from 'react';
import { BarChart2Icon, AlertCircleIcon, ArrowUpDownIcon, FilterIcon, DownloadIcon, TrendingUpIcon, TrendingDownIcon, AlertTriangleIcon, LineChartIcon, CalendarIcon, PrinterIcon, ShareIcon, BoxIcon } from 'lucide-react';
import { useData } from '../../context/DataContext';
interface ReportsProps {
  language: string;
  isOnline: boolean;
}
export function Reports({
  language,
  isOnline
}: ReportsProps) {
  const {
    medicines,
    pharmacies,
    medicineRequests,
    demandAlerts,
    loading
  } = useData();
  const [reportType, setReportType] = useState<'demand' | 'inventory' | 'shortages' | 'expiry'>('demand');
  const [timeFrame, setTimeFrame] = useState<'week' | 'month' | 'quarter'>('month');
  // Simulate chart data
  const [chartData, setChartData] = useState<any>(null);
  useEffect(() => {
    // Generate mock chart data based on selected report type and timeframe
    generateChartData();
  }, [reportType, timeFrame]);
  const getTranslatedText = (key: string) => {
    const translations: Record<string, Record<string, string>> = {
      title: {
        english: 'Reports',
        hindi: 'रिपोर्ट',
        punjabi: 'ਰਿਪੋਰਟਾਂ'
      },
      subtitle: {
        english: 'Analyze medicine demand, shortages and inventory',
        hindi: 'दवा की मांग, कमी और इन्वेंटरी का विश्लेषण करें',
        punjabi: 'ਦਵਾਈ ਦੀ ਮੰਗ, ਕਮੀ ਅਤੇ ਇਨਵੈਂਟਰੀ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰੋ'
      },
      demandReports: {
        english: 'Demand Reports',
        hindi: 'मांग रिपोर्ट',
        punjabi: 'ਮੰਗ ਰਿਪੋਰਟਾਂ'
      },
      inventoryReports: {
        english: 'Inventory Reports',
        hindi: 'इन्वेंटरी रिपोर्ट',
        punjabi: 'ਇਨਵੈਂਟਰੀ ਰਿਪੋਰਟਾਂ'
      },
      shortageReports: {
        english: 'Shortage Reports',
        hindi: 'कमी रिपोर्ट',
        punjabi: 'ਕਮੀ ਰਿਪੋਰਟਾਂ'
      },
      expiryReports: {
        english: 'Expiry Reports',
        hindi: 'समाप्ति रिपोर्ट',
        punjabi: 'ਮਿਆਦ ਪੁੱਗਣ ਦੀਆਂ ਰਿਪੋਰਟਾਂ'
      },
      thisWeek: {
        english: 'This Week',
        hindi: 'इस सप्ताह',
        punjabi: 'ਇਸ ਹਫ਼ਤੇ'
      },
      thisMonth: {
        english: 'This Month',
        hindi: 'इस महीने',
        punjabi: 'ਇਸ ਮਹੀਨੇ'
      },
      thisQuarter: {
        english: 'This Quarter',
        hindi: 'इस तिमाही',
        punjabi: 'ਇਸ ਤਿਮਾਹੀ'
      },
      downloadReport: {
        english: 'Download Report',
        hindi: 'रिपोर्ट डाउनलोड करें',
        punjabi: 'ਰਿਪੋਰਟ ਡਾਊਨਲੋਡ ਕਰੋ'
      },
      printReport: {
        english: 'Print Report',
        hindi: 'रिपोर्ट प्रिंट करें',
        punjabi: 'ਰਿਪੋਰਟ ਪ੍ਰਿੰਟ ਕਰੋ'
      },
      shareReport: {
        english: 'Share Report',
        hindi: 'रिपोर्ट साझा करें',
        punjabi: 'ਰਿਪੋਰਟ ਸਾਂਝੀ ਕਰੋ'
      },
      topDemand: {
        english: 'Top Demand Medicines',
        hindi: 'शीर्ष मांग वाली दवाएं',
        punjabi: 'ਸਭ ਤੋਂ ਵੱਧ ਮੰਗ ਵਾਲੀਆਂ ਦਵਾਈਆਂ'
      },
      criticalShortages: {
        english: 'Critical Shortages',
        hindi: 'महत्वपूर्ण कमियां',
        punjabi: 'ਮਹੱਤਵਪੂਰਨ ਕਮੀਆਂ'
      },
      demandTrends: {
        english: 'Demand Trends',
        hindi: 'मांग के रुझान',
        punjabi: 'ਮੰਗ ਦੇ ਰੁਝਾਨ'
      },
      stockLevels: {
        english: 'Current Stock Levels',
        hindi: 'वर्तमान स्टॉक स्तर',
        punjabi: 'ਮੌਜੂਦਾ ਸਟਾਕ ਪੱਧਰ'
      },
      expiringMedicines: {
        english: 'Expiring Medicines',
        hindi: 'समाप्त होने वाली दवाएं',
        punjabi: 'ਮਿਆਦ ਪੁੱਗਣ ਵਾਲੀਆं ਦਵਾਈਆं'
      },
      medicine: {
        english: 'Medicine',
        hindi: 'दवा',
        punjabi: 'ਦਵਾਈ'
      },
      demand: {
        english: 'Demand',
        hindi: 'मांग',
        punjabi: 'ਮੰਗ'
      },
      change: {
        english: 'Change',
        hindi: 'परिवर्तन',
        punjabi: 'ਬਦਲਾਵ'
      },
      stock: {
        english: 'Stock',
        hindi: 'स्टॉक',
        punjabi: 'ਸਟਾਕ'
      },
      daysLeft: {
        english: 'Days Left',
        hindi: 'शेष दिन',
        punjabi: 'ਬਾਕੀ ਦਿਨ'
      },
      increase: {
        english: 'increase',
        hindi: 'वृद्धि',
        punjabi: 'ਵਾਧਾ'
      },
      decrease: {
        english: 'decrease',
        hindi: 'कमी',
        punjabi: 'ਕਮੀ'
      },
      offline: {
        english: 'You are currently offline. Some information may not be up to date.',
        hindi: 'आप वर्तमान में ऑफलाइन हैं। कुछ जानकारी अप टू डेट नहीं हो सकती है।',
        punjabi: 'ਤੁਸੀਂ ਇਸ ਸਮੇਂ ਆਫਲਾਈਨ ਹੋ। ਕੁਝ ਜਾਣਕਾਰੀ ਅੱਪ ਟੂ ਡੇਟ ਨਹੀਂ ਹੋ ਸਕਦੀ ਹੈ।'
      },
      loading: {
        english: 'Loading report data...',
        hindi: 'रिपोर्ट डेटा लोड हो रहा है...',
        punjabi: 'ਰਿਪੋਰਟ ਡਾਟਾ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...'
      },
      generatedOn: {
        english: 'Generated on',
        hindi: 'पर उत्पन्न',
        punjabi: 'ਤੇ ਤਿਆਰ ਕੀਤਾ'
      },
      lastUpdated: {
        english: 'Last updated:',
        hindi: 'आखिरी अपडेट:',
        punjabi: 'ਆਖਰੀ ਅਪਡੇਟ:'
      }
    };
    return translations[key]?.[language] || translations[key]?.['english'];
  };
  // Generate mock chart data based on report type and timeframe
  const generateChartData = () => {
    // This would be replaced with real API calls in a production app
    const mockData = {
      demand: {
        medicines: medicines.slice(0, 5).map(med => ({
          name: med.name,
          demand: Math.floor(Math.random() * 100) + 20,
          change: Math.floor(Math.random() * 40) - 20
        })),
        alerts: demandAlerts.slice(0, 3)
      },
      inventory: {
        medicines: medicines.slice(0, 5).map(med => ({
          name: med.name,
          stock: med.stock || Math.floor(Math.random() * 100),
          value: (med.stock || Math.floor(Math.random() * 100)) * (med.price || 100)
        }))
      },
      shortages: {
        medicines: medicines.slice(0, 4).map(med => ({
          name: med.name,
          stock: Math.floor(Math.random() * 10),
          daysLeft: Math.floor(Math.random() * 7) + 1
        }))
      },
      expiry: {
        medicines: medicines.slice(0, 4).map(med => ({
          name: med.name,
          batch: `BT${Math.floor(Math.random() * 10000)}`,
          expiryDate: new Date(Date.now() + (Math.floor(Math.random() * 30) + 1) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          quantity: Math.floor(Math.random() * 50) + 10
        }))
      }
    };
    setChartData(mockData);
  };
  const renderReportContent = () => {
    if (!chartData) return null;
    switch (reportType) {
      case 'demand':
        return <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-4 border-b flex justify-between items-center">
                <h3 className="font-medium text-gray-800">
                  {getTranslatedText('topDemand')}
                </h3>
                <span className="text-sm text-gray-500">
                  {getTranslatedText('lastUpdated')}{' '}
                  {new Date().toLocaleTimeString()}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {getTranslatedText('medicine')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {getTranslatedText('demand')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {getTranslatedText('change')}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {chartData.demand.medicines.map((item: any, index: number) => <tr key={index} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="font-medium text-gray-800">
                              {item.name}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <div className="flex items-center">
                              <div className="h-2 bg-blue-500 rounded-full" style={{
                          width: `${item.demand}px`
                        }}></div>
                              <span className="ml-2">{item.demand} units</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className={`flex items-center ${item.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                              {item.change > 0 ? <TrendingUpIcon size={16} className="mr-1" /> : <TrendingDownIcon size={16} className="mr-1" />}
                              <span>
                                {Math.abs(item.change)}%{' '}
                                {item.change > 0 ? getTranslatedText('increase') : getTranslatedText('decrease')}
                              </span>
                            </div>
                          </td>
                        </tr>)}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-4 border-b">
                <h3 className="font-medium text-gray-800">
                  {getTranslatedText('demandTrends')}
                </h3>
              </div>
              <div className="p-6">
                {/* Mock chart - in a real app, we'd use a charting library */}
                <div className="bg-gray-50 rounded-lg p-4 h-64 flex items-center justify-center">
                  <LineChartIcon size={120} className="text-gray-300" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-4 border-b">
                <h3 className="font-medium text-gray-800">
                  {getTranslatedText('criticalShortages')}
                </h3>
              </div>
              <div className="p-4">
                {chartData.demand.alerts.map((alert: any, index: number) => <div key={index} className="flex items-start p-3 border-b last:border-0">
                    <AlertTriangleIcon size={20} className={`mr-3 flex-shrink-0 ${alert.priority === 'high' ? 'text-red-500' : alert.priority === 'medium' ? 'text-amber-500' : 'text-blue-500'}`} />
                    <div>
                      <div className="font-medium">{alert.medicine}</div>
                      <div className="text-sm text-gray-600">
                        {alert.demandIncrease} {getTranslatedText('increase')}{' '}
                        {getTranslatedText('demand').toLowerCase()}{' '}
                        {getTranslatedText('in')} {alert.location}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {alert.date}
                      </div>
                    </div>
                  </div>)}
              </div>
            </div>
          </div>;
      case 'inventory':
        return <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-4 border-b">
                <h3 className="font-medium text-gray-800">
                  {getTranslatedText('stockLevels')}
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {getTranslatedText('medicine')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {getTranslatedText('stock')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Value (₹)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {chartData.inventory.medicines.map((item: any, index: number) => <tr key={index} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="font-medium text-gray-800">
                              {item.name}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <div className="flex items-center">
                              <div className={`h-2 rounded-full ${item.stock > 50 ? 'bg-green-500' : item.stock > 20 ? 'bg-amber-500' : 'bg-red-500'}`} style={{
                          width: `${Math.min(item.stock * 2, 100)}px`
                        }}></div>
                              <span className="ml-2">{item.stock} units</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            ₹{item.value.toLocaleString()}
                          </td>
                        </tr>)}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-4 border-b">
                <h3 className="font-medium text-gray-800">
                  Inventory Value Distribution
                </h3>
              </div>
              <div className="p-6">
                {/* Mock chart - in a real app, we'd use a charting library */}
                <div className="bg-gray-50 rounded-lg p-4 h-64 flex items-center justify-center">
                  <BarChart2Icon size={120} className="text-gray-300" />
                </div>
              </div>
            </div>
          </div>;
      case 'shortages':
        return <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-4 border-b">
                <h3 className="font-medium text-gray-800">
                  {getTranslatedText('criticalShortages')}
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {getTranslatedText('medicine')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {getTranslatedText('stock')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {getTranslatedText('daysLeft')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {chartData.shortages.medicines.map((item: any, index: number) => <tr key={index} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="font-medium text-gray-800">
                              {item.name}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            {item.stock} units
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {item.daysLeft} days
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${item.daysLeft <= 3 ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'}`}>
                              <AlertCircleIcon size={12} className="mr-1" />
                              {item.daysLeft <= 3 ? 'Critical' : 'Warning'}
                            </span>
                          </td>
                        </tr>)}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-4 border-b">
                  <h3 className="font-medium text-gray-800">Shortage Trends</h3>
                </div>
                <div className="p-6">
                  {/* Mock chart - in a real app, we'd use a charting library */}
                  <div className="bg-gray-50 rounded-lg p-4 h-48 flex items-center justify-center">
                    <LineChartIcon size={80} className="text-gray-300" />
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-4 border-b">
                  <h3 className="font-medium text-gray-800">
                    Recommended Actions
                  </h3>
                </div>
                <div className="p-4">
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <div className="bg-blue-100 p-1 rounded-full mr-2 mt-0.5">
                        <span className="text-blue-600 text-xs font-bold">
                          1
                        </span>
                      </div>
                      <span>
                        {language === 'english' ? 'Order 50 units of Insulin Glargine immediately' : language === 'hindi' ? 'तुरंत इंसुलिन ग्लारजिन की 50 इकाइयां ऑर्डर करें' : 'ਤੁਰੰਤ ਇਨਸੁਲਿਨ ਗਲਾਰਜਿਨ ਦੀਆਂ 50 ਇਕਾਈਆ� ਦਾ ਆਰਡਰ ਦਿਓ'}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-blue-100 p-1 rounded-full mr-2 mt-0.5">
                        <span className="text-blue-600 text-xs font-bold">
                          2
                        </span>
                      </div>
                      <span>
                        {language === 'english' ? 'Request expedited delivery for Metformin 500mg' : language === 'hindi' ? 'मेटफॉर्मिन 500mg के लिए त्वरित डिलीवरी का अनुरोध करें' : 'ਮੇਟਫੋਰਮਿन 500mg ਲਈ ਤੇਜ਼ ਡਿਲੀਵਰੀ ਦੀ ਬੇਨਤੀ ਕਰੋ'}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-blue-100 p-1 rounded-full mr-2 mt-0.5">
                        <span className="text-blue-600 text-xs font-bold">
                          3
                        </span>
                      </div>
                      <span>
                        {language === 'english' ? 'Check nearby pharmacies for Amlodipine 5mg availability' : language === 'hindi' ? 'एम्लोडिपिन 5mg की उपलब्धता के लिए आस-पास की फार्मेसियों की जांच करें' : 'ਐਮਲੋਡੀਪੀਨ 5mg ਦੀ ਉਪਲਬਧਤਾ ਲਈ ਨੇੜਲੇ ਫਾਰਮੇਸੀਆਂ ਦੀ ਜਾਂਚ ਕਰੋ'}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>;
      case 'expiry':
        return <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-4 border-b">
                <h3 className="font-medium text-gray-800">
                  {getTranslatedText('expiringMedicines')}
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {getTranslatedText('medicine')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Batch
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Expiry Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Quantity
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {chartData.expiry.medicines.map((item: any, index: number) => {
                    const daysToExpiry = Math.floor((new Date(item.expiryDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
                    return <tr key={index} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="font-medium text-gray-800">
                                {item.name}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                              {item.batch}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <CalendarIcon size={14} className="mr-1 text-gray-500" />
                                <span>{item.expiryDate}</span>
                                <span className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${daysToExpiry <= 7 ? 'bg-red-100 text-red-800' : daysToExpiry <= 15 ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}`}>
                                  {daysToExpiry} days
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              {item.quantity} units
                            </td>
                          </tr>;
                  })}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-4 border-b">
                <h3 className="font-medium text-gray-800">
                  Expiry Management Recommendations
                </h3>
              </div>
              <div className="p-4">
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="bg-amber-100 p-1 rounded-full mr-2 mt-0.5">
                      <AlertCircleIcon size={12} className="text-amber-600" />
                    </div>
                    <span>
                      {language === 'english' ? 'Consider discounting soon-to-expire medicines' : language === 'hindi' ? 'जल्द समाप्त होने वाली दवाओं पर छूट देने पर विचार करें' : "ਜਲਦੀ ਮਿਆਦ ਪੁੱਗਣ ਵਾਲੀਆ� ਦਵਾਈਆं ਤੇ ਛੂਟ ਦੇਣ 'ਤੇ ਵਿਚਾਰ ਕਰੋ"}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-amber-100 p-1 rounded-full mr-2 mt-0.5">
                      <AlertCircleIcon size={12} className="text-amber-600" />
                    </div>
                    <span>
                      {language === 'english' ? 'Transfer near-expiry stock to high-demand locations' : language === 'hindi' ? 'समाप्ति के करीब स्टॉक को उच्च मांग वाले स्थानों पर स्थानांतरित करें' : 'ਮਿਆਦ ਪੁੱਗੀਆ� ਸਟਾਕ ਨੂੰ ਵੱਧ ਮੰਗ ਵਾਲੇ ਸਥਾਨਾं ਤੇ ਟ੍ਰਾਂਸਫਰ ਕਰੋ'}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-amber-100 p-1 rounded-full mr-2 mt-0.5">
                      <AlertCircleIcon size={12} className="text-amber-600" />
                    </div>
                    <span>
                      {language === 'english' ? 'Check return policy with suppliers for expired medicines' : language === 'hindi' ? 'समाप्त दवाओं के लिए आपूर्तिकर्ताओं के साथ वापसी नीति की जांच करें' : 'ਮਿਆਦ ਪੁੱਗੀਆ� ਦਵਾਈਆं ਲਈ ਸਪਲਾਇਰਾਂ ਨਾਲ ਵਾਪਸੀ ਨੀਤੀ ਦੀ ਜਾਂਚ ਕਰੋ'}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>;
      default:
        return null;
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
        {/* Report Type Selector */}
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setReportType('demand')} className={`px-4 py-2 rounded-lg flex items-center ${reportType === 'demand' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
            <BarChart2Icon size={18} className="mr-2" />
            {getTranslatedText('demandReports')}
          </button>
          <button onClick={() => setReportType('inventory')} className={`px-4 py-2 rounded-lg flex items-center ${reportType === 'inventory' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
            <BoxIcon size={18} className="mr-2" />
            {getTranslatedText('inventoryReports')}
          </button>
          <button onClick={() => setReportType('shortages')} className={`px-4 py-2 rounded-lg flex items-center ${reportType === 'shortages' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
            <AlertCircleIcon size={18} className="mr-2" />
            {getTranslatedText('shortageReports')}
          </button>
          <button onClick={() => setReportType('expiry')} className={`px-4 py-2 rounded-lg flex items-center ${reportType === 'expiry' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
            <CalendarIcon size={18} className="mr-2" />
            {getTranslatedText('expiryReports')}
          </button>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Time Frame Selector */}
          <div className="relative">
            <select value={timeFrame} onChange={e => setTimeFrame(e.target.value as 'week' | 'month' | 'quarter')} className="appearance-none bg-white rounded-lg shadow-md py-2 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="week">{getTranslatedText('thisWeek')}</option>
              <option value="month">{getTranslatedText('thisMonth')}</option>
              <option value="quarter">
                {getTranslatedText('thisQuarter')}
              </option>
            </select>
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <CalendarIcon size={18} className="text-gray-400" />
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      {/* Report Actions */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button className="bg-white text-gray-700 rounded-lg shadow-md py-2 px-4 flex items-center justify-center hover:bg-gray-50 transition-colors" onClick={() => alert('Report downloaded')}>
          <DownloadIcon size={18} className="mr-2" />
          {getTranslatedText('downloadReport')}
        </button>
        <button className="bg-white text-gray-700 rounded-lg shadow-md py-2 px-4 flex items-center justify-center hover:bg-gray-50 transition-colors" onClick={() => alert('Report sent to printer')}>
          <PrinterIcon size={18} className="mr-2" />
          {getTranslatedText('printReport')}
        </button>
        <button className="bg-white text-gray-700 rounded-lg shadow-md py-2 px-4 flex items-center justify-center hover:bg-gray-50 transition-colors" onClick={() => alert('Report shared')}>
          <ShareIcon size={18} className="mr-2" />
          {getTranslatedText('shareReport')}
        </button>
      </div>
      <div className="mb-4 text-sm text-gray-500">
        {getTranslatedText('generatedOn')} {new Date().toLocaleDateString()}
      </div>
      {renderReportContent()}
    </div>;
}