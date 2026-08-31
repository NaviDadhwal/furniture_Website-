'use client';

import React, { useState } from 'react';
import { X, MapPin, Phone, CheckCircle2, Sparkles } from 'lucide-react';
import { STUDIO_LOCATIONS, CITIES } from '@/lib/constants';
import { submitStudioVisitLead } from '@/lib/api';

interface StudioVisitModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCity?: string;
}

export const StudioVisitModal: React.FC<StudioVisitModalProps> = ({ isOpen, onClose, selectedCity = 'Bangalore' }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: selectedCity,
    studioLocation: STUDIO_LOCATIONS[0].name,
    preferredDate: '',
    preferredTimeSlot: 'Morning (11am - 1pm)',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const currentStudio = STUDIO_LOCATIONS.find((s) => s.city.toLowerCase() === formData.city.toLowerCase()) || STUDIO_LOCATIONS[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMessage('Please enter your name and phone number');
      return;
    }
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const res = await submitStudioVisitLead({
        ...formData,
        studioLocation: currentStudio.name,
      });
      if (res.success) {
        setIsSubmitted(true);
      } else {
        setErrorMessage(res.error || 'Booking failed. Please try again.');
      }
    } catch {
      setErrorMessage('Failed to connect to server. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-neutral-200 animate-in zoom-in-95">
        {/* Top banner */}
        <div className="bg-[#181B1D] text-white p-6 sm:p-8 relative border-b border-white/10">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold uppercase tracking-wider mb-2 border border-white/15">
            <Sparkles className="w-3.5 h-3.5 text-[#C8DC89]" /> VIP Studio Walkthrough
          </div>
          <h3 className="font-serif-luxury font-bold text-2xl sm:text-3xl text-white">
            Experience Centre VIP Pass
          </h3>
          <p className="text-xs sm:text-sm text-white/70 mt-1">
            Touch German finishes, test kitchen mechanisms & walk through full-scale luxury mockups.
          </p>
        </div>

        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto bg-white">
          {isSubmitted ? (
            <div className="py-8 text-center">
              <div className="w-16 h-16 rounded-full bg-neutral-100 text-[#7A9E2D] flex items-center justify-center mx-auto mb-4 border border-neutral-200 animate-in zoom-in">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="font-serif-luxury font-bold text-2xl text-[#181B1D]">
                Studio VIP Pass Reserved!
              </h4>
              <p className="text-sm text-[#5A625C] mt-2 max-w-md mx-auto">
                We look forward to hosting you at our <strong>{currentStudio.name}</strong> ({currentStudio.city}).
                An SMS with location GPS & complimentary valet parking details has been sent to <strong>{formData.phone}</strong>.
              </p>
              <div className="mt-6 p-4 rounded-2xl bg-neutral-50 border border-neutral-200 text-xs text-[#181B1D] text-left max-w-md mx-auto space-y-1.5">
                <div className="font-semibold flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#7A9E2D]" /> {currentStudio.address}
                </div>
                <div className="text-[#6E7A71] flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#7A9E2D]" /> {currentStudio.phone} • {currentStudio.timings}
                </div>
              </div>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  onClose();
                }}
                className="mt-6 px-8 py-3 rounded-full bg-[#181B1D] text-white font-semibold text-sm hover:bg-[#7A9E2D] transition-colors cursor-pointer border border-white/10"
              >
                Close Pass
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMessage && (
                <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-xs font-medium border border-rose-200">
                  {errorMessage}
                </div>
              )}

              {/* City & Studio Selector */}
              <div>
                <label className="block text-xs font-semibold text-[#181B1D] mb-1.5">
                  Select Experience Studio City
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {CITIES.slice(0, 4).map((city) => (
                    <button
                      type="button"
                      key={city}
                      onClick={() => setFormData({ ...formData, city })}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all text-center cursor-pointer ${
                        formData.city === city
                          ? 'bg-[#181B1D] text-white border-[#181B1D] shadow-sm'
                          : 'bg-white text-[#181B1D] border-neutral-200 hover:bg-neutral-100'
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active studio info card */}
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 text-xs text-[#181B1D] space-y-1">
                <div className="font-semibold text-sm flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#7A9E2D]" /> {currentStudio.name}
                </div>
                <div className="text-[#5A625C]">{currentStudio.address}</div>
                <div className="text-[#6E7A71] text-[11px] pt-1">
                  📞 {currentStudio.phone} • ⏰ {currentStudio.timings}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#181B1D] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-sm text-[#181B1D] focus:border-[#181B1D] outline-none bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#181B1D] mb-1">
                    Mobile Number *
                  </label>
                  <div className="flex rounded-xl border border-neutral-200 overflow-hidden focus-within:border-[#181B1D] bg-white transition-all">
                    <div className="flex items-center gap-1 px-3 bg-neutral-100 border-r border-neutral-200 text-xs font-bold text-[#181B1D] select-none">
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
                      className="flex-1 px-3 py-2.5 text-sm text-[#181B1D] outline-none bg-transparent"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#181B1D] mb-1">
                    Preferred Visit Date *
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-sm text-[#181B1D] focus:border-[#181B1D] outline-none bg-white cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#181B1D] mb-1">
                    Preferred Time Slot
                  </label>
                  <select
                    value={formData.preferredTimeSlot}
                    onChange={(e) => setFormData({ ...formData, preferredTimeSlot: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 text-sm text-[#181B1D] focus:border-[#181B1D] outline-none bg-white"
                  >
                    <option value="Morning (11am - 1pm)">Morning (11am - 1pm)</option>
                    <option value="Afternoon (2pm - 4pm)">Afternoon (2pm - 4pm)</option>
                    <option value="Evening (5pm - 7:30pm)">Evening (5pm - 7:30pm)</option>
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-full bg-[#181B1D] text-white font-semibold text-sm hover:bg-[#7A9E2D] transition-all shadow-md active:scale-98 disabled:opacity-50 cursor-pointer border border-white/10"
                >
                  {isSubmitting ? 'Confirming Studio Pass...' : 'Confirm Studio Visit & Get Valet Pass →'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
