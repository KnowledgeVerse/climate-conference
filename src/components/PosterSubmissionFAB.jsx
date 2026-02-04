import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaPaperPlane, FaPaperclip, FaTimes } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { dates } from '../config/conferenceConfig';

const PosterSubmissionFAB = () => {
    const recipient = "mr_sharma@lnmu.ac.in";
    const recipientName = "Mr. Sharma";
    const [isExpanded, setIsExpanded] = useState(false);

    const handlePosterSubmit = () => {
      const subject = "Poster Submission for Climate Crossroads Conference";
      const body = `Dear Dr. Sunil Kumar,\n\nPlease find attached my poster submission for the Climate Crossroads Conference.\n\nTitle: [Please enter your poster title here]\nAuthor(s): [Please enter author names]\nTheme: [Please select relevant theme]\n\nThank you,\n[Your Name]`;

      const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(gmailLink, '_blank', 'noopener,noreferrer');
    };

    const posterDeadline = new Date('2026-03-07'); // Example deadline
    const currentDate = new Date();
    const daysUntilDeadline = Math.ceil((posterDeadline - currentDate) / (1000 * 60 * 60 * 24));
    const isSubmissionOpen = daysUntilDeadline > 0;

    return (
      <div className="absolute max-sm:right-[1rem] max-sm:top-[0.2rem] lg:right-[15rem] lg:top-[12.5rem] -translate-y-[-9rem] z-30 sm:block sm:top-[8rem] sm:right-[5rem] md:top-[16rem]">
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
                <span className="absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75 animate-ping"></span>
                <span className="absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75 animate-ping animation-delay-500"></span>
              </span>
              
              {/* Days Remaining Badge */}
              <motion.div
                className="absolute -top-5 -right-10 bg-gradient-to-r max-sm:w-[7rem] sm:w-[7rem] w-[10rem] from-orange-500 to-orange-500 text-white max-sm:text-[0.6rem] sm:text-[0.6rem] text-xs font-bold px-2 py-1 rounded-full shadow-lg z-10"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 300, delay: 0.5 }}
              >
                {isSubmissionOpen ? "Poster Submission" : 'Closed'}
              </motion.div>
              
              {/* Main Circle Button */}
              <motion.button
                className="relative max-sm:w-12 max-sm:h-12 w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full shadow-2xl flex items-center justify-center text-white cursor-pointer hover:from-blue-700 hover:to-cyan-700 transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaEnvelope className="w-6 h-6 max-sm:w-4 max-sm:h-4" />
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
                    className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full flex items-center justify-center mb-3"
                    initial={{ rotate: -180, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ delay: 0.2, type: "spring" }}
                  >
                    <FaEnvelope className="w-6 h-6 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-800 mb-1">Submit Poster</h3>
                  <p className="text-sm text-gray-600">{`Email to ${recipientName}`}</p>
                </div>

                {/* Submission Details */}
                <motion.div 
                  className="space-y-3 mb-5"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-sm text-gray-700 mb-2"><strong>Recipient: </strong>{recipientName}</p>
                    <p className="text-sm text-orange-600 font-semi-bold break-all">{recipient}</p>
                  </div>
                </motion.div>

                {/* Important Instructions */}
                <motion.div 
                  className="mb-5 p-3 bg-amber-50 border border-amber-200 rounded-lg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                >
                  <p className="text-xs text-amber-800">
                    <strong>Note:</strong> You'll need to manually attach your poster file in your email client after clicking "Submit Poster"
                  </p>
                </motion.div>

                {/* CTA Button */}
                <motion.button
                  onClick={handlePosterSubmit}
                  disabled={!isSubmissionOpen}
                  className={`w-full font-semibold py-3 px-6 rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 ${
                    isSubmissionOpen
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white hover:shadow-xl cursor-pointer'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                  whileHover={isSubmissionOpen ? { scale: 1.02 } : {}}
                  whileTap={isSubmissionOpen ? { scale: 0.98 } : {}}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  <FaPaperPlane className="w-5 h-5" />
                  <span>
                    {isSubmissionOpen ? 'Submit Poster via Email' : 'Submission Closed'}
                  </span>
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
};

export default PosterSubmissionFAB;