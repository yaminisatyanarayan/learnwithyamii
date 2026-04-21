import { motion } from 'framer-motion';
import styles from './About.module.css';
import passionImage from '../../assets/images/about/passion.jpeg';
import purposeImage from '../../assets/images/about/purpose.jpg';
import growthImage from '../../assets/images/about/growth.png';

const About = () => {
  const values = [
    {
      title: 'Passion',
      description: 'I truly care about helping small businesses succeed online.',
      image: passionImage
    },
    {
      title: 'Purpose',
      description: 'Every business deserves to be found by their customers.',
      image: purposeImage
    },
    {
      title: 'Growth',
      description: 'I am learning every day to serve you better.',
      image: growthImage
    }
  ];

  return (
    <section className={styles.about} id="about" role="main" aria-labelledby="about-heading">
      <div className="container">
        <motion.div 
          className={styles.aboutHeader}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className={styles.aboutLabel} role="banner">About Me</div>
          <h2 id="about-heading" className={styles.aboutHeading}>
            I'm Yamini. I'm learning to build websites
            <br/>
            <span className={styles.gradientText}>that actually work for your business.</span>
          </h2>
        </motion.div>

        <motion.div 
          className={styles.aboutContent}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className={styles.aboutStory}>
            <p>
              I noticed something that bothered me.
              So many small business owners work
              incredibly hard every single day.
            </p>
            <p>
              Great products. Great service.
              But nobody finds them online.
              Just because they don't have a website.
            </p>
            <p>
              That felt unfair to me.
              So I decided to do something about it.
            </p>
            <p>
              I started learnwithyamii with one simple
              mission — to give every small business
              the online presence they deserve.
            </p>
            <p className={styles.aboutHighlight}>
              I am just starting my journey.
              But my passion for helping businesses
              grow is something I bring to every
              single project I take.
            </p>
          </div>
        </motion.div>

        <motion.div 
          className={styles.valuesGrid}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {values.map((value, index) => (
            <article key={index} className={styles.valueCard} role="complementary">
              {value.image && (
                <figure className={styles.valueImage}>
                  <img 
                    src={value.image} 
                    alt={`${value.title} - ${value.description}`}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              )}
              <h3 className={styles.valueTitle}>{value.title}</h3>
              <p className={styles.valueDescription}>{value.description}</p>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;