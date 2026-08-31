'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Clock,
  Home,
  Crown,
  Layers,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Save,
  Trash2,
  ExternalLink,
  ShieldCheck,
  Building2,
} from 'lucide-react';
import { LeadItem, LeadStatus } from '@/types';

interface LeadDetailModalProps {
  lead: LeadItem | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateStatus: (id: string, newStatus: LeadStatus) => Promise<void>;
  onUpdateNotes: (id: string, notes: string) => Promise<void>;
  onDeleteLead: (id: string) => Promise<void>;
}

const STATUS_OPTIONS: LeadStatus[] = [
  'New',
  'Contacted',
  'In Consultation',
  'Converted',
  'Closed',
];

const STATUS_COLORS: Record<LeadStatus, { bg: string; text: string; border: string }> = {
  New: { bg: 'bg-amber-500/10', text: 'text-amber-700', border: 'border-amber-500/30' },
  Contacted: { bg: 'bg-blue-500/10', text: 'text-blue-700', border: 'border-blue-500/30' },
  'In Consultation': { bg: 'bg-purple-500/10', text: 'text-purple-700', border: 'border-purple-500/30' },
  Converted: { bg: 'bg-emerald-500/10', text: 'text-emerald-700', border: 'border-emerald-500/30' },
  Closed: { bg: 'bg-gray-500/10', text: 'text-gray-600', border: 'border-gray-500/30' },
};

export const LeadDetailModal: React.FC<LeadDetailModalProps> = ({
  lead,
  isOpen,
  onClose,
  onUpdateStatus,
  onUpdateNotes,
  onDeleteLead,
}) => {
  const [currentStatus, setCurrentStatus] = useState<LeadStatus>('New');
  const [notes, setNotes] = useState('');
  const [savingNotes, setSavingNotes] = useState(false);
  const [notesSaved, setNotesSaved] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (lead) {
      setCurrentStatus(lead.status);
      setNotes(lead.notes || '');
      setNotesSaved(false);
      setConfirmDelete(false);
    }
  }, [lead]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !lead) return null;

  const handleStatusChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = e.target.value as LeadStatus;
    setCurrentStatus(newStatus);
    await onUpdateStatus(lead._id, newStatus);
  };

  const handleSaveNotes = async () => {
    setSavingNotes(true);
    try {
      await onUpdateNotes(lead._id, notes);
      setNotesSaved(true);
      setTimeout(() => setNotesSaved(false), 2500);
    } finally {
      setSavingNotes(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onDeleteLead(lead._id);
      onClose();
    } finally {
      setDeleting(false);
    }
  };

  const formatPrice = (val?: number) => {
    if (!val) return '₹0';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  // WhatsApp click-to-chat URL with shortlisted products
  const cleanPhone = lead.phone.replace(/\D/g, '');
  const waPhone = cleanPhone.startsWith('91') ? cleanPhone : `91${cleanPhone}`;
  const shortlistedTitles = (lead.selectedProducts || []).map((p) => p.title).join(', ');
  const waText = encodeURIComponent(
    shortlistedTitles
      ? `Hello ${lead.name}, this is Spiritual Home Solutions regarding your interior design inquiry for ${lead.propertyType} and your shortlisted designs (${shortlistedTitles}). Our architect has prepared initial 3D concept notes. When is a good time for a quick 5-min call?`
      : `Hello ${lead.name}, this is Spiritual Home Solutions regarding your interior design inquiry for ${lead.propertyType}. How can we assist you today?`
  );
  const whatsappUrl = `https://wa.me/${waPhone}?text=${waText}`;  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-3xl shadow-2xl border border-[#8DB633]/30 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="bg-[#181B1D] text-white px-6 py-5 flex items-center justify-between border-b border-[#8DB633]/30 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#8DB633] flex items-center justify-center text-white font-bold font-serif-luxury text-lg shadow-sm">
              {lead.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif-luxury font-bold text-lg sm:text-xl text-white">
                  {lead.name}
                </h3>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${STATUS_COLORS[currentStatus].bg} ${STATUS_COLORS[currentStatus].text} ${STATUS_COLORS[currentStatus].border}`}
                >
                  {currentStatus}
                </span>
              </div>
              <p className="text-xs text-[#C8DC89] flex items-center gap-1.5 mt-0.5">
                <span>Lead ID: {lead._id}</span>
                <span>•</span>
                <span>Source: {lead.source}</span>
                <span>•</span>
                <span>{new Date(lead.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#23272A] hover:bg-[#8DB633] text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-1 bg-white">
          {/* Quick Communication Actions Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <a
              href={`tel:${lead.phone}`}
              className="px-4 py-3 rounded-2xl bg-[#F0F5E5] hover:bg-[#E5EED3] text-[#23272A] border border-[#8DB633]/30 flex items-center justify-center gap-2 text-xs font-bold transition-all shadow-xs"
            >
              <Phone className="w-4 h-4 text-[#8DB633]" />
              <span>Call: {lead.phone}</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center gap-2 text-xs font-bold transition-all shadow-xs"
            >
              <MessageSquare className="w-4 h-4 text-white" />
              <span>Chat on WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </a>

            {lead.email ? (
              <a
                href={`mailto:${lead.email}?subject=Spiritual Home Solutions - Your Interior Consultation`}
                className="px-4 py-3 rounded-2xl bg-[#F0F5E5] hover:bg-[#E5EED3] text-[#23272A] border border-[#8DB633]/30 flex items-center justify-center gap-2 text-xs font-bold transition-all shadow-xs truncate"
              >
                <Mail className="w-4 h-4 text-[#8DB633]" />
                <span className="truncate">Email Client</span>
              </a>
            ) : (
              <div className="px-4 py-3 rounded-2xl bg-gray-100 text-gray-400 border border-gray-200 flex items-center justify-center gap-2 text-xs">
                <Mail className="w-4 h-4" />
                <span>No Email Provided</span>
              </div>
            )}
          </div>

          {/* Customer Shortlisted Products & Reference Images */}
          {lead.selectedProducts && lead.selectedProducts.length > 0 && (
            <div className="p-5 rounded-2xl bg-[#F0F5E5]/60 border border-[#8DB633]/30 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#8DB633]" />
                  <h4 className="font-serif-luxury font-bold text-sm text-[#23272A]">
                    Client Shortlisted Designs ({lead.selectedProducts.length} Products Liked)
                  </h4>
                </div>
                <span className="text-[11px] font-bold text-[#8DB633] uppercase tracking-wider">
                  Visual Quotation Context
                </span>
              </div>

              {/* Grid of Shortlisted Products */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {lead.selectedProducts.map((prod, idx) => (
                  <div
                    key={idx}
                    className="flex gap-3 p-3 rounded-2xl bg-white border border-[#8DB633]/25 shadow-2xs hover:shadow-sm transition-all"
                  >
                    {/* Image Thumbnail with Link */}
                    <a
                      href={prod.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-[#F0F5E5] group cursor-pointer block border border-[#8DB633]/30"
                      title="Open full reference image"
                    >
                      <img
                        src={prod.image}
                        alt={prod.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                        <ExternalLink className="w-4 h-4" />
                      </div>
                    </a>

                    {/* Product Meta */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        {prod.category && (
                          <span className="text-[9px] font-bold uppercase tracking-wider text-[#8DB633] block">
                            {prod.category}
                          </span>
                        )}
                        <h5 className="font-serif-luxury font-bold text-xs text-[#23272A] leading-snug line-clamp-2">
                          {prod.title}
                        </h5>
                        {prod.dimensions && (
                          <span className="text-[10px] text-[#6E7A71] block mt-0.5">
                            {prod.dimensions}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-1 pt-1 border-t border-[#8DB633]/20">
                        <span className="text-[11px] font-bold text-[#23272A]">
                          {prod.priceEst || 'Approx. estimate'}
                        </span>
                        <a
                          href={prod.image}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] text-[#8DB633] hover:underline flex items-center gap-0.5 font-semibold"
                        >
                          <span>View Image</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Client & Property Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Contact Specs */}
            <div className="p-5 rounded-2xl bg-white border border-[#8DB633]/25 space-y-3">
              <span className="text-[10px] uppercase tracking-wider font-bold text-[#8DB633] block">
                Client Profile
              </span>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#6E7A71]">Full Name:</span>
                  <strong className="text-[#23272A]">{lead.name}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6E7A71]">Mobile:</span>
                  <strong className="text-[#23272A]">{lead.phone}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6E7A71]">Email:</span>
                  <span className="text-[#23272A] font-medium">{lead.email || '—'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6E7A71]">City:</span>
                  <strong className="text-[#23272A] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#8DB633]" />
                    {lead.city}
                  </strong>
                </div>
              </div>
            </div>

            {/* Property & Specification */}
            <div className="p-5 rounded-2xl bg-white border border-[#8DB633]/25 space-y-3">
              <span className="text-[10px] uppercase tracking-wider font-bold text-[#8DB633] block">
                Interior Configuration
              </span>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#6E7A71]">Property Layout:</span>
                  <strong className="text-[#23272A]">{lead.propertyType}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6E7A71]">Luxury Tier:</span>
                  <span className="px-2 py-0.5 rounded bg-[#F0F5E5] text-[#23272A] border border-[#8DB633]/30 font-bold">
                    {lead.luxuryTier}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6E7A71]">Estimated BOQ:</span>
                  <strong className="text-[#23272A] font-serif-luxury text-sm">
                    {lead.estimatedPriceMin ? `${formatPrice(lead.estimatedPriceMin)} – ${formatPrice(lead.estimatedPriceMax)}` : 'Custom Quote'}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6E7A71]">Source Channel:</span>
                  <span className="text-[#23272A] font-semibold">{lead.source}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Consultation / Studio Appointment Details (If applicable) */}
          {(lead.preferredDate || lead.preferredTimeSlot || lead.studioLocation) && (
            <div className="p-5 rounded-2xl bg-[#F0F5E5]/50 border border-[#8DB633]/25 space-y-2">
              <span className="text-[10px] uppercase tracking-wider font-bold text-[#8DB633] block">
                Appointment Preferences
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                {lead.preferredDate && (
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#8DB633]" />
                    <span>
                      Date:{' '}
                      <strong>
                        {new Date(lead.preferredDate).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </strong>
                    </span>
                  </div>
                )}
                {lead.preferredTimeSlot && (
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#8DB633]" />
                    <span>
                      Slot: <strong>{lead.preferredTimeSlot}</strong>
                    </span>
                  </div>
                )}
                {lead.studioLocation && (
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#8DB633]" />
                    <span>
                      Studio: <strong>{lead.studioLocation}</strong>
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Selected Spaces Chips */}
          {lead.selectedAreas && lead.selectedAreas.length > 0 && (
            <div>
              <span className="text-[10px] uppercase tracking-wider font-bold text-[#8DB633] block mb-2">
                Selected Spaces ({lead.selectedAreas.length} Modules):
              </span>
              <div className="flex flex-wrap gap-2">
                {lead.selectedAreas.map((area, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full bg-white border border-[#8DB633]/30 text-xs font-semibold text-[#23272A] shadow-2xs"
                  >
                    ✓ {area}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Pipeline Status & Team Notes Editor */}
          <div className="p-5 rounded-2xl bg-white border border-[#8DB633]/25 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <label className="block text-xs font-bold text-[#23272A] uppercase mb-1">
                  Update Lead Pipeline Status
                </label>
                <p className="text-[11px] text-[#6E7A71]">
                  Changes save instantaneously to the backend database.
                </p>
              </div>

              <select
                value={currentStatus}
                onChange={handleStatusChange}
                className="px-4 py-2.5 rounded-xl bg-white border-2 border-[#8DB633] text-xs font-bold text-[#23272A] focus:outline-none focus:ring-2 focus:ring-[#8DB633] cursor-pointer"
              >
                {STATUS_OPTIONS.map((st) => (
                  <option key={st} value={st}>
                    Status: {st}
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-3 border-t border-[#8DB633]/20">
              <label className="block text-xs font-bold text-[#23272A] uppercase mb-1.5">
                Internal Team Notes & Designer Assignment
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add conversation notes, client budget flexibility, assigned senior architect, site measurement status..."
                className="w-full p-3 rounded-xl bg-white border border-[#8DB633]/30 text-xs text-[#23272A] focus:outline-none focus:ring-2 focus:ring-[#8DB633] resize-none leading-relaxed"
              />

              <div className="flex items-center justify-between mt-2">
                <span className="text-[11px] text-emerald-700 font-semibold">
                  {notesSaved ? '✓ Notes successfully saved' : ''}
                </span>

                <button
                  onClick={handleSaveNotes}
                  disabled={savingNotes}
                  className="px-5 py-2 rounded-full bg-[#8DB633] hover:bg-[#759C20] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{savingNotes ? 'Saving...' : 'Save Notes'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-[#F0F5E5]/40 px-6 py-4 border-t border-[#8DB633]/25 flex items-center justify-between flex-shrink-0">
          {!confirmDelete ? (
            <button
              onClick={() => setConfirmDelete(true)}
              className="text-xs text-rose-600 hover:text-rose-800 font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete Lead</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs text-rose-800 font-bold">Confirm delete?</span>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                {deleting ? 'Deleting...' : 'Yes, Delete'}
              </button>
              <button
                onClick={() => setConfirmDelete(false)}
                className="px-3 py-1 rounded-lg bg-gray-200 text-gray-700 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}

          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-[#181B1D] hover:bg-[#23272A] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};
