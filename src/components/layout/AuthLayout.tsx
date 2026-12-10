import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import BrandLogo from '../BrandLogo';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="infi-auth">
      <Link className="infi-auth-back" to="/"><ArrowLeft size={16} /> Back to website</Link>
      <div className="infi-auth-mobile-art" aria-hidden="true" />
      <section className="infi-auth-card">
        <Link to="/" className="infi-auth-logo"><BrandLogo size="lg" /></Link>
        {children}
      </section>
      <div className="infi-auth-mobile-art infi-auth-mobile-art--bottom" aria-hidden="true" />
    </main>
  );
}
