import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiCode, FiServer, FiDatabase, FiZap } from 'react-icons/fi'
import './About.css'

const highlights = [
  {
    icon: <FiServer />,
    title: 'Backend Architecture',
    description: 'Designing scalable microservices for enterprise SaaS platforms'
  },
  {
    icon: <FiDatabase />,
    title: 'Data Systems',
    description: 'Building efficient data pipelines and optimizing database performance'
  },
  {
    icon: <FiCode />,
    title: 'Clean Code',
    description: 'Writing maintainable, tested code following best practices'
  },
  {
    icon: <FiZap />,
    title: 'Performance',
    description: 'Delivering 30%+ performance improvements through optimization'
  }
]

function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="about" ref={ref}>
      <div className="container">
        <motion.div
          className="about-header"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">About Me</span>
          <h2 className="section-title">
            Building reliable backend systems<br />
            <span className="text-gradient">for real-world operations</span>
          </h2>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p>
              I'm a Senior Product Engineer at <strong>IBS Software</strong>, where I build 
              and maintain <strong>iFlight</strong> — a cloud-based crew management SaaS 
              platform trusted by global airlines including Korean Air, Qantas, and British Airways.
            </p>
            <p>
              My work centers on designing scalable backend services, leading critical module 
              ownership, and consistently shipping high-impact solutions that improve 
              operational efficiency for millions of airline crew members worldwide.
            </p>
            <p>
              I specialize in Java, Spring Boot, and microservices architecture, with a 
              strong focus on reliability, performance engineering, and clean software design.
            </p>
          </motion.div>

          <motion.div 
            className="about-image"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="image-frame">
              <img 
                src="/images/profile.png" 
                alt="Viswanathan P S" 
                className="profile-image"
              />
              <div className="image-border" />
            </div>
            <div className="floating-card card-1">
              <span className="card-emoji">🚀</span>
              <span>3+ Years</span>
            </div>
            <div className="floating-card card-2">
              <span className="card-emoji">✨</span>
              <span>IBS Excellence Award</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="highlights-grid"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              className="highlight-card"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ y: -8, borderColor: 'var(--accent)' }}
            >
              <div className="highlight-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default About
