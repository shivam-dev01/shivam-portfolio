import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github as LucideGithub, Code2, Music, Smartphone, Database, Home, Workflow } from 'lucide-react';

const ProjectsSection: React.FC = () => {
  const projects = [
    {
      id: 1,
      name: "Selecta Charts",
      description: "A comprehensive Caribbean music streaming platform featuring music charts, playlists, artist profiles, and a premium subscription model. Built with Nuxt.js for optimal performance and SEO.",
      highlights: [
        "Music streaming with multiple genres (Reggae, Dancehall, Soca) serving 50K+ active users",
        "Dynamic music charts and playlist management with 10K+ songs available",
        "Artist profile pages with follower system featuring 500+ artists",
        "Premium subscription with ad-free experience and payment integration",
        "Search functionality across songs and artists with country-specific music discovery"
      ],
      technologies: ["Nuxt.js", "Vue.js", "Node.js", "Music Streaming API", "Payment Integration"],
      icon: Music,
      gradient: "from-blue-500 to-purple-600",
      bgGradient: "from-blue-500/10 to-purple-600/10",
      link: "https://selectacharts.com"
    },
    {
      id: 2,
      name: "RI Pulse CRM",
      description: "A comprehensive Customer Relationship Management tool designed to streamline business operations, manage customer interactions, and optimize sales processes with advanced analytics and automation.",
      highlights: [
        "Complete CRM solution for managing customer relationships and sales pipelines",
        "Advanced analytics and reporting dashboard for business insights",
        "Automated workflow management and task scheduling",
        "Multi-user collaboration with role-based access control",
        "Integration with third-party services and APIs for seamless operations"
      ],
      technologies: ["React", "Node.js", "PostgreSQL", "REST API", "Authentication", "Analytics"],
      icon: Database,
      gradient: "from-indigo-500 to-blue-600",
      bgGradient: "from-indigo-500/10 to-blue-600/10",
      link: "https://ri-pulse.com"
    },
    {
      id: 3,
      name: "Selecta Charts Mobile App",
      description: "Mobile app for the leading Caribbean music streaming platform, available on both Google Play and Apple App Store with seamless music streaming experience.",
      highlights: [
        "Cross-platform mobile app (iOS & Android) with 10K+ downloads and 4.5/5 rating",
        "Seamless music streaming with offline playback mode",
        "Dynamic playlists and charts with real-time updates",
        "Artist profiles and following system with push notifications for new releases",
        "In-app purchases for premium features and social sharing capabilities"
      ],
      technologies: ["React Native", "Node.js", "Firebase", "Music Streaming API", "In-App Purchases"],
      icon: Smartphone,
      gradient: "from-pink-500 to-rose-600",
      bgGradient: "from-pink-500/10 to-rose-600/10",
      link: "https://play.google.com/store/apps/details?id=com.selectacharts&hl=en_IN"
    },
    {
      id: 4,
      name: "AlloHaver Mobile App",
      description: "Mobile application connecting users with service professionals. Create missions instantly and receive notifications from qualified experts including painters, lawyers, and babysitters.",
      highlights: [
        "Quick mission creation in a few taps with 5K+ professionals available",
        "Instant professional notifications with <5 min response time and 95% success rate",
        "Real-time chat with service providers and secure in-app payments",
        "GPS-based professional discovery with rating and review system",
        "Push notification alerts and photo uploads for service requests"
      ],
      technologies: ["React Native", "Node.js", "Firebase", "Google Maps API", "Push Notifications", "Payment Integration"],
      icon: Smartphone,
      gradient: "from-orange-500 to-red-600",
      bgGradient: "from-orange-500/10 to-red-600/10",
      link: "https://play.google.com/store/apps/details?id=io.allohaver.mobileapp&pli=1"
    },
    {
      id: 5,
      name: "Mobile CI/CD Pipeline Setup",
      description: "Configured comprehensive CI/CD pipelines for iOS and Android apps using FastLane with automated builds, testing, and deployment to App Store and Google Play.",
      highlights: [
        "FastLane configuration for iOS and Android reducing build time by 60%",
        "Automated build processes with testing integration and error rate reduction of 80%",
        "App Store and Google Play deployment with automated versioning",
        "Git branch and environment selection with certificate management",
        "Beta distribution via TestFlight and Firebase with automated changelog generation"
      ],
      technologies: ["FastLane", "GitHub Actions", "Xcode", "Gradle", "TestFlight", "Firebase App Distribution"],
      icon: Workflow,
      gradient: "from-cyan-500 to-teal-600",
      bgGradient: "from-cyan-500/10 to-teal-600/10",
      link: "#"
    },
    {
      id: 6,
      name: "Raspberry Pi 5 Home Base System",
      description: "Intelligent home automation system built with Raspberry Pi 5 featuring AI-powered security cameras with YOLO object detection, comprehensive dashboard for monitoring, and complete home control for lights, fans, and electricity management.",
      highlights: [
        "Raspberry Pi 5 based home automation hub with AI chip integrated Pi cameras",
        "YOLO AI model for real-time object detection with 95% accuracy",
        "Security camera monitoring dashboard with real-time alerts and notifications",
        "Smart lighting control system with fan speed and automation control",
        "Home electricity management and monitoring achieving 35% energy savings with <1s response time"
      ],
      technologies: ["Raspberry Pi 5", "Python", "YOLO", "OpenCV", "TensorFlow", "IoT", "MQTT", "React", "Node.js"],
      icon: Home,
      gradient: "from-emerald-500 to-green-600",
      bgGradient: "from-emerald-500/10 to-green-600/10",
      link: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Featured <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Innovative solutions built with cutting-edge technologies, showcasing expertise in AI, automation, and full-stack development
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ scale: 1.02, rotateY: 5 }}
              className="group relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 dark:border-gray-700/30 transform-gpu"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Project Icon */}
              <div className="absolute -top-6 left-8">
                <div className={`w-12 h-12 bg-gradient-to-br ${project.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <project.icon className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.bgGradient} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              {/* Content */}
              <div className="relative z-10 pt-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {project.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Highlights */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Key Achievements
                  </h4>
                  <div className="space-y-3">
                    {project.highlights.map((highlight, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                        className="flex items-start space-x-3 group/item"
                      >
                        <div className="flex-shrink-0 mt-1">
                          <div className={`w-2 h-2 bg-gradient-to-r ${project.gradient} rounded-full group-hover/item:scale-125 transition-transform duration-200`} />
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed group-hover/item:text-gray-900 dark:group-hover/item:text-white transition-colors duration-200">
                          {highlight}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: idx * 0.05 }}
                        whileHover={{ scale: 1.1, y: -2 }}
                        className={`px-3 py-1 bg-gradient-to-r ${project.bgGradient} border border-current rounded-full text-sm font-medium cursor-default`}
                        style={{
                          background: `linear-gradient(to right, ${project.gradient.includes('emerald') ? 'rgb(16 185 129 / 0.1)' : 'rgb(168 85 247 / 0.1)'}, ${project.gradient.includes('emerald') ? 'rgb(13 148 136 / 0.1)' : 'rgb(236 72 153 / 0.1)'})`,
                          color: project.gradient.includes('emerald') ? 'rgb(5 150 105)' : 'rgb(147 51 234)'
                        }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* View Details Button - Only show if URL is valid */}
                {project.link && project.link !== "#" && (
                  <div className="flex space-x-4">
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      <motion.button
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className={`flex items-center space-x-2 px-4 py-2 bg-gradient-to-r ${project.gradient} text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300`}
                      >
                        <Code2 className="w-4 h-4" />
                        <span>View Details</span>
                      </motion.button>
                    </a>
                  </div>
                )}
              </div>

              {/* Floating Element */}
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className={`absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br ${project.gradient} rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-300`}
              />
            </motion.div>
          ))}
        </div>

        {/* View All Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <a href="https://github.com/shivam-dev01" target="_blank" rel="noopener noreferrer">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="group inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <LucideGithub className="w-5 h-5 group-hover:rotate-12 transition-transform duration-200" />
              <span>View All Projects on GitHub</span>
              <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
            </motion.button>
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default ProjectsSection;
