import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Issue, Department } from '../../types';
import { ISSUES, CITY_LOCATIONS } from '../../data/mockData';
import DepartmentSelector from './DepartmentSelector';
import IssueMap from '../../components/Map/IssueMap';
import IssueList from './IssueList';

const MunicipalDashboard: React.FC = () => {
  const { user } = useAuth();
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);
  const [filteredIssues, setFilteredIssues] = useState<Issue[]>([]);
  const [issues, setIssues] = useState<Issue[]>(ISSUES);
  
  // Filter issues based on user's city and selected department
  useEffect(() => {
    if (!user?.city) return;
    
    let filtered = issues.filter(issue => issue.city === user.city);
    
    if (selectedDepartment) {
      filtered = filtered.filter(issue => issue.department === selectedDepartment);
    }
    
    setFilteredIssues(filtered);
  }, [user, selectedDepartment, issues]);
  
  const handleSelectDepartment = (department: Department) => {
    setSelectedDepartment(department);
  };
  
  const handleUpdateStatus = (issueId: number, newStatus: Issue['status'], proofPhoto?: string) => {
    setIssues(prevIssues => 
      prevIssues.map(issue => 
        issue.id === issueId 
          ? { ...issue, status: newStatus, ...(proofPhoto ? { proofPhoto } : {}) }
          : issue
      )
    );
  };
  
  if (!user?.city) return <div>Loading...</div>;
  
  const cityLocation = CITY_LOCATIONS[user.city] || [18.5204, 73.8567]; // Default to Pune
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">{user.city} Municipal Dashboard</h1>
      </div>
      
      <DepartmentSelector 
        selectedDepartment={selectedDepartment} 
        onSelectDepartment={handleSelectDepartment} 
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h2 className="text-xl font-semibold mb-4">Issue Map</h2>
          <IssueMap 
            issues={filteredIssues} 
            center={cityLocation}
            onUpdateStatus={handleUpdateStatus}
          />
        </div>
        
        <div>
          <IssueList 
            issues={filteredIssues} 
            onUpdateStatus={handleUpdateStatus} 
          />
        </div>
      </div>
    </div>
  );
};

export default MunicipalDashboard;