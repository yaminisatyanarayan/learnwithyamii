import { motion } from 'framer-motion';
import styles from './Footer.module.css';

const Footer = () => {
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Work', href: '#work' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerContent}>
          <motion.div 
            className={styles.footerBrand}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.footerLogo}>
              <svg viewBox="0 0 40 40" className={styles.logoSvg}>
                <text x="20" y="28" textAnchor="middle" className={styles.logoText}>Y.</text>
              </svg>
            </div>
            <p className={styles.footerTagline}>Your Business Deserves To Be Seen.</p>
            
            <div className={styles.footerLinks}>
              <nav className={styles.footerNav}>
                {navLinks.map((link, index) => (
                  <a key={index} href={link.href} className={styles.footerLink}>
                    {link.name}
                  </a>
                ))}
              </nav>
            </div>

            <div className={styles.footerSocial}>
              <a href="https://www.instagram.com/learnwithyamii?igsh=bWo3eGZpeGZjeGIz" className={styles.socialLink}>Instagram</a>
              <a href="https://www.linkedin.com/in/yamini-satyanarayan-134077253/" className={styles.socialLink}>LinkedIn</a>
              <a href="https://www.instagram.com/learnwithyamii?igsh=bWo3eGZpeGZjeGIz" className={styles.socialLink}>YouTube</a>
            </div>
          </motion.div>
        </div>

        <div className={styles.footerBottom}>
          <p className={styles.footerCopyright}>
            © 2025 Yamini | learnwithyamii
            <br/>
            <span>Built with passion for small businesses.</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
