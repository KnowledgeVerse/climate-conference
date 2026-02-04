import React from 'react';
import { poster } from '../config/conferenceConfig';

const PosterSubmissionGuidelines = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-2xl mb-6 shadow-lg">
            <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Poster Presentation Guidelines
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-green-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Essential information for preparing and presenting your research poster at the 
            Climate Crossroads Conference
          </p>
        </div>

        {/* Important Notice */}
        <div className="bg-gradient-to-r from-blue-500 to-green-500 rounded-2xl shadow-xl p-8 mb-12 text-white">
          <div className="flex items-start">
            <svg className="w-8 h-8 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h3 className="text-2xl font-bold mb-3">Important Notice</h3>
              <p className="mb-4">
                We will provide each poster presenter with a numbered display board. Commercial advertising 
                of products or services is not allowed. Push pins/tapes will be provided.
              </p>
              <div className="bg-white/20 rounded-lg p-4">
                <p className="font-bold text-lg">Poster Size: <span className="font-normal">3' × 4' feet</span></p>
                <p className="font-bold text-lg">Display Period: <span className="font-normal">Day 1 (10 AM) to Day 2 (4 PM)</span></p>
                <p className="font-bold text-lg">Author Presence: <span className="font-normal">Required during tea/lunch breaks and designated poster sessions</span></p>
              </div>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Goals & Suggestions */}
          <div>
            {/* Goals Section */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border-l-4 border-blue-500">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mr-3">🎯</span>
                Poster Design Goals
              </h2>
              <ol className="space-y-4">
                {[
                  "To attract attention",
                  "Abstract should have maximum 300 words",
                  "To provide a clear overview of your work",
                  "To provide enough material to explain the research without an oral explanation",
                  "To provide enough material to initiate discussion and questions"
                ].map((goal, index) => (
                  <li key={index} className="flex items-start">
                    <span className="w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-sm font-bold mr-3 flex-shrink-0">
                      {index + 1}
                    </span>
                    <span className="text-gray-700 pt-0.5">{goal}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Suggestions Section */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-green-500">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center mr-3">💡</span>
                Key Suggestions
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">Simplicity</h3>
                  <p className="text-gray-700">
                    Avoid overwhelming viewers with too much information. The casual viewer should be able 
                    to identify the main messages after a quick look at the poster.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">Clarity</h3>
                  <p className="text-gray-700">
                    Identify a limited number of messages viewers should take away. The messages should be 
                    clear, novel, and important.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Design Suggestions */}
          <div>
            {/* Design Guidelines */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mr-3">🎨</span>
                Design Guidelines
              </h2>
              <div className="space-y-6">
                {[
                  {
                    title: "Layout",
                    content: "Arrange material in columns, following logical sequence (top-left to bottom-right). One large sheet is preferred."
                  },
                  {
                    title: "Contrast",
                    content: "Use strong visual contrast. Avoid similar colors (7% of males have red-green color blindness)."
                  },
                  {
                    title: "Readability",
                    content: "Text and illustrations should be easily readable from 3 feet away."
                  },
                  {
                    title: "Color Use",
                    content: "Use color to highlight important points, but avoid too many colors that make the poster look 'busy'."
                  },
                  {
                    title: "Graphics",
                    content: "Use pictures, graphs, and tables instead of text where possible — aim for 50% graphics."
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start group">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 group-hover:scale-110 transition-transform">
                      <span className="text-lg">📐</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-gray-700 text-sm">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Text & Illustration Guidelines */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="w-6 h-6 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center text-sm mr-3">✍️</span>
              Text Guidelines
            </h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Text should be dark on white or light paper
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Use short statements or bullet points instead of long paragraphs
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Avoid abbreviations, acronyms, and jargon
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                State main results in 6 lines or less
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Use <strong>sans-serif fonts</strong> (Arial, Helvetica) not serif fonts (Times New Roman)
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-sm mr-3">📊</span>
              Illustration Guidelines
            </h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Charts, drawings, and illustrations should be simple and heavily drawn
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Include titles or labels for all illustrations
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Label all axes clearly
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Identify units for all measurements
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Ensure high resolution for clear printing
              </li>
            </ul>
          </div>
        </div>

        {/* Poster Content Structure */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-16 border-l-4 border-indigo-500">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mr-3">📋</span>
            Poster Content Structure
          </h2>
          <p className="text-gray-700 mb-6">
            Here is a general guideline for the poster content. The specific elements will depend on your research.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { title: "Title Section", items: ["Poster & paper number", "Author names", "Institutional affiliation", "1-2\" letters at top"] },
              { title: "Introduction", items: ["Objectives", "Research question", "Background context"] },
              { title: "Methods", items: ["Statistical methods", "Analytical approach", "Experimental design"] },
              { title: "Results", items: ["Key findings", "Data presentation", "Summary tables/graphs"] },
              { title: "Conclusions", items: ["Main conclusions", "Key takeaways", "Research impact"] },
              { title: "Future Work", items: ["Next steps", "Future directions", "Research extensions"] },
              { title: "Acknowledgements", items: ["Funding sources", "Contributors", "Institutional support"] },
              { title: "Contact", items: ["Email address", "ORCID/Research ID", "Social media handles"] }
            ].map((section, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-4 hover:shadow-md transition-shadow">
                <h3 className="font-bold text-gray-900 mb-2 text-sm">{section.title}</h3>
                <ul className="space-y-1">
                  {section.items.map((item, idx) => (
                    <li key={idx} className="text-xs text-gray-600 flex items-start">
                      <span className="text-blue-500 mr-1">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Poster Template Image */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Poster Template Example</h2>
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-4 border-white">
            {/* Template Placeholder */}
            <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
              <img src={poster.image_source}></img>
            </div>
          </div>
          <p className="text-center text-gray-500 text-sm mt-4">
            <em>Annexure 1: Sample poster layout for reference</em>
          </p>
        </div>

        {/* Contact Information */}
        <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-2xl shadow-xl p-8 text-white">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">Questions?</h3>
              <p className="opacity-90">Contact our poster session coordinator</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <svg className="w-6 h-6 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <div>
                  <p className="font-bold">Dr. Sunil Kumar Gupta</p>
                  <p className="text-sm opacity-90">Poster Session Coordinator</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <svg className="w-6 h-6 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <p>+91 9453924847</p>
              </div>
              <div className="flex items-center">
                <svg className="w-6 h-6 mr-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <p>climatecrossroads01@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PosterSubmissionGuidelines;