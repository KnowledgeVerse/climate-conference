import React from 'react';

const ProgramCommittee = () => {
   
    const committeeMembers = [
    {
      name: "Dr Mousumi Gupta",
      affiliation: "Research Lead & EIACP Coordinator, ADRI"
    },
    {
      name: "Dr Ashish Singh",
      affiliation: "Head, IMD Patna"
    },
    {
      name: "Dr Sanjeev Kumar",
      affiliation: "HOD, Pathology, BASU"
    },
    {
      name: "Dr Arun Kumar",
      affiliation: "Senior Scientist, MCSRC"
    },
    {
      name: "Dr Avinav Srivastava",
      affiliation: "Scientist, MCSRC"
    },
    {
      name: "Dr Mohd Ali",
      affiliation: "Senior Scientist, MCSRC"
    },
    {
      name: "Dr Sneha Navin",
      affiliation: "Scientist, MCSRC"
    },
    {
      name: "Dr Rajiv Kumar",
      affiliation: "Scientist, MCSRC"
    },
    {
      name: "Dr Manu Raj Sharma",
      affiliation: "Assistant Professor, LNMU, Darbhanga"
    },
    {
      name: "Dr Sunil Kumar Gupta",
      affiliation: "Program Officer, ADRI"
    },
    {
      name: "Dr Sanchita Mahapatra",
      affiliation: "Senior Scientist, ADRI"
    },
    {
      name: "Dr Deepak Kumar",
      affiliation: "Senior Admin, ADRI"
    },
    {
      name: "Ms Pooja Kumari",
      affiliation: "Information Officer, ADRI"
    },
    {
      name: "Mr Mausam Bahar",
      affiliation: "Software Developer, ADRI"
    },
    {
      name: "Mr Gulshan Patel",
      affiliation: "IT Officer, ADRI"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-purple-100 rounded-2xl mb-6 shadow-lg">
            <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Program Committee
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our dedicated program committee members work tirelessly to curate an engaging and impactful 
            conference agenda, ensuring diverse perspectives and cutting-edge research presentations.
          </p>
        </div>

        {/* Committee Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {committeeMembers.map((member, index) => (
            <div 
              key={index}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 border border-gray-100 overflow-hidden"
            >
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Content */}
              <div className="relative p-6 z-10">
                {/* Decorative Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <span className="text-xs font-semibold bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                    Member {index + 1}
                  </span>
                </div>

                {/* Name */}
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-700 transition-colors duration-300 line-clamp-2">
                  {member.name}
                </h3>

                {/* Affiliation */}
                <div className="flex items-start space-x-2">
                  <svg className="w-4 h-4 text-pink-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <p className="text-gray-600 text-sm leading-relaxed flex-1">
                    {member.affiliation}
                  </p>
                </div>

                {/* Hover Border */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 group-hover:w-4/5 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-500 rounded-full"></div>
              </div>

              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-purple-400 to-pink-400 opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-bl-2xl"></div>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="text-center mt-12">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-purple-100 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Curating Excellence</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              Our program committee brings together experts from meteorology, pathology, scientific research, 
              administration, and technology to design a comprehensive conference program that addresses the 
              most pressing challenges at the climate crossroads.
            </p>
            <div className="w-16 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramCommittee;