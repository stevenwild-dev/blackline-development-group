import logoAsset from '@/assets/blackline-logo.png.asset.json';

interface LogoProps {
  className?: string;
  variant?: 'dark' | 'light';
}

export function Logo({ className = '', variant = 'dark' }: LogoProps) {
  return (
    <div className={`flex items-center ${className}`}>
      <img
        src={logoAsset.url}
        alt="Blackline Development Group"
        className={`h-16 sm:h-20 w-auto object-contain ${variant === 'light' ? 'invert' : ''}`}
      />
    </div>
  );
}
