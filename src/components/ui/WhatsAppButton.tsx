import React from 'react';
import { MessageCircle } from 'lucide-react';
import { createWhatsAppUrl } from '../../data/products';

interface WhatsAppButtonProps {
  label: string;
  productName?: string;
  size?: string;
  mode?: 'general' | 'product' | 'bulk';
  variant?: 'primary' | 'secondary' | 'card' | 'floating';
  fullWidth?: boolean;
  className?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  label,
  productName,
  size,
  mode = 'general',
  variant = 'primary',
  fullWidth = false,
  className = '',
}) => {
  const href = createWhatsAppUrl({ productName, size, mode });

  const variantClasses: Record<NonNullable<WhatsAppButtonProps['variant']>, string> = {
    primary:
      'bg-brand-primary text-ink-inverse hover:bg-brand-hover px-6 py-3.5 rounded-[14px] text-[15px] font-semibold',
    secondary:
      'bg-whatsapp text-ink-inverse hover:bg-whatsapp-hover px-6 py-3.5 rounded-[14px] text-[15px] font-semibold',
    card:
      'bg-whatsapp text-ink-inverse hover:bg-whatsapp-hover px-5 py-3 rounded-[14px] text-[15px] font-semibold',
    floating:
      'bg-whatsapp text-ink-inverse hover:bg-whatsapp-hover px-5 py-3.5 rounded-full text-sm font-semibold shadow-[0_10px_25px_-5px_rgba(22,34,20,0.22)]',
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary ${
        variantClasses[variant]
      } ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
};

export default WhatsAppButton;
