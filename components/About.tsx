'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { GraduationCap, MapPin, Calendar, Award } from 'lucide-react'

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const education = {
    degree: 'Bachelor of Science in Software Engineering',
    institution: 'International Islamic University, Islamabad',
    period: '2021-2025',
    gpa: '3.3/4.0',
    coursework: [
      'Data Structures',
      'Algorithms',
      'Artificial Intelligence',
      'Web Development',
      'Database Systems'
    ]
  }

  const certifications = [
    {
      name: 'Cloud Native Agentic AI Stack',
      issuer: 'PIAIC (Pakistan Institute of AI and Computing)',
      period: '2024-ongoing'
    }
  ]

  return (
    <section id="about" className="section-padding bg-white dark:bg-dark-900">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-lg text-dark-600 dark:text-dark-400 max-w-3xl mx-auto">
            I'm a passionate Software Engineering student with a strong focus on AI, computer vision, 
            and fullstack development. I love creating innovative solutions that make a difference.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gray-50 dark:bg-dark-800 rounded-2xl p-8 card-hover"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-lg">
                <GraduationCap className="text-primary-600 dark:text-primary-400" size={24} />
              </div>
              <h3 className="text-2xl font-bold">Education</h3>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-semibold mb-2">{education.degree}</h4>
                <div className="flex items-center gap-4 text-dark-600 dark:text-dark-400 mb-3">
                  <div className="flex items-center gap-1">
                    <MapPin size={16} />
                    <span>{education.institution}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    <span>{education.period}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <Award size={16} className="text-primary-600 dark:text-primary-400" />
                  <span className="font-medium">CGPA: {education.gpa}</span>
                </div>
              </div>

              <div>
                <h5 className="font-semibold mb-3 text-dark-700 dark:text-dark-300">
                  Relevant Coursework:
                </h5>
                <div className="flex flex-wrap gap-2">
                  {education.coursework.map((course, index) => (
                    <span
                      key={index}
                      className="skill-badge"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Certifications & Personal Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Certifications */}
            <div className="bg-gray-50 dark:bg-dark-800 rounded-2xl p-8 card-hover">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-lg">
                  <Award className="text-primary-600 dark:text-primary-400" size={24} />
                </div>
                <h3 className="text-2xl font-bold">Certifications</h3>
              </div>

              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <div key={index} className="border-l-4 border-primary-500 pl-4">
                    <h4 className="font-semibold text-lg">{cert.name}</h4>
                    <p className="text-dark-600 dark:text-dark-400">{cert.issuer}</p>
                    <p className="text-sm text-dark-500 dark:text-dark-500">{cert.period}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Personal Info */}
            <div className="bg-gray-50 dark:bg-dark-800 rounded-2xl p-8 card-hover">
              <h3 className="text-2xl font-bold mb-6">Personal Information</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin size={20} className="text-primary-600 dark:text-primary-400" />
                  <span>Rawalpindi, Pakistan</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar size={20} className="text-primary-600 dark:text-primary-400" />
                  <span>Available for opportunities</span>
                </div>
                <div className="flex items-center gap-3">
                  <Award size={20} className="text-primary-600 dark:text-primary-400" />
                  <span>Entry-level Software Engineer</span>
                </div>
              </div>
            </div>

            {/* Objective */}
            <div className="bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-4">Career Objective</h3>
              <p className="text-dark-700 dark:text-dark-300 leading-relaxed">
                Seeking an entry-level role to deliver innovative solutions at a dynamic tech 
                organization in Pakistan, where I can apply my expertise in AI, computer vision, 
                and fullstack web development to create meaningful impact.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About 