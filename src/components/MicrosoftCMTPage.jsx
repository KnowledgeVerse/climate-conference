import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaMicrosoft, 
  FaCloud, 
  FaCode, 
  FaUsers, 
  FaShieldAlt,
  FaSync,
  FaCheckCircle,
  FaGlobeAmericas,
  FaExternalLinkAlt,
  FaServer,
  FaChartLine,
  FaDatabase,
  FaGift,
  FaAward,
  FaHandshake
} from 'react-icons/fa';
import { MdSecurity, MdOutlineSupportAgent, MdDashboard, MdCelebration } from 'react-icons/md';
import { GiArtificialIntelligence } from 'react-icons/gi';
import { paperSubmissionLink } from '../config/conferenceConfig';

const MicrosoftCMTPage = () => {
  const features = [
    {
      icon: <FaCloud className="w-8 h-8" />,
      title: "Azure Cloud Infrastructure",
      description: "Enterprise-grade cloud hosting on Microsoft Azure with 99.9% uptime guarantee."
    },
    {
      icon: <FaCode className="w-8 h-8" />,
      title: "Custom Software Development",
      description: "Bespoke CMT platform with features specifically for academic conference workflows."
    },
    {
      icon: <FaUsers className="w-8 h-8" />,
      title: "Multi-Role Collaboration",
      description: "Seamless interaction between authors, reviewers, chairs, and administrators."
    },
    {
      icon: <FaShieldAlt className="w-8 h-8" />,
      title: "Military-Grade Security",
      description: "End-to-end encryption, secure access controls, and GDPR compliance."
    },
    {
      icon: <FaSync className="w-8 h-8" />,
      title: "Automated Workflows",
      description: "Intelligent automation reduces manual work by 70% in the review process."
    },
    {
      icon: <FaCheckCircle className="w-8 h-8" />,
      title: "Quality Assurance",
      description: "Built-in validation ensures review integrity and academic standards."
    }
  ];

  const peerReviewSteps = [
    {
      step: "01",
      title: "Paper Submission",
      description: "Secure portal with automatic formatting validation and plagiarism checks.",
      icon: <FaDatabase className="w-6 h-6" />
    },
    {
      step: "02",
      title: "Smart Assignment",
      description: "AI-powered matching of reviewers based on expertise and paper topics.",
      icon: <GiArtificialIntelligence className="w-6 h-6" />
    },
    {
      step: "03",
      title: "Blind Peer Review",
      description: "Double-anonymized review process ensuring complete impartiality.",
      icon: <MdSecurity className="w-6 h-6" />
    },
    {
      step: "04",
      title: "Decision Making",
      description: "Comprehensive dashboard for chairs to evaluate reviews and make final decisions.",
      icon: <FaChartLine className="w-6 h-6" />
    },
    {
      step: "05",
      title: "Author Notification",
      description: "Automated personalized notifications with detailed feedback and scores.",
      icon: <FaCheckCircle className="w-6 h-6" />
    },
    {
      step: "06",
      title: "Final Submission",
      description: "Revision tracking and camera-ready paper management system.",
      icon: <FaServer className="w-6 h-6" />
    }
  ];

  return (
    // <div className="min-h-screen py-32 px-4 sm:px-6 lg:px-8">
    //   <p>
    //     The Microsoft CMT service was used for managing the peer-reviewing process for this conference. This service was provided for free by Microsoft and they bore all expenses, including costs for Azure cloud services as well as for software development and support.
    //   </p>
    // </div>
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Hero Header - Attention Grabbing */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div 
            className="relative inline-flex mb-8"
            animate={{ 
              scale: [1, 1.05, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-emerald-400 blur-xl opacity-50 rounded-3xl"></div>
            <div className="relative w-28 h-28 bg-gradient-to-br from-blue-600 to-emerald-500 rounded-3xl flex items-center justify-center shadow-2xl">
              <FaMicrosoft className="w-16 h-16 text-white" />
            </div>
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Powered by <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">Microsoft CMT</span>
          </h1>
          
          <div className="w-40 h-1 bg-gradient-to-r from-blue-500 via-emerald-400 to-blue-500 mx-auto mb-8 rounded-full"></div>
          
          <p className="text-xl text-white text-center max-w-[70%] mx-auto">
            The Microsoft CMT service was used for managing the peer-reviewing process for this conference. This service was provided for free by Microsoft and they bore all expenses, including costs for Azure cloud services as well as for software development and support
          </p>
        </motion.div>

        {/* Main Announcement Card - EXTRA ATTENTION */}
        <motion.div 
          className="relative rounded-3xl p-8 md:p-12 mb-16 overflow-hidden border border-emerald-500/30 shadow-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          whileHover={{ scale: 1.01 }}
        >
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-gray-900 to-emerald-900/30"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-emerald-500/10"></div>
          
          {/* Pulsing Glow Effect */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-emerald-500/5"
            animate={{ opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          
          <div className="relative z-10">
            {/* Header with Celebration Icons */}
            <div className="flex flex-col md:flex-row items-center justify-between mb-8">
              <div className="flex items-center space-x-4 mb-6 md:mb-0">
                <div className="p-3 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-xl">
                  <FaGift className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-white">Full Sponsorship</h2>
                  <p className="text-emerald-300 font-semibold">Completely Free for Our Conference</p>
                </div>
              </div>
              
              <motion.div
                className="flex space-x-2"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <MdCelebration className="w-8 h-8 text-yellow-400" />
                <FaAward className="w-8 h-8 text-emerald-400" />
                <FaHandshake className="w-8 h-8 text-blue-400" />
              </motion.div>
            </div>
            
            {/* Main Message Box */}
            <div className="bg-gradient-to-r from-blue-900/50 to-emerald-900/50 rounded-2xl p-8 sm:px-2 max-sm:px-2 border border-blue-400/30 mb-8 backdrop-blur-sm">
              <div className="flex sm:flex-col max-sm:flex-col items-start sm:items-center max-sm:items-center sm:gap-2 max-sm:gap-2 space-x-4">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-lg">
                  <FaMicrosoft className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl max-sm:text-xl font-bold text-white mb-4 leading-relaxed sm:text-center max-sm:text-center">
                    <span className="text-emerald-300">COMPLETE SPONSORSHIP</span> BY MICROSOFT
                  </p>
                  <p className="text-xl text-gray-200 leading-relaxed max-sm:text-[1rem] sm:text-[1rem]">
                    The Climate Crossroads Conference is proudly supported by Microsoft's Conference Management Toolkit - A state-of-the-art platform revolutionizing academic peer-review management.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                    <div className="flex items-center space-x-3 p-4 bg-blue-900/30 rounded-xl border border-blue-500/30">
                      <FaCloud className="w-5 h-5 text-blue-400" />
                      <span className="text-white font-medium">Azure Cloud Infrastructure</span>
                    </div>
                    <div className="flex items-center space-x-3 p-4 bg-emerald-900/30 rounded-xl border border-emerald-500/30">
                      <FaCode className="w-5 h-5 text-emerald-400" />
                      <span className="text-white font-medium">Software Development</span>
                    </div>
                    <div className="flex items-center space-x-3 p-4 bg-blue-900/30 rounded-xl border border-blue-500/30">
                      <MdOutlineSupportAgent className="w-5 h-5 text-blue-400" />
                      <span className="text-white font-medium">24/7 Technical Support</span>
                    </div>
                    <div className="flex items-center space-x-3 p-4 bg-emerald-900/30 rounded-xl border border-emerald-500/30">
                      <FaShieldAlt className="w-5 h-5 text-emerald-400" />
                      <span className="text-white font-medium">Security & Maintenance</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-gradient-to-br from-blue-900/40 to-blue-800/40 rounded-xl border border-blue-500/20">
                <div className="text-2xl font-bold text-blue-300">$0</div>
                <div className="text-sm text-gray-300">Cost to Conference</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-emerald-900/40 to-emerald-800/40 rounded-xl border border-emerald-500/20">
                <div className="text-2xl font-bold text-emerald-300">100%</div>
                <div className="text-sm text-gray-300">Sponsored</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-blue-900/40 to-blue-800/40 rounded-xl border border-blue-500/20">
                <div className="text-2xl font-bold text-blue-300">Enterprise</div>
                <div className="text-sm text-gray-300">Grade Platform</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-emerald-900/40 to-emerald-800/40 rounded-xl border border-emerald-500/20">
                <div className="text-2xl font-bold text-emerald-300">Global</div>
                <div className="text-sm text-gray-300">Support</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Features Section */}
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-3xl font-bold text-center text-white mb-12">
            <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">Platform Excellence</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 shadow-2xl hover:shadow-blue-500/20 hover:shadow-xl transition-all duration-300 group border border-gray-700"
                whileHover={{ y: -8, borderColor: "rgb(59 130 246 / 0.5)" }}
              >
                <div className="text-blue-400 mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:text-emerald-400">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                  {feature.description}
                </p>
                <div className="w-0 group-hover:w-full h-0.5 bg-gradient-to-r from-blue-500 to-emerald-500 transition-all duration-500 mt-4"></div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Peer-Review Process */}
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h2 className="text-3xl font-bold text-center text-white mb-12">
            <span className="bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">Peer-Review Excellence</span>
          </h2>
          
          <div className="relative">
            {/* Timeline line - Glowing */}
            <div className="absolute left-0 right-0 top-12 h-0.5 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent md:block hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-emerald-500 blur-sm"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {peerReviewSteps.map((step, index) => (
                <motion.div
                  key={index}
                  className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 shadow-lg border border-gray-700 hover:border-blue-500/50 transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  whileHover={{ scale: 1.03 }}
                >
                  {/* Glowing step number */}
                  <div className="absolute -top-4 left-6 w-12 h-12 bg-gradient-to-r from-blue-600 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/30">
                    {step.step}
                  </div>
                  
                  <div className="mt-4 mb-4 text-emerald-400 group-hover:text-blue-400 transition-colors">
                    {step.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-400">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="relative bg-gradient-to-br from-blue-900/50 via-gray-900 to-emerald-900/50 rounded-3xl p-12 text-white shadow-2xl border border-blue-500/30 overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <FaGlobeAmericas className="w-20 h-20 mx-auto mb-6 text-blue-300" />
              
              <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-300 to-emerald-300 bg-clip-text text-transparent">
                Experience Microsoft CMT
              </h3>
              
              <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-300">
                Trusted by thousands of academic conferences worldwide for robust, secure, and scalable conference management.
              </p>
              
              <motion.a
                href={paperSubmissionLink.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-blue-600 to-emerald-600 font-bold rounded-full text-lg hover:from-blue-700 hover:to-emerald-700 transition-all duration-300 shadow-2xl hover:shadow-blue-500/30"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Visit Microsoft CMT Platform
              </motion.a>
              
              <p className="text-sm text-gray-400 mt-4">
                Opens Microsoft's official CMT portal in new window
              </p>
            </div>
          </div>
          
          {/* Gratitude Footer */}
          <motion.div 
            className="mt-12 p-8 bg-gradient-to-r from-blue-900/30 to-emerald-900/30 rounded-2xl border border-emerald-500/20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <p className="text-2xl font-bold text-center text-white mb-4">
              💙 With Heartfelt Gratitude 💚
            </p>
            <p className="text-lg text-center text-gray-300 max-w-3xl mx-auto">
              The Climate Crossroads Conference extends our deepest appreciation to Microsoft for their 
              extraordinary generosity and unwavering commitment to advancing academic research worldwide.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default MicrosoftCMTPage;