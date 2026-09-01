'use client';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { MapPin, Check, ChevronDown, X, Sparkles } from 'lucide-react';

export const SUGGESTED_CITIES = [
  'Patiala',
  'Chandigarh',
  'Ludhiana',
  'Mohali',
  'Amritsar',
  'Jalandhar',
  'Bathinda',
  'Panchkula',
  'Delhi NCR',
  'Gurgaon',
  'Noida',
  'Mumbai',
  'Bangalore',
  'Pune',
  'Hyderabad',
  'Chennai',
  'Kolkata',
  'Ahmedabad',
  'Jaipur',
  'Lucknow',
  'Indore',
  'Dehradun',
  'Surat',
  'Nagpur',
  'Kochi',
  'Goa',
];

interface CityAutocompleteInputProps {
  value: string;
  onChange: (city: string) => void;
  required?: boolean;
  placeholder?: string;
  label?: string;
  error?: string;
  variant?: 'light' | 'dark';
}

export const CityAutocompleteInput: React.FC<CityAutocompleteInputProps> = ({
  value,
  onChange,
  required = true,
  placeholder = 'Type or select city (e.g. Patiala, Bangalore)',
  label,
  error,
  variant = 'light',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(value || '');
  const containerRef = useRef<HTMLDivElement>(null);

  const isDark = variant === 'dark';

  // Sync internal search term when external value changes
  useEffect(() => {
    setSearchTerm(value || '');
  }, [value]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredCities = useMemo(() => {
    if (!searchTerm.trim()) {
      return SUGGESTED_CITIES.slice(0, 12);
    }
    const query = searchTerm.toLowerCase().trim();
    return SUGGESTED_CITIES.filter((city) => city.toLowerCase().includes(query));
  }, [searchTerm]);

  const exactMatch = SUGGESTED_CITIES.some(
    (c) => c.toLowerCase() === searchTerm.toLowerCase().trim()
  );

  const handleSelectCity = (city: string) => {
    setSearchTerm(city);
    onChange(city);
    setIsOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    setSearchTerm(text);
    onChange(text);
    if (!isOpen) setIsOpen(true);
  };

  const handleClear = () => {
    setSearchTerm('');
    onChange('');
    setIsOpen(true);
  };

  return (
    <div className="relative w-full" ref={containerRef}>
      {label && (
        <label
          className={`block text-xs font-semibold uppercase mb-1 flex items-center justify-between ${
            isDark ? 'text-neutral-300' : 'text-[#181B1D]'
          }`}
        >
          <span>{label}</span>
          <span className={`text-[10px] font-normal ${isDark ? 'text-neutral-400' : 'text-[#6E7A71]'}`}>
            Type any city
          </span>
        </label>
      )}

      {/* Input container */}
      <div
        className={`relative flex items-center rounded-xl border transition-all ${
          isDark
            ? `bg-[#141718] ${error ? 'border-rose-500 ring-1 ring-rose-500' : 'border-white/15 focus-within:border-[#7A9E2D] focus-within:ring-2 focus-within:ring-[#7A9E2D]'}`
            : `bg-white ${error ? 'border-rose-400 ring-rose-200' : 'border-neutral-200 focus-within:border-[#181B1D] focus-within:ring-1 focus-within:ring-[#181B1D]'}`
        }`}
      >
        <div className="pl-3.5 pr-1 text-[#7A9E2D]">
          <MapPin className="w-4 h-4" />
        </div>

        <input
          type="text"
          required={required}
          value={searchTerm}
          onChange={handleInputChange}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className={`w-full py-3 pr-8 pl-1 text-sm outline-none bg-transparent ${
            isDark ? 'text-white placeholder:text-neutral-500' : 'text-[#181B1D] placeholder:text-[#6E7A71]/60'
          }`}
        />

        {/* Clear / Chevron buttons */}
        <div className="flex items-center pr-2.5 gap-1">
          {searchTerm && (
            <button
              type="button"
              onClick={handleClear}
              className={`p-1 rounded-full transition-colors cursor-pointer ${
                isDark ? 'text-neutral-400 hover:text-white hover:bg-white/10' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
              }`}
              title="Clear input"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={`p-1 transition-colors cursor-pointer ${
              isDark ? 'text-neutral-400 hover:text-white' : 'text-[#5A625C] hover:text-[#181B1D]'
            }`}
            title="Toggle suggestions"
          >
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                isOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Suggestions Dropdown */}
      {isOpen && (
        <div
          className={`absolute left-0 right-0 top-full mt-1.5 z-50 rounded-2xl shadow-2xl border overflow-hidden max-h-60 overflow-y-auto animate-in fade-in duration-150 ${
            isDark
              ? 'bg-[#181B1D] border-white/15 text-white'
              : 'bg-white border-neutral-200 text-[#181B1D]'
          }`}
        >
          {/* Custom typed option if not exact match */}
          {searchTerm.trim().length > 0 && !exactMatch && (
            <button
              type="button"
              onClick={() => handleSelectCity(searchTerm.trim())}
              className={`w-full px-4 py-2.5 text-left text-xs font-bold border-b flex items-center justify-between cursor-pointer transition-colors ${
                isDark
                  ? 'bg-white/5 hover:bg-white/10 text-[#C8DC89] border-white/10'
                  : 'bg-neutral-50 hover:bg-neutral-100 text-[#181B1D] border-neutral-100'
              }`}
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#7A9E2D]" />
                <span>
                  Use &quot;<strong>{searchTerm.trim()}</strong>&quot; as custom city
                </span>
              </div>
              <span className={`text-[10px] uppercase tracking-wider font-normal ${isDark ? 'text-neutral-400' : 'text-[#5A625C]'}`}>
                Custom
              </span>
            </button>
          )}

          {/* Section Header */}
          <div
            className={`px-4 py-1.5 text-[10px] uppercase font-bold tracking-wider ${
              isDark ? 'bg-white/5 text-neutral-400' : 'bg-neutral-100 text-[#6E7A71]'
            }`}
          >
            {searchTerm.trim() ? 'Matching Cities' : 'Popular Service Cities'}
          </div>

          {/* List items */}
          <div className={`divide-y ${isDark ? 'divide-white/5' : 'divide-neutral-100'}`}>
            {filteredCities.length > 0 ? (
              filteredCities.map((city) => {
                const isSelected = city.toLowerCase() === value.toLowerCase().trim();
                return (
                  <button
                    key={city}
                    type="button"
                    onClick={() => handleSelectCity(city)}
                    className={`w-full px-4 py-2.5 text-left text-xs flex items-center justify-between transition-colors cursor-pointer ${
                      isDark
                        ? isSelected
                          ? 'bg-white/15 font-bold text-white'
                          : 'hover:bg-white/5 text-neutral-300'
                        : isSelected
                        ? 'bg-neutral-100 font-bold text-[#181B1D]'
                        : 'hover:bg-neutral-50 text-[#5A625C]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <MapPin className="w-3 h-3 text-[#7A9E2D]" />
                      {city}
                    </span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#7A9E2D] font-bold" />}
                  </button>
                );
              })
            ) : (
              <div className={`p-3 text-center text-xs ${isDark ? 'text-neutral-400' : 'text-[#6E7A71]'}`}>
                No predefined match. Press Enter or click above to use &quot;<strong>{searchTerm}</strong>&quot;.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
