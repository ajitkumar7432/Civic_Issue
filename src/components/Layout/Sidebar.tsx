import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface SidebarProps {
  role: 'government' | 'municipal';
}

const Sidebar: React.FC<SidebarProps> = ({ role }) => {
  const { logout } = useAuth();
  
  const baseUrl = role === 'government' ? '/government' : '/municipal';
  
  return (
    <div className="bg-gray-800 text-white w-64 min-h-screen p-4">
      <div className="text-xl font-bold mb-8 border-b border-gray-700 pb-4">
        Civic Issue Dashboard
      </div>
      
      <nav className="space-y-2">
        <NavLink 
          to={`${baseUrl}`} 
          className={({ isActive }) => 
            `block py-2.5 px-4 rounded transition duration-200 ${isActive ? 'bg-blue-600' : 'hover:bg-gray-700'}`
          }
          end
        >
          Dashboard
        </NavLink>
        
        <NavLink 
          to={`${baseUrl}/settings`} 
          className={({ isActive }) => 
            `block py-2.5 px-4 rounded transition duration-200 ${isActive ? 'bg-blue-600' : 'hover:bg-gray-700'}`
          }
        >
          Settings
        </NavLink>
      </nav>
      
      <div className="absolute bottom-0 left-0 w-64 p-4">
        <button 
          onClick={logout}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded transition duration-200"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;