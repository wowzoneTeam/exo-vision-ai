'use client';

import { CircleAlert as AlertCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function DemoBanner({ show }: { show: boolean }) {
  const { t } = useLanguage();

  if (!show) return null;

  return (
    <div className="w-full bg-secondary/20 border-b border-secondary/40">
      <div className="container mx-auto px-4 py-2">
        <div className="flex items-center justify-center gap-2 text-sm">
          <AlertCircle className="h-4 w-4 text-secondary" />
          <span className="text-secondary-foreground">{t.demo.banner}</span>
        </div>
      </div>
    </div>
  );
}
