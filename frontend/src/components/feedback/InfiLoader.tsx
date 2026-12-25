import BrandLogo from '../BrandLogo';

// Reusable infinity-inspired loading indicator for route and API loading states.
export default function InfiLoader({ label = 'Finding your next step…', fullScreen = false }: { label?: string; fullScreen?: boolean }) {
  return <div className={`infi-loader ${fullScreen ? 'infi-loader--screen' : ''}`} role="status" aria-live="polite">
    <BrandLogo size="sm" />
    <span className="infi-loader-track" aria-hidden="true"><span /></span>
    <span className="infi-loader-label">{label}</span>
  </div>;
}