import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import styles from './Hero.module.css';

const Hero = () => {
  const containerRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        setMousePosition({ x, y });
      }
    };

    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.3;
      const hero = containerRef.current;
      if (hero) {
        hero.style.transform = `translateY(${rate}px)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const FloatingSVGShape = ({ children, className, delay = 0 }) => (
    <motion.div 
      className={`${styles.floatingShape} ${className}`}
      animate={{
        x: mousePosition.x * 30,
        y: mousePosition.y * 20,
      }}
      transition={{
        type: "spring",
        stiffness: 150,
        damping: 20,
        delay: delay * 0.1
      }}
    >
      {children}
    </motion.div>
  );

  return (
    <section className={styles.hero} ref={containerRef}>
      <div className={styles.heroContainer}>
        <motion.div 
          className={styles.heroContent}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
        >
          <motion.div 
            className={styles.heroTagWrapper}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <div className={styles.heroTag}>
              <span>✦ Freelance Web Developer</span>
            </div>
          </motion.div>
          
          <motion.h1 
            className={styles.heroHeading}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease: "easeOut" }}
          >
            Your Business
            <br/>
            <span className={styles.gradientText}>Deserves To Be Seen.</span>
          </motion.h1>
          
          <motion.p 
            className={styles.heroSubtext}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            I'm learning to build websites that help
            <br/>
            small businesses get online. Starting fresh
            <br/>
            with passion and dedication to help you grow.
          </motion.p>
          
          <motion.div 
            className={styles.heroActions}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <button className="btn btn-filled">Let's Build Yours →</button>
            <button className="btn btn-outlined">See My Work</button>
          </motion.div>

          <motion.div 
            className={styles.trustBar}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            <div className={styles.trustItems}>
              <span>✦ Learning & Growing</span>
              <span>✦ Affordable Rates</span>
              <span>✦ Personal Attention</span>
              <span>✦ Fresh Perspective</span>
            </div>
          </motion.div>

          <motion.div 
            className={styles.heroStats}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6 }}
          >
            <div className={styles.statItem}>
              <div className={styles.statNumber}>70%</div>
              <div className={styles.statLabel}>Small businesses still have no website</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>97%</div>
              <div className={styles.statLabel}>Customers search online first</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>100%</div>
              <div className={styles.statLabel}>Commitment I bring to every project</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>New</div>
              <div className={styles.statLabel}>But eager to help you succeed</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Floating SVG Shapes */}
        <div className={styles.floatingElements}>
          <FloatingSVGShape className={styles.shape1} delay={0}>
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
              <circle cx="60" cy="60" r="40" stroke="url(#gradient1)" strokeWidth="2" opacity="0.6"/>
              <defs>
                <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.8"/>
                  <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.4"/>
                </linearGradient>
              </defs>
            </svg>
          </FloatingSVGShape>

          <FloatingSVGShape className={styles.shape2} delay={1}>
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
              <rect x="10" y="10" width="60" height="60" rx="12" stroke="url(#gradient2)" strokeWidth="1.5" opacity="0.5"/>
              <defs>
                <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.6"/>
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.3"/>
                </linearGradient>
              </defs>
            </svg>
          </FloatingSVGShape>

          <FloatingSVGShape className={styles.shape3} delay={2}>
            <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
              <polygon points="50,15 85,75 15,75" stroke="url(#gradient3)" strokeWidth="2" opacity="0.4"/>
              <defs>
                <linearGradient id="gradient3" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.7"/>
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.3"/>
                </linearGradient>
              </defs>
            </svg>
          </FloatingSVGShape>

          <FloatingSVGShape className={styles.shape4} delay={3}>
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
              <path d="M30 5L35 25L55 30L35 35L30 55L25 35L5 30L25 25Z" stroke="url(#gradient4)" strokeWidth="1.5" opacity="0.6"/>
              <defs>
                <linearGradient id="gradient4" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8"/>
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.4"/>
                </linearGradient>
              </defs>
            </svg>
          </FloatingSVGShape>

          <FloatingSVGShape className={styles.shape5} delay={4}>
            <svg width="90" height="90" viewBox="0 0 90 90" fill="none">
              <ellipse cx="45" cy="45" rx="35" ry="20" stroke="url(#gradient5)" strokeWidth="1.5" opacity="0.5"/>
              <defs>
                <linearGradient id="gradient5" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ec4899" stopOpacity="0.7"/>
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.3"/>
                </linearGradient>
              </defs>
            </svg>
          </FloatingSVGShape>
        </div>

        {/* Background Gradient Orbs */}
        <div className={styles.gradientOrbs}>
          <motion.div 
            className={styles.orb1}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className={styles.orb2}
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;