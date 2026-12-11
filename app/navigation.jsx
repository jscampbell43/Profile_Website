'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/resume', label: 'Resume' },
    { href: '/projects', label: 'Projects' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <div>
    <nav style={styles.nav}>
      <img style={styles.iconImage} src="/J_transparent_small.png" />
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          style={{
            ...styles.navLink,
            ...(pathname === item.href ? styles.activeLink : {}),
          }}
        >
          {item.label}
        </Link>
      ))}
    </nav>
    </div>
  );
}

const styles = {
  iconImage:{
    width: '35px',
    height: '35px',
  },
  nav: {
    display: 'flex',
    gap: '20px',
    padding: '20px',
    backgroundColor: '#f5f5f5',
    borderBottom: '1px solid #ddd',
    justifyContent: 'center',
  },
  navLink: {
    textDecoration: 'none',
    color: '#333',
    padding: '8px 16px',
    borderRadius: '4px',
    fontWeight: '500',
  },
  activeLink: {
    backgroundColor: '#0070f3',
    color: 'white',
  },
};
