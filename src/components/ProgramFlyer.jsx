import React, { useState, useEffect } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { dates, flyer, helpers } from '../config/conferenceConfig';
import { GlobalWorkerOptions } from 'pdfjs-dist/build/pdf';
import * as pdfjsLib from 'pdfjs-dist';

// Initialize PDF worker
GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

const ProgramFlyer = () => {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageWidth, setPageWidth] = useState(800);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Handle responsive width
  useEffect(() => {
    const handleResize = () => {
      const container = document.querySelector('.pdf-container');
      if (container) {
        const containerWidth = container.offsetWidth;
        setPageWidth(Math.min(containerWidth - 40, 800));
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = flyer.pdf_source;
    link.download = 'Climate_Crossroads_Conference_Flyer.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setIsLoading(false);
    setError(null);
  };

  const onDocumentLoadError = (err) => {
    console.error('Failed to load PDF:', err);
    setError('Failed to load PDF document. Please try downloading instead.');
    setIsLoading(false);
  };

  const changePage = (offset) => {
    setPageNumber(prevPageNumber => {
      const newPage = prevPageNumber + offset;
      return Math.max(1, Math.min(numPages || 1, newPage));
    });
  };

  const goToPage = (pageNum) => {
    setPageNumber(pageNum);
  };

  const handleSocialLink = (link) => {
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  // Render loading state
  // if (isLoading) {
  //   return (
  //     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-slate-100 py-24 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
  //       <div className="text-center">
  //         <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mx-auto mb-6"></div>
  //         <p className="text-gray-600 text-lg">Loading Conference Flyer...</p>
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-slate-100 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mb-6 shadow-lg">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Conference Flyer
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-blue-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            View, navigate, and download our official conference flyer. Help us spread the word about this important 
            gathering at the crossroads of climate, health, and sustainability.
          </p>
        </div>

        {/* Error State */}
        {error && (
          <div className="max-w-4xl mx-auto mb-8">
            <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
              <div className="text-red-500 mb-4">
                <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.282 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <p className="text-red-700 text-lg font-medium mb-4">{error}</p>
              <button 
                onClick={handleDownload}
                className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                Download Flyer (PDF)
              </button>
            </div>
          </div>
        )}

        {/* PDF Viewer Section */}
        <div className="mb-16">
          <div className="max-w-4xl mx-auto pdf-container">
            {/* PDF Container */}
            <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border-8 border-white">
              {/* PDF Navigation Controls */}
              <div className="bg-gray-50 py-4 px-6 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => changePage(-1)}
                    disabled={pageNumber <= 1}
                    className={`px-4 py-2 rounded-lg flex items-center ${pageNumber <= 1 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors'}`}
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Previous
                  </button>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-700 font-medium">
                      Page {pageNumber} of {numPages || '...'}
                    </span>
                    {numPages && (
                      <select
                        value={pageNumber}
                        onChange={(e) => goToPage(parseInt(e.target.value))}
                        className="ml-2 px-2 py-1 border border-gray-300 rounded text-sm"
                      >
                        {Array.from({ length: numPages }, (_, i) => i + 1).map(page => (
                          <option key={page} value={page}>Page {page}</option>
                        ))}
                      </select>
                    )}
                  </div>
                  <button
                    onClick={() => changePage(1)}
                    disabled={pageNumber >= (numPages || 1)}
                    className={`px-4 py-2 rounded-lg flex items-center ${pageNumber >= (numPages || 1) ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors'}`}
                  >
                    Next
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
                <div className="text-sm text-gray-500 text-center sm:text-right">
                  Scroll to zoom • Click buttons to navigate
                </div>
              </div>

              {/* PDF Display Area */}
              <div className="relative z-0 p-4 bg-gray-100 min-h-[600px] flex items-center justify-center">
                <div className="bg-white shadow-xl rounded-xl overflow-hidden max-w-full">
                  {!error ? (
                    <Document
                      file={flyer.pdf_source}
                      onLoadSuccess={onDocumentLoadSuccess}
                      onLoadError={onDocumentLoadError}
                      loading={
                        <div className="flex flex-col items-center justify-center p-12">
                          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
                          <p className="text-gray-600">Loading PDF document...</p>
                        </div>
                      }
                    >
                      <Page 
                        pageNumber={pageNumber} 
                        width={pageWidth}
                        renderTextLayer={false}
                        renderAnnotationLayer={false}
                        className="shadow-inner"
                      />
                    </Document>
                  ) : (
                    <div className="flex flex-col items-center justify-center p-12 h-96">
                      <svg className="w-16 h-16 text-red-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="text-gray-700 mb-4">Unable to display PDF preview</p>
                      <button 
                        onClick={handleDownload}
                        className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                      >
                        Download to View
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Page Navigation Dots */}
              {numPages && numPages > 1 && !error && (
                <div className="flex justify-center space-x-2 py-4 bg-gray-50 border-t border-gray-200 overflow-x-auto px-2">
                  {Array.from({ length: numPages }, (_, index) => (
                    <button
                      key={`page-${index + 1}`}
                      onClick={() => goToPage(index + 1)}
                      className={`min-w-8 h-2 rounded-full transition-all duration-200 ${pageNumber === index + 1 ? 'bg-blue-600 w-12' : 'bg-gray-300 hover:bg-gray-400 w-8'}`}
                      aria-label={`Go to page ${index + 1}`}
                      title={`Page ${index + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-8">
              <button 
                onClick={handleDownload}
                className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold rounded-full text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto"
              >
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Full Flyer (PDF)
                <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-green-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></span>
              </button>
            </div>
          </div>
        </div>

        {/* Share Section */}
        <div className="mb-16">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Share the Conference</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { 
                  name: 'Twitter', 
                  icon: (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  ), 
                  color: 'bg-blue-50 hover:bg-blue-100 text-blue-700', 
                  link: 'https://twitter.com/intent/tweet?text=Check%20out%20the%20Climate%20Change%20Crossroads%20Conference%20-%20One%20Health,%20Biodiversity,%20Agriculture,%20Extreme%20Weather%20and%20Animal%20Sciences%20%23ClimateChange%20%23OneHealth' 
                },
                { 
                  name: 'LinkedIn', 
                  icon: (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  ), 
                  color: 'bg-blue-50 hover:bg-blue-100 text-blue-700', 
                  link: 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(window.location.href) 
                },
                { 
                  name: 'Email', 
                  icon: (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  ), 
                  color: 'bg-red-50 hover:bg-red-100 text-red-700', 
                  link: 'mailto:?subject=Climate%20Change%20Crossroads%20Conference&body=Check%20out%20this%20conference%20on%20climate%20change%2C%20health%2C%20and%20sustainability%3A%20' + encodeURIComponent(window.location.href) 
                },
                { 
                  name: 'WhatsApp', 
                  icon: (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.76.982.998-3.675-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.9 6.994c-.004 5.45-4.438 9.88-9.888 9.88m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.333.158 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.333 11.89-11.893 0-3.18-1.24-6.162-3.495-8.411"/>
                    </svg>
                  ), 
                  color: 'bg-green-50 hover:bg-green-100 text-green-700', 
                  link: 'https://wa.me/?text=' + encodeURIComponent('Check out the Climate Change Crossroads Conference: ' + window.location.href) 
                }
              ].map((platform) => (
                <button
                  onClick={() => handleSocialLink(platform.link)} 
                  key={platform.name}
                  className={`flex items-center px-6 py-3 rounded-xl ${platform.color} transition-colors duration-200 shadow-sm hover:shadow-md flex-1 min-w-[200px] max-w-[250px]`}
                >
                  <span className="mr-3">{platform.icon}</span>
                  <span className="font-medium">Share on {platform.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Info */}
        <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 bg-white rounded-2xl px-8 py-6 shadow-lg">
            <div className="flex items-center space-x-3">
              <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="font-semibold text-gray-800">{helpers.formatDate(dates.conferenceStart)}</span>
            </div>
            <div className="hidden sm:block w-px h-6 bg-gray-300"></div>
            <div className="flex items-center space-x-3">
              <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              <span className="font-semibold text-gray-800">BASU, Patna, India</span>
            </div>
            <div className="hidden sm:block w-px h-6 bg-gray-300"></div>
            <div className="flex items-center space-x-3">
              <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-semibold text-gray-800">Registration Opens Soon</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramFlyer;