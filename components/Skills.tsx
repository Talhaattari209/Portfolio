'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Code, Brain, Globe, Database, GitBranch, Eye } from 'lucide-react'

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code,
      skills: ['Python', 'TypeScript', 'JavaScript', 'HTML/CSS']
    },
    {
      title: 'AI/ML Frameworks',
      icon: Brain,
      skills: ['PyTorch', 'LangChain', 'MediaPipe', 'TensorFlow', 'Scikit-learn']
    },
    {
      title: 'Web Development',
      icon: Globe,
      skills: ['FastAPI', 'Next.js', 'React', 'Tailwind CSS', 'Streamlit', 'Node.js']
    },
    {
      title: 'Data & ML Tools',
      icon: Database,
      skills: ['NumPy', 'Pandas', 'Matplotlib', 'Pinecone', 'Jupyter Notebook', 'Google Colab']
    },
    {
      title: 'Methodologies',
      icon: GitBranch,
      skills: ['API Design', 'Dependency Management', 'Type Safety', 'RESTful APIs']
    },
    {
      title: 'Domains',
      icon: Eye,
      skills: ['Sign Language Processing', 'Computer Vision', 'Full-Stack Development', 'Natural Language Processing']
    }
  ]

  const tools = ['Git', 'GitHub', 'VS Code', 'Postman', 'Docker']

  return (
    <section id="skills" className="section-padding bg-gray-50 dark:bg-dark-800">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-lg text-dark-600 dark:text-dark-400 max-w-3xl mx-auto">
            I've developed expertise in various technologies and frameworks, focusing on AI, 
            computer vision, and fullstack development.
          </p>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-white dark:bg-dark-900 rounded-2xl p-6 card-hover"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary-100 dark:bg-primary-900 rounded-lg">
                  <category.icon className="text-primary-600 dark:text-primary-400" size={20} />
                </div>
                <h3 className="text-lg font-semibold">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 + skillIndex * 0.05 }}
                    className="skill-badge"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tools Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold mb-8">Tools & Platforms</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {tools.map((tool, index) => (
              <motion.div
                key={tool}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="bg-white dark:bg-dark-900 px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-300"
              >
                <span className="font-medium text-dark-700 dark:text-dark-300">{tool}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skill Level Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 grid md:grid-cols-2 gap-8"
        >
          <div className="bg-white dark:bg-dark-900 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6">Expertise Areas</h3>
            <div className="space-y-6">
              {[
                { skill: 'Python Development', level: 90 },
                { skill: 'AI/ML Implementation', level: 85 },
                { skill: 'Web Development', level: 80 },
                { skill: 'Computer Vision', level: 75 },
                { skill: 'Full-Stack Development', level: 70 }
              ].map((item, index) => (
                <div key={item.skill}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">{item.skill}</span>
                    <span className="text-sm text-primary-600 dark:text-primary-400">{item.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-dark-700 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${item.level}%` } : {}}
                      transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                      className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-dark-900 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6">Key Strengths</h3>
            <div className="space-y-4">
              {[
                'Problem-solving and analytical thinking',
                'Quick learner with strong adaptability',
                'Team collaboration and communication',
                'Attention to detail and code quality',
                'Innovation in AI and ML solutions'
              ].map((strength, index) => (
                <motion.div
                  key={strength}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                  <span className="text-dark-700 dark:text-dark-300">{strength}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills 