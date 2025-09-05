export interface User {
  email: string;
  role: 'government' | 'municipal';
  city?: string;
}

export interface Issue {
  id: number;
  city: string;
  department: string;
  description: string;
  photo: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Pending' | 'In Progress' | 'Resolved';
  location: [number, number]; // [latitude, longitude]
  proofPhoto?: string;
}

export type Department = 'Roads' | 'Garbage' | 'Water Supply' | 'Electricity' | 'Streetlights';

export interface CityStats {
  city: string;
  totalIssues: number;
  resolvedIssues: number;
  departmentBreakdown: Record<Department, number>;
  location: [number, number];
}