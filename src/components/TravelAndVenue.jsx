import React from 'react';
import { venue } from '../config/conferenceConfig';

const TravelAndVenue = () => {
  const hotels = [
    {
      id: 1,
      name: "Hotel Maurya",
      location: "Fraser Rd, South Gandhi Maidan, Raja Ji Salai, Dujra Diara, Patna",
      contact: "06122203040",
      distance: "8km",
      link: "https://www.maurya.com/"
    },
    {
      id: 2,
      name: "Chanakya Hotel",
      location: "R-Block, Veerchand Patel Road Area, Patna",
      contact: "07360008322",
      distance: "6.7 km",
      link: "http://chanakyapatna.com/"
    },
    {
      id: 3,
      name: "Hotel The Panache",
      location: "West of Ram Gulam Chowk, South Gandhi Maidan, Patna",
      contact: "0612 250 1133",
      distance: "8 km",
      link: "https://thepanachepatna.com/"
    },
    {
      id: 4,
      name: "Hotel Samrat International",
      location: "Fraser Rd, Fraser Road Area, Patna",
      contact: "7033931165",
      distance: "7.3km",
      link: "https://weddingz.in/patna/hotel-samrat-international-anandpuri/"
    },
    {
      id: 5,
      name: "The Grand Empire",
      location: "Bailey Rd, opp. pillar no 65, near IGIMS Hospital, Raja Bazar, Sheikhpura, Patna",
      contact: "09297871703",
      distance: "1.1km",
      link: "https://hotelgrandempire.co.in/"
    },
    {
      id: 6,
      name: "Hotel Amalfi Grand",
      location: "Ambedkar Path, opp. Pillar no. -4, behind Tanishq/SBI Bank, Rukanpura, Patna",
      contact: "0612 259 1001",
      distance: "3.1 km",
      link: "http://www.amalfigrand.com/"
    },
    {
      id: 7,
      name: "Hotel Patliputra Continental",
      location: "PC Golambar Bypass Crossing, Anisabad, Patna",
      contact: "0612 225 0204",
      distance: "5km",
      link: "https://patliputracontinental.com/"
    },
    {
      id: 8,
      name: "Hotel Gargee Grand",
      location: "Exhibition Rd, near Gandhi Maidan Road, Old Jakkanpur, Lodipur, Patna",
      contact: "09771471000",
      distance: "8 km",
      link: "https://www.gargeehotels.com/"
    },
    {
      id: 9,
      name: "Ginger Patna",
      location: "Fraser Rd, opposite Bank of Baroda, Old Jakkanpur, Lodipur, Patna",
      contact: "06126635400",
      distance: "7km",
      link: "https://www.gingerhotels.com"
    },
    {
      id: 10,
      name: "The AVR Hotel & Banquets",
      location: "Shop No.26, Keshav Palace, Kashyap Business Park, Bailey Road, Ashokpuri, Khajpura, Patna, Bihar 800014",
      contact: "06122594448",
      distance: "2KM",
      link: "http://theavrhotel.com/"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Travel & Venue
          </h1>
          <div className="w-24 h-1 bg-green-500 mx-auto mb-8"></div>
          
          <div className="max-w-3xl mx-auto">
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Welcome to the Climate Crossroads Conference in Patna. We've curated a list of excellent accommodation options for our respected participants or presenters. Feel free to choose any hotel that suits your preferences and requirements.
            </p>
            
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border-l-4 border-green-500">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                🏨 Accommodation Information
              </h2>
              <p className="text-gray-700 mb-4">
                Our respected participants or presenters are welcome to book any of the following hotels according to their preferences. All listed hotels offer comfortable accommodations and are conveniently located near the conference venue.
              </p>
            </div>
          </div>
        </div>

        {/* Hotels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {hotels.map((hotel, index) => (
            <div 
              key={hotel.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border border-gray-100"
            >
              <div className="p-6">
                {/* Hotel Header */}
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-900 flex items-center">
                    <span className="w-8 h-8 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-sm mr-3">
                      {index + 1}
                    </span>
                    {hotel.name}
                  </h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    parseFloat(hotel.distance) <= 3 ? 'bg-green-100 text-green-700' : 
                    parseFloat(hotel.distance) <= 6 ? 'bg-yellow-100 text-yellow-700' : 
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {hotel.distance} from venue
                  </span>
                </div>

                {/* Location */}
                <div className="mb-4">
                  <div className="flex items-start text-gray-600 mb-2">
                    <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-sm">{hotel.location}</span>
                  </div>
                </div>

                {/* Contact & Actions */}
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
                  <div className="flex items-center text-gray-600">
                    <svg className="w-5 h-5 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="text-sm font-medium">{hotel.contact}</span>
                  </div>
                  
                  <a 
                    href={hotel.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 flex items-center"
                  >
                    Visit Website
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Information Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">📍 Conference Venue</h3>
              <p className="text-gray-700 mb-4">
                {
                    `The conference will be held at ${venue.name}, ${venue.address} a state-of-the-art facility equipped with modern amenities to ensure a comfortable and productive experience for all attendees.`
                }
              </p>
              <div className="flex items-center text-gray-600">
                <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                <span>{`${venue.name}, ${venue.address}`}</span>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">ℹ️ Booking Information</h3>
              <ul className="text-gray-700 space-y-2">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Participants can book directly with preferred hotels
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Early booking is recommended for best rates
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Mention "Climate Crossroads Conference" for potential discounts
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Support */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Need Assistance with Accommodation?</h3>
            <p className="mb-6 opacity-90">Our team is here to help you with any questions regarding travel and stay arrangements.</p>
            <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
              Contact Support Team
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TravelAndVenue;