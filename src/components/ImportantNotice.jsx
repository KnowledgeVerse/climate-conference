import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBell, FaTimes, FaExclamationTriangle, FaBullhorn } from 'react-icons/fa';

const ImportantNotice = () => {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="relative mb-6 w-[18rem]"
        >
          <div className="relative bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl p-4 shadow-lg shadow-orange-500/50 overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff22_1px,transparent_1px)] bg-[length:20px_20px] opacity-10"></div>
            
            {/* Content */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    repeatType: "reverse" 
                  }}
                  className="bg-white/20 p-2 rounded-full"
                >
                  <FaExclamationTriangle className="w-5 h-5 text-white" />
                </motion.div>
                
                <div>
                  <h3 className="text-white font-bold text-sm md:text-base flex items-center">
                    <FaBullhorn className="w-4 h-4 mr-2" />
                    Important Notice
                  </h3>
                  <p className="text-white/90 text-xs md:text-sm text-justify">
                    Please note that the paper submission portal has been updated from Easy Chair to Microsoft CMT. If you have already submitted your paper via Easy Chair, kindly resubmit it on the new CMT portal to ensure your submission is processed. We apologize for any inconvenience and appreciate your cooperation.
                  </p>
                </div>
              </div>
              
              {/* Action buttons */}
              {/* <div className="flex items-center space-x-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white/20 hover:bg-white/30 text-white text-xs px-3 py-1 rounded-lg transition-colors"
                >
                  Learn More
                </motion.button>
                
                <button
                  onClick={() => setIsVisible(false)}
                  className="text-white/80 hover:text-white p-1"
                  aria-label="Close notice"
                >
                  <FaTimes className="w-4 h-4" />
                </button>
              </div> */}
            </div>
            
            {/* Animated border */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white to-transparent"
              animate={{ 
                x: ['-100%', '100%'] 
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                ease: "linear" 
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ImportantNotice;