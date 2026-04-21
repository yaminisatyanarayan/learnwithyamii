import { motion } from 'framer-motion';
import styles from './Portfolio.module.css';

const Portfolio = () => {
  const learningItems = [
    {
      name: 'HTML & CSS',
      image: 'https://picsum.photos/600/400?random=1',
      tags: ['Foundation'],
      label: 'Currently Learning',
      description: 'Building solid foundation in web structure and styling to create clean websites.'
    },
    {
      name: 'JavaScript Basics',
      image: 'https://picsum.photos/600/400?random=2',
      tags: ['Interactive'],
      label: 'Learning',
      description: 'Adding interactivity to websites with basic JavaScript functionality.'
    },
    {
      name: 'Responsive Design',
      image: 'https://picsum.photos/600/400?random=3',
      tags: ['Mobile First'],
      label: 'Practicing',
      description: 'Making sure websites work perfectly on all devices and screen sizes.'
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
    <section className={styles.portfolio}>
      <div className="container">
        <motion.div 
          className={styles.portfolioHeader}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className={styles.portfolioLabel}>My Learning Journey</div>
          <h2 className={styles.portfolioTitle}>Building skills to help your business.</h2>
        </motion.div>

        <motion.div 
          className={styles.portfolioGrid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {learningItems.map((item, index) => (
            <motion.article 
              key={index}
              className={styles.portfolioItem}
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
            >
              <div className={styles.portfolioImage}>
                <img src={item.image} alt={item.name} />
              </div>
              <div className={styles.portfolioInfo}>
                <div className={styles.portfolioLabel2}>{item.label}</div>
                <h3 className={styles.portfolioName}>{item.name}</h3>
                <div className={styles.portfolioTags}>
                  {item.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className={styles.portfolioTag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <p className={styles.portfolioDescription}>{item.description}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div 
          className={styles.portfolioMore}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span>● Always Learning More</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;