import { motion } from 'framer-motion';
import styles from './Problem.module.css';

const Problem = () => {
  const problems = [
    {
      title: 'No Website = No Trust',
      description: 'Customers don\'t trust businesses they can\'t find online.'
    },
    {
      title: 'Customers Move On Fast',
      description: 'If they can\'t find you in 3 seconds they go to someone else.'
    },
    {
      title: 'Competitors Get Chosen',
      description: 'Your competitor has a website so they get the customer you deserved.'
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
    hidden: { opacity: 0, y: 50 },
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
    <section className={styles.problem} id="problem">
      <div className="container">
        <motion.div 
          className={styles.problemHeader}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className={styles.problemLabel}>The Problem</div>
          <h2 className={styles.problemHeading}>
            Most businesses are
            <br/>
            <span className={styles.gradientText}>invisible online.</span>
          </h2>
          <div className={styles.problemDescription}>
            <p>
              Not because their product is bad.
              <br/>
              Not because their price is wrong.
              <br/>
              Simply because they have no website.
            </p>
            <p>
              Your potential customer is searching
              <br/>
              for your service online right now...
              <br/>
              and finding your competitor instead.
            </p>
            <p className={styles.problemSolution}>
              That is the problem I want to help solve.
            </p>
          </div>
        </motion.div>

        <motion.div 
          className={styles.problemGrid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              className={styles.problemCard}
              variants={itemVariants}
              whileHover={{
                y: -8,
                transition: { duration: 0.3 }
              }}
            >
              <div className={styles.problemContent}>
                <h3 className={styles.problemTitle}>{problem.title}</h3>
                <p className={styles.problemText}>{problem.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Problem;