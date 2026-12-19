import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  path: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  const navigate = useNavigate();

  return (
    <div className="mb-6 flex items-center rounded-xl border border-slate-200/70 bg-white px-4 py-3 text-sm text-slate-500 shadow-[0_4px_20px_rgba(15,23,42,0.03)]">
      <button 
        onClick={() => navigate('/')}
        className="flex items-center font-semibold transition-colors hover:text-emerald-700"
      >
        <Home size={16} className="mr-1" />
        <span>Beranda</span>
      </button>
      
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <ChevronRight size={16} className="mx-2 text-gray-400" />
          <button 
            onClick={() => navigate(item.path)}
            className={`${
              index === items.length - 1 
                ? 'font-medium text-emerald-700 pointer-events-none' 
                : 'hover:text-emerald-600 transition-colors'
            }`}
          >
            {item.label}
          </button>
        </React.Fragment>
      ))}
    </div>
  );
};

export default Breadcrumbs;