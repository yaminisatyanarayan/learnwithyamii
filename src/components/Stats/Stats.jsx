import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import styles from './Stats.module.css';

const AnimatedNumber = ({ value, suffix = '' }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const numValue = parseInt(value.toString().replace(/\D/g, ''));
      const duration = 2000;
      const startTime = Date.now();

      const updateNumber = () => {
        const now = Date.now();
        const progress = Math.min((now - startTime) / duration, 1);
        const current = Math.floor(progress * numValue);
        
        setDisplayValue(current);
        
        if (progress < 1) {
          requestAnimationFrame(updateNumber);
        }
      };
      
      updateNumber();
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {value.includes('$') && '$'}
      {displayValue}
      {suffix}
    </span>
  );
};

const Stats = () => {
  const stats = [
    {
      value: '$300m',
      suffix: 'm',
      description: 'In funding clients raised owing to our design work'
    },
    {
      value: '60',
      suffix: '+',
      description: "World's biggest international design awards won"
    },
    {
      value: '100',
      suffix: 'M',
      description: 'Active users experiencing our design every day via products we made'
    },
    {
      value: '24',
      suffix: '%',
      description: 'Of total marketing budgets converted into sales with our branding & materials'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  };

  return (
    <section className={styles.stats}>
      <div className="container">
        <motion.h2 
          className={styles.statsHeading}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          We prove, design, implement, and market your idea with absolute transparency and efficiency in it's core
        </motion.h2>
        
        <motion.div 
          className={styles.statsGrid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              className={styles.statCard}
              variants={itemVariants}
              whileHover={{ 
                y: -5,
                transition: { duration: 0.3 }
              }}
            >
              <div className={styles.statCardInner}>
                <div className={styles.statValue}>
                  <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                </div>
                <div className={styles.statDescription}>
                  {stat.description}
                </div>
              </div>
              <div className={styles.statGradient}></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;