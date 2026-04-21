import { motion } from 'framer-motion';
import styles from './Preloader.module.css';

const Preloader = () => {
  return (
    <motion.div 
      className={styles.preloader}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className={styles.preloaderContent}>
        <motion.div 
          className={styles.logo}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <svg viewBox="0 0 120 80" className={styles.logoSvg}>
            <text x="60" y="35" textAnchor="middle" className={styles.logoText}>Y.</text>
            <text x="60" y="55" textAnchor="middle" className={styles.brandText}>learnwithyamii</text>
          </svg>
        </motion.div>
        <div className={styles.progressBar}>
          <motion.div 
            className={styles.progressFill}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Preloader;