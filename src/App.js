import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Themes from './components/Themes';
import Speakers from './components/Speakers';
import Partners from './components/Partners';
import Footer from './components/Footer';
import PlaceholderPage from './components/PlaceholderPage';
import RegistrationPage from './components/RegistrationPage';
import KeynoteSpeakers from './components/KeynoteSpeakers';
import InvitedSpeakers from './components/InvitedSpeakers';
import About from './components/About';
import PaperSubmissionGuidelines from './components/PaperSubmissionGuidelines';
import TravelAndVenue from './components/TravelAndVenue';
import TechnicalCommittee from './components/TechnicalCommittee';
import ProgramCommittee from './components/ProgramCommittee';
import ProgramFlyer from './components/ProgramFlyer';
import PosterSubmissionGuidelines from './components/PosterSubmissionGuidelines';
import MicrosoftCMTPage from './components/MicrosoftCMTPage';
import CommitteeList from './components/CommitteeList';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <About />
              <Themes />
              <Speakers />
              <Partners />
            </>
          } />
          {/* Add routes for all dropdown menu items */}
          <Route path="/call-for-paper" element={<PlaceholderPage title="Call for Paper" />} />
          <Route path="/call-for-poster" element={<PlaceholderPage title="Call for Poster Presentation" />} />
          <Route path="/guidelines-paper" element={<PaperSubmissionGuidelines />} />
          <Route path="/presentation-guidelines" element={<PlaceholderPage title="Presentation Guidelines" />} />
          <Route path="/poster-guidelines" element={<PosterSubmissionGuidelines title="Guidelines for Poster Session" />} />
          <Route path="/registration" element={<RegistrationPage title="Registration" />} />
          <Route path="/microsft-cmt" element={<MicrosoftCMTPage title="About Microsost CMT" />} />
          <Route path="/program-flyer" element={<ProgramFlyer title="Program Flyer" />} />
          {/* <Route path="/technical-committee" element={<TechnicalCommittee title="Technical Committee" />} />
          <Route path="/program-committee" element={<ProgramCommittee title="Program Committee" />} /> */}
          <Route path="/committee-list" element={<CommitteeList title="Committee Details" />} />
          <Route path="/proceedings" element={<PlaceholderPage title="Conference Proceedings" customMessage="We are waiting for Springer approval" />} />
          <Route path="/keynote-speakers" element={<KeynoteSpeakers />} />
          <Route path="/invited-speakers" element={<InvitedSpeakers />} />
          <Route path="/special-sessions" element={<PlaceholderPage title="Special Sessions" />} />
          <Route path="/travel-venue" element={<TravelAndVenue title="Travel and Venue" />} />
          <Route path="/sponsor-adri-csec" element={<PlaceholderPage title="ADRI CSEC" />} />
          <Route path="/sponsor-ims" element={<PlaceholderPage title="Indian Meteorogical Society" />} />
          <Route path="/sponsor-mcs" element={<PlaceholderPage title="Mahavir Cancer Sansthan" />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;