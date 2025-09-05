import React from 'react';
import { ISSUES, generateCityStats } from '../../data/mockData';
import MaharashtraMap from '../../components/Map/MaharashtraMap';
import AnalyticsCharts from '../../components/Charts/AnalyticsCharts';

const GovernmentDashboard: React.FC = () => {
  const cityStats = generateCityStats();
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Maharashtra Government Dashboard</h1>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">State Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h3 className="text-lg font-medium text-blue-800">Total Issues</h3>
            <p className="text-3xl font-bold text-blue-600">{ISSUES.length}</p>
          </div>
          
          <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
            <h3 className="text-lg font-medium text-yellow-800">In Progress</h3>
            <p className="text-3xl font-bold text-yellow-600">
              {ISSUES.filter(i => i.status === 'In Progress').length}
            </p>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <h3 className="text-lg font-medium text-green-800">Resolved</h3>
            <p className="text-3xl font-bold text-green-600">
              {ISSUES.filter(i => i.status === 'Resolved').length}
            </p>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Maharashtra Map</h2>
          <MaharashtraMap cityStats={cityStats} />
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">City Statistics</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">City</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Issues</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Resolved</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Resolution Rate</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {cityStats.map((city) => {
                  const resolutionRate = city.totalIssues > 0 
                    ? (city.resolvedIssues / city.totalIssues) * 100 
                    : 0;
                    
                  return (
                    <tr key={city.city} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{city.city}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{city.totalIssues}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{city.resolvedIssues}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{resolutionRate.toFixed(1)}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Analytics</h2>
        <AnalyticsCharts issues={ISSUES} cityStats={cityStats} />
      </div>
    </div>
  );
};

export default GovernmentDashboard;