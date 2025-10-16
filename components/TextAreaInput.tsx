import React from 'react';
import Spinner from './Spinner';

interface TextAreaInputProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
  characterCount: number;
  detectedTone?: string;
  isDetectingTone?: boolean;
}

const TextAreaInput: React.FC<TextAreaInputProps> = ({ id, value, onChange, placeholder, label, characterCount, detectedTone, isDetectingTone }) => {
  return (
    <div className="flex flex-col space-y-2 h-full">
      <div className="flex justify-between items-center h-5">
        <label htmlFor={id} className="text-sm font-medium text-neutral-400">
          {label}
        </label>
        <div className="text-xs text-neutral-500 h-4 flex items-center gap-1.5">
            {isDetectingTone && (
                <>
                    <Spinner className="w-3 h-3" />
                    <span className="italic">Detecting tone...</span>
                </>
            )}
            {!isDetectingTone && detectedTone && (
                <span className="italic">Detected: <strong className="text-neutral-300 font-semibold">{detectedTone}</strong></span>
            )}
        </div>
      </div>
      <div className="relative h-full">
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full h-full p-4 bg-[#1c1c1e] border border-neutral-800 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-neutral-500 transition text-neutral-100 placeholder:text-neutral-600"
        />
        <div className="absolute bottom-3 right-4 text-xs text-neutral-600">
          {characterCount} characters
        </div>
      </div>
    </div>
  );
};

export default TextAreaInput;