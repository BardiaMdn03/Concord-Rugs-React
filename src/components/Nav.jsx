import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

const NAV_ITEMS = [
  { href: '#cat-bestsellers', filter: 'bestsellers', label: 'Best Sellers' },
  { href: '#collections',     filter: 'all',         label: 'Products'     },
  { href: '#cat-persian',     filter: 'persian',     label: 'Persian Rugs' },
  { href: '#cat-turkish',     filter: 'turkish',     label: 'Turkish Rugs' },
  { href: '#cat-other',       filter: 'other',       label: 'Other'        },
];

const SECTION_MAP = [
  { filter: 'bestsellers', id: 'cat-bestsellers' },
  { filter: 'persian',     id: 'cat-persian'     },
  { filter: 'turkish',     id: 'cat-turkish'     },
  { filter: 'other',       id: 'cat-other'       },
];

function SunIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="4.5"/>
      <line x1="12" y1="2" x2="12" y2="4.5"/>
      <line x1="12" y1="19.5" x2="12" y2="22"/>
      <line x1="4.22" y1="4.22" x2="5.86" y2="5.86"/>
      <line x1="18.14" y1="18.14" x2="19.78" y2="19.78"/>
      <line x1="2" y1="12" x2="4.5" y2="12"/>
      <line x1="19.5" y1="12" x2="22" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.86" y2="18.14"/>
      <line x1="18.14" y1="5.86" x2="19.78" y2="4.22"/>
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}

export default function Nav() {
  const { totalItems, openCart } = useCart();
  const { isDark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeFilter, setActiveFilter] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);

      const scrollMid = window.scrollY + window.innerHeight * 0.4;
      let matched = null;

      for (const { filter, id } of SECTION_MAP) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (scrollMid >= el.offsetTop && scrollMid < el.offsetTop + el.offsetHeight) {
          matched = filter;
          break;
        }
      }

      const contactEl = document.getElementById('contact');
      if (contactEl && scrollMid >= contactEl.offsetTop && scrollMid < contactEl.offsetTop + contactEl.offsetHeight) {
        matched = 'contact';
      }

      setActiveFilter(matched ?? '');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav id="nav" className={scrolled ? 'scrolled' : ''}>
      <a href="#" className="nav-logo">
        Concord Rugs<span>Est. Toronto · Ontario</span>
      </a>
      <div className="nav-right">
        <ul>
          {NAV_ITEMS.map(item => (
            <li key={item.filter}>
              <a
                href={item.href}
                className={`filter-btn${activeFilter === item.filter ? ' active' : ''}`}
                onClick={() => setActiveFilter(item.filter)}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className={`filter-btn contact${activeFilter === 'contact' ? ' active' : ''}`}
              onClick={() => setActiveFilter('contact')}
            >
              Contact Us
            </a>
          </li>
        </ul>

        <button
          className="theme-toggle"
          onClick={toggle}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? <SunIcon /> : <MoonIcon />}
          <span>{isDark ? 'Light' : 'Dark'}</span>
        </button>

        <button className="cart-btn" onClick={openCart}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
          Cart{' '}
          <span className={`cart-count${totalItems === 0 ? ' hidden' : ''}`}>{totalItems}</span>
        </button>
      </div>
    </nav>
  );
}
