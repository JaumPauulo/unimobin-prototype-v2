
import React from 'react';
import { Page } from '../types';

interface BreadcrumbsProps {
  items: { label: string; page?: Page }[];
  onNavigate: (page: Page) => void;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, onNavigate }) => {
  return (
    <nav className="flex items-center gap-2 text-xs font-medium text-gray-500 mb-6">
      <button 
        onClick={() => onNavigate('home')}
        className="hover:text-[#10B981] transition-colors"
      >
        Home
      </button>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <i className="fa-solid fa-chevron-right text-[10px] text-gray-300"></i>
          {item.page ? (
            <button 
              onClick={() => onNavigate(item.page!)}
              className="hover:text-[#10B981] transition-colors"
            >
              {item.label}
            </button>
          ) : (
            <span className="text-gray-800">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Breadcrumbs;
