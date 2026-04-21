import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Check section colors
      const sections = document.querySelectorAll('section');
      const navHeight = 80;
      
      sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= navHeight && rect.bottom >= navHeight) {
          const bgColor = window.getComputedStyle(section).backgroundColor;
          const rgb = bgColor.match(/\d+/g);
          if (rgb) {
            const brightness = (parseInt(rgb[0]) * 299 + parseInt(rgb[1]) * 587 + parseInt(rgb[2]) * 114) / 1000;
            setIsDarkMode(brightness < 128);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Work', href: '#work' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <motion.header 
      className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''} ${isDarkMode ? styles.darkMode : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.navContainer}>
        <a href="/" className={styles.logo}>
          <svg viewBox="0 0 40 40" className={styles.logoSvg}>
            <text x="20" y="28" textAnchor="middle" className={styles.logoText}>Y.</text>
          </svg>
        </a>

        <nav className={`${styles.navMenu} ${isMobileMenuOpen ? styles.mobileMenuOpen : ''}`}>
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className={styles.navLink}>
              <span className={styles.navLinkText}>{link.name}</span>
              <span className={styles.navLinkHover}>{link.name}</span>
            </a>
          ))}
        </nav>

        <div className={styles.navActions}>
          <a href="#contact" className={`${styles.btnCta} ${styles.btnContact}`}>
            Let's Talk →
          </a>
        </div>

        <button 
          className={`${styles.burger} ${isMobileMenuOpen ? styles.active : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className={styles.burgerLine}></span>
          <span className={styles.burgerLine}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div 
        className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.active : ''}`}
        initial={{ x: '-100%' }}
        animate={{ x: isMobileMenuOpen ? 0 : '-100%' }}
        transition={{ duration: 0.3 }}
      >
        <nav className={styles.mobileNav}>
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={styles.mobileNavLink}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </nav>
        <div className={styles.mobileContact}>
          <a href="mailto:yamini@learnwithyamii.com" className={styles.mobileEmail}>
            yamini@learnwithyamii.com
          </a>
          <div className={styles.mobileSocial}>
            <a href="#" className={styles.socialLink}>IG</a>
            <a href="#" className={styles.socialLink}>IN</a>
            <a href="#" className={styles.socialLink}>YT</a>
          </div>
        </div>
      </motion.div>
    </motion.header>
  );
};

export default Navbar;