import { motion } from 'framer-motion';
import styles from './Testimonials.module.css';

const Testimonials = () => {
  return (
    <section className={styles.testimonials}>
      <div className="container">
        <motion.h2 
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Testimonials Section
        </motion.h2>
        <p className={styles.subtitle}>This is the Testimonials section of the learnwithyamii portfolio.</p>
      </div>
    </section>
  );
};

export default Testimonials;
