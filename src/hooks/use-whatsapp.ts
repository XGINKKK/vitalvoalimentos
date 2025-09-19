"use client";

import { useCallback } from 'react';
import { company } from '@/lib/constants';

const defaultMessage = "Olá, tenho interesse nos produtos da Vitalvo Alimentos.";

export function useWhatsApp() {
  const openWhatsApp = useCallback((message?: string) => {
    const text = encodeURIComponent(message || defaultMessage);
    const url = `https://wa.me/${company.whatsappNumber}?text=${text}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }, []);

  return { openWhatsApp };
}
