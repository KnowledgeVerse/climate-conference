export const CONFERENCE_CONFIG = {

    // Dates
    dates: {
        conferenceStart: new Date('2026-03-16'),
        conferenceEnd: new Date('2026-03-18'),
        paperSubmissionDeadline: new Date('2026-02-22'),
        posterSubmissionDeadline: new Date('2026-02-22'),
        registrationStart: new Date('2026-02-11'),
        acceptanceNotification: new Date('2026-02-25'),
        finalCorrectedPaperSubmission: new Date('2026-03-07'),
        fullPaperSubmission: new Date('2026-03-31'),
    },

    // Venue
    venue: {
        name: 'Bihar Animal Sciences University (BASU)',
        address: 'Patna, Bihar, India',
        coordinates: {
            lat: 25.6156,
            lng: 85.1321
        }
    },

    // Fees
    fees: {
        earlyBird: {
            studentINR: 2500, 
            studentUSD: 49,
            academicianINR: 4500,
            academicianUSD: 99,
            industryINR: 7500,
            industryUSD: 149,
        },
        onTime: {
            studentINR: 3000, 
            studentUSD: 59,
            academicianINR: 5000,
            academicianUSD: 119,
            industryINR: 8000,
            industryUSD: 169,
        },
        onSpot: {
            studentINR: 3500, 
            studentUSD: 79,
            academicianINR: 5500,
            academicianUSD: 149,
            industryINR: 8500,
            industryUSD: 199,
        },
    },

    // Speakers
    speakers: {
        keynote: [
            {
                name: "Prof. David Polya",
                title: "University of Manchester",
                role: "Environmental Research",
                theme: "Climate Science",
                image: "/images/keynote_speakers/prof_david_polya.png",
                featured: true
            },
            {
                name: "Prof. Prosun Bhattacharya",
                title: "Stockholm University",
                role: "Environmental Science",
                theme: "One Health",
                image: "/images/keynote_speakers/prof_prosun.webp",
                featured: true
            },
            {
                name: "Dr. Mrutyunjay Mohapatra",
                title: "Director General of Meteorology, India Meteorological Department",
                role: "Permanent Representative of India to WMO, 3rd Vice President of WMO",
                theme: "Extreme Weather",
                image: "/images/keynote_speakers/dr_mrityunjay_imd.jpg",
                featured: true
            },
            {
                name: "Dr. Ashok Ghosh",
                title: "Mahavir Cancer Sansthan and Research Centre",
                role: "Professor & Head, Former Chairman at Bihar State Pollution Control Board Member",
                theme: "Health",
                image: "/images/keynote_speakers/dr_ashok_ghosh.jpg",
                featured: true,
            },
            {
                name: "Dr. S. C. Bhan",
                title: "Former Scientist G IMD and Head of Agrometeorology",
                role: "Agriculture Theme Expert",
                theme: "Agriculture",
                image: "/images/keynote_speakers/dr_sc_bhan.jpeg",
                featured: true
            },
            {
                name: "Dr. Indrajeet Singh",
                title: "Hon'ble Vice-Chancellor, Bihar Animal Sciences University, Patna",
                role: "Animal Science Expert",
                theme: "Animal Science",
                image: "/images/keynote_speakers/dr_indrajeet_singh.jpg",
                featured: true
            },
            {
                name: "Dr. Meera Dhuriya",
                title: "NCDC - ICMR",
                role: "Public Health Specialist",
                theme: "Health & Climate",
                image: "/images/keynote_speakers/dr_meera.jpg",
                featured: true
            },
            {
                name: "Dr. Harpreet Singh",
                title: "ICMR, Scientist E & Head",
                role: "Medical Research",
                theme: "Health Sciences",
                image: "/images/keynote_speakers/dr_harpreet_singh.jpg",
                featured: true
            },
        ],
        invited: [
            {
                name: "Prof. Alok Sinha",
                title: "IIT ISM, HOD",
                role: "Environmental Science and Engineering",
                theme: "Environmental Tech",
                image: "/images/keynote_speakers/dr_alok_sinha.jpg",
            },
            {
                name: "Dr. Anindita Mehta",
                title: "CEO, CERC",
                role: "Trustee, Consumer International",
                theme: "Policy & Governance",
                image: "/images/keynote_speakers/dr_anindita_mehta.jpg"
            },
            {
                name: "Dr. Nupur Bose",
                title: "Retired Professor, A.N. College, Patna",
                role: "Academic Research",
                theme: "Climate Education",
                image: "/images/keynote_speakers/dr_nupur_bose.jpg"
            },
        ]
    },

    paperSubmissionLink: {
        link: 'https://cmt3.research.microsoft.com/User/Login?ReturnUrl=%2F'
    },

    flyer: {
        pdf_source: 'Flyer_Conference.pdf'
    },

    poster: {
        image_source: '/images/poster/poster_template.jpg'
    },

    // Contact
    contact: {
        email: 'climatecrossroads01@gmail.com',
        phone: '+91 7002089860',
    },

    // Submission Links
    links: {
        paperSubmission: '',
        posterSubmission: `https://mail.google.com/mail/`,
        registration: '',
    },

    // Helper functions
    helpers: {
        formatDate: (date) => {
          return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          });
        },
    }
};

export const {
        dates,
        venue,
        fees,
        speakers,
        paperSubmissionLink,
        flyer,
        poster,
        contact,
        links,
        helpers,
    } = CONFERENCE_CONFIG;