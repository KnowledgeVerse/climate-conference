import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faLeaf, 
  faChevronDown,
  faChevronUp,
  faBars,
  faTimes,
  faExternalLinkAlt
} from '@fortawesome/free-solid-svg-icons';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const menuVariants = {
    open: { opacity: 1, x: 0 },
    closed: { opacity: 0, x: "100%" }
  };

  const scrollToSection = (id) => {
    if (location.pathname === '/') {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/', { 
        state: { scrollTo: id }
      });
    }
    setIsOpen(false);
    setActiveDropdown(null);
  };

  React.useEffect(() => {
    if (location.pathname === '/' && location.state?.scrollTo) {
      const element = document.getElementById(location.state.scrollTo);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
          window.history.replaceState({}, document.title);
        }, 100);
      }
    }
  }, [location]);

  const recipient = "sunil.csec@adriindia.org"
  const subject = "Poster Submission for Climate Crossroads Conference";
  const body = `Dear Dr. Sunil Kumar,\n\nPlease find attached my poster submission for the Climate Crossroads Conference.\n\nTitle: [Please enter your poster title here]\nAuthor(s): [Please enter author names]\nTheme: [Please select relevant theme]\n\nThank you,\n[Your Name]`;

  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  // Updated dropdownMenus with 'new' boolean
  const dropdownMenus = {
    // "Calls": {
    //   hasNew: true, // Will be calculated based on subitems
    //   items: [
    //     { 
    //       label: "Call for paper", 
    //       link: "/call-for-paper",
    //       external: true,
    //       new: false
    //     },
    //     { 
    //       label: "Call for poster presentation", 
    //       link: "/call-for-poster",
    //       external: false,
    //       new: false // This is new!
    //     }
    //   ]
    // },
    "For Author": {
      hasNew: true,
      items: [
        { label: "Guidelines for paper submission", link: "/guidelines-paper", external: false, new: true },
        { label: "Presentation guidelines", link: "/presentation-guidelines", external: false, new: false },
        { label: "Guidelines for poster submission", link: "/poster-guidelines", external: false, new: true }
      ]
    },
    "Registration": {
      hasNew: false,
      items: [
        { label: "Registration details", link: "/registration", external: false, new: false }
      ]
    },
    "Submission": {
      hasNew: false,
      items: [
        { label: "Paper submission", link: "https://cmt3.research.microsoft.com/User/Login?ReturnUrl=%2F", external: true, new: true },
        { label: "Poster submission", link: gmailLink, external: true, new: true },
        { label: "About paper submission partner", link: "/microsft-cmt", external: false, new: false },
      ]
    },
    "Program": {
      hasNew: true,
      items: [
        { label: "Program flyer", link: "/program-flyer", external: false, new: true },
        { label: "Committee List", link: "/committee-list", external: false, new: false },
        { label: "Conference proceedings", link: "/proceedings", external: false, new: false },
        { label: "Keynote speakers", link: "/keynote-speakers", external: false, new: false },
        { label: "Invited Speakers", link: "/invited-speakers", external: false, new: false }
      ]
    },
    "Travel and Venue": {
      hasNew: false,
      items: [
        { label: "Check travel and venue details", link: "/travel-venue", external: false, new: false }
      ]
    },
    "Partners": {
      hasNew: false,
      items: [
        { label: "Indian Meteorogical Society", link: "https://imetsociety.org/", external: true, new: false },
        { label: "Bihar Animal Sciences University", link: "https://basu.org.in/", external: true, new: false },
        { label: "Mahavir Cancer Sansthan", link: "https://www.mahavircancersansthan.com/", external: true, new: false },
        { label: "United Nations Children's Fund", link: "https://www.unicef.org/india/", external: true, new: false },
        { label: "BD College, Patna", link: "https://bdcollegepatna.ac.in/Common/home/index", external: true, new: false },
      ]
    }
  };

  // Calculate hasNew for each main menu based on its subitems
  Object.keys(dropdownMenus).forEach(menuKey => {
    const menu = dropdownMenus[menuKey];
    menu.hasNew = menu.items.some(item => item.new);
  });

  const toggleDropdown = (menu) => {
    if (activeDropdown === menu) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(menu);
    }
  };

  const handleMenuItemClick = (item) => {
    if (item.external) {
      window.open(item.link, '_blank', 'noopener,noreferrer');
    }
    setActiveDropdown(null);
    setIsOpen(false);
  };

  // Component for New Main Badge
  const NewMainBadge = ({ small = false }) => (
    <span className={`
      absolute -top-3 -right-3 
      ${small ? 'px-1 py-0.5 text-[8px]' : 'px-2 py-1 text-xs'} 
      bg-gradient-to-r from-orange-500 to-amber-500 
      text-white font-bold rounded-full 
      shadow-md
    `}>
      New
    </span>
  );

  // Component for New Sub Badge
  const NewSubBadge = ({ small = false }) => (
    <span className={`
      absolute -right-3 
      ${small ? 'px-1 py-0.5 text-[8px]' : 'px-2 py-1 text-xs'} 
      bg-gradient-to-r from-orange-500 to-amber-500 
      text-white font-bold rounded-full 
      shadow-md
    `}>
      New
    </span>
  );

  return (
    <motion.header 
      className="fixed w-full bg-white bg-opacity-95 shadow-md z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <nav className="container mx-auto px-6 py-3 max-sm:py-0 sm:py-1">
        <div className="flex justify-between items-center">
          <motion.div 
            className="text-2xl font-bold text-green-700 flex items-center"
            whileHover={{ scale: 1.05 }}
          >
            <a href='/'>
              <FontAwesomeIcon icon={faLeaf} className="mr-2 max-sm:text-lg sm:text-2xl md:text-2xl lg:text-3xl" />
              <p className='max-sm:text-lg sm:text-lg md:text-2xl lg:text-2xl'>ICC1H</p>
            </a>
          </motion.div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            {Object.keys(dropdownMenus).map((menuKey) => {
              const menu = dropdownMenus[menuKey];
              return (
                <div key={menuKey} className="relative group">
                  <button
                    className="text-gray-700 hover:text-green-600 font-medium flex items-center py-2 relative"
                    onClick={() => toggleDropdown(menuKey)}
                  >
                    {menuKey}
                    <FontAwesomeIcon 
                      icon={activeDropdown === menuKey ? faChevronUp : faChevronDown} 
                      className="ml-1 text-sm" 
                    />
                    {/* New Badge for Main Menu */}
                    {menu.hasNew && <NewMainBadge />}
                  </button>
                  
                  {activeDropdown === menuKey && (
                    <motion.div 
                      className="absolute left-0 mt-2 w-56 bg-white rounded-md shadow-lg py-2 z-50 border border-gray-100"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {menu.items.map((item, index) => (
                        <a
                          key={index}
                          href={item.external ? item.link : item.link}
                          className={`px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 flex items-center justify-between relative ${
                            item.external ? 'font-semibold' : ''
                          }`}
                          onClick={(e) => {
                            if (item.external) {
                              e.preventDefault();
                              handleMenuItemClick(item);
                            } else {
                              handleMenuItemClick(item);
                            }
                          }}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                        >
                          <div className="flex items-center">
                            <span>{item.label}</span>
                            {/* New Badge for Submenu Item */}
                            {item.new && <NewSubBadge small={true} />}
                          </div>
                          {item.external && (
                            <FontAwesomeIcon icon={faExternalLinkAlt} className="text-xs ml-2" />
                          )}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
          
          <div className="md:flex gap-5 hidden">
            {['themes', 'speakers', 'partners'].map((item) => (
              <motion.button
                key={item}
                className="text-gray-700 hover:text-green-600 font-medium capitalize relative"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection(item)}
              >
                {item}
                {/* Optional: Add New badges to these items if needed */}
              </motion.button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 focus:outline-none text-xl"
            >
              <FontAwesomeIcon icon={isOpen ? faTimes : faBars} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          className="md:hidden fixed top-16 left-0 w-full h-full bg-white bg-opacity-95 overflow-y-auto"
          initial="closed"
          animate={isOpen ? "open" : "closed"}
          variants={menuVariants}
          transition={{ duration: 0.3 }}
        >
          <div className="flex flex-col py-4 px-6">
            {Object.keys(dropdownMenus).map((menuKey) => {
              const menu = dropdownMenus[menuKey];
              return (
                <div key={menuKey} className="border-b border-gray-100 py-2">
                  <button
                    className="w-full text-left text-lg font-medium text-gray-700 py-2 flex justify-between items-center relative"
                    onClick={() => toggleDropdown(menuKey)}
                  >
                    <div className="flex items-center">
                      {menuKey}
                      {menu.hasNew && <NewSubBadge />}
                    </div>
                    <FontAwesomeIcon 
                      icon={activeDropdown === menuKey ? faChevronUp : faChevronDown} 
                      className="ml-1 text-sm" 
                    />
                  </button>
                  
                  {activeDropdown === menuKey && (
                    <motion.div 
                      className="pl-4 py-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      {menu.items.map((item, index) => (
                        <a
                          key={index}
                          href={item.external ? item.link : item.link}
                          className={`py-2 text-gray-600 hover:text-green-600 flex items-center justify-between relative ${
                            item.external ? 'font-semibold' : ''
                          }`}
                          onClick={(e) => {
                            if (item.external) {
                              e.preventDefault();
                              handleMenuItemClick(item);
                            } else {
                              handleMenuItemClick(item);
                            }
                          }}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                        >
                          <div className="flex items-center">
                            <span>{item.label}</span>
                            {item.new && <NewSubBadge small={true} />}
                          </div>
                          {item.external && (
                            <FontAwesomeIcon icon={faExternalLinkAlt} className="text-xs ml-2" />
                          )}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </div>
              );
            })}
            
            {/* Regular navigation items */}
            {['themes', 'speakers', 'sponsors'].map((item) => (
              <button
                key={item}
                className="text-left text-lg font-medium text-gray-700 py-3 border-b border-gray-100 capitalize"
                onClick={() => scrollToSection(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </motion.div>
      </nav>
    </motion.header>
  );
};

export default Header;