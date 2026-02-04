import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaUsers,
  FaUserTie,
  FaHandshake,
  FaWallet,
  FaClipboardList,
  FaGlobeAmericas,
  FaMapMarkerAlt,
  FaCogs,
  FaSearch,
  FaImage,
  FaUserCheck,
  FaHome,
  FaUniversity,
  FaMicroscope,
  FaCloudSun,
  FaLeaf,
  FaHeartbeat,
  FaPaw,
  FaGraduationCap,
  FaChartLine
} from 'react-icons/fa';
import { 
  MdGroups,
  MdOutlineLeaderboard,
  MdAssignment,
  MdAdminPanelSettings,
  MdLocalHospital,
  MdSupport
} from 'react-icons/md';

const CommitteeList = () => {
  const splitNameAndDesignation = (text) => {
    const parts = text.split(',');
    return {
      name: parts[0]?.trim(),
      designation: parts.slice(1).join(',').trim()
    };
  };

  const guestOfHonour = [
    {
      id: 1,
      name: "Dr. Indrajeet Singh",
      designation: "Hon'ble Vice-Chancellor, Bihar Animal Sciences University, Patna",
      expertise: "Animal Sciences Expert",
    },
    {
      id: 2,
      name: "Prof. Ashok Ghosh",
      designation: "Head, Research Centre, MCSRC, Patna",
      expertise: "Health Expert",
    },
    {
      id: 3,
      name: "Prof. (Dr.) Biswajit Sanyal",
      designation: "Director, MCSRC",
      expertise: "Health Expert",
    },
  ]
  const committees = [
    {
      id: 1,
      title: "Convener",
      icon: <MdOutlineLeaderboard className="w-8 h-8" />,
      color: "from-blue-600 to-indigo-600",
      bgColor: "bg-gradient-to-br from-blue-200 to-indigo-200",
      members: [
        "Prof. Pradhan Parth Sarthi, President, IMS",
        "Dr Mousumi Gupta, Vice-President, Meckarup, Patna"
      ]
    },
    {
      id: 2,
      title: "Co-convener",
      icon: <FaHandshake className="w-8 h-8" />,
      color: "from-purple-600 to-violet-600",
      bgColor: "bg-gradient-to-br from-purple-200 to-violet-200",
      members: [
        "Dr. Sanjiv Kumar, Professor, Dept. of Pathology, BASU, Patna, Bihar",
        "Prof. Ashok Ghosh, Head, Research Centre, MCSRC, Patna"
      ]
    },
    {
      id: 3,
      title: "Treasurer",
      icon: <FaWallet className="w-8 h-8" />,
      color: "from-emerald-600 to-green-600",
      bgColor: "bg-gradient-to-br from-emerald-200 to-green-200",
      members: [
        "Dr. Anand Shankar & Mr. Sandeep Kumar, IMD"
      ]
    },
    {
      id: 4,
      title: "Organizing Committee",
      icon: <FaUsers className="w-8 h-8" />,
      color: "from-red-600 to-orange-600",
      bgColor: "bg-gradient-to-br from-red-200 to-orange-200",
      members: [
        "Prof. Pradhan Parth Sarthi, President, IMS",
        "Dr. Mousumi Gupta, Vice-President, Meckarup, Patna",
        "Dr. Sanjiv Kumar, Professor, Dept. of Pathology, BASU, Patna, Bihar",
        "Prof. Ashok Ghosh, Head, Research Centre, MCSRC, Patna",
        "Dr. Arun Kumar, Senior Scientist, MCSRC, Patna",
        "Dr. S S Reddy, UNICEF",
        "Dr. Vivek Singh, DMI, Patna",
        "Mr. Ashish Kumar, Scientist D/Head, IMD, Patna",
        "Dr. Abdus Sattar, Associate Professor, RPCAU, PUSA",
        "Shree Bharat Jyoti, Chairman, Bihar Biodiversity Board",
        "Dr. S Chandrashekhar, DoEFCC",
        "Prof. Anil Kumar Bachu, IIT Patna",
        "Dr. R K Sinha, Educationist, Patna",
        "Mr. Vivek Sinha, Former Scientist-G, IMD",
        "Dr. Pankaj Mani, NIH, Patna"
      ]
    },
    {
      id: 5,
      title: "National Advisory Committee",
      icon: <FaGlobeAmericas className="w-8 h-8" />,
      color: "from-cyan-600 to-teal-600",
      bgColor: "bg-gradient-to-br from-cyan-200 to-teal-200",
      members: [
        "Dr. R Ravichandran, Secretory, MoES, GoI",
        "Dr. Kamaljit Ray, Scientist G, MoES, GoI",
        "Dr. J B Singh, Scientist G, MoES, GoI",
        "Dr. M Mohapatra, DG, IMD, GoI",
        "Dr. Suryachandra Rao, Director, IITM Pune",
        "Dr. V.S. Prasad, Director, NCMRWF, Noida",
        "Dr. Anand Sharma, President, IMS, New Delhi",
        "Prof. A P Dimri, Director, IIGM, Mumbai",
        "Dr. Meera Dhuriya, Joint Director, NCDC, MoFHW, GoI",
        "Dr. Harpreet Singh, Scientist E, ICMR",
        "Dr. P.S. Pandey, VC, PUSA, Samastipur",
        "Dr. Indrajeet Singh, Hon'ble VC, BASU",
        "Dr. Ashok Ghosh, Head, Research Centre MCSRC, Patna",
        "Dr. S S Reddy, UNICEF",
        "Dr. Anil Kumar, ZSI, Patna",
        "Dr. Mousumi Gupta, Vice-President, Meckarup, Patna",
        "Dr. D K Shukla, Chairman, BSPCB, Patna",
        "Dr Akhilsh Mishra, Scientist F, MoES GoI",
        "Prof. Alok Sinha, IIT (ISM), Dhanbad"
      ]
    },
    {
      id: 6,
      title: "Local Advisory Committee",
      icon: <FaMapMarkerAlt className="w-8 h-8" />,
      color: "from-amber-600 to-yellow-600",
      bgColor: "bg-gradient-to-br from-amber-200 to-yellow-200",
      members: [
        "Prof. Ashok Ghosh, Head, Research Centre, MCSRC, Patna",
        "Dr. Purushottam Kaushik, Professor & Head, Department of VPHE, BVC, Patna",
        "Dr. Manoj Kumar, Professor & Head, Department of Veterinary Microbiology, BVC, Patna",
        "Dr Sanjiv Kumar, Professor & Head, Department of Veterinary Microbiology, BVC, Patna",
        "Dr Arun Kumar, Senior Scientist, MCSRC, Patna",
        "Dr Abhinav, Scientist, MCSRC, Patna",
        "Mr. Ashish Kumar, Scientist D/Head, IMD, Patna",
        "Dr Vivek, DMI, Patna",
        "Mr Naveen, DMI, Patna",
        "Dr S S Reddy, UNICEF",
        "Dr Anil Kumar, ZSI, Patna"
      ]
    },
    {
      id: 7,
      title: "Technical Committee",
      icon: <FaCogs className="w-8 h-8" />,
      color: "from-slate-600 to-gray-600",
      bgColor: "bg-gradient-to-br from-slate-200 to-gray-200",
      members: [
        "Dr. Anand Shankar, Scientist D, IMD",
        "Dr. Abhinav, Scientist, MCSRC, Patna",
        "Dr. Arun Kumar, Senior Scientist, MCSRC",
        "Dr. Manuraj Sharma, Assistant Professor, LNMU, Darbhanga",
        "Dr. Sneha Navin, Scientist, MCSRC",
        "Dr. Purushottam Kaushik, Prof. & Head, Dept. of Veterinary Microbiology, BVC Patna",
        "Dr. Sanjiv Kumar, Professor, Dept. of Pathology, BASU, Patna, Bihar"
      ]
    },
    {
      id: 8,
      title: "Review Committee",
      icon: <FaSearch className="w-8 h-8" />,
      color: "from-pink-600 to-rose-600",
      bgColor: "bg-gradient-to-br from-pink-200 to-rose-200",
      members: [
        "Dr. Anand Shankar, Scientist D, IMD",
        "Dr. Anil Kumar Bachu, IIT Patna",
        "Dr. Abhinav, Scientist, MCSRC, Patna",
        "Dr. Manisha Tamta, ICAR, Patna",
        "Dr Alok Sinha, Professor and Head, IIT ISM"
      ]
    },
    {
      id: 9,
      title: "Poster Section",
      icon: <FaImage className="w-8 h-8" />,
      color: "from-indigo-600 to-blue-600",
      bgColor: "bg-gradient-to-br from-indigo-200 to-blue-200",
      members: [
        "Dr. Anil Kumar Bachu, IIT Patna",
        "Dr. Sneha Navin, MCSRC",
        "Dr. Manu Raj Sharma, LNMU, Darbhanga"
      ]
    },
    {
      id: 10,
      title: "Registration Section",
      icon: <FaUserCheck className="w-8 h-8" />,
      color: "from-green-600 to-emerald-600",
      bgColor: "bg-gradient-to-br from-green-200 to-emerald-200",
      members: [
        // Add members here
      ]
    },
    {
      id: 11,
      title: "Local Hospitality Management",
      icon: <FaHome className="w-8 h-8" />,
      color: "from-orange-600 to-amber-600",
      bgColor: "bg-gradient-to-br from-orange-200 to-amber-200",
      members: [
        "Dr. Sanjiv Kumar, BVC, Patna"
      ]
    }
  ];

  const expertiseIcons = [
    { icon: <FaUniversity className="w-6 h-6" />, label: "Academic Leadership" },
    { icon: <FaMicroscope className="w-6 h-6" />, label: "Scientific Research" },
    { icon: <FaCloudSun className="w-6 h-6" />, label: "Climate Science" },
    { icon: <FaLeaf className="w-6 h-6" />, label: "Environmental Science" },
    { icon: <FaHeartbeat className="w-6 h-6" />, label: "Health Sciences" },
    { icon: <FaPaw className="w-6 h-6" />, label: "Animal Sciences" },
    { icon: <FaGraduationCap className="w-6 h-6" />, label: "Education" },
    { icon: <FaChartLine className="w-6 h-6" />, label: "Policy & Governance" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-blue-600 to-green-600 rounded-3xl mb-8 shadow-2xl">
            <MdGroups className="w-12 h-12 text-white" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Organizing Committee
          </h1>
          
          <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-green-500 mx-auto mb-8 rounded-full"></div>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Meet the distinguished experts and leaders who are shaping the Climate Crossroads Conference. 
            Our committees bring together diverse expertise from academia, research, and policy to ensure 
            an impactful and successful event.
          </p>
        </motion.div>

        {/* Guest of Honor Section - Add this right after the Header section */}
        <motion.div 
        className="mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        >
        <div className="bg-gradient-to-r from-blue-600/10 via-green-600/10 to-blue-600/10 rounded-3xl p-8 border-2 border-blue-200/50 shadow-lg">
            <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-2xl mb-4">
                <FaUserTie className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Guest of Honor
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
                Distinguished leaders presiding over the Climate Crossroads Conference
            </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {guestOfHonour.map((guest) => (
                <motion.div 
                  key={guest.id}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
                  whileHover={{ y: -5 }}
                >
                  <div className="flex flex-col items-center text-center">
                    {/* Number Badge */}
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold mb-4">
                      {guest.id}
                    </div>
                    
                    {/* Guest Details */}
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {guest.name}
                    </h3>
                    
                    <p className="text-gray-700 font-medium mb-3 leading-relaxed">
                      {guest.designation}
                    </p>
                    
                    {/* Expertise Badge */}
                    <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-blue-50 to-green-50 text-gray-700 border border-gray-200 mb-4">
                      {guest.expertise === "Animal Sciences Expert" ? (
                        <FaPaw className="w-4 h-4 mr-2 text-blue-500" />
                      ) : (
                        <FaHeartbeat className="w-4 h-4 mr-2 text-green-500" />
                      )}
                      <span>{guest.expertise}</span>
                    </div>
                    
                    {/* Additional Info */}
                    <div className="flex items-center justify-center text-sm text-gray-500 mt-2">
                      <FaUserTie className="w-4 h-4 mr-2 text-blue-500" />
                      <span>Guest of Honour</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="text-center mt-8 pt-6 border-t border-gray-200">
            <p className="text-gray-600 italic">
                "Honoring distinguished leaders who inspire excellence and drive innovation in climate and health sciences."
            </p>
            </div>
        </div>
        </motion.div>

        {/* Expertise Areas */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">Expertise Representation</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {expertiseIcons.map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-4 text-center shadow-md hover:shadow-lg transition-shadow">
                <div className="text-blue-500 mb-2 mx-auto w-12 h-12 flex items-center justify-center bg-blue-50 rounded-lg">
                  {item.icon}
                </div>
                <div className="text-sm font-medium text-gray-700">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Committees Grid */}
        <div className="space-y-12">
          {committees.map((committee) => (
            <motion.div
              key={committee.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-shadow duration-300"
            >
              {/* Committee Header */}
              <div className={`p-8 ${committee.bgColor}`}>
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  <div className="flex items-center">
                    <div className={`p-4 bg-gradient-to-r ${committee.color} rounded-2xl text-white shadow-lg mr-6`}>
                      {committee.icon}
                    </div>
                    <div>
                      <div className="flex items-center mb-2">
                        <span className="px-3 py-1 bg-white rounded-full text-sm font-bold text-gray-700 mr-3 border">
                          Committee {committee.id}
                        </span>
                        <span className="text-sm text-gray-500">{committee.members.length} Members</span>
                      </div>
                      <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{committee.title}</h2>
                    </div>
                  </div>
                  
                  <div className="md:text-right">
                    <div className="inline-flex items-center px-4 py-2 bg-white rounded-full text-sm font-semibold text-gray-700 border shadow-sm">
                      <MdAssignment className="w-4 h-4 mr-2 text-blue-500" />
                      Key Responsibilities
                    </div>
                  </div>
                </div>
              </div>

              {/* Members List */}
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {committee.members.map((member, index) => (
                    <div
                      key={index}
                      className="group flex items-start p-4 rounded-xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50/50 transition-all duration-300"
                    >
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-blue-100 to-blue-50 rounded-lg flex items-center justify-center mr-4 mt-1">
                        <span className="text-blue-600 font-bold text-sm">{index + 1}</span>
                      </div>
                      <div>
                        {(() => {
                          const { name, designation } = splitNameAndDesignation(member);

                          return (
                            <>
                              <p className="text-gray-900 font-semibold leading-snug group-hover:text-blue-700 transition-colors">
                                {name}
                              </p>

                              {designation && (
                                <p className="text-sm text-gray-500 mt-1 group-hover:text-blue-600 transition-colors">
                                  {designation}
                                </p>
                              )}
                            </>
                          );
                        })()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Committee Footer */}
              <div className="px-8 py-4 bg-gradient-to-r from-gray-50 to-white border-t border-gray-100">
                <div className="flex flex-col sm:flex-row items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center">
                    <MdSupport className="w-4 h-4 mr-2 text-green-500" />
                    <span>Supporting Conference Operations</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Section */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-3xl p-12 text-white shadow-2xl">
            <div className="max-w-4xl mx-auto">
              <FaUserTie className="w-16 h-16 mx-auto mb-6 opacity-90" />
              
              <h3 className="text-3xl font-bold mb-4">
                Collective Excellence
              </h3>
              
              <p className="text-xl mb-8 opacity-90">
                Our organizing committees represent the pinnacle of expertise across climate science, 
                health research, environmental policy, and academic leadership. Together, we're committed 
                to creating a conference that drives meaningful dialogue and actionable solutions.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <div className="text-2xl font-bold mb-2">Collaborative</div>
                  <div className="text-sm opacity-90">Multi-institutional cooperation</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <div className="text-2xl font-bold mb-2">Expert-Led</div>
                  <div className="text-sm opacity-90">Domain specialists in every committee</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <div className="text-2xl font-bold mb-2">Impact-Focused</div>
                  <div className="text-sm opacity-90">Driving real-world solutions</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CommitteeList;