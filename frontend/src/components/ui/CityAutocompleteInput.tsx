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
        <label className="block text-xs font-semibold text-[#23272A] mb-1 flex items-center justify-between">
          <span>{label}</span>
          <span className="text-[10px] text-[#6E7A71] font-normal">Type any Indian city</span>
        </label>
      )}

      {/* Input container */}
      <div
        className={`relative flex items-center rounded-xl border bg-white transition-all focus-within:ring-1 focus-within:ring-[#8DB633] focus-within:border-[#8DB633] ${
          error ? 'border-rose-400 ring-rose-200' : 'border-[#8DB633]/30'
        }`}
      >
        <div className="pl-3 pr-1 text-[#8DB633]">
          <MapPin className="w-4 h-4" />
        </div>

        <input
          type="text"
          required={required}
          value={searchTerm}
          onChange={handleInputChange}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className="w-full py-2.5 pr-8 pl-1 text-sm text-[#23272A] placeholder:text-[#6E7A71]/60 outline-none bg-transparent"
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
            className="p-1 text-[#8DB633] hover:text-[#23272A] transition-colors cursor-pointer"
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
        <div className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white rounded-2xl shadow-xl border border-[#8DB633]/30 overflow-hidden max-h-60 overflow-y-auto animate-in fade-in duration-150">
          {/* Custom typed option if not exact match */}
          {searchTerm.trim().length > 0 && !exactMatch && (
            <button
              type="button"
              onClick={() => handleSelectCity(searchTerm.trim())}
              className="w-full px-4 py-2.5 text-left text-xs bg-[#F0F5E5] hover:bg-[#E5EED3] text-[#23272A] font-bold border-b border-[#8DB633]/20 flex items-center justify-between cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#8DB633]" />
                <span>
                  Use &quot;<strong>{searchTerm.trim()}</strong>&quot; as custom city
                </span>
              </div>
              <span className="text-[10px] text-[#8DB633] font-normal uppercase tracking-wider">
                Custom
              </span>
            </button>
          )}

          {/* Section Header */}
          <div className="px-4 py-1.5 bg-[#F0F5E5]/70 text-[10px] uppercase font-bold text-[#6E7A71] tracking-wider">
            {searchTerm.trim() ? 'Matching Cities' : 'Popular Service Cities'}
          </div>

          {/* List items */}
          <div className="divide-y divide-[#E1E8DC]">
            {filteredCities.length > 0 ? (
              filteredCities.map((city) => {
                const isSelected = city.toLowerCase() === value.toLowerCase().trim();
                return (
                  <button
                    key={city}
                    type="button"
                    onClick={() => handleSelectCity(city)}
                    className={`w-full px-4 py-2 text-left text-xs flex items-center justify-between hover:bg-[#F0F5E5] transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#F0F5E5] font-bold text-[#8DB633]'
                        : 'text-[#525D54]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <MapPin className="w-3 h-3 text-[#8DB633]" />
                      {city}
                    </span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#8DB633] font-bold" />}
                  </button>
                );
              })
            ) : (
              <div className="p-3 text-center text-xs text-[#6E7A71]">
                No predefined match. You can type &quot;<strong>{searchTerm}</strong>&quot; and submit.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
