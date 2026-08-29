'use client';

import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { SelectedProduct } from '@/types';

interface EstimatedCostSummary {
  min: number;
  max: number;
  formatted: string;
}

interface DesignSelectionContextType {
  selectedDesigns: SelectedProduct[];
  toggleDesign: (item: SelectedProduct) => void;
  addDesign: (item: SelectedProduct) => void;
  removeDesign: (idOrTitle: string) => void;
  isDesignSelected: (idOrTitle: string) => boolean;
  clearSelections: () => void;
  totalCount: number;
  estimatedCost: EstimatedCostSummary;
  isDrawerOpen: boolean;
  setIsDrawerOpen: (open: boolean) => void;
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
}

const DesignSelectionContext = createContext<DesignSelectionContextType | undefined>(undefined);

const STORAGE_KEY = 'spiritual_home_shortlisted_designs_v1';

// Helper to parse diverse Indian pricing strings into approximate numeric values
export function parsePriceToNumber(priceStr?: string): { min: number; max: number } {
  if (!priceStr) return { min: 65000, max: 120000 };

  const cleaned = priceStr.toLowerCase().replace(/,/g, '').trim();

  // e.g. "₹1.45 lakhs" or "₹2.2L"
  const lakhMatch = cleaned.match(/([\d.]+)\s*(?:lakhs?|l)/);
  if (lakhMatch) {
    const val = parseFloat(lakhMatch[1]) * 100000;
    return { min: Math.round(val * 0.9), max: Math.round(val * 1.15) };
  }

  // e.g. "₹85000" or "from ₹65000"
  const directMatch = cleaned.match(/(\d{4,7})/);
  if (directMatch) {
    const val = parseInt(directMatch[1], 10);
    return { min: Math.round(val * 0.95), max: Math.round(val * 1.15) };
  }

  // Fallback defaults
  return { min: 75000, max: 125000 };
}

export const DesignSelectionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedDesigns, setSelectedDesigns] = useState<SelectedProduct[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setSelectedDesigns(parsed);
        }
      }
    } catch (e) {
      console.warn('Failed to parse stored designs:', e);
    }
    setIsMounted(true);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (!isMounted) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedDesigns));
    } catch (e) {
      console.warn('Failed to save designs:', e);
    }
  }, [selectedDesigns, isMounted]);

  const getItemKey = (item: { id?: string; productId?: string; title: string }) => {
    return item.id || item.productId || item.title;
  };

  const isDesignSelected = useCallback(
    (idOrTitle: string) => {
      return selectedDesigns.some(
        (d) => d.id === idOrTitle || d.productId === idOrTitle || d.title === idOrTitle
      );
    },
    [selectedDesigns]
  );

  const addDesign = useCallback((item: SelectedProduct) => {
    setSelectedDesigns((prev) => {
      const key = getItemKey(item);
      const exists = prev.some((d) => getItemKey(d) === key);
      if (exists) return prev;
      return [...prev, item];
    });
  }, []);

  const removeDesign = useCallback((idOrTitle: string) => {
    setSelectedDesigns((prev) =>
      prev.filter((d) => d.id !== idOrTitle && d.productId !== idOrTitle && d.title !== idOrTitle)
    );
  }, []);

  const toggleDesign = useCallback((item: SelectedProduct) => {
    setSelectedDesigns((prev) => {
      const key = getItemKey(item);
      const exists = prev.some((d) => getItemKey(d) === key);
      if (exists) {
        return prev.filter((d) => getItemKey(d) !== key);
      } else {
        return [...prev, item];
      }
    });
  }, []);

  const clearSelections = useCallback(() => {
    setSelectedDesigns([]);
  }, []);

  // Calculate cumulative approximate budget
  const estimatedCost = useMemo<EstimatedCostSummary>(() => {
    if (selectedDesigns.length === 0) {
      return { min: 0, max: 0, formatted: '₹0' };
    }

    let totalMin = 0;
    let totalMax = 0;

    selectedDesigns.forEach((design) => {
      const { min, max } = parsePriceToNumber(design.priceEst);
      totalMin += min;
      totalMax += max;
    });

    const formatLakhs = (val: number) => {
      if (val >= 100000) {
        return `₹${(val / 100000).toFixed(2)} L`;
      }
      return `₹${val.toLocaleString('en-IN')}`;
    };

    return {
      min: totalMin,
      max: totalMax,
      formatted: `${formatLakhs(totalMin)} – ${formatLakhs(totalMax)}`,
    };
  }, [selectedDesigns]);

  return (
    <DesignSelectionContext.Provider
      value={{
        selectedDesigns,
        toggleDesign,
        addDesign,
        removeDesign,
        isDesignSelected,
        clearSelections,
        totalCount: selectedDesigns.length,
        estimatedCost,
        isDrawerOpen,
        setIsDrawerOpen,
        isModalOpen,
        setIsModalOpen,
      }}
    >
      {children}
    </DesignSelectionContext.Provider>
  );
};

export const useDesignSelection = (): DesignSelectionContextType => {
  const context = useContext(DesignSelectionContext);
  if (!context) {
    throw new Error('useDesignSelection must be used within a DesignSelectionProvider');
  }
  return context;
};
