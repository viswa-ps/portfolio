import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { 
  SiSpring, SiSpringboot, 
  SiPostgresql, SiDocker, SiKubernetes, SiJenkins,
  SiGit, SiApachetomcat, SiJira, SiBitbucket,
  SiIntellijidea, SiEclipseide
} from 'react-icons/si'
import { DiJava } from 'react-icons/di'
import { FiDatabase, FiServer, FiTool, FiCode, FiLayers, FiCpu } from 'react-icons/fi'
import './Skills.css'

const skillCategories = [
  {
    title: 'Languages & Frameworks',
    icon: <FiCode />,
    skills: [
      { name: 'Java', icon: <DiJava />, level: 95 },
      { name: 'Spring Boot', icon: <SiSpringboot />, level: 92 },
      { name: 'Spring MVC', icon: <SiSpring />, level: 88 },
      { name: 'Spring Data JPA', icon: <SiSpring />, level: 90 },
      { name: 'Hibernate', icon: <FiLayers />, level: 88 },
      { name: 'RESTful APIs', icon: <FiServer />, level: 94 },
    ]
  },
  {
    title: 'Architecture',
    icon: <FiServer />,
    skills: [
      { name: 'Microservices', icon: <FiCpu />, level: 90 },
    ]
  },
  {
    title: 'Database',
    icon: <FiDatabase />,
    skills: [
      { name: 'PostgreSQL', icon: <SiPostgresql />, level: 85 },
    ]
  },
  {
    title: 'DevOps & Tools',
    icon: <FiTool />,
    skills: [
      { name: 'Git', icon: <SiGit />, level: 92 },
      { name: 'Docker', icon: <SiDocker />, level: 82 },
      { name: 'Kubernetes', icon: <SiKubernetes />, level: 75 },
      { name: 'Jenkins', icon: <SiJenkins />, level: 80 },
      { name: 'Maven', icon: <SiApachetomcat />, level: 88 },
      { name: 'Jira', icon: <SiJira />, level: 90 },
      { name: 'Bitbucket', icon: <SiBitbucket />, level: 88 },
      { name: 'IntelliJ', icon: <SiIntellijidea />, level: 95 },
      { name: 'Eclipse', icon: <SiEclipseide />, level: 85 },
    ]
  }
]

function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="skills" ref={ref}>
      <div className="container">
        <motion.div
          className="skills-header"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Skills</span>
          <h2 className="section-title">Technology Stack</h2>
          <p className="skills-subtitle">
            Technologies I use to build robust, scalable backend systems
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              className="skill-category"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
            >
              <div className="category-header">
                <span className="category-icon">{category.icon}</span>
                <h3>{category.title}</h3>
              </div>

              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    className="skill-item"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: catIndex * 0.1 + skillIndex * 0.05 }}
                    whileHover={{ 
                      scale: 1.05, 
                      y: -5,
                      boxShadow: '0 15px 40px rgba(99, 102, 241, 0.2)'
                    }}
                  >
                    <div className="skill-icon">{skill.icon}</div>
                    <span className="skill-name">{skill.name}</span>
                    <div className="skill-bar">
                      <motion.div 
                        className="skill-progress"
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: catIndex * 0.1 + skillIndex * 0.05 + 0.3 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="skills-marquee"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <div className="marquee-content">
            {[...skillCategories.flatMap(c => c.skills), ...skillCategories.flatMap(c => c.skills)].map((skill, i) => (
              <span key={i} className="marquee-item">
                {skill.icon}
                {skill.name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
