import React, { useState, useRef, useEffect } from 'react';
import ChevronDownIcon from './icons/ChevronDownIcon';

interface DropdownProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}

const Dropdown: React.FC<DropdownProps> = ({ id, label, value, onChange, options }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleOptionClick = (option: string) => {
    onChange(option);
    setIsOpen(false);
  };

  return (
    <div className="flex flex-col space-y-2 w-full" ref={dropdownRef}>
      <label htmlFor={id} className="text-sm font-medium text-neutral-400">
        {label}
      </label>
      <div className="relative w-full">
        <button
          id={id}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full text-left appearance-none bg-[#1c1c1e] border border-neutral-800 rounded-xl shadow-sm py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-neutral-500 transition flex justify-between items-center"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
        >
          <span>{value}</span>
          <ChevronDownIcon className={`w-5 h-5 text-neutral-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        
        {isOpen && (
          <ul
            className="absolute z-10 w-full mt-2 bg-[#2c2c2e] border border-neutral-700 rounded-xl shadow-lg max-h-60 overflow-auto focus:outline-none"
            role="listbox"
          >
            {options.map((option) => (
              <li
                key={option}
                onClick={() => handleOptionClick(option)}
                className="text-white cursor-pointer select-none relative py-2.5 px-4 hover:bg-neutral-700 transition"
                role="option"
                aria-selected={option === value}
              >
                <span className={`block truncate ${option === value ? 'font-semibold' : 'font-normal'}`}>
                  {option}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Dropdown;