import { Issue, Department, CityStats } from '../types';

export const ISSUES: Issue[] = [
  {
    id: 1,
    city: "Pune",
    department: "Roads",
    description: "Potholes on FC Road",
    photo: "https://via.placeholder.com/150",
    priority: "High",
    status: "Pending",
    location: [18.5204, 73.8567]
  },
  {
    id: 2,
    city: "Mumbai",
    department: "Garbage",
    description: "Overflowing garbage in Andheri",
    photo: "https://via.placeholder.com/150",
    priority: "Medium",
    status: "In Progress",
    location: [19.0760, 72.8777]
  },
  {
    id: 3,
    city: "Nagpur",
    department: "Streetlights",
    description: "Broken streetlight in Dharampeth",
    photo: "https://via.placeholder.com/150",
    priority: "Low",
    status: "Resolved",
    location: [21.1458, 79.0882]
  },
  {
    id: 4,
    city: "Pune",
    department: "Water Supply",
    description: "Water leakage in Kothrud",
    photo: "https://via.placeholder.com/150",
    priority: "High",
    status: "Pending",
    location: [18.5074, 73.8077]
  },
  {
    id: 5,
    city: "Pune",
    department: "Electricity",
    description: "Frequent power cuts in Aundh",
    photo: "https://via.placeholder.com/150",
    priority: "Medium",
    status: "In Progress",
    location: [18.5679, 73.8083]
  },
  {
    id: 6,
    city: "Mumbai",
    department: "Roads",
    description: "Traffic signal not working in Bandra",
    photo: "https://via.placeholder.com/150",
    priority: "High",
    status: "Pending",
    location: [19.0596, 72.8295]
  },
  {
    id: 7,
    city: "Nashik",
    department: "Garbage",
    description: "Garbage not collected in College Road",
    photo: "https://via.placeholder.com/150",
    priority: "Medium",
    status: "Pending",
    location: [19.9975, 73.7898]
  },
  {
    id: 8,
    city: "Aurangabad",
    department: "Streetlights",
    description: "Street lights not working in Cidco",
    photo: "https://via.placeholder.com/150",
    priority: "Low",
    status: "Resolved",
    location: [19.8762, 75.3433]
  },
  {
    id: 9,
    city: "Pune",
    department: "Roads",
    description: "Road divider damaged on Karve Road",
    photo: "https://via.placeholder.com/150",
    priority: "Medium",
    status: "In Progress",
    location: [18.5018, 73.8168]
  },
  {
    id: 10,
    city: "Mumbai",
    department: "Water Supply",
    description: "Low water pressure in Dadar",
    photo: "https://via.placeholder.com/150",
    priority: "High",
    status: "Pending",
    location: [19.0178, 72.8478]
  }
];

export const CITY_LOCATIONS: Record<string, [number, number]> = {
  "Mumbai": [19.0760, 72.8777],
  "Pune": [18.5204, 73.8567],
  "Nagpur": [21.1458, 79.0882],
  "Nashik": [19.9975, 73.7898],
  "Aurangabad": [19.8762, 75.3433]
};

export const DEPARTMENTS: Department[] = [
  "Roads",
  "Garbage",
  "Water Supply",
  "Electricity",
  "Streetlights"
];

export const USERS = {
  government: { email: "gov@maharashtra.in", password: "gov123", role: "government" },
  municipal: { email: "muni@pune.in", password: "muni123", role: "municipal", city: "Pune" }
};

// Helper function to generate city stats from issues
export const generateCityStats = (): CityStats[] => {
  const cities = Object.keys(CITY_LOCATIONS);
  
  return cities.map(city => {
    const cityIssues = ISSUES.filter(issue => issue.city === city);
    const resolvedIssues = cityIssues.filter(issue => issue.status === "Resolved");
    
    const departmentBreakdown = DEPARTMENTS.reduce((acc, dept) => {
      acc[dept] = cityIssues.filter(issue => issue.department === dept).length;
      return acc;
    }, {} as Record<Department, number>);
    
    return {
      city,
      totalIssues: cityIssues.length,
      resolvedIssues: resolvedIssues.length,
      departmentBreakdown,
      location: CITY_LOCATIONS[city]
    };
  });
};