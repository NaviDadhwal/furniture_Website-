'use client';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { MapPin, Check, ChevronDown, X, Sparkles } from 'lucide-react';

export const SUGGESTED_CITIES = [
  'Bangalore',
  'Mumbai',
  'Delhi NCR',
  'Gurgaon',
  'Noida',
  'Hyderabad',
  'Pune',
  'Chennai',
  'Kolkata',
  'Ahmedabad',
  'Chandigarh',
  'Jaipur',
  'Lucknow',
  'Patiala',
  'Ludhiana',
  'Indore',
  'Kochi',
  'Coimbatore',
  'Surat',
  'Bhopal',
  'Dehradun',
  'Vadodara',
  'Nagpur',
  'Goa',
  'Visakhapatnam',
  'Mysore',
  'Amritsar',
  'Udaipur',
];

interface CityAutocompleteInputProps {
  value: string;
  onChange: (city: string) => void;
  required?: boolean;
  placeholder?: string;
  label?: string;
  error?: string;
}

export const CityAutocompleteInput: React.FC<CityAutocompleteInputProps> = ({
  value,
  onChange,
  required = true,
  placeholder = 'Type or select city (e.g. Bangalore, Patiala)',
  label = 'City *',
  error,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(value || '');
  const containerRef = useRef<HTMLDivElement>(null);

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
      return SUGGESTED_CITIES.slice(0, 10);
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
    <div className="relative" ref={containerRef}>
      {label && (
        <label className="block text-xs font-semibold text-[#2C221E] mb-1 flex items-center justify-between">
          <span>{label}</span>
          <span className="text-[10px] text-[#8C7A75] font-normal">Type any Indian city</span>
        </label>
      )}

      {/* Input container */}
      <div
        className={`relative flex items-center rounded-xl border bg-white transition-all focus-within:ring-1 focus-within:ring-[#A79277] focus-within:border-[#A79277] ${
          error ? 'border-rose-400 ring-rose-200' : 'border-[#D1BB9E]'
        }`}
      >
        <div className="pl-3 pr-1 text-[#A79277]">
          <MapPin className="w-4 h-4" />
        </div>

        <input
          type="text"
          required={required}
          value={searchTerm}
          onChange={handleInputChange}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className="w-full py-2.5 pr-8 pl-1 text-sm text-[#2C221E] placeholder:text-[#8C7A75]/60 outline-none bg-transparent"
        />

        {/* Clear / Chevron buttons */}
        <div className="flex items-center pr-2.5 gap-1">
          {searchTerm && (
            <button
              type="button"
              onClick={handleClear}
              className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
              title="Clear input"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 text-[#A79277] hover:text-[#2C221E] transition-colors cursor-pointer"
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
        <div className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-[#FEFAF6] rounded-2xl shadow-xl border border-[#D1BB9E] overflow-hidden max-h-60 overflow-y-auto animate-in fade-in duration-150">
          {/* Custom typed option if not exact match */}
          {searchTerm.trim().length > 0 && !exactMatch && (
            <button
              type="button"
              onClick={() => handleSelectCity(searchTerm.trim())}
              className="w-full px-4 py-2.5 text-left text-xs bg-amber-500/10 hover:bg-amber-500/20 text-[#2C221E] font-bold border-b border-[#D1BB9E]/40 flex items-center justify-between cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#A79277]" />
                <span>
                  Use &quot;<strong>{searchTerm.trim()}</strong>&quot; as custom city
                </span>
              </div>
              <span className="text-[10px] text-[#A79277] font-normal uppercase tracking-wider">
                Custom
              </span>
            </button>
          )}

          {/* Section Header */}
          <div className="px-4 py-1.5 bg-[#EAD8C0]/30 text-[10px] uppercase font-bold text-[#8C7A75] tracking-wider">
            {searchTerm.trim() ? 'Matching Cities' : 'Popular Service Cities'}
          </div>

          {/* List items */}
          <div className="divide-y divide-[#EAD8C0]/30">
            {filteredCities.length > 0 ? (
              filteredCities.map((city) => {
                const isSelected = city.toLowerCase() === value.toLowerCase().trim();
                return (
                  <button
                    key={city}
                    type="button"
                    onClick={() => handleSelectCity(city)}
                    className={`w-full px-4 py-2 text-left text-xs flex items-center justify-between hover:bg-[#EAD8C0]/40 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#EAD8C0]/60 font-bold text-[#2C221E]'
                        : 'text-[#57483E]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <MapPin className="w-3 h-3 text-[#A79277]" />
                      {city}
                    </span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-emerald-600 font-bold" />}
                  </button>
                );
              })
            ) : (
              <div className="p-3 text-center text-xs text-[#8C7A75]">
                No predefined match. You can type &quot;<strong>{searchTerm}</strong>&quot; and submit.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
