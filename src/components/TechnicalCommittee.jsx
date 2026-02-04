import React from 'react';

const TechnicalCommittee = () => {
  const committeeMembers = [
    {
      name: "Dr Mousumi Gupta",
      affiliation: "Research Lead & EIACP Coordinator, ADRI"
    },
    {
      name: "Dr. Purushottam Kaushik",
      affiliation: "Professor & Head, Department of VPHE, BVC, Patna."
    },
    {
      name: "Dr. Manoj Kumar",
      affiliation: "Professor & Head, Department of Veterinary Microbiology, BVC, Patna"
    },
    {
      name: "Dr. Pallav Shekhar",
      affiliation: "Professor & Head, Veterinary Clinical Complex, BVC, Patna"
    },
    {
      name: "Dr. Manu Raj Sharma",
      affiliation: "Assistant Professor, LNMU, Darbhanga"
    },
    {
      name: "Dr Ashish Kumar Singh",
      affiliation: "Head, IMD, Patna"
    },
    {
      name: "Dr Anant Shankar",
      affiliation: "Scientist B, IMD, Patna"
    },
    {
      name: "Dr Sanjeev Kumar",
      affiliation: "Head, Pathology, BASU"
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
      name: "Dr Arpan Sharma",
      affiliation: "Research Associate, ADRI"
    },
    {
      name: "Dr Sunil Kumar Gupta",
      affiliation: "Program Officer, ADRI"
    },
    {
      name: "Mr Mausam Bahar",
      affiliation: "Software Developer, ADRI"
    },
    {
      name: "Mr Gulshan Patel",
      affiliation: "IT Officer, ADRI"
    },
    {
      name: "Ms Pooja Kumari",
      affiliation: "Information Officer, ADRI"
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Technical Committee
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-green-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our esteemed technical committee members bring extensive expertise and experience 
            to ensure the academic excellence and scientific rigor of the Climate Crossroads Conference.
          </p>
        </div>

        {/* Committee Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {committeeMembers.map((member, index) => (
            <div 
              key={index}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 overflow-hidden"
            >
              {/* Background Gradient Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Content */}
              <div className="relative p-8 z-10">
                {/* Number Badge */}
                <div className="absolute -top-3 -right-3 w-12 h-12 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                  {index + 1}
                </div>

                {/* Name */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors duration-300 pr-12">
                  {member.name}
                </h3>

                {/* Affiliation */}
                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {member.affiliation}
                  </p>
                </div>

                {/* Decorative Elements */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Expert Oversight</h3>
            <p className="text-gray-600 leading-relaxed">
              Our technical committee ensures the highest standards of scientific review and program quality. 
              Each member contributes specialized knowledge across climate science, health, and environmental research, 
              guaranteeing a comprehensive and rigorous conference program.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnicalCommittee;