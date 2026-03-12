'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const path = usePathname();

  const links = [
    { href: '/', label: 'home' },
    { href: '/dashboard', label: 'dashboard' },
    { href: '/probe', label: 'probe' },
    { href: '/report', label: 'report' },
  ];

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      borderBottom: '1px solid rgba(255,255,255,0.05)',
      background: 'rgba(10,10,15,0.9)',
      backdropFilter: 'blur(14px)',
      padding: '0 40px',
      height: '60px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      <Link href="/" style={{ textDecoration: 'none' }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '15px', letterSpacing: '0.05em' }}>
          <span style={{ color: '#c8f135' }}>LLM</span>
          <span style={{ color: '#f5f0e8', marginLeft: '6px' }}>FINGERPRINTER</span>
        </div>
      </Link>
      <div style={{ display: 'flex', gap: '8px' }}>
        {links.map(l => (
          <Link key={l.href} href={l.href} style={{ textDecoration: 'none' }}>
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '12px',
              padding: '6px 14px',
              borderRadius: '5px',
              color: path === l.href ? '#0a0a0f' : '#9b9ea8',
              background: path === l.href ? '#c8f135' : 'transparent',
              border: path === l.href ? 'none' : '1px solid transparent',
              transition: 'all 0.2s',
              cursor: 'pointer',
              display: 'inline-block',
            }}>
              {l.label}
            </span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
