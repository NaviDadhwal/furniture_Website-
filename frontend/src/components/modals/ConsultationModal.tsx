'use client';

import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, ShieldCheck, Layers, Trash2, Info } from 'lucide-react';
import { CITIES, PROPERTY_TYPES, LUXURY_TIERS } from '@/lib/constants';
import { submitConsultationLead } from '@/lib/api';
import { PropertyType, LuxuryTier } from '@/types';
import { useDesignSelection } from '@/context/DesignSelectionContext';

import { CityAutocompleteInput } from '@/components/ui/CityAutocompleteInput';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  const {
    selectedDesigns,
    totalCount,
    estimatedCost,
    removeDesign,
    clearSelections,
  } = useDesignSelection();

  // Tomorrow's date in YYYY-MM-DD for min date picker
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'Bangalore',
    propertyType: '3 BHK' as PropertyType,
    luxuryTier: 'Luxury' as LuxuryTier,
    preferredDate: '',
    preferredTimeSlot: 'Evening (5pm - 8pm)',
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // 1. Validate Full Name
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      setErrorMessage('Please enter your full name (minimum 2 characters).');
      return;
    }

    // 2. Validate 10-digit Indian Mobile Number
    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      setErrorMessage('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setErrorMessage('Mobile number must be a valid 10-digit Indian number starting with 6, 7, 8, or 9.');
      return;
    }

    // 3. Validate Compulsory City
    if (!formData.city.trim()) {
      setErrorMessage('Please type or select your city.');
      return;
    }

    // 4. Validate Compulsory Preferred Consultation Date
    if (!formData.preferredDate) {
      setErrorMessage('Please select a preferred consultation date.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await submitConsultationLead({
        ...formData,
        phone: cleanPhone,
        selectedProducts: selectedDesigns,
      });
      if (res.success) {
        setIsSubmitted(true);
      } else {
        setErrorMessage(res.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setErrorMessage('Failed to connect to server. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-neutral-200 animate-in zoom-in-95 flex flex-col max-h-[92vh]">
        {/* Header decoration */}
        <div className="bg-[#181B1D] text-white p-5 sm:p-8 relative border-b border-white/10 flex-shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold uppercase tracking-wider mb-2 border border-white/15">
            <Sparkles className="w-3.5 h-3.5 text-[#C8DC89]" /> Free 1-on-1 Designer Session
          </div>
          <h3 className="font-serif-luxury font-bold text-xl sm:text-3xl text-white">
            Book Your Design Consultation
          </h3>
          <p className="text-xs sm:text-sm text-white/70 mt-1">
            Get personalized 3D layouts, space planning & itemized estimates from a senior architect.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-8 overflow-y-auto flex-1 bg-white">
          {isSubmitted ? (
            <div className="py-8 text-center">
              <div className="w-16 h-16 rounded-full bg-neutral-100 text-[#7A9E2D] flex items-center justify-center mx-auto mb-4 border border-neutral-200 animate-in zoom-in">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="font-serif-luxury font-bold text-2xl text-[#181B1D]">
                Consultation Confirmed!
              </h4>
              <p className="text-sm text-[#5A625C] mt-2 max-w-sm mx-auto">
                Thank you, <strong>{formData.name}</strong>. Our senior interior architect for <strong>{formData.city}</strong> will contact you at <strong>+91 {formData.phone}</strong> on <strong>{new Date(formData.preferredDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</strong>.
              </p>
              <div className="mt-6 pt-6 border-t border-neutral-100 flex items-center justify-center gap-2 text-xs text-[#6E7A71]">
                <ShieldCheck className="w-4 h-4 text-[#7A9E2D]" /> 100% Confidential • Zero spam guarantee
              </div>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  onClose();
                }}
                className="mt-6 px-8 py-3 rounded-full bg-[#181B1D] text-white font-semibold text-sm hover:bg-[#7A9E2D] transition-colors cursor-pointer border border-white/10"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMessage && (
                <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold border border-rose-200 flex items-center gap-2 animate-in fade-in">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Shortlisted Products Summary Box */}
              {selectedDesigns.length > 0 && (
                <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#181B1D]">
                      <Layers className="w-4 h-4 text-[#7A9E2D]" />
                      <span>{selectedDesigns.length} Shortlisted Designs Included</span>
                    </div>
                    <span className="text-xs font-bold text-[#181B1D]">
                      Est: {estimatedCost.formatted}
                    </span>
                  </div>

                  {/* Horizontal Thumbnails Carousel */}
                  <div
                    className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-none"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                  >
                    {selectedDesigns.map((design) => (
                      <div
                        key={design.id || design.productId || design.title}
                        className="flex items-center gap-2 p-1.5 pr-2.5 rounded-xl bg-white border border-neutral-200 flex-shrink-0 shadow-2xs"
                      >
                        <img
                          src={design.image}
                          alt={design.title}
                          className="w-10 h-10 rounded-lg object-cover bg-neutral-100"
                        />
                        <div className="text-left">
                          <p className="text-[11px] font-bold text-[#181B1D] max-w-[130px] truncate leading-tight">
                            {design.title}
                          </p>
                          <span className="text-[10px] text-[#5A625C] font-semibold block">
                            {design.priceEst || 'Approx. quote'}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeDesign(design.id || design.productId || design.title)}
                          className="text-gray-400 hover:text-red-500 p-0.5 ml-1 cursor-pointer transition-colors"
                          title="Remove design"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <p className="text-[10px] text-[#6E7A71] flex items-center gap-1">
                    <Info className="w-3 h-3 text-[#7A9E2D] flex-shrink-0" />
                    <span>
                      Approximate cost subject to customization, on-site measurements & material selection.
                    </span>
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* 1. Compulsory Name */}
                <div>
                  <label className="block text-xs font-semibold text-[#181B1D] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    placeholder="e.g. Vikram Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-sm text-[#181B1D] focus:border-[#181B1D] focus:ring-1 focus:ring-[#181B1D] outline-none bg-white placeholder:text-[#6E7A71]/60"
                  />
                </div>

                {/* 2. Compulsory Phone with +91 Prefix */}
                <div>
                  <label className="block text-xs font-semibold text-[#181B1D] mb-1">
                    Mobile Number *
                  </label>
                  <div className="flex rounded-xl border border-neutral-200 overflow-hidden focus-within:border-[#181B1D] focus-within:ring-1 focus-within:ring-[#181B1D] bg-white transition-all">
                    <div className="flex items-center gap-1.5 px-3 bg-neutral-100 border-r border-neutral-200 text-xs font-bold text-[#181B1D] select-none">
                      <span className="text-sm">🇮🇳</span>
                      <span>+91</span>
                    </div>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      pattern="[0-9]{10}"
                      placeholder="10-digit number"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          phone: e.target.value.replace(/\D/g, '').slice(0, 10),
                        })
                      }
                      className="flex-1 px-3 py-2.5 text-sm text-[#181B1D] outline-none bg-transparent placeholder:text-[#6E7A71]/60"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* 3. Optional Email */}
                <div>
                  <label className="block text-xs font-semibold text-[#181B1D] mb-1">
                    Email ID (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="name@domain.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-sm text-[#181B1D] focus:border-[#181B1D] focus:ring-1 focus:ring-[#181B1D] outline-none bg-white placeholder:text-[#6E7A71]/60"
                  />
                </div>

                {/* 4. Compulsory Flexible City with Autocomplete */}
                <div>
                  <CityAutocompleteInput
                    value={formData.city}
                    onChange={(newCity) => setFormData({ ...formData, city: newCity })}
                    required
                    label="City *"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#181B1D] mb-1">
                    Property Configuration
                  </label>
                  <select
                    value={formData.propertyType}
                    onChange={(e) =>
                      setFormData({ ...formData, propertyType: e.target.value as PropertyType })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-sm text-[#181B1D] focus:border-[#181B1D] focus:ring-1 focus:ring-[#181B1D] outline-none bg-white cursor-pointer"
                  >
                    {PROPERTY_TYPES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#181B1D] mb-1">
                    Preferred Luxury Tier
                  </label>
                  <select
                    value={formData.luxuryTier}
                    onChange={(e) =>
                      setFormData({ ...formData, luxuryTier: e.target.value as LuxuryTier })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-sm text-[#181B1D] focus:border-[#181B1D] focus:ring-1 focus:ring-[#181B1D] outline-none bg-white cursor-pointer"
                  >
                    {LUXURY_TIERS.map((tier) => (
                      <option key={tier.id} value={tier.id}>
                        {tier.title} ({tier.tagline})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* 5. Compulsory Preferred Date with min date */}
                <div>
                  <label className="block text-xs font-semibold text-[#181B1D] mb-1 flex items-center justify-between">
                    <span>Preferred Date *</span>
                    <span className="text-[10px] text-[#6E7A71]">Compulsory</span>
                  </label>
                  <input
                    type="date"
                    required
                    min={tomorrow}
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-sm text-[#181B1D] focus:border-[#181B1D] focus:ring-1 focus:ring-[#181B1D] outline-none bg-white cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#181B1D] mb-1">
                    Preferred Time Slot
                  </label>
                  <select
                    value={formData.preferredTimeSlot}
                    onChange={(e) =>
                      setFormData({ ...formData, preferredTimeSlot: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-sm text-[#181B1D] focus:border-[#181B1D] focus:ring-1 focus:ring-[#181B1D] outline-none bg-white cursor-pointer"
                  >
                    <option value="Morning (10am - 1pm)">Morning (10am - 1pm)</option>
                    <option value="Afternoon (2pm - 5pm)">Afternoon (2pm - 5pm)</option>
                    <option value="Evening (5pm - 8pm)">Evening (5pm - 8pm)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#181B1D] mb-1">
                  Specific Requirements or Floorplan Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Need open kitchen island with bar counter & pet-friendly fabrics"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl border border-neutral-200 text-sm text-[#181B1D] focus:border-[#181B1D] focus:ring-1 focus:ring-[#181B1D] outline-none resize-none bg-white placeholder:text-[#6E7A71]/60"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-full bg-[#181B1D] text-white font-semibold text-sm hover:bg-[#7A9E2D] transition-all shadow-md active:scale-98 disabled:opacity-50 cursor-pointer border border-white/10 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#C8DC89]" />
                <span>{isSubmitting ? 'Scheduling Session...' : 'Confirm Free 3D Consultation →'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
