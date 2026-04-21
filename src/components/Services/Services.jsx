import { motion } from 'framer-motion';
import { useState } from 'react';
import styles from './Services.module.css';
import webDesignImage from '../../assets/images/services/SmallBusinessWebDesig.webp';
import seoImage from '../../assets/images/services/SEO.jpg';
import mobileImage from '../../assets/images/services/Mobile.webp';
import timeImage from '../../assets/images/services/time.jpeg';
import honestImage from '../../assets/images/services/honest.jpeg';
import learningImage from '../../assets/images/services/learning.png';

const Services = () => {
  const [hoveredService, setHoveredService] = useState(null);

  const services = [
    {
      title: 'Simple Website Design',
      description: 'Clean, basic websites that help represent your business online while I learn.',
      image: webDesignImage
    },
    {
      title: 'Basic SEO Setup',
      description: 'Learning to help your website show up in search results with basic optimization.',
      image: seoImage
    },
    {
      title: 'Mobile Responsive',
      description: 'Making sure your site works on phones and tablets - this I can do!',
      image: mobileImage
    },
    {
      title: 'Learning Fast Loading',
      description: 'Working to make websites load quickly as I learn best practices.',
      image: learningImage
    },
    {
      title: 'Dedicated Time',
      description: 'I may be new, but I will give your project my full attention and effort.',
      image: timeImage
    },
    {
      title: 'Honest Communication',
      description: 'I will always be upfront about what I can and cannot do.',
      image: honestImage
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
    <section className={styles.services} id="services" role="main" aria-labelledby="services-heading">
      <div className="container">
        <motion.div 
          className={styles.servicesHeader}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className={styles.servicesLabel} role="banner">What I Offer</div>
          <h2 id="services-heading" className={styles.sectionLabel}>
            What I'm learning to offer
            <br/>
            for your business.
          </h2>
        </motion.div>

        <motion.div 
          className={styles.servicesGrid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.article
              key={index}
              className={styles.serviceCard}
              variants={itemVariants}
              onHoverStart={() => setHoveredService(index)}
              onHoverEnd={() => setHoveredService(null)}
              whileHover={{
                y: -10,
                transition: { duration: 0.3 }
              }}
              role="complementary"
              aria-labelledby={`service-title-${index}`}
            >
              <div className={styles.serviceContent}>
                {service.image && (
                  <figure className={styles.serviceImage}>
                    <img 
                      src={service.image} 
                      alt={`${service.title} - ${service.description}`}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                )}
                <h3 id={`service-title-${index}`} className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceDescription}>
                  {service.description}
                </p>
              </div>
              <div className={styles.serviceGradient}></div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;