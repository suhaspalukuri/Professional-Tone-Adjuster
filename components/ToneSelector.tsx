import React, { useState, useRef, useEffect } from 'react';
import { TONES } from '../constants';
import { Tone } from '../types';
import ChevronDownIcon from './icons/ChevronDownIcon';

interface ToneSelectorProps {
  selectedTone: Tone;
  onToneChange: (tone: Tone) => void;
}

const ToneSelector: React.FC<ToneSelectorProps> = ({ selectedTone, onToneChange }) => {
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

  const handleToneSelect = (tone: Tone) => {
    onToneChange(tone);
    setIsOpen(false);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col space-y-2" ref={dropdownRef}>
        <label htmlFor="tone-selector-button" className="text-sm font-medium text-neutral-400">
          Choose a Tone
        </label>
        <div className="relative w-full">
           <button
            id="tone-selector-button"
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="w-full text-left appearance-none bg-[#1c1c1e] border border-neutral-800 rounded-xl shadow-sm py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-neutral-500 transition flex justify-between items-center"
            aria-haspopup="listbox"
            aria-expanded={isOpen}
          >
            <span>{selectedTone}</span>
            <ChevronDownIcon className={`w-5 h-5 text-neutral-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {isOpen && (
            <ul
              className="absolute z-20 w-full mt-2 bg-[#2c2c2e] border border-neutral-700 rounded-xl shadow-lg max-h-60 overflow-auto focus:outline-none"
              role="listbox"
            >
              {TONES.map((tone) => (
                <li
                  key={tone}
                  onClick={() => handleToneSelect(tone)}
                  className="text-white cursor-pointer select-none relative py-2.5 px-4 hover:bg-neutral-700 transition"
                  role="option"
                  aria-selected={tone === selectedTone}
                >
                  <span className={`block truncate ${tone === selectedTone ? 'font-semibold' : 'font-normal'}`}>
                    {tone}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default ToneSelector;
