import { motion } from 'framer-motion';
import { useState } from 'react';
import styles from './CTA.module.css';

const CTA = () => {
  const [formData, setFormData] = useState({
    name: '',
    business: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // Replace this URL with your Google Apps Script web app URL
  const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzogg9XdBqfzOGan0oqKrzTAPBzRvprxMr6thgSLWKraEYALwFmj0TfVqkVHqKVNmAR/exec';

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
        mode: 'no-cors' // Required for Google Apps Script
      });

      // Since we're using no-cors mode, we can't read the response
      // but if we get here without error, it likely succeeded
      setSubmitStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully. I\'ll get back to you within 2 hours.'
      });
      
      // Clear the form
      setFormData({
        name: '',
        business: '',
        phone: '',
        message: ''
      });

    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus({
        type: 'error',
        message: 'Sorry, there was an error sending your message. Please try again or email me directly at yamini@learnwithyamii.com'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className={styles.cta} id="contact">
      <div className="container">
        <motion.div 
          className={styles.ctaHeader}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className={styles.ctaLabel}>Let's Talk</div>
          <h2 className={styles.title}>
            Ready to take a chance on 
            <br/>
            <span className={styles.gradientText}>a beginner who cares?</span>
          </h2>
          <p className={styles.subtitle}>
            I'm new to this, but I'm passionate about
            <br/>
            helping small businesses succeed online.
            <br/>
            Let's grow together.
          </p>
        </motion.div>

        <div className={styles.ctaContent}>
          <motion.div 
            className={styles.ctaInfo}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>📧</span>
              <span className={styles.contactText}>learnwithyamii@gmail.com</span>
            </div>
            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>💬</span>
              <span className={styles.contactText}>Chat on WhatsApp →</span>
            </div>
            <div className={styles.contactNote}>
              <span className={styles.contactIcon}>⚡</span>
              <span className={styles.contactText}>Usually replies within 2 hours</span>
            </div>
          </motion.div>

          <motion.form 
            className={styles.contactForm}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.formGroup}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleInputChange}
                className={styles.formInput}
                required
              />
            </div>
            <div className={styles.formGroup}>
              <input
                type="text"
                name="business"
                placeholder="Your Business Name"
                value={formData.business}
                onChange={handleInputChange}
                className={styles.formInput}
                required
              />
            </div>
            <div className={styles.formGroup}>
              <input
                type="tel"
                name="phone"
                placeholder="Your Phone Number"
                value={formData.phone}
                onChange={handleInputChange}
                className={styles.formInput}
                required
              />
            </div>
            <div className={styles.formGroup}>
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleInputChange}
                className={styles.formTextarea}
                rows={4}
                required
              ></textarea>
            </div>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className={`btn btn-filled ${styles.submitBtn} ${isSubmitting ? styles.submitting : ''}`}
            >
              {isSubmitting ? 'Sending...' : 'Send Message →'}
            </button>
            
            {submitStatus && (
              <motion.div 
                className={`${styles.statusMessage} ${styles[submitStatus.type]}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {submitStatus.message}
              </motion.div>
            )}
          </motion.form>
        </div>

        <div className={styles.ctaBackground}></div>
      </div>
    </section>
  );
};

export default CTA;
