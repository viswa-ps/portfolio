import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { FiMail, FiPhone, FiLinkedin, FiMapPin, FiSend } from 'react-icons/fi'
import './Contact.css'

const contactInfo = [
  {
    icon: <FiMail />,
    label: 'Email',
    value: 'viswa.2000.ps@gmail.com',
    href: 'mailto:viswa.2000.ps@gmail.com'
  },
  {
    icon: <FiPhone />,
    label: 'Phone',
    value: '+91 7306423923',
    href: 'tel:+917306423923'
  },
  {
    icon: <FiLinkedin />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/viswanathanps',
    href: 'https://www.linkedin.com/in/viswanathanps'
  },
  {
    icon: <FiMapPin />,
    label: 'Location',
    value: 'Trivandrum, India',
    href: null
  }
]

function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Form submission logic here
    const mailtoLink = `mailto:viswa.2000.ps@gmail.com?subject=Portfolio Contact from ${formState.name}&body=${formState.message}%0D%0A%0D%0AFrom: ${formState.email}`
    window.location.href = mailtoLink
  }

  return (
    <section id="contact" className="contact" ref={ref}>
      <div className="contact-bg">
        <div className="contact-glow" />
      </div>

      <div className="container">
        <motion.div
          className="contact-header"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Contact</span>
          <h2 className="section-title">Let's Build Something Amazing</h2>
          <p className="contact-subtitle">
            Open to backend engineering opportunities involving Java, Spring ecosystem, 
            and large-scale distributed systems.
          </p>
        </motion.div>

        <div className="contact-content">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3>Get in Touch</h3>
            <p>Feel free to reach out for collaborations, opportunities, or just to say hello!</p>

            <div className="contact-cards">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href?.startsWith('http') ? '_blank' : undefined}
                  rel={item.href?.startsWith('http') ? 'noreferrer' : undefined}
                  className={`contact-card ${!item.href ? 'no-link' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={item.href ? { scale: 1.03, x: 10 } : {}}
                >
                  <div className="contact-card-icon">{item.icon}</div>
                  <div className="contact-card-content">
                    <span className="contact-label">{item.label}</span>
                    <span className="contact-value">{item.value}</span>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="Your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="your@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Your message..."
                rows={5}
                required
              />
            </div>

            <motion.button
              type="submit"
              className="btn btn-primary submit-btn"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <FiSend />
              Send Message
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact
