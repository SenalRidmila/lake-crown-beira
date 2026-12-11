'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Menu, X, Calendar, Phone, Globe } from 'lucide-react';
import { useCurrency } from './CurrencyContext';
import { FacebookIcon, InstagramIcon, TikTokIcon, SOCIAL_LINKS } from './SocialIcons';
import styles from './Navbar.module.css';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT US' },
  { id: 'accommodation', label: 'ACCOMMODATION' },
  { id: 'amenities', label: 'AMENITIES' },
  { id: 'gallery', label: 'GALLERY' },
  { id: 'attractions', label: 'ATTRACTIONS' },
  { id: 'contact', label: 'CONTACT US' },
];

export default function Navbar({ onOpenBooking }) {
  const { currency, changeCurrency, currencies } = useCurrency();
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Lock background scrolling when mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

  // Scroll detection for sticky header styling & active section highlight
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Determine active section based on scroll position
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const item = NAV_ITEMS[i];
        const section = document.getElementById(item.id);
        if (section) {
          const top = section.offsetTop;
          if (scrollPos >= top) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const topOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(id);
    }
  };

  return (
    <>
      <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.navbarContainer}`}>
        {/* Brand Logo matching the original banner badge */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className={styles.brand}
          id="navbar-logo-link"
        >
          <Image
            src="/images/logo.png"
            alt="Lake Crown Beira Logo"
            width={56}
            height={56}
            preload
            quality={85}
            sizes="56px"
            className={styles.logoImg}
          />
          <div className={styles.brandTitleWrap}>
            <span className={styles.brandName}>LAKE CROWN</span>
            <span className={styles.brandSub}>BEIRA • COLOMBO</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className={styles.navMenu} aria-label="Main Navigation">
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className={styles.navItem}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`${styles.navLink} ${isActive ? styles.activeLink : ''}`}
                    id={`nav-link-${item.id}`}
                  >
                    {item.label}
                    {isActive && <span className={styles.activeIndicator} />}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Action Button */}
        <div className={styles.navActions}>
          {/* Always-visible compact Currency Switcher on Mobile & Tablet (TopBar is hidden <= 992px) */}
          <div className={styles.headerCurrencyWrap}>
            <Globe size={13} className={styles.headerCurrencyIcon} />
            <select
              value={currency}
              onChange={(e) => changeCurrency(e.target.value)}
              className={styles.headerCurrencySelect}
              aria-label="Select currency"
              id="mobile-header-currency-select"
            >
              {Object.keys(currencies).map((curr) => (
                <option key={curr} value={curr}>
                  {curr}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={onOpenBooking}
            className={`btn btn-primary ${styles.bookNowBtn}`}
            id="navbar-book-now-btn"
          >
            <Calendar size={16} />
            <span>BOOK NOW</span>
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={styles.mobileToggle}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
            id="mobile-menu-toggle-btn"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>

      {/* Mobile Drawer Backdrop (rendered outside header so backdrop-filter does not trap fixed positioning) */}
      {mobileMenuOpen && (
        <div
          className={styles.mobileBackdrop}
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Menu Drawer */}
      <div
        className={`${styles.mobileDrawer} ${isScrolled ? styles.mobileDrawerScrolled : ''} ${
          mobileMenuOpen ? styles.mobileOpen : ''
        }`}
      >
        {/* Mobile Currency Selector (TopBar is hidden on small screens) */}
        <div className={styles.mobileCurrencyWrap}>
          <div className={styles.mobileCurrencyHeader}>
            <Globe size={14} className={styles.mobileCurrencyIcon} />
            <span>CURRENCY</span>
          </div>
          <div className={styles.mobileCurrencyPills} role="group" aria-label="Select currency">
            {Object.keys(currencies).map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => changeCurrency(curr)}
                className={`${styles.mobileCurrencyPill} ${currency === curr ? styles.mobileCurrencyActive : ''
                  }`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>

        <ul className={styles.mobileNavList}>
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id} className={styles.mobileNavItem}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`${styles.mobileNavLink} ${isActive ? styles.mobileActiveLink : ''}`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
        <div className={styles.mobileDrawerFooter}>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBooking();
            }}
            className="btn btn-gold"
            style={{ width: '100%' }}
          >
            <Calendar size={18} />
            <span>BOOK YOUR STAY</span>
          </button>
          <a
            href="tel:+94766418199"
            className="btn btn-outline-white"
            style={{ width: '100%' }}
          >
            <Phone size={16} />
            <span>CALL 076 641 8199</span>
          </a>

          <div className={styles.mobileSocialRow}>
            <span className={styles.mobileSocialLabel}>Follow Lake Crown Beira</span>
            <div className={styles.mobileSocialIcons}>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mobileSocialLink}
                aria-label="Facebook"
              >
                <FacebookIcon size={16} />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mobileSocialLink}
                aria-label="Instagram"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href={SOCIAL_LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mobileSocialLink}
                aria-label="TikTok"
              >
                <TikTokIcon size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
