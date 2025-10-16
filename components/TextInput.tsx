import React from 'react';

interface TextInputProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
}

const TextInput: React.FC<TextInputProps> = ({ id, value, onChange, placeholder, label }) => {
  return (
    <div className="flex flex-col space-y-2 w-full">
      <label htmlFor={id} className="text-sm font-medium text-neutral-400">
        {label}
      </label>
      <input
        type="text"
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-[#1c1c1e] border border-neutral-800 rounded-xl shadow-sm py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-neutral-500 transition placeholder:text-neutral-600"
      />
    </div>
  );
};

export default TextInput;