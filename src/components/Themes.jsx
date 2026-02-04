import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaCloudShowersHeavy, 
  FaSeedling, 
  FaLeaf, 
  FaHeartbeat,
  FaPaw,
  FaBolt,
  FaCity,
  FaSatellite,
  FaBrain,
  FaTint,
  FaAppleAlt,
  FaTractor,
  FaMicrochip,
  FaWater,
  FaTree,
  FaMountain,
  FaLungs,
  FaVirus,
  FaShieldAlt,
  FaDesktop,
  FaTemperatureHigh,
  FaBug,
  FaCow,
  FaRobot
} from 'react-icons/fa';
import { 
  MdWarning,
  MdAgriculture,
  MdEco,
  MdHealthAndSafety,
  MdPets,
  MdLocalFireDepartment,
  MdLocationCity,
  MdRadar,
  MdDataUsage,
  MdWaterDrop,
  MdFoodBank,
  MdGrass,
  MdPrecisionManufacturing,
  MdLandscape,
  MdNaturePeople,
  MdForest,
  MdAir,
  MdCoronavirus,
  MdPolicy,
  MdBiotech,
  MdThermostat,
  MdScience,
  MdAgriculture as MdFarm,
  MdSmartToy
} from 'react-icons/md';

const Themes = () => {
  const themes = [
    {
      id: 1,
      title: "Climate Change and Extreme Weather Risks",
      focus: "Understanding, prediction, and mitigation of climate-driven extremes",
      icon: <FaCloudShowersHeavy className="w-8 h-8" />,
      icon2: <FaBolt className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-gradient-to-br from-blue-200 to-cyan-200",
      borderColor: "border-blue-200",
      subthemes: [
        {
          title: "Floods, Droughts, and Heat Waves in a Changing Climate",
          description: "Drivers, trends, and regional vulnerability assessment",
          icon: <MdWarning className="w-5 h-5" />
        },
        {
          title: "Urban Climate Extremes and Resilient Cities",
          description: "Urban heat islands, flooding, innovative solutions",
          icon: <MdLocationCity className="w-5 h-5" />
        },
        {
          title: "Lightning, Severe Storms, and Early Warning Systems",
          description: "Nowcasting, radar/satellite data, AI-based alerts",
          icon: <MdRadar className="w-5 h-5" />
        },
        {
          title: "Technology-Driven Risk Reduction Strategies",
          description: "AI/ML, numerical models, impact-based forecasting",
          icon: <MdDataUsage className="w-5 h-5" />
        }
      ]
    },
    {
      id: 2,
      title: "Climate Change, Agriculture, and Food Security",
      focus: "Sustainable food systems under climate stress",
      icon: <FaSeedling className="w-8 h-8" />,
      icon2: <MdAgriculture className="w-6 h-6" />,
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-gradient-to-br from-orange-200 to-yellow-200",
      borderColor: "border-green-200",
      subthemes: [
        {
          title: "Agriculture under Water-Stressed and Extreme Conditions",
          description: "Drought-tolerant crops, climate-smart irrigation",
          icon: <MdWaterDrop className="w-5 h-5" />
        },
        {
          title: "Climate Change Impacts on Food Security and Nutrition",
          description: "Supply chain risks, adaptive policy frameworks",
          icon: <MdFoodBank className="w-5 h-5" />
        },
        {
          title: "Sustainable and Climate-Resilient Farming Solutions",
          description: "Agroecology, carbon-smart agriculture",
          icon: <MdGrass className="w-5 h-5" />
        },
        {
          title: "Machine Learning and Precision Agriculture",
          description: "Crop yield prediction, irrigation optimization, pest forecasting",
          icon: <MdPrecisionManufacturing className="w-5 h-5" />
        }
      ]
    },
    {
      id: 3,
      title: "Climate Change, Biodiversity, and Ecosystem Resilience",
      focus: "Protecting ecosystems under climate stress",
      icon: <FaLeaf className="w-8 h-8" />,
      icon2: <MdEco className="w-6 h-6" />,
      color: "from-emerald-500 to-teal-500",
      bgColor: "bg-gradient-to-br from-green-200 to-green-400",
      borderColor: "border-emerald-200",
      subthemes: [
        {
          title: "Wetlands, Rivers, and Coastal Ecosystems at Risk",
          description: "Climate impacts, restoration, and conservation strategies",
          icon: <MdLandscape className="w-5 h-5" />
        },
        {
          title: "Climate-Driven Migration and Species Distribution Shifts",
          description: "Ecological modeling, biodiversity loss assessment",
          icon: <MdNaturePeople className="w-5 h-5" />
        },
        {
          title: "Ecosystem-Based Adaptation and Nature-Based Solutions",
          description: "Mangroves, wetlands, and green corridors",
          icon: <MdForest className="w-5 h-5" />
        },
        {
          title: "Biodiversity Monitoring Using Remote Sensing and AI",
          description: "Satellite data, automated species tracking",
          icon: <FaSatellite className="w-5 h-5" />
        }
      ]
    },
    {
      id: 4,
      title: "Climate Change, One Health, and Public Well-Being",
      focus: "Integrated human-animal-environment health",
      icon: <FaHeartbeat className="w-8 h-8" />,
      icon2: <MdHealthAndSafety className="w-6 h-6" />,
      color: "from-purple-500 to-violet-500",
      bgColor: "bg-gradient-to-br from-purple-200 to-violet-200",
      borderColor: "border-purple-200",
      subthemes: [
        {
          title: "Climate Change, Environmental Pollution, and Health Risks",
          description: "Air, water, and soil pollution impacts",
          icon: <MdAir className="w-5 h-5" />
        },
        {
          title: "Climate-Sensitive Diseases and Public Health Preparedness",
          description: "Heat stress, vector-borne diseases, and early warning systems",
          icon: <MdCoronavirus className="w-5 h-5" />
        },
        {
          title: "One Health Framework for Climate Adaptation",
          description: "Policy integration across health, environment, and climate sectors",
          icon: <MdPolicy className="w-5 h-5" />
        },
        {
          title: "AI-Enabled Health Surveillance in Extreme Climates",
          description: "Disease forecasting, exposure modeling",
          icon: <MdBiotech className="w-5 h-5" />
        }
      ]
    },
    {
      id: 5,
      title: "Climate Change and Animal Sciences",
      focus: "Animal health, productivity, and sustainability",
      icon: <FaPaw className="w-8 h-8" />,
      icon2: <MdPets className="w-6 h-6" />,
      color: "from-orange-500 to-amber-500",
      bgColor: "bg-gradient-to-br from-orange-200 to-amber-200",
      borderColor: "border-orange-200",
      subthemes: [
        {
          title: "Climate Stress, Livestock, and Poultry Health",
          description: "Heat stress, productivity losses, and adaptation measures",
          icon: <MdThermostat className="w-5 h-5" />
        },
        {
          title: "Emerging Animal Diseases in a Changing Climate",
          description: "Pathogen dynamics, zoonotic risks",
          icon: <MdScience className="w-5 h-5" />
        },
        {
          title: "Sustainable Animal Production Systems",
          description: "Low-emission livestock practices",
          icon: <MdFarm className="w-5 h-5" />
        },
        {
          title: "Technological Interventions for Climate-Resilient Animal Farming",
          description: "Sensors, AI-based health monitoring",
          icon: <MdSmartToy className="w-5 h-5" />
        }
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="themes" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto max-w-[70rem] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-green-500 rounded-2xl mb-6 shadow-lg">
            <div className="text-white">
              <FaCloudShowersHeavy className="w-10 h-10" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Conference Themes
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-green-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Explore our comprehensive themes addressing the critical intersections of climate change with various sectors. 
            Each theme features specialized subthemes led by domain experts.
          </p>
        </motion.div>

        {/* Themes Grid */}
        <motion.div 
          className="space-y-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {themes.map((theme, idx) => (
            <motion.div
              key={theme.id}
              variants={itemVariants}
              className={`rounded-3xl shadow-xl overflow-hidden border ${theme.borderColor} hover:shadow-2xl transition-all duration-500 sticky`}
              style={{
                top: `calc(90px + ${idx * 20}px`
              }}
              whileHover={{ y: -5 }}
            >
              {/* Theme Header */}
              <div className={`p-8 ${theme.bgColor}`}>
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center mb-4">
                      <div className={`p-3 bg-gradient-to-r ${theme.color} rounded-xl text-white shadow-lg mr-4`}>
                        {theme.icon}
                      </div>
                      <div>
                        <div className="flex items-center">
                          <span className="px-3 py-1 bg-[#fc430f] text-white rounded-full text-sm font-bold text-gray-700 mr-3 border">
                            Theme {theme.id}
                          </span>
                          <span className="text-sm text-gray-500 font-medium">{theme.icon2}</span>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">{theme.title}</h2>
                      </div>
                    </div>
                    <div className="ml-16">
                      <p className="text-lg text-gray-700 font-medium">
                        <span className="font-bold text-gray-900">Focus:</span> {theme.focus}
                      </p>
                    </div>
                  </div>
                  
                  <div className="lg:text-right">
                    <div className="inline-flex items-center px-4 py-2 bg-white rounded-full text-sm font-semibold text-gray-700 border">
                      <FaBrain className="w-4 h-4 mr-2 text-blue-500" />
                      {theme.subthemes.length} Subthemes
                    </div>
                  </div>
                </div>
              </div>

              {/* Subthemes Grid */}
              <div className="p-8 bg-white">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {theme.subthemes.map((subtheme, index) => (
                    <motion.div
                      key={index}
                      className={`p-6 rounded-2xl border ${theme.borderColor} hover:border-gray-300 bg-gradient-to-br from-white to-gray-50 hover:shadow-lg transition-all duration-300`}
                      whileHover={{ x: 5 }}
                    >
                      <div className="flex items-start mb-4">
                        <div className={`p-2 rounded-lg ${theme.bgColor} mr-4`}>
                          <div className={`text-gradient ${theme.color.replace('from-', 'text-').replace(' to-', '-')}`}>
                            {subtheme.icon}
                          </div>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 mb-2">{subtheme.title}</h3>
                          <p className="text-gray-600 leading-relaxed">{subtheme.description}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center text-sm text-gray-500 mt-4">
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-green-500 rounded-full mr-2"></div>
                        <span>Paper Presentations • Panel Discussions • Q&A Sessions</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Theme Footer */}
              <div className="px-8 py-4 bg-gradient-to-r from-gray-50 to-white border-t border-gray-100">
                <div className="flex flex-col sm:flex-row items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center mb-2 sm:mb-0">
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span>Expert-led discussions with Q&A</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Information */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="inline-flex flex-col md:flex-row items-center justify-center bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8 shadow-lg border border-blue-100 space-y-6 md:space-y-0 md:space-x-12">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-green-500 rounded-xl flex items-center justify-center mr-4">
                <FaDesktop className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900">Paper Submissions Open</p>
                <p className="text-sm text-gray-600">Align with any theme</p>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mr-4">
                <FaMicrochip className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900">AI & Tech Integration</p>
                <p className="text-sm text-gray-600">Across all themes</p>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mr-4">
                <FaShieldAlt className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900">Policy & Implementation</p>
                <p className="text-sm text-gray-600">Real-world solutions</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Themes;