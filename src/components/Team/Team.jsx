import { motion } from 'framer-motion';
import styles from './Team.module.css';

const Team = () => {
  return (
    <section className={styles.team}>
      <div className="container">
        <motion.h2 
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Team Section
        </motion.h2>
        <p className={styles.subtitle}>This is the Team section of the learnwithyamii portfolio.</p>
      </div>
    </section>
  );
};

export default Team;
