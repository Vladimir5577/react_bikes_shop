import { AnchorHTMLAttributes } from 'react';

const TG_URL = 'https://t.me/CarbonaraBike';

const TelegramIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.19 13.668l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.958.891z"/>
  </svg>
);

interface TelegramButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target' | 'rel'> {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'filled' | 'outline';
}

const sizeClasses = {
  sm: 'px-4 py-2 text-xs gap-1.5',
  md: 'px-5 py-3 text-sm gap-2',
  lg: 'px-8 py-4 text-sm gap-2',
};

export default function TelegramButton({
  label = 'Telegram',
  size = 'md',
  variant = 'filled',
  className = '',
  ...props
}: TelegramButtonProps) {
  const base = `inline-flex items-center font-semibold rounded-xl transition-all duration-200 ${sizeClasses[size]}`;
  const filled = 'bg-[#229ED9] text-white hover:bg-[#1a8bbf] shadow-[0_4px_14px_rgba(34,158,217,0.35)] hover:shadow-[0_6px_20px_rgba(34,158,217,0.45)] hover:-translate-y-0.5';
  const outline = 'border border-[#229ED9] text-[#229ED9] hover:bg-[#229ED9] hover:text-white';

  return (
    <a
      href={TG_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${variant === 'filled' ? filled : outline} ${className}`}
      {...props}
    >
      <TelegramIcon size={size === 'sm' ? 14 : 16} />
      {label}
    </a>
  );
}
