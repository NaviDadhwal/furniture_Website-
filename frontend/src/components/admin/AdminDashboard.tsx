'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import {
  Users,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  Search,
  Filter,
  Download,
  RefreshCw,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Eye,
  CheckCircle2,
  Clock,
  Trash2,
  ExternalLink,
  MessageSquare,
  Building2,
  Crown,
  FileSpreadsheet,
  Layers,
  ArrowUpDown,
  X,
  SlidersHorizontal,
} from 'lucide-react';
import { AdminUser, LeadItem, LeadStatus, LeadSource, LuxuryTier } from '@/types';
import {
  fetchAdminLeads,
  updateAdminLead,
  deleteAdminLead,
  generateLeadsCSV,
  adminLogout,
} from '@/lib/api';
import { CITIES } from '@/lib/constants';
import { BrandLogo } from '@/components/common/BrandLogo';
import { LeadDetailModal } from './LeadDetailModal';

interface AdminDashboardProps {
  currentUser: AdminUser;
  onLogout: () => void;
}

const STATUS_CONFIG: Record<LeadStatus, { label: string; badgeClass: string }> = {
  New: {
    label: 'New',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-300 font-bold',
  },
  Contacted: {
    label: 'Contacted',
    badgeClass: 'bg-blue-100 text-blue-800 border-blue-300 font-semibold',
  },
  'In Consultation': {
    label: 'In Consultation',
    badgeClass: 'bg-purple-100 text-purple-800 border-purple-300 font-semibold',
  },
  Converted: {
    label: 'Converted (Won)',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300 font-bold',
  },
  Closed: {
    label: 'Closed',
    badgeClass: 'bg-gray-100 text-gray-700 border-gray-300 font-medium',
  },
};

const SOURCE_TABS: { id: LeadSource | 'All'; label: string }[] = [
  { id: 'All', label: 'All Inquiries' },
  { id: 'Calculator', label: 'Cost Calculator' },
  { id: 'Consultation Modal', label: 'Consultation Bookings' },
  { id: 'Studio Visit', label: 'Studio Visits' },
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ currentUser, onLogout }) => {
  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLead, setSelectedLead] = useState<LeadItem | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Filters & Pagination State
  const [activeSource, setActiveSource] = useState<LeadSource | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<LeadStatus | 'All'>('All');
  const [tierFilter, setTierFilter] = useState<LuxuryTier | 'All'>('All');
  const [cityFilter, setCityFilter] = useState<string>('All');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [pagination, setPagination] = useState({ total: 0, totalPages: 1 });

  const loadLeads = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchAdminLeads({
        page,
        limit,
        status: statusFilter,
        source: activeSource,
        luxuryTier: tierFilter,
        city: cityFilter,
        search: searchQuery,
      });

      if (res.success && res.data) {
        setLeads(res.data || []);
        setPagination(res.pagination || { total: 0, totalPages: 1 });
      }
    } catch (err) {
      console.error('Failed to fetch admin leads:', err);
    } finally {
      setLoading(false);
    }
  }, [page, limit, statusFilter, activeSource, tierFilter, cityFilter, searchQuery]);

  useEffect(() => {
    loadLeads();
  }, [loadLeads]);

  // Lead status update
  const handleUpdateStatus = async (id: string, newStatus: LeadStatus) => {
    try {
      const res = await updateAdminLead(id, { status: newStatus });
      if (res.success && res.data) {
        setLeads((prev) =>
          prev.map((item) => (item._id === id ? { ...item, status: newStatus } : item))
        );
        if (selectedLead && selectedLead._id === id) {
          setSelectedLead({ ...selectedLead, status: newStatus });
        }
      }
    } catch (err) {
      console.error('Failed to update lead status:', err);
    }
  };

  // Lead notes update
  const handleUpdateNotes = async (id: string, newNotes: string) => {
    try {
      const res = await updateAdminLead(id, { notes: newNotes });
      if (res.success && res.data) {
        setLeads((prev) =>
          prev.map((item) => (item._id === id ? { ...item, notes: newNotes } : item))
        );
        if (selectedLead && selectedLead._id === id) {
          setSelectedLead({ ...selectedLead, notes: newNotes });
        }
      }
    } catch (err) {
      console.error('Failed to update lead notes:', err);
    }
  };

  // Delete lead
  const handleDeleteLead = async (id: string) => {
    if (!confirm('Are you sure you want to permanently delete this lead? This action cannot be undone.')) {
      return;
    }

    try {
      const res = await deleteAdminLead(id);
      if (res.success) {
        setLeads((prev) => prev.filter((item) => item._id !== id));
        if (selectedLead && selectedLead._id === id) {
          setModalOpen(false);
          setSelectedLead(null);
        }
      }
    } catch (err) {
      console.error('Failed to delete lead:', err);
    }
  };

  // Export CSV
  const handleExportCSV = () => {
    const csvContent = generateLeadsCSV(leads);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Spiritual_Home_Leads_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Reset filters
  const handleResetFilters = () => {
    setActiveSource('All');
    setSearchQuery('');
    setStatusFilter('All');
    setTierFilter('All');
    setCityFilter('All');
    setPage(1);
  };

  // Aggregated Pipeline Metrics
  const metrics = useMemo(() => {
    const total = pagination.total || leads.length;
    const newCount = leads.filter((l) => l.status === 'New').length;
    const inConsultation = leads.filter((l) => l.status === 'In Consultation').length;
    const converted = leads.filter((l) => l.status === 'Converted').length;
    
    // Sum estimated price
    const pipelineValue = leads.reduce((acc, l) => acc + (l.estimatedPriceMax || 0), 0);
    const formattedPipeline = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(pipelineValue);

    return { total, newCount, inConsultation, converted, formattedPipeline };
  }, [leads, pagination.total]);

  const formatPrice = (val?: number) => {
    if (!val) return 'Custom';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="min-h-screen bg-[#F9FAF7] text-[#23272A] flex flex-col justify-between">
      {/* Top Admin Navigation Header */}
      <header className="bg-[#181B1D] text-white border-b border-[#8DB633]/30 sticky top-0 z-40 shadow-lg">
        <div className="max-w-[96vw] xl:max-w-[94vw] mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5 group">
              <BrandLogo variant="light" size="sm" showText={false} />
              <div className="flex flex-col">
                <span className="font-serif-luxury font-bold text-white text-base tracking-tight leading-none">
                  Spiritual Home Solutions
                </span>
                <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-[#8DB633] leading-none mt-1">
                  Executive Admin Portal
                </span>
              </div>
            </Link>
          </div>

          {/* User Info & Actions */}
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#23272A] hover:bg-[#8DB633] text-xs font-semibold text-white transition-colors border border-[#8DB633]/30"
            >
              <span>View Website</span>
              <ExternalLink className="w-3 h-3" />
            </Link>

            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#181B1D] border border-[#8DB633]/30 text-xs">
              <div className="w-2 h-2 rounded-full bg-[#8DB633] animate-pulse" />
              <span className="text-white font-medium">{currentUser.name}</span>
              <span className="text-[10px] font-bold uppercase px-1.5 py-0.2 rounded bg-[#8DB633] text-white">
                {currentUser.role}
              </span>
            </div>

            <button
              onClick={() => {
                adminLogout();
                onLogout();
              }}
              className="px-3.5 py-1.5 rounded-full bg-rose-950/60 hover:bg-rose-900 text-rose-200 text-xs font-bold transition-colors flex items-center gap-1.5 border border-rose-700/50 cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-[96vw] xl:max-w-[94vw] mx-auto w-full px-4 sm:px-8 py-8 space-y-8">
        
        {/* Top Key Metrics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5 sm:gap-4">
          <div className="p-3.5 sm:p-5 rounded-2xl bg-white border border-[#8DB633]/25 shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between text-[10px] sm:text-xs text-[#6E7A71] font-semibold uppercase tracking-wider">
              <span>Total Leads</span>
              <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8DB633]" />
            </div>
            <div className="font-serif-luxury font-bold text-xl sm:text-3xl text-[#23272A] mt-1.5 sm:mt-2">
              {metrics.total}
            </div>
            <span className="text-[9px] sm:text-[10px] text-[#6E7A71] mt-0.5">All channels</span>
          </div>

          <div className="p-3.5 sm:p-5 rounded-2xl bg-white border border-amber-300 shadow-xs flex flex-col justify-between bg-amber-50/20">
            <div className="flex items-center justify-between text-[10px] sm:text-xs text-amber-800 font-semibold uppercase tracking-wider">
              <span>New Leads</span>
              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-600" />
            </div>
            <div className="font-serif-luxury font-bold text-xl sm:text-3xl text-amber-700 mt-1.5 sm:mt-2">
              {metrics.newCount}
            </div>
            <span className="text-[9px] sm:text-[10px] text-amber-700 mt-0.5">Action required</span>
          </div>

          <div className="p-3.5 sm:p-5 rounded-2xl bg-white border border-purple-300 shadow-xs flex flex-col justify-between bg-purple-50/20">
            <div className="flex items-center justify-between text-[10px] sm:text-xs text-purple-800 font-semibold uppercase tracking-wider">
              <span>Consultation</span>
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-600" />
            </div>
            <div className="font-serif-luxury font-bold text-xl sm:text-3xl text-purple-800 mt-1.5 sm:mt-2">
              {metrics.inConsultation}
            </div>
            <span className="text-[9px] sm:text-[10px] text-purple-700 mt-0.5">3D design stage</span>
          </div>

          <div className="p-3.5 sm:p-5 rounded-2xl bg-white border border-emerald-300 shadow-xs flex flex-col justify-between bg-emerald-50/20">
            <div className="flex items-center justify-between text-[10px] sm:text-xs text-emerald-800 font-semibold uppercase tracking-wider">
              <span>Converted</span>
              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600" />
            </div>
            <div className="font-serif-luxury font-bold text-xl sm:text-3xl text-emerald-700 mt-1.5 sm:mt-2">
              {metrics.converted}
            </div>
            <span className="text-[9px] sm:text-[10px] text-emerald-700 mt-0.5">BOQ signed</span>
          </div>

          <div className="col-span-2 md:col-span-1 p-3.5 sm:p-5 rounded-2xl bg-[#181B1D] text-white border border-[#8DB633]/40 shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between text-[10px] sm:text-xs text-[#C8DC89] font-semibold uppercase tracking-wider">
              <span>Est. Pipeline</span>
              <FileSpreadsheet className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8DB633]" />
            </div>
            <div className="font-serif-luxury font-bold text-lg sm:text-2xl text-white mt-1.5 sm:mt-2">
              {metrics.formattedPipeline}
            </div>
            <span className="text-[9px] sm:text-[10px] text-[#E5EED3]/70 mt-0.5">Active inquiries volume</span>
          </div>
        </div>

        {/* Source Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-[#8DB633]/25 pb-3 overflow-x-auto scrollbar-none">
          {SOURCE_TABS.map((tab) => {
            const active = activeSource === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveSource(tab.id);
                  setPage(1);
                }}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#181B1D] text-white shadow-sm'
                    : 'bg-[#F0F5E5] text-[#23272A] hover:bg-[#E5EED3]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Search, Filter Toolbar & Export Actions */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#F0F5E5]/40 border border-[#8DB633]/25 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#8DB633] absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search by client name, mobile, email, city..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-[#8DB633]/30 text-xs text-[#23272A] focus:outline-none focus:ring-2 focus:ring-[#8DB633]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3 text-[#8DB633] hover:text-[#23272A]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Filter Dropdowns & Actions */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Status Dropdown */}
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as any);
                setPage(1);
              }}
              className="px-3 py-2 rounded-xl bg-white border border-[#8DB633]/30 text-xs text-[#23272A] font-medium focus:outline-none focus:ring-2 focus:ring-[#8DB633] cursor-pointer"
            >
              <option value="All">Status: All</option>
              <option value="New">Status: New</option>
              <option value="Contacted">Status: Contacted</option>
              <option value="In Consultation">Status: In Consultation</option>
              <option value="Converted">Status: Converted</option>
              <option value="Closed">Status: Closed</option>
            </select>

            {/* Luxury Tier Dropdown */}
            <select
              value={tierFilter}
              onChange={(e) => {
                setTierFilter(e.target.value as any);
                setPage(1);
              }}
              className="px-3 py-2 rounded-xl bg-white border border-[#8DB633]/30 text-xs text-[#23272A] font-medium focus:outline-none focus:ring-2 focus:ring-[#8DB633] cursor-pointer"
            >
              <option value="All">Tier: All</option>
              <option value="Essentials">Essentials</option>
              <option value="Luxury">Luxury</option>
              <option value="Ultra Luxury">Ultra Luxury</option>
            </select>

            {/* City Dropdown */}
            <select
              value={cityFilter}
              onChange={(e) => {
                setCityFilter(e.target.value);
                setPage(1);
              }}
              className="px-3 py-2 rounded-xl bg-white border border-[#8DB633]/30 text-xs text-[#23272A] font-medium focus:outline-none focus:ring-2 focus:ring-[#8DB633] cursor-pointer"
            >
              <option value="All">City: All</option>
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
              <option value="Patiala">Patiala</option>
            </select>

            {/* Refresh Button */}
            <button
              onClick={loadLeads}
              disabled={loading}
              className="p-2.5 rounded-xl bg-white hover:bg-[#F0F5E5] border border-[#8DB633]/30 text-[#23272A] transition-colors cursor-pointer"
              title="Refresh Leads"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            </button>

            {/* Export to CSV */}
            <button
              onClick={handleExportCSV}
              className="px-4 py-2 rounded-xl bg-[#181B1D] hover:bg-[#23272A] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer border border-[#8DB633]/30"
              title="Export all visible leads to CSV"
            >
              <Download className="w-3.5 h-3.5 text-[#8DB633]" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Main Leads Table */}
        <div className="space-y-2">
          <div className="sm:hidden text-[11px] text-[#8DB633] font-semibold px-2 flex items-center justify-between">
            <span>← Swipe table horizontally to inspect all columns →</span>
            <span>{leads.length} records</span>
          </div>

          <div className="bg-white rounded-3xl border border-[#8DB633]/25 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[980px]">
              <thead>
                <tr className="bg-[#181B1D] text-white text-[11px] uppercase tracking-wider">
                  <th className="p-4 font-serif-luxury w-28">Date</th>
                  <th className="p-4 font-serif-luxury">Client Name</th>
                  <th className="p-4 font-serif-luxury">Contact Info</th>
                  <th className="p-4 font-serif-luxury">Property & Spaces</th>
                  <th className="p-4 font-serif-luxury">Luxury Tier</th>
                  <th className="p-4 font-serif-luxury">Estimate (BOQ)</th>
                  <th className="p-4 font-serif-luxury">Source</th>
                  <th className="p-4 font-serif-luxury">Status</th>
                  <th className="p-4 font-serif-luxury text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#8DB633]/20 text-xs text-[#23272A]">
                {leads.length > 0 ? (
                  leads.map((lead) => {
                    const statusInfo = STATUS_CONFIG[lead.status] || STATUS_CONFIG.New;
                    const cleanPhone = lead.phone.replace(/\D/g, '');
                    const waPhone = cleanPhone.startsWith('91') ? cleanPhone : `91${cleanPhone}`;
                    const whatsappUrl = `https://wa.me/${waPhone}?text=${encodeURIComponent(`Hello ${lead.name}, this is Spiritual Home Solutions regarding your interior design inquiry for ${lead.propertyType}.`)}`;

                    return (
                      <tr
                        key={lead._id}
                        className="hover:bg-[#F0F5E5]/40 transition-colors group"
                      >
                        {/* Date */}
                        <td className="p-4 text-[#6E7A71] whitespace-nowrap">
                          <div>
                            {new Date(lead.createdAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                            })}
                          </div>
                          <span className="text-[10px] text-[#8DB633]">
                            {new Date(lead.createdAt).toLocaleTimeString('en-IN', {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </td>

                        {/* Client Name & City */}
                        <td className="p-4 font-bold text-[#23272A]">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setSelectedLead(lead);
                                setModalOpen(true);
                              }}
                              className="font-serif-luxury font-bold text-sm text-[#23272A] hover:text-[#8DB633] text-left transition-colors cursor-pointer"
                            >
                              {lead.name}
                            </button>
                          </div>
                          <div className="text-[11px] text-[#6E7A71] flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3.5 h-3.5 text-[#8DB633]" />
                            {lead.city}
                          </div>
                        </td>

                        {/* Contact Info & WhatsApp */}
                        <td className="p-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <a
                              href={`tel:${lead.phone}`}
                              className="font-semibold text-[#23272A] hover:underline flex items-center gap-1"
                              title="Call"
                            >
                              <Phone className="w-3.5 h-3.5 text-[#8DB633]" />
                              {lead.phone}
                            </a>

                            <a
                              href={whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-6 h-6 rounded-full bg-emerald-100 hover:bg-emerald-600 text-emerald-700 hover:text-white flex items-center justify-center transition-all shadow-2xs"
                              title="Chat on WhatsApp"
                            >
                              <MessageSquare className="w-3 h-3" />
                            </a>
                          </div>
                          {lead.email && (
                            <div className="text-[11px] text-[#6E7A71] truncate max-w-[150px] mt-0.5">
                              {lead.email}
                            </div>
                          )}
                        </td>

                        {/* Property & Spaces */}
                        <td className="p-4">
                          <span className="font-semibold text-[#23272A] block">
                            {lead.propertyType}
                          </span>
                          {lead.selectedProducts && lead.selectedProducts.length > 0 ? (
                            <div className="flex items-center gap-1.5 mt-1">
                              <span className="px-2 py-0.5 rounded-md bg-[#F0F5E5] text-[#23272A] border border-[#8DB633]/30 text-[10px] font-bold flex items-center gap-1">
                                <Layers className="w-3 h-3 text-[#8DB633]" />
                                {lead.selectedProducts.length} {lead.selectedProducts.length === 1 ? 'Design' : 'Designs'} Liked
                              </span>
                              <div className="flex items-center -space-x-1.5">
                                {lead.selectedProducts.slice(0, 2).map((p, idx) => (
                                  <img
                                    key={idx}
                                    src={p.image}
                                    alt={p.title}
                                    className="w-4 h-4 rounded-full object-cover border border-[#23272A]/20"
                                    title={p.title}
                                  />
                                ))}
                              </div>
                            </div>
                          ) : (
                            <span className="text-[10px] text-[#6E7A71]">
                              {lead.selectedAreas && lead.selectedAreas.length > 0
                                ? `${lead.selectedAreas.length} configured spaces`
                                : 'Full Home'}
                            </span>
                          )}
                        </td>

                        {/* Luxury Tier */}
                        <td className="p-4">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              lead.luxuryTier === 'Ultra Luxury'
                                ? 'bg-amber-100 text-amber-900 border border-amber-300'
                                : lead.luxuryTier === 'Luxury'
                                ? 'bg-[#F0F5E5] text-[#23272A] border border-[#8DB633]/30'
                                : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            {lead.luxuryTier}
                          </span>
                        </td>

                        {/* Estimate */}
                        <td className="p-4 font-serif-luxury font-bold text-[#23272A] whitespace-nowrap">
                          {lead.estimatedPriceMin ? (
                            <div>
                              <span>{formatPrice(lead.estimatedPriceMin)}</span>
                              <span className="text-[10px] text-[#6E7A71] block font-sans">
                                up to {formatPrice(lead.estimatedPriceMax)}
                              </span>
                            </div>
                          ) : (
                            <span className="text-[#6E7A71] font-sans text-xs">Custom Quote</span>
                          )}
                        </td>

                        {/* Source */}
                        <td className="p-4 text-[11px] text-[#525D54] whitespace-nowrap">
                          <span className="px-2 py-0.5 rounded bg-white border border-[#8DB633]/30">
                            {lead.source}
                          </span>
                        </td>

                        {/* Status Inline Selector */}
                        <td className="p-4">
                          <select
                            value={lead.status}
                            onChange={(e) =>
                              handleUpdateStatus(lead._id, e.target.value as LeadStatus)
                            }
                            className={`text-[11px] font-bold px-2.5 py-1 rounded-full border focus:outline-none cursor-pointer ${statusInfo.badgeClass}`}
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="In Consultation">In Consultation</option>
                            <option value="Converted">Converted</option>
                            <option value="Closed">Closed</option>
                          </select>
                        </td>

                        {/* Actions */}
                        <td className="p-4 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => {
                                setSelectedLead(lead);
                                setModalOpen(true);
                              }}
                              className="px-3 py-1 rounded-lg bg-[#F0F5E5] hover:bg-[#8DB633] hover:text-white text-xs font-semibold transition-all cursor-pointer flex items-center gap-1 text-[#23272A]"
                              title="Inspect Full Lead Profile"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>Inspect</span>
                            </button>

                            <button
                              onClick={() => handleDeleteLead(lead._id)}
                              className="p-1 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                              title="Delete Lead"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={9} className="p-12 text-center text-sm text-[#6E7A71]">
                      <div className="w-12 h-12 rounded-full bg-[#F0F5E5] flex items-center justify-center mx-auto mb-3 text-[#8DB633]">
                        <SlidersHorizontal className="w-6 h-6" />
                      </div>
                      <p className="font-semibold text-[#23272A] text-base">No lead inquiries found</p>
                      <p className="text-xs text-[#6E7A71] mt-1">
                        Try adjusting your search terms or filter criteria.
                      </p>
                      <button
                        onClick={handleResetFilters}
                        className="mt-4 px-4 py-2 rounded-full bg-[#8DB633] text-white text-xs font-bold hover:bg-[#759C20] transition-all cursor-pointer"
                      >
                        Reset All Filters
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table Pagination Footer */}
          <div className="p-4 sm:p-5 bg-[#F0F5E5]/40 border-t border-[#8DB633]/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6E7A71]">
            <div>
              Showing <strong className="text-[#23272A]">{leads.length}</strong> of{' '}
              <strong className="text-[#23272A]">{pagination.total}</strong> total inquiries
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span>Per page:</span>
                <select
                  value={limit}
                  onChange={(e) => {
                    setLimit(Number(e.target.value));
                    setPage(1);
                  }}
                  className="px-2 py-1 rounded-lg bg-white border border-[#8DB633]/30 text-xs font-medium cursor-pointer"
                >
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                </select>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1}
                  className="p-1.5 rounded-lg border border-[#8DB633]/30 bg-white hover:bg-[#F0F5E5] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  title="Previous Page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <span className="px-3 py-1 font-bold text-[#23272A]">
                  Page {page} of {pagination.totalPages || 1}
                </span>

                <button
                  onClick={() => setPage((p) => Math.min(pagination.totalPages || 1, p + 1))}
                  disabled={page >= pagination.totalPages}
                  className="p-1.5 rounded-lg border border-[#8DB633]/30 bg-white hover:bg-[#F0F5E5] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  title="Next Page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

      {/* Lead Detail Modal */}
      <LeadDetailModal
        lead={selectedLead}
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setSelectedLead(null);
        }}
        onUpdateStatus={handleUpdateStatus}
        onUpdateNotes={handleUpdateNotes}
        onDeleteLead={handleDeleteLead}
      />

      {/* Footer */}
      <footer className="bg-[#181B1D] text-[#C8DC89]/70 text-xs py-4 text-center border-t border-[#8DB633]/20">
        Spiritual Home Solutions • Luxury Interior Management System
      </footer>
    </div>
  );
};
