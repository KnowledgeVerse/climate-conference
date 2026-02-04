import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaPaperPlane, FaPaperclip, FaTimes } from 'react-icons/fa';
import { AlertTriangleIcon } from 'lucide-react';

const ImportantNoticeFAB = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="fixed max-sm:right-[1rem] max-sm:top-[20rem] lg:right-[-1rem] lg:top-[30rem] -translate-y-[-9rem] z-30 sm:block lg:hidden sm:top-[8rem] sm:right-[5rem] md:top-[16rem] sm:top-[30rem] md:top-[25rem]">
      <AnimatePresence mode="wait">
        {!isExpanded ? (
          // Circular Button with Ping Animation
          <motion.div
            key="circle"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative"
            onHoverStart={() => setIsExpanded(true)}
            onClick={() => setIsExpanded(true)}
          >
            {/* Ping Animation Rings */}
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75 animate-ping"></span>
              <span className="absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75 animate-ping animation-delay-500"></span>
            </span>

            <motion.div
                className="absolute -top-5 -right-10 bg-gradient-to-r max-sm:w-[7rem] sm:w-[7rem] w-[10rem] from-orange-500 to-orange-500 text-white max-sm:text-[0.6rem] sm:text-[0.6rem] text-xs font-bold px-2 py-1 rounded-full shadow-lg z-10"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 300, delay: 0.5 }}
            >
                Important Notice
            </motion.div>

            {/* Main Circle Button */}
            <motion.button
                className="relative max-sm:w-12 max-sm:h-12 w-16 h-16 bg-gradient-to-br from-orange-600 to-red-600 rounded-full shadow-2xl flex items-center justify-center text-white cursor-pointer hover:from-blue-700 hover:to-cyan-700 transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
            >
                <AlertTriangleIcon className="w-6 h-6 max-sm:w-4 max-sm:h-4" />
            </motion.button>
          </motion.div>
        ) : (
          // Expanded Poster Submission Card
          <motion.div
            key="card"
            initial={{ scale: 0, opacity: 0, x: 100 }}
            animate={{ scale: 1, opacity: 1, x: 0 }}
            exit={{ scale: 0, opacity: 0, x: 100 }}
            transition={{ 
              type: "spring", 
              stiffness: 260, 
              damping: 20 
            }}
            onHoverEnd={() => setIsExpanded(false)}
            className="relative"
          >
            <div className="bg-white rounded-2xl shadow-2xl p-6 w-80 backdrop-blur-lg border border-gray-200">
              {/* Close Button */}
              <button
                onClick={() => setIsExpanded(false)}
                className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                <FaTimes className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="mb-4">
                <motion.div 
                  className="w-12 h-12 bg-gradient-to-br from-yellow-600 to-orange-600 rounded-full flex items-center justify-center mb-3"
                  initial={{ rotate: -180, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                >
                  <FaPaperPlane className="w-6 h-6 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold text-gray-800 mb-1">Important Notice</h3>
              </div>

              {/* Important Instructions */}
              <motion.div 
                className="mb-5 p-3 bg-amber-50 border border-amber-200 rounded-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <p className="text-xs text-amber-800">
                  <strong>Note:</strong> Please note that the paper submission portal has been updated from Easy Chair to Microsoft CMT. If you have already submitted your paper via Easy Chair, kindly resubmit it on the new CMT portal to ensure your submission is processed. We apologize for any inconvenience and appreciate your cooperation.
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ImportantNoticeFAB;