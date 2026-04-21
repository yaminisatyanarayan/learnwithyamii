import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import styles from './Stages.module.css';

const Stages = () => {
  const [activeStage, setActiveStage] = useState(0);

  const stages = [
    {
      title: 'Pre-seed Bootstrapped',
      description: "This is POC stage. You have a hypothetical product idea, you want it done and tested properly to know whether it is worth the time and resources.",
      highlight: 'More than 40%',
      highlightText: 'of our clients on this stage get initial investment for MVPs',
      image: 'https://picsum.photos/400/500?random=1'
    },
    {
      title: 'Seed',
      description: 'This is an MVP stage. You approved a product-market fit and want to start working with real users, and start initial marketing efforts.',
      highlight: 'More than 25%',
      highlightText: 'of our clients get Series A investments to build full-scale product and start marketing',
      image: 'https://picsum.photos/400/500?random=2'
    },
    {
      title: 'Series A',
      description: 'This is a product optimisation stage. You raised the investment and faced burn-rates while expanding further.',
      highlight: 'every start-up',
      highlightText: 'we worked with at this stage to cut costs and improve user experience',
      highlightPrefix: "We have helped ",
      image: 'https://picsum.photos/400/500?random=3'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % stages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [stages.length]);

  return (
    <section className={styles.stages}>
      <div className="container">
        <motion.div 
          className={styles.stagesHeader}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className={styles.stagesHeading}>Stages of startup development</h2>
          <p className={styles.stagesSubheading}>
            Examples of our most common engagement models into early-stage start-ups on different stages of the lifecycle.
          </p>
        </motion.div>

        <div className={styles.stagesContent}>
          <div className={styles.stagesCards}>
            {stages.map((stage, index) => (
              <motion.div 
                key={index}
                className={`${styles.stageCard} ${activeStage === index ? styles.active : ''}`}
                onClick={() => setActiveStage(index)}
                whileHover={{ x: 10 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className={styles.stageTitle}>{stage.title}</h3>
                <div className={styles.stageDescription}>
                  <p>{stage.description}</p>
                  <p>
                    {stage.highlightPrefix}
                    <span className={styles.highlight}>{stage.highlight}</span>
                    {' '}{stage.highlightText}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className={styles.stagesVisual}>
            <motion.div 
              className={styles.rotatingCards}
              animate={{ rotateY: activeStage * 120 }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
            >
              {stages.map((stage, index) => (
                <motion.div
                  key={index}
                  className={styles.rotateCard}
                  style={{
                    transform: `rotateY(${index * 120}deg) translateZ(200px)`
                  }}
                >
                  <img src={stage.image} alt={stage.title} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stages;