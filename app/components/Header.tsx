// components/Header.js

import Link from 'next/link';

export default function Header() {
  return (
    <header
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 10%',
        background: 'linear-gradient(to right, #FFAF68, #FFCDA2)', // ✅ FIXED HERE
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      }}
    >
      <div style={{ fontWeight: 'bold', fontSize: '1.8rem', color: '#333' }}>
        BURGER
      </div>

      <nav>
        <ul
          style={{
            listStyle: 'none',
            display: 'flex',
            gap: '30px',
            margin: 0,
            padding: 0,
          }}
        >
          <li>
            <Link href="/" style={{ textDecoration: 'none', color: '#333', fontWeight: '600' }}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/outlets" style={{ textDecoration: 'none', color: '#333' }}>
              Our Outlets
            </Link>
          </li>
          <li>
            <Link href="/order" style={{ textDecoration: 'none', color: '#333' }}>
              Order
            </Link>
          </li>
          <li>
            <Link href="/contact" style={{ textDecoration: 'none', color: '#333' }}>
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
