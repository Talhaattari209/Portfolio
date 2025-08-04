'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Heart } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      icon: Github,
      href: 'https://github.com/Talhaattari209',
      label: 'GitHub'
    },
    {
      icon: Linkedin,
      href: 'https://linkedin.com/in/talha-attari',
      label: 'LinkedIn'
    },
    {
      icon: Mail,
      href: 'mailto:attaritalha2093@gmail.com',
      label: 'Email'
    }
  ]

  return (
    <footer className="bg-dark-900 dark:bg-black text-white py-12">
      <div className="container-custom">
        <div className="text-center">
          {/* Logo and Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h3 className="text-2xl font-bold gradient-text mb-2">Muhammad Talha</h3>
            <p className="text-gray-400">
              Software Engineer & AI Developer
            </p>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center gap-6 mb-8"
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 bg-dark-800 hover:bg-dark-700 rounded-lg transition-colors"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              >
                <social.icon size={20} className="text-gray-400 hover:text-primary-400 transition-colors" />
              </motion.a>
            ))}
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-8 mb-8 text-sm"
          >
            <a
              href="#home"
              className="text-gray-400 hover:text-primary-400 transition-colors"
            >
              Home
            </a>
            <a
              href="#about"
              className="text-gray-400 hover:text-primary-400 transition-colors"
            >
              About
            </a>
            <a
              href="#skills"
              className="text-gray-400 hover:text-primary-400 transition-colors"
            >
              Skills
            </a>
            <a
              href="#projects"
              className="text-gray-400 hover:text-primary-400 transition-colors"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="text-gray-400 hover:text-primary-400 transition-colors"
            >
              Contact
            </a>
          </motion.div>

          {/* Divider */}
          <div className="border-t border-dark-700 mb-8"></div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-gray-400 text-sm"
          >
            <p className="flex items-center justify-center gap-2">
              © {currentYear} Muhammad Talha. Made with{' '}
              <Heart size={16} className="text-red-500 animate-pulse" />
              {' '}in Pakistan
            </p>
            <p className="mt-2">
              Available for opportunities in AI, Computer Vision, and Full-Stack Development
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}

export default Footer 