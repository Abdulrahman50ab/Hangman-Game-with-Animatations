import React from 'react';
import { ChevronDown } from 'lucide-react';

interface CategorySelectorProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function CategorySelector({ 
  categories, 
  selectedCategory, 
  onCategoryChange 
}: CategorySelectorProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const handleSelect = (category: string) => {
    onCategoryChange(category);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 dark:bg-white/10 hover:bg-white/30 dark:hover:bg-white/20 text-white rounded-full font-medium transition-all duration-200 backdrop-blur-md border border-white/30 dark:border-white/20"
      >
        <span className="capitalize">{selectedCategory}</span>
        <ChevronDown 
          size={20} 
          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-48 bg-white/95 dark:bg-gray-800/95 backdrop-blur-md rounded-lg border border-white/30 dark:border-white/20 shadow-xl z-10">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => handleSelect(category)}
              className={`w-full px-4 py-3 text-left hover:bg-white/20 dark:hover:bg-white/10 transition-colors duration-200 first:rounded-t-lg last:rounded-b-lg ${
                selectedCategory === category ? 'bg-white/30 dark:bg-white/20 font-medium' : ''
              }`}
            >
              <span className="capitalize text-gray-800 dark:text-white">{category}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}