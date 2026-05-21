import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiExternalLink, FiGithub, FiFolder, FiMap, FiMonitor } from 'react-icons/fi'
import { SiSpringboot, SiPostgresql, SiDocker, SiKubernetes, SiPython, SiGoogleearth, SiGodotengine } from 'react-icons/si'
import { GiSatelliteCommunication, GiGamepad } from 'react-icons/gi'
import './Projects.css'

const projects = [
  {
    title: 'iFlight Crew Management',
    description: 'Enterprise-grade cloud SaaS platform for airline crew management operations, serving major airlines including Korean Air, Qantas, and British Airways. Built with Spring Boot microservices architecture.',
    image: null,
    tags: ['Spring Boot', 'Microservices', 'PostgreSQL', 'Kubernetes'],
    icons: [<SiSpringboot key="sb" />, <SiPostgresql key="pg" />, <SiKubernetes key="k8s" />],
    featured: true,
    category: 'professional',
    stats: {
      users: '50K+',
      uptime: '99.9%',
      airlines: '10+'
    }
  },
  {
    title: 'Credit Module',
    description: 'Core module for automated duty credit and crew payroll calculations. Led end-to-end development implementing Crew Bank business logic, reducing module-specific bugs by 80%.',
    image: null,
    tags: ['Spring Boot', 'JPA', 'RESTful APIs', 'JUnit'],
    icons: [<SiSpringboot key="sb" />, <SiPostgresql key="pg" />],
    featured: true,
    category: 'professional',
    stats: {
      bugReduction: '80%',
      coverage: '95%',
      deliveryTime: 'On-time'
    }
  },
  {
    title: 'Agron – Precision Farming Platform',
    description: 'Precision agriculture analytics platform integrating satellite imagery, drone-based remote sensing, machine learning, and Google Earth Engine to assess crop health using vegetation and stress indices (NDVI, NDRE, MSAVI, RECI), enabling proactive farm monitoring and sustainable resource utilization.',
    image: null,
    tags: ['Google Earth Engine', 'Machine Learning', 'Python', 'Remote Sensing'],
    icons: [<SiGoogleearth key="gee" />, <SiPython key="py" />, <GiSatelliteCommunication key="sat" />],
    featured: true,
    category: 'academic',
    period: 'Jul 2022 - Jan 2023',
    association: 'APJ Abdul Kalam Technological University (KTU)',
    stats: {
      indices: '4+',
      accuracy: '92%',
      coverage: '3.5 acres'
    }
  },
  {
    title: 'Traverse – 2D Platformer Game',
    description: 'Fully playable 2D platformer indie game developed using Godot Engine, featuring physics-based interactions, dynamic level design, character behavior systems, and performance optimization for an engaging player experience.',
    image: null,
    tags: ['Godot', 'Python', 'Game Design', 'Physics Engine'],
    icons: [<SiGodotengine key="godot" />, <SiPython key="py" />, <GiGamepad key="game" />],
    featured: true,
    category: 'academic',
    period: 'Apr 2020 - Jun 2020',
    association: 'APJ Abdul Kalam Technological University (KTU)',
    link: 'https://delvegames.itch.io/traverse'
  },
  {
    title: 'API Performance Optimization',
    description: 'Comprehensive backend optimization initiative achieving 30% performance improvement through database query tuning, caching strategies, and efficient data processing.',
    image: null,
    tags: ['Java', 'Hibernate', 'PostgreSQL', 'Performance'],
    icons: [<SiPostgresql key="pg" />, <SiDocker key="docker" />],
    featured: false,
    category: 'professional'
  },
  {
    title: 'Automated Testing Framework',
    description: 'Enhanced unit testing effectiveness by combining JUnit with AI-assisted coding, improving test coverage and reducing post-release defects by 20%.',
    image: null,
    tags: ['JUnit', 'Mockito', 'CI/CD', 'Jenkins'],
    icons: [<SiSpringboot key="sb" />],
    featured: false,
    category: 'professional'
  }
]

function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="projects" ref={ref}>
      <div className="container">
        <motion.div
          className="projects-header"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Projects</span>
          <h2 className="section-title">Featured Work</h2>
          <p className="projects-subtitle">
            Key projects and systems I've built and contributed to
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.filter(p => p.featured).map((project, index) => (
            <motion.article
              key={project.title}
              className={`project-card featured ${project.category} ${project.image ? 'has-image' : 'no-image'}`}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
            >
              {project.image && (
                <div className="project-visual">
                  <img src={project.image} alt={project.title} className="project-image" />
                  <div className="project-overlay" />
                </div>
              )}

              <div className="project-content">
                <div className="project-header">
                  {project.category === 'academic' && (
                    <span className="project-badge">Academic Project</span>
                  )}
                  <div className="project-tech-icons">
                    {project.icons.map((icon, i) => (
                      <span key={i} className="tech-icon">{icon}</span>
                    ))}
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noreferrer" className="project-link-icon">
                        <FiExternalLink />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="project-title">{project.title}</h3>
                
                {project.period && (
                  <div className="project-meta">
                    <span className="project-period">{project.period}</span>
                    {project.association && <span className="project-assoc">{project.association}</span>}
                  </div>
                )}
                
                <p className="project-description">{project.description}</p>

                {project.stats && (
                  <div className="project-stats">
                    {Object.entries(project.stats).map(([key, value]) => (
                      <div key={key} className="stat">
                        <span className="stat-value">{value}</span>
                        <span className="stat-key">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="project-tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.h3
          className="other-projects-title"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          Other Notable Work
        </motion.h3>

        <div className="other-projects-grid">
          {projects.filter(p => !p.featured).map((project, index) => (
            <motion.article
              key={project.title}
              className="project-card small"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
              whileHover={{ y: -8, borderColor: 'var(--accent)' }}
            >
              <div className="small-card-header">
                <FiFolder className="folder-icon" />
                <div className="project-links">
                  {project.icons.slice(0, 2).map((icon, i) => (
                    <span key={i} className="tech-icon-small">{icon}</span>
                  ))}
                </div>
              </div>

              <h4 className="project-title-small">{project.title}</h4>
              <p className="project-description-small">{project.description}</p>

              <div className="project-tags-small">
                {project.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="tag-small">{tag}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
