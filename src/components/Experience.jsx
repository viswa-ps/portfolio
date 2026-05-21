import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi'
import './Experience.css'

const experiences = [
  {
    title: 'Senior Product Engineer',
    company: 'IBS Software Pvt. Ltd',
    location: 'Trivandrum',
    period: 'Jul 2025 - Present',
    current: true,
    highlights: [
      'Developed and maintained iFlight, a cloud-based SaaS crew management product used by Korean Air, Qantas, and British Airways',
      'Led end-to-end development of the Credit Module using Spring Boot microservices, implementing core Crew Bank business logic',
      'Owned feature enhancements and critical release-time bug fixes, reducing module-specific bugs by 80%',
      'Collaborated with cross-functional teams to optimize performance and enable seamless delivery'
    ]
  },
  {
    title: 'Solution Engineer',
    company: 'IBS Software Pvt. Ltd',
    location: 'Trivandrum',
    period: 'Jul 2023 - Jul 2025',
    current: false,
    highlights: [
      'Designed, implemented and optimized RESTful APIs and backend microservices using Java, Spring Boot, JPA and Hibernate',
      'Actively contributed to Agile/Scrum ceremonies, achieving 100% sprint goal adherence',
      'Enhanced unit testing effectiveness using JUnit with AI-assisted coding, reducing post-release defects by 20%',
      'Analyzed and resolved 100+ bugs through systematic debugging, resulting in 10% reduction in application crashes'
    ]
  }
]

function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="experience" ref={ref}>
      <div className="container">
        <motion.div
          className="experience-header"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Experience</span>
          <h2 className="section-title">Professional Journey</h2>
        </motion.div>

        <div className="timeline">
          <div className="timeline-line" />
          
          {experiences.map((exp, index) => (
            <motion.article
              key={index}
              className={`timeline-item ${exp.current ? 'current' : ''}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="timeline-dot">
                <FiBriefcase />
              </div>
              
              <motion.div 
                className="timeline-card"
                whileHover={{ y: -5, boxShadow: '0 20px 50px rgba(99, 102, 241, 0.15)' }}
              >
                {exp.current && <span className="current-badge">Current</span>}
                
                <h3 className="job-title">{exp.title}</h3>
                <h4 className="company">{exp.company}</h4>
                
                <div className="job-meta">
                  <span><FiCalendar /> {exp.period}</span>
                  <span><FiMapPin /> {exp.location}</span>
                </div>

                <ul className="job-highlights">
                  {exp.highlights.map((highlight, i) => (
                    <motion.li 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + i * 0.1 }}
                    >
                      {highlight}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
