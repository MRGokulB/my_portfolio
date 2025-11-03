import { motion } from 'framer-motion';
import { ChevronDown, Download, Mail, Sparkles } from 'lucide-react';
import Button from '../ui/Button';
import { portfolioData } from '../../data/portfolio';

const Hero = () => {
  const { personal } = portfolioData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const floatVariants = {
    animate: {
      y: [-8, 8, -8],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const handleScrollDown = () => {
    const aboutSection = document.querySelector('#about');
    aboutSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center section-padding overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      <div className="absolute inset-0 bg-radial-gradient" />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container-custom text-center z-10 relative"
      >
        {/* Greeting Badge */}
        <motion.div variants={itemVariants} className="mb-8">
          <motion.span 
            className="inline-flex items-center gap-2 px-5 py-2.5 frosted-glass rounded-full text-blue-400 text-sm font-medium border border-blue-500/20 shimmer"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <Sparkles size={16} className="animate-pulse-glow" />
            Welcome to my portfolio
          </motion.span>
        </motion.div>

        {/* Name with advanced animation */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold mb-8 leading-[1.1]"
        >
          <span className="block mb-2 text-neutral-400 text-3xl md:text-4xl lg:text-5xl font-light">
            Hi, I'm
          </span>
          <motion.span 
            className="gradient-text inline-block bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent"
            variants={floatVariants}
            animate="animate"
            style={{ 
              backgroundSize: '200% auto',
              animation: 'gradient-shift 3s ease infinite'
            }}
          >
            {personal.name}
          </motion.span>
        </motion.h1>

        {/* Title with typing effect style */}
        <motion.h2
          variants={itemVariants}
          className="text-2xl md:text-4xl lg:text-5xl text-neutral-300 mb-10 font-light tracking-wide"
        >
          <span className="inline-block border-r-2 border-blue-400 pr-2 animate-pulse-border">
            {personal.title}
          </span>
        </motion.h2>

        {/* Tagline */}
        <motion.p
          variants={itemVariants}
          className="text-base md:text-lg lg:text-xl text-neutral-400 max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          {personal.tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="primary"
              size="lg"
              onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary glow-effect-blue group"
            >
              <span className="flex items-center gap-2">
                View My Work
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  🚀
                </motion.span>
              </span>
            </Button>
          </motion.div>
          
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="secondary"
              size="lg"
              href={personal.resume}
              target="_blank"
              className="btn-secondary group"
            >
              <span className="flex items-center gap-2">
                <Download size={20} className="group-hover:animate-pulse" />
                Download Resume
              </span>
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="outline"
              size="lg"
              href={`mailto:${personal.email}`}
              className="btn-secondary group"
            >
              <span className="flex items-center gap-2">
                <Mail size={20} className="group-hover:animate-pulse" />
                Contact Me
              </span>
            </Button>
          </motion.div>
        </motion.div>

        {/* Stats with enhanced styling */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto"
        >
          {[
            { label: 'Years Experience', value: '5+', icon: '⚡' },
            { label: 'Projects Completed', value: '50+', icon: '🎯' },
            { label: 'Degrees Earned', value: '2', icon: '🎓' },
            { label: 'Certifications', value: '6', icon: '🏆' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="card-3d spotlight relative group"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + index * 0.1, duration: 0.5 }}
            >
              {/* Icon */}
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              
              {/* Value */}
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              
              {/* Label */}
              <div className="text-xs md:text-sm text-neutral-400 font-medium">
                {stat.label}
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-blue-500/0 group-hover:bg-blue-500/5 transition-colors duration-300 -z-10" />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator with enhanced animation */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer z-20"
        onClick={handleScrollDown}
      >
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-neutral-400 hover:text-blue-400 transition-colors group"
        >
          <span className="text-xs md:text-sm font-medium uppercase tracking-wider">Scroll Down</span>
          <motion.div
            className="w-6 h-10 border-2 border-neutral-400 group-hover:border-blue-400 rounded-full flex items-start justify-center p-2 transition-colors"
            whileHover={{ scale: 1.1 }}
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-1.5 bg-neutral-400 group-hover:bg-blue-400 rounded-full transition-colors"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Enhanced Decorative Elements */}
      <motion.div 
        className="absolute top-20 left-10 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-20 right-10 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none"
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none"
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 180, 360]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
    </section>
  );
};

export default Hero;