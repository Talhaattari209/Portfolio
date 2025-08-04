'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Github, ExternalLink, Code, Brain, Camera, Database } from 'lucide-react'

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const projects = [
    {
      title: 'LangChain RAG with FastAPI and Next.js',
      description: 'Built a Question-Answering system using RAG with FastAPI and Next.js for document retrieval. Integrated LangChain and Pinecone for vector search, with a responsive UI using TypeScript and Tailwind CSS.',
      technologies: ['FastAPI', 'Next.js', 'LangChain', 'Pinecone', 'TypeScript', 'Tailwind CSS'],
      github: 'https://github.com/Talhaattari209/langchainragfastapinextjs',
      live: null,
      icon: Brain,
      category: 'AI/ML'
    },
    {
      title: 'Sign Language Translation Model',
      description: 'Developing a PyTorch-based model for Pakistan Sign Language, translating video gestures to English/Urdu. Extracting 3D landmarks with MediaPipe, training a CNN + Transformer model, and building a Streamlit app.',
      technologies: ['PyTorch', 'MediaPipe', 'CNN', 'Transformer', 'Streamlit', 'Computer Vision'],
      github: 'https://github.com/Talhaattari209/Sign-Language-Translation–Deep-Learning',
      live: null,
      icon: Camera,
      category: 'Computer Vision',
      status: 'Ongoing FYP'
    },
    {
      title: 'Photos Gallery Web Application',
      description: 'Created a Next.js app with TypeScript for image management, featuring tag-based search. Designed a responsive UI with Tailwind CSS for seamless user experience.',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Image Management', 'Tag-based Search'],
      github: 'https://github.com/Talhaattari209/photos-gallery',
      live: null,
      icon: Database,
      category: 'Web Development'
    },
    {
      title: 'LangChain Tool for Market Analysis',
      description: 'Developed a LangChain tool for market trend analysis using Google Generative AI and Pinecone. Visualized insights with Matplotlib in Jupyter Notebook, managing dependencies effectively.',
      technologies: ['LangChain', 'Google Generative AI', 'Pinecone', 'Matplotlib', 'Jupyter Notebook'],
      github: 'https://github.com/Talhaattari209/Langchaintoolcalling03',
      live: null,
      icon: Brain,
      category: 'AI/ML'
    }
  ]

  const categories = ['All', 'AI/ML', 'Computer Vision', 'Web Development']

  return (
    <section id="projects" className="section-padding bg-white dark:bg-dark-900">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-lg text-dark-600 dark:text-dark-400 max-w-3xl mx-auto">
            Here are some of my recent projects that showcase my skills in AI, computer vision, 
            and fullstack development.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-gray-50 dark:bg-dark-800 rounded-2xl p-8 card-hover group"
            >
              {/* Project Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-lg">
                    <project.icon className="text-primary-600 dark:text-primary-400" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">{project.title}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-primary-600 dark:text-primary-400 font-medium">
                        {project.category}
                      </span>
                      {project.status && (
                        <span className="text-xs bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-2 py-1 rounded-full">
                          {project.status}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Description */}
              <p className="text-dark-600 dark:text-dark-400 mb-6 leading-relaxed">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs bg-white dark:bg-dark-700 text-dark-600 dark:text-dark-300 px-3 py-1 rounded-full border border-gray-200 dark:border-dark-600"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Project Links */}
              <div className="flex gap-4">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-dark-700 dark:text-dark-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  <Github size={20} />
                  <span>View Code</span>
                </motion.a>
                {project.live && (
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-dark-700 dark:text-dark-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    <ExternalLink size={20} />
                    <span>Live Demo</span>
                  </motion.a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">Interested in Working Together?</h3>
            <p className="text-dark-600 dark:text-dark-400 mb-6 max-w-2xl mx-auto">
              I'm always open to discussing new opportunities and exciting projects. 
              Let's connect and explore how we can work together!
            </p>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
            >
              <Code size={20} />
              Let's Collaborate
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects 