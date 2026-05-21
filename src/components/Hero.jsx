import { motion } from 'framer-motion'
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import './Hero.css'

const textVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1]
    }
  })
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <div className="hero-grid" />
        <div className="hero-glow" />
      </div>
      
      <div className="container hero-content">
        <motion.div 
          className="hero-badge"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <span className="badge-dot" />
          Available for opportunities
        </motion.div>

        <motion.h1 
          className="hero-title"
          custom={1}
          initial="hidden"
          animate="visible"
          variants={textVariants}
        >
          Hi, I'm <span className="text-gradient">Viswanathan</span>
        </motion.h1>

        <motion.h2 
          className="hero-role"
          custom={2}
          initial="hidden"
          animate="visible"
          variants={textVariants}
        >
          Senior Product Engineer
        </motion.h2>

        <motion.p 
          className="hero-description"
          custom={3}
          initial="hidden"
          animate="visible"
          variants={textVariants}
        >
          Backend engineer crafting scalable cloud SaaS products for global airline 
          operations. Specialized in Java, Spring Boot, and high-reliability 
          microservices architecture.
        </motion.p>

        <motion.div 
          className="hero-actions"
          custom={4}
          initial="hidden"
          animate="visible"
          variants={textVariants}
        >
          <motion.a 
            href="#contact" 
            className="btn btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Let's Talk
          </motion.a>
          <motion.a 
            href="#projects" 
            className="btn btn-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View Work
          </motion.a>
        </motion.div>

        <motion.div 
          className="hero-social"
          custom={5}
          initial="hidden"
          animate="visible"
          variants={textVariants}
        >
          <a href="https://www.linkedin.com/in/viswanathanps" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FiLinkedin />
          </a>
          <a href="https://github.com/viswa-ps" target="_blank" rel="noreferrer" aria-label="GitHub">
            <FiGithub />
          </a>
          <a href="mailto:viswa.2000.ps@gmail.com" aria-label="Email">
            <FiMail />
          </a>
        </motion.div>

        <motion.a 
          href="#about" 
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span>Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <FiArrowDown />
          </motion.div>
        </motion.a>
      </div>
    </section>
  )
}

export default Hero
