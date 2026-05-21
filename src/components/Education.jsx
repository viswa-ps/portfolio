import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiAward, FiBook, FiStar } from 'react-icons/fi'
import './Education.css'

const education = [
  {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Sahrdaya College of Engineering & Technology',
    period: 'Jul 2019 - Jun 2023',
    grade: 'CGPA: 8.24/10',
    icon: <FiBook />
  },
  {
    degree: 'Class XII (CBSE - AISSCE)',
    institution: 'Chinmaya Vidyalaya',
    period: 'Jun 2018 - Mar 2019',
    grade: 'CGPA: 8.48/10',
    icon: <FiBook />
  },
  {
    degree: 'Class X (CBSE - AISSE)',
    institution: 'Chinmaya Vidyalaya',
    period: 'Jun 2016 - Mar 2017',
    grade: 'CGPA: 10/10',
    icon: <FiStar />
  }
]

const achievements = [
  {
    title: 'IBS Excellence Award 2026',
    description: 'For end-to-end development and implementation of Credit Module core functionalities',
    icon: <FiAward />
  },
  {
    title: 'Team Champ Award',
    description: 'For impactful contribution to Credit Module delivery and execution',
    icon: <FiAward />
  },
  {
    title: 'Management Appreciation',
    description: 'Recognized for on-time high-priority delivery through proactive weekend support',
    icon: <FiStar />
  }
]

function Education() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="education" className="education" ref={ref}>
      <div className="container">
        <div className="education-grid">
          <motion.div
            className="education-column"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">Education</span>
            <h2 className="section-title">Academic Background</h2>

            <div className="education-list">
              {education.map((item, index) => (
                <motion.div
                  key={item.degree}
                  className="education-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  whileHover={{ x: 10, borderColor: 'var(--accent)' }}
                >
                  <div className="edu-icon">{item.icon}</div>
                  <div className="edu-content">
                    <h3>{item.degree}</h3>
                    <p className="institution">{item.institution}</p>
                    <div className="edu-meta">
                      <span>{item.period}</span>
                      <span className="grade">{item.grade}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="achievements-column"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="section-label">Achievements</span>
            <h2 className="section-title">Recognition</h2>

            <div className="achievements-list">
              {achievements.map((item, index) => (
                <motion.div
                  key={item.title}
                  className="achievement-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="achievement-icon">{item.icon}</div>
                  <div className="achievement-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Education
