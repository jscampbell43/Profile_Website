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
    <div style = {styles.container}>
    <img style={styles.iconImage} src="/JC_transparent.png" />
    <nav style={styles.nav}>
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
  container:{
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px 20px',
    backgroundColor: '#161822',
  },
  iconImage:{
    width: '75px',
    height: '75px',
    objectFit: "cover",
  },
  nav: {
    display: 'flex',
    flex: 1,
    gap: '20px',
    textAlign: 'center',
    padding: '20px 20px',
    backgroundColor: '#272B3B',
    borderRadius: '8px',
    borderBottom: '1px solid #1FFF93',
    justifyContent: 'center',
    alignItems: 'center',
  },
  navLink: {
    textDecoration: 'none',
    color: '#E0E2EB',
    padding: '8px 16px',
    borderRadius: '4px',
    fontWeight: '500',
  },
  activeLink: {
    backgroundColor: '#3A6C82',
    color: 'white',
  },
};
