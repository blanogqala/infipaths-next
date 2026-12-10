interface BrandLogoProps {
  showText?: boolean;
  showGradeBadge?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function BrandLogo({ showText = true, showGradeBadge = false, size = 'md', className = '' }: BrandLogoProps) {
  return (
    <span className={`infi-brand infi-brand--${size} ${className}`}>
      <img src={showText ? '/infipaths-logo.png' : '/infipaths-symbol.png'} alt="InfiPaths" />
      {showText && showGradeBadge && <span className="hidden xl:inline text-[10px] font-bold">Gr 8–12</span>}
    </span>
  );
}
