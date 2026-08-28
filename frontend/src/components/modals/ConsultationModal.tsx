'use client';

import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';
import { CITIES, PROPERTY_TYPES, LUXURY_TIERS } from '@/lib/constants';
import { submitConsultationLead } from '@/lib/api';
import { PropertyType, LuxuryTier } from '@/types';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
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
    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMessage('Please enter your name and valid phone number');
      return;
    }
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const res = await submitConsultationLead(formData);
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
      <div className="relative w-full max-w-xl bg-[#FEFAF6] rounded-3xl shadow-2xl overflow-hidden border border-[#D1BB9E]/60 animate-in zoom-in-95 flex flex-col max-h-[92vh]">
        {/* Header decoration */}
        <div className="bg-[#2C221E] text-[#FEFAF6] p-5 sm:p-8 relative border-b border-[#A79277]/30 flex-shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#A79277]/20 text-[#D1BB9E] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#D1BB9E]/30">
            <Sparkles className="w-3.5 h-3.5" /> Free 1-on-1 Designer Session
          </div>
          <h3 className="font-serif-luxury font-bold text-xl sm:text-3xl text-[#FEFAF6]">
            Book Your Design Consultation
          </h3>
          <p className="text-xs sm:text-sm text-[#EAD8C0] mt-1">
            Get personalized 3D layouts, space planning & itemized estimates from a senior architect.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-8 overflow-y-auto flex-1">
          {isSubmitted ? (
            <div className="py-8 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4 animate-in zoom-in">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="font-serif-luxury font-bold text-2xl text-[#2C221E]">
                Consultation Confirmed!
              </h4>
              <p className="text-sm text-[#57483E] mt-2 max-w-sm mx-auto">
                Thank you, <strong>{formData.name}</strong>. Our senior interior architect for <strong>{formData.city}</strong> will contact you at <strong>{formData.phone}</strong> within 2 business hours.
              </p>
              <div className="mt-6 pt-6 border-t border-[#EAD8C0] flex items-center justify-center gap-2 text-xs text-[#8C7A75]">
                <ShieldCheck className="w-4 h-4 text-[#A79277]" /> 100% Confidential • Zero spam guarantee
              </div>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  onClose();
                }}
                className="mt-6 px-8 py-3 rounded-full bg-[#A79277] text-[#FEFAF6] font-semibold text-sm hover:bg-[#8F795E] transition-colors cursor-pointer border border-[#FEFAF6]/20"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMessage && (
                <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-xs font-medium border border-rose-200">
                  {errorMessage}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#2C221E] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vikram Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D1BB9E] text-sm text-[#2C221E] focus:border-[#A79277] focus:ring-1 focus:ring-[#A79277] outline-none bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2C221E] mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D1BB9E] text-sm text-[#2C221E] focus:border-[#A79277] focus:ring-1 focus:ring-[#A79277] outline-none bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#2C221E] mb-1">
                    Email ID (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="name@domain.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D1BB9E] text-sm text-[#2C221E] focus:border-[#A79277] focus:ring-1 focus:ring-[#A79277] outline-none bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2C221E] mb-1">
                    City *
                  </label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D1BB9E] text-sm text-[#2C221E] focus:border-[#A79277] focus:ring-1 focus:ring-[#A79277] outline-none bg-white"
                  >
                    {CITIES.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#2C221E] mb-1">
                    Property Configuration
                  </label>
                  <select
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value as PropertyType })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D1BB9E] text-sm text-[#2C221E] focus:border-[#A79277] focus:ring-1 focus:ring-[#A79277] outline-none bg-white"
                  >
                    {PROPERTY_TYPES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2C221E] mb-1">
                    Preferred Luxury Tier
                  </label>
                  <select
                    value={formData.luxuryTier}
                    onChange={(e) => setFormData({ ...formData, luxuryTier: e.target.value as LuxuryTier })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D1BB9E] text-sm text-[#2C221E] focus:border-[#A79277] focus:ring-1 focus:ring-[#A79277] outline-none bg-white"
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
                <div>
                  <label className="block text-xs font-semibold text-[#2C221E] mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D1BB9E] text-sm text-[#2C221E] focus:border-[#A79277] focus:ring-1 focus:ring-[#A79277] outline-none bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2C221E] mb-1">
                    Preferred Time Slot
                  </label>
                  <select
                    value={formData.preferredTimeSlot}
                    onChange={(e) => setFormData({ ...formData, preferredTimeSlot: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D1BB9E] text-sm text-[#2C221E] focus:border-[#A79277] focus:ring-1 focus:ring-[#A79277] outline-none bg-white"
                  >
                    <option value="Morning (10am - 1pm)">Morning (10am - 1pm)</option>
                    <option value="Afternoon (2pm - 5pm)">Afternoon (2pm - 5pm)</option>
                    <option value="Evening (5pm - 8pm)">Evening (5pm - 8pm)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2C221E] mb-1">
                  Specific Requirements or Floorplan Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Need open kitchen island with bar counter & pet-friendly fabrics"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl border border-[#D1BB9E] text-sm text-[#2C221E] focus:border-[#A79277] focus:ring-1 focus:ring-[#A79277] outline-none resize-none bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-full bg-[#A79277] text-[#FEFAF6] font-semibold text-sm hover:bg-[#8F795E] transition-all shadow-md active:scale-98 disabled:opacity-50 cursor-pointer border border-[#FEFAF6]/20"
              >
                {isSubmitting ? 'Scheduling Session...' : 'Confirm Free 3D Consultation →'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
