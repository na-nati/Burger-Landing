// components/Header.js

import Link from 'next/link';
// If you have a logo image, use next/image
// import Image from 'next/image';

export default function Header() {
  return (
    <header style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: '20px 10%', 
        backgroundColor: 'white', 
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
    }}>
      <div style={{ fontWeight: 'bold', fontSize: '1.5rem', color: '#333' }}>
        {/* If you have a logo image: */}
        {/* <Image src="/logo.png" alt="Burger Logo" width={100} height={40} /> */}
        BURGER
      </div>
      <nav>
        <ul style={{ listStyle: 'none', display: 'flex', gap: '30px', margin: 0, padding: 0 }}>
          <li>
            <Link href="/" style={{ textDecoration: 'none', color: '#555', fontWeight: 'bold' }}>Home</Link>
          </li>
          <li>
            <Link href="/outlets" style={{ textDecoration: 'none', color: '#555' }}>Our outlets</Link>
          </li>
          <li>
            <Link href="/order" style={{ textDecoration: 'none', color: '#555' }}>Order</Link>
          </li>
          <li>
            <Link href="/contact" style={{ textDecoration: 'none', color: '#555' }}>Contact</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}