// src/data/persons.js
export const persons = {
  // Key Persons (Guest of Honor, etc.)
  drIndrajeetSingh: {
    id: 'p001',
    name: 'Dr. Indrajeet Singh',
    title: "Hon'ble Vice-Chancellor",
    organization: 'Bihar Animal Sciences University, Patna',
    expertise: 'Animal Sciences'
  },
  profAshokGhosh: {
    id: 'p002',
    name: 'Prof. Ashok Ghosh',
    title: 'Head, Research Centre',
    organization: 'MCSRC, Patna',
    expertise: 'Health Sciences'
  },
  profBiswajitSanyal: {
    id: 'p003',
    name: 'Prof. (Dr.) Biswajit Sanyal',
    title: 'Director',
    organization: 'MCSRC',
    expertise: 'Health Sciences'
  },
  
  // Academic Leadership
  profPradhanParthSarthi: {
    id: 'p004',
    name: 'Prof. Pradhan Parth Sarthi',
    title: 'President',
    organization: 'Indian Meteorological Society (IMS)',
    expertise: 'Climate Science'
  },
  drMousumiGupta: {
    id: 'p005',
    name: 'Dr. Mousumi Gupta',
    title: 'Research Lead',
    organization: 'ADRI, Patna',
    expertise: 'Research'
  },
  drSanjivKumar: {
    id: 'p006',
    name: 'Dr. Sanjiv Kumar',
    title: 'Professor',
    department: 'Dept. of Pathology',
    organization: 'BASU, Patna, Bihar',
    expertise: 'Pathology'
  },
  drArunKumar: {
    id: 'p007',
    name: 'Dr. Arun Kumar',
    title: 'Senior Scientist',
    organization: 'MCSRC, Patna',
    expertise: 'Environmental Science'
  },
  
  // Government & Research
  mrAshishKumar: {
    id: 'p008',
    name: 'Mr. Ashish Kumar',
    title: 'Scientist D/Head',
    organization: 'IMD, Patna',
    expertise: 'Meteorology'
  },
  drSSReddy: {
    id: 'p009',
    name: 'Dr. S S Reddy',
    organization: 'UNICEF',
    expertise: 'Public Health'
  },
  drVivekSingh: {
    id: 'p010',
    name: 'Dr. Vivek Singh',
    organization: 'DMI, Patna',
    expertise: 'Disaster Management'
  },
  
  // Other Committee Members
  drAshmitaGupta: {
    id: 'p011',
    name: 'Dr. Ashmita Gupta',
    title: 'Member Secretary',
    organization: 'ADRI, Patna',
    expertise: 'Administration'
  },
  drAnandShankar: {
    id: 'p012',
    name: 'Dr. Anand Shankar',
    title: 'Scientist D',
    organization: 'IMD',
    expertise: 'Meteorology'
  },
  msPoojaKumari: {
    id: 'p013',
    name: 'Ms. Pooja Kumari',
    organization: 'ADRI',
    expertise: 'Administration'
  },
  drSunilKumarGupta: {
    id: 'p014',
    name: 'Dr. Sunil Kumar Gupta',
    title: 'Research Lead',
    organization: 'ADRI',
    expertise: 'Computer Science'
  },
  drAnilKumarBachu: {
    id: 'p015',
    name: 'Dr. Anil Kumar Bachu',
    organization: 'IIT Patna',
    expertise: 'Engineering'
  },
  drAlokSinha: {
    id: 'p016',
    name: 'Prof. Alok Sinha',
    title: 'Professor and Head',
    organization: 'IIT (ISM), Dhanbad',
    expertise: 'Environmental Engineering'
  },
  
  // Add more persons as needed...
};

// Helper function to get full designation
export const getDesignation = (person) => {
  let designation = '';
  if (person.title) designation += person.title;
  if (person.department) designation += `, ${person.department}`;
  if (person.organization) designation += `${designation ? ', ' : ''}${person.organization}`;
  return designation || person.organization || '';
};

// Export person IDs for easy reference
export const PERSON_IDS = Object.keys(persons).reduce((acc, key) => {
  acc[key] = persons[key].id;
  return acc;
}, {});